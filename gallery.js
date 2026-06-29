class Carousel3D {
    constructor(containerId = 'carousel3d', tag = null) {
        this.manager = new CloudinaryManager();
        this.imagesData = [];
        this.currentIndex = 0;
        this.isAnimating = false;
        this.autoplayTimer = null;
        this.autoplayDelay = 1500;
        this.idleTimer = null;
        this.userInteracted = false;
        this.isHovered = false;

        this.container = document.getElementById(containerId);
        if (!this.container) return;

        this.track = this.container.querySelector('.carousel-track');
        this.dotsContainer = this.container.querySelector('.carousel-dots');
        this.ccCurrent = this.container.querySelector('.cc-current');
        this.ccTotal = this.container.querySelector('.cc-total');
        this.prevBtn = this.container.querySelector('.carousel-arrow-prev');
        this.nextBtn = this.container.querySelector('.carousel-arrow-next');

        this.tag = tag || (typeof FOLDER_TAG !== 'undefined' ? FOLDER_TAG : "portfolio");
        this.init();
    }

    async init() {
        try {
            this.imagesData = await this.manager.fetchGalleryImages(this.tag);
            this.build();
            this.layout(0, true);
            this.bindEvents();
            this.startAutoplay();
            window.dispatchEvent(new Event('allTexturesLoaded'));
        } catch (error) {
            console.error("Gallery failed:", error);
            window.dispatchEvent(new Event('allTexturesLoaded'));
        }
    }

    build() {
        if (!this.track || !this.dotsContainer) return;
        this.track.innerHTML = '';
        this.dotsContainer.innerHTML = '';
        this.ccTotal.textContent = String(this.imagesData.length).padStart(2, '0');

        this.imagesData.forEach((data, i) => {
            const card = document.createElement('div');
            card.className = 'carousel-card';
            card.dataset.index = i;
            card.innerHTML = `
                <img src="${data.url}" alt="${data.title || 'Photo'}" loading="lazy">
                <div class="card-label">${(data.title || 'Untitled').toUpperCase()}</div>
            `;
            card.addEventListener('click', () => {
                if (typeof window.openLightbox === 'function') {
                    window.openLightbox(i, this);
                }
            });
            this.track.appendChild(card);

            const dot = document.createElement('button');
            dot.className = 'carousel-dot';
            dot.addEventListener('click', (e) => {
                e.stopPropagation();
                this.goTo(i);
            });
            this.dotsContainer.appendChild(dot);
        });
    }

    layout(index, instant) {
        if (this.isAnimating) return;
        this.isAnimating = true;
        this.currentIndex = index;

        const cards = this.track.querySelectorAll('.carousel-card');
        const dots = this.dotsContainer.querySelectorAll('.carousel-dot');
        const total = cards.length;
        const duration = instant ? 0 : 0.5;

        cards.forEach((card, i) => {
            const diff = i - index;
            const absDiff = Math.abs(diff);
            const maxDiff = 3;

            const rotY = diff * -14;
            const translateX = diff * 220;
            const translateZ = -absDiff * 160;
            const scale = 1 - absDiff * 0.15;
            const opacity = absDiff > maxDiff ? 0 : 1 - absDiff * 0.25;
            const brightness = 1 - absDiff * 0.2;
            const zIndex = total - absDiff;

            gsap.to(card, {
                rotationY: rotY,
                x: translateX,
                z: translateZ,
                scale: scale,
                opacity: opacity,
                duration: duration,
                ease: 'power3.out',
                overwrite: 'auto',
                onComplete: () => { this.isAnimating = false; }
            });

            gsap.set(card, { zIndex: zIndex });
            card.style.filter = `brightness(${brightness})`;
        });

        dots.forEach((dot, i) => dot.classList.toggle('active', i === index));

        this.ccCurrent.textContent = String(index + 1).padStart(2, '0');
    }

    goTo(index) {
        if (index === this.currentIndex) return;
        this.layout(index);
        this.resetAutoplay();
    }

    next() { this.goTo((this.currentIndex + 1) % this.imagesData.length); }

    prev() { this.goTo((this.currentIndex - 1 + this.imagesData.length) % this.imagesData.length); }

    startAutoplay() {
        this.stopAutoplay();
        this.autoplayTimer = setInterval(() => {
            if (!this.userInteracted) {
                this.next();
            }
        }, this.autoplayDelay);
    }

    stopAutoplay() {
        if (this.autoplayTimer) {
            clearInterval(this.autoplayTimer);
            this.autoplayTimer = null;
        }
    }

    resetAutoplay() {
        this.userInteracted = true;
        this.stopAutoplay();
        clearTimeout(this.idleTimer);
        this.idleTimer = setTimeout(() => {
            this.userInteracted = false;
            if (!this.isHovered) this.startAutoplay();
        }, 5000);
    }

    async updateTag(tag) {
        this.tag = tag;
        this.stopAutoplay();
        this.currentIndex = 0;
        this.imagesData = await this.manager.fetchGalleryImages(tag);
        this.build();
        this.layout(0, true);
        this.startAutoplay();
    }

    bindEvents() {
        this.prevBtn.addEventListener('click', () => { this.prev(); });
        this.nextBtn.addEventListener('click', () => { this.next(); });

        document.addEventListener('keydown', (e) => {
            if (!this.isHovered) return;
            if (e.key === 'ArrowLeft') { this.prev(); }
            if (e.key === 'ArrowRight') { this.next(); }
        });

        let touchStartX = 0;
        let touchEndX = 0;
        this.container.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        this.container.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) this.next();
                else this.prev();
            }
        }, { passive: true });

        this.container.addEventListener('mouseenter', () => {
            this.isHovered = true;
            this.stopAutoplay();
        });
        this.container.addEventListener('mouseleave', () => {
            this.isHovered = false;
            if (!this.userInteracted) this.startAutoplay();
        });
    }
}

// ─── LIGHTBOX ─────────────────────────────────────────────────────────

function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;

    const lbImg = lightbox.querySelector('.lightbox-img');
    const lbClose = lightbox.querySelector('.lightbox-close');
    const lbOverlay = lightbox.querySelector('.lightbox-overlay');
    const metaTitle = lightbox.querySelector('.meta-title');
    const metaLoc = lightbox.querySelector('.meta-loc');
    const metaCam = lightbox.querySelector('.meta-cam');
    const metaYear = lightbox.querySelector('.meta-year');
    const prevBtn = lightbox.querySelector('.nav-prev');
    const nextBtn = lightbox.querySelector('.nav-next');

    let currentIndex = 0;
    let galleryInstance = null;

    function openLightbox(index, gallery) {
        galleryInstance = gallery;
        currentIndex = index;
        showImage(index);
        lightbox.classList.add('active');
        if (window.lenis) window.lenis.stop();
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        lbImg.classList.remove('loaded');
        if (window.lenis) window.lenis.start();
    }

    function showImage(index) {
        if (!galleryInstance) return;
        const data = galleryInstance.imagesData[index];
        if (!data) return;
        lbImg.classList.remove('loaded');
        lbImg.onload = () => lbImg.classList.add('loaded');
        lbImg.src = data.url;
        if (metaTitle) metaTitle.textContent = data.title || '';
        if (metaLoc) metaLoc.textContent = data.location || '';
        if (metaCam) metaCam.textContent = (data.camera || '').split(':').pop() || '';
        if (metaYear) metaYear.textContent = data.year || '';
    }

    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbOverlay) lbOverlay.addEventListener('click', closeLightbox);

    if (prevBtn) prevBtn.addEventListener('click', () => {
        if (!galleryInstance) return;
        currentIndex = (currentIndex - 1 + galleryInstance.imagesData.length) % galleryInstance.imagesData.length;
        showImage(currentIndex);
    });

    if (nextBtn) nextBtn.addEventListener('click', () => {
        if (!galleryInstance) return;
        currentIndex = (currentIndex + 1) % galleryInstance.imagesData.length;
        showImage(currentIndex);
    });

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft' && prevBtn) prevBtn.click();
        if (e.key === 'ArrowRight' && nextBtn) nextBtn.click();
    });

    window.openLightbox = openLightbox;
}

// ─── GRID GALLERY ─────────────────────────────────────────────────────

class GridGallery {
    constructor(containerId, tag) {
        this.container = document.getElementById(containerId);
        this.tag = tag;
        this.manager = new CloudinaryManager();
        this.imagesData = [];
        this.init();
    }

    async init() {
        try {
            this.imagesData = await this.manager.fetchGalleryImages(this.tag);
            this.render();
        } catch (error) {
            console.error(`GridGallery (${this.tag}) failed:`, error);
        }
    }

    render() {
        if (!this.container) return;
        this.container.innerHTML = '';

        if (this.imagesData.length === 0) {
            this.container.innerHTML = '<p class="lang-en text-muted">No images available for this subcategory.</p>';
            return;
        }


        this.imagesData.forEach((img, i) => {
            const card = document.createElement('div');
            card.className = 'grid-card fade-up';
            card.innerHTML = `
                <img src="${img.url}" alt="${img.title || 'Photo'}" loading="lazy">
                <div class="grid-card-label">${(img.title || 'Untitled').toUpperCase()}</div>
            `;
            card.addEventListener('click', () => {
                if (typeof window.openLightbox === 'function') {
                    window.openLightbox(i, this);
                }
            });
            this.container.appendChild(card);
        });

        // Trigger GSAP entry animation for the new cards
        gsap.from(this.container.querySelectorAll('.grid-card'), {
            y: 40,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out"
        });

        ScrollTrigger.refresh();
    }
}

function initTabs(sectionId, defaultTag, carouselId) {
    const section = document.getElementById(sectionId);
    if (!section) return;

    const tabs = section.querySelectorAll('.tab-btn');
    let currentGallery = new Carousel3D(carouselId, defaultTag);

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const tag = tab.dataset.tag;
            currentGallery.updateTag(tag);
        });
    });
}

// ─── INITIALIZATION ───────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
    initLightbox();

    setTimeout(() => {
        const bgScene = new ThreeScene();

        // Featured Carousel
        const gallery = new Carousel3D('carousel3d', 'featured');

        // Initialize Birds Section tabs
        initTabs('birds-section', 'birds_parrots', 'birds-carousel');

        // Initialize Rats Section tabs
        initTabs('rats-section', 'rats_wistar', 'rats-carousel');
    }, 100);
});
