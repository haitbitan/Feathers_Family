// cloudinary.js - Fetching images from Cloudinary

const CLOUD_NAME = "dfjqxfxgu";

class CloudinaryManager {
    constructor(cloudName = CLOUD_NAME) {
        this.cloudName = cloudName;
    }

    buildUrl(publicId) {
        return `https://res.cloudinary.com/${this.cloudName}/image/upload/f_auto,q_auto,w_1200/${publicId}`;
    }

    getCloudinaryImages() {
        return {
            birds_parrots: [
                // To use your actual Cloudinary images, replace these placeholder public IDs.
                // Upload images to Cloudinary, then put their public IDs (without extension) here.
                // Example: { id: 'macaw_1', publicId: 'portfolio/parrots/my_macaw', title: '...', ... }
                { id: 'bp1', publicId: '', title: 'Blue & Gold Macaw', location: 'Feather\'s Family Aviary', camera: '', year: '' },
                { id: 'bp2', publicId: '', title: 'Scarlet Macaw', location: 'Breeding Facility', camera: '', year: '' },
                { id: 'bp3', publicId: '', title: 'Amazon Parrot', location: 'Care Station', camera: '', year: '' },
                { id: 'bp4', publicId: '', title: 'African Grey Parrot', location: 'Conservation Dome', camera: '', year: '' }
            ],
            birds_cockatoos: [
                { id: 'bc1', publicId: '', title: 'Umbrella Cockatoo', location: 'Breeding Facility', camera: '', year: '' },
                { id: 'bc2', publicId: '', title: 'Galah Cockatoo', location: 'Feather\'s Family Aviary', camera: '', year: '' },
                { id: 'bc3', publicId: '', title: 'Lutino Cockatiel', location: 'Training Area', camera: '', year: '' },
                { id: 'bc4', publicId: '', title: 'Major Mitchell\'s Cockatoo', location: 'Conservation Dome', camera: '', year: '' }
            ],
            birds_conures: [
                { id: 'bco1', publicId: '', title: 'Sun Conure Pair', location: 'Feather\'s Family Aviary', camera: '', year: '' },
                { id: 'bco2', publicId: '', title: 'Green-Cheeked Conure', location: 'Breeding Facility', camera: '', year: '' },
                { id: 'bco3', publicId: '', title: 'Peach-faced Lovebirds', location: 'Care Station', camera: '', year: '' },
                { id: 'bco4', publicId: '', title: 'Budgerigars', location: 'Breeding Facility', camera: '', year: '' }
            ],
            birds_finches: [
                { id: 'bf1', publicId: '', title: 'Gouldian Finch', location: 'Conservation Dome', camera: '', year: '' },
                { id: 'bf2', publicId: '', title: 'Exotic Canary', location: 'Feather\'s Family Aviary', camera: '', year: '' },
                { id: 'bf3', publicId: '', title: 'Zebra Finch', location: 'Care Station', camera: '', year: '' },
                { id: 'bf4', publicId: '', title: 'Exotic Songbirds', location: 'Breeding Facility', camera: '', year: '' }
            ],
            rats_wistar: [
                { id: 'rw1', publicId: '', title: 'Wistar Albino Rat', location: 'Lab Breeding Facility', camera: '', year: '' },
                { id: 'rw2', publicId: '', title: 'Wistar Specimen', location: 'Quality Assurance Lab', camera: '', year: '' }
            ],
            rats_sprague: [
                { id: 'rs1', publicId: '', title: 'Sprague Dawley White Rat', location: 'Lab Breeding Facility', camera: '', year: '' },
                { id: 'rs2', publicId: '', title: 'Sprague Dawley Breeder', location: 'Clean Breeding Room', camera: '', year: '' }
            ],
            rats_long_evans: [
                { id: 'rle1', publicId: '', title: 'Long-Evans Hooded Rat', location: 'Lab Breeding Facility', camera: '', year: '' },
                { id: 'rle2', publicId: '', title: 'Long-Evans Breeder', location: 'Clean Breeding Room', camera: '', year: '' }
            ]
        };
    }

    getFallbackImages(tag = "portfolio") {
        const fallbacks = {
            birds_parrots: [
                { id: 'bp1', url: 'https://images.unsplash.com/photo-1552728089-57bdde30ebd3?auto=format&fit=crop&w=1200&q=80', title: 'Blue & Gold Macaw', location: 'Feather\'s Family Aviary', camera: 'Sony A7RIV', year: '2026' },
                { id: 'bp2', url: 'https://images.unsplash.com/photo-1618331835717-801e976710b2?auto=format&fit=crop&w=1200&q=80', title: 'Scarlet Macaw', location: 'Breeding Facility', camera: 'Canon R5', year: '2026' },
                { id: 'bp3', url: 'https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?auto=format&fit=crop&w=1200&q=80', title: 'Amazon Parrot', location: 'Care Station', camera: 'Sony A7III', year: '2025' },
                { id: 'bp4', url: 'https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?auto=format&fit=crop&w=1200&q=80', title: 'African Grey Parrot', location: 'Conservation Dome', camera: 'Nikon Z7', year: '2026' }
            ],
            birds_cockatoos: [
                { id: 'bc1', url: 'https://images.unsplash.com/photo-1544982503-9f984c14501a?auto=format&fit=crop&w=1200&q=80', title: 'Umbrella Cockatoo', location: 'Breeding Facility', camera: 'Sony A7RIV', year: '2026' },
                { id: 'bc2', url: 'https://images.unsplash.com/photo-1612024782955-49fae79e42bb?auto=format&fit=crop&w=1200&q=80', title: 'Galah Cockatoo', location: 'Feather\'s Family Aviary', camera: 'Canon R5', year: '2026' },
                { id: 'bc3', url: 'https://images.unsplash.com/photo-1518155317743-a8ff43db6f5f?auto=format&fit=crop&w=1200&q=80', title: 'Lutino Cockatiel', location: 'Training Area', camera: 'Sony A7III', year: '2025' },
                { id: 'bc4', url: 'https://images.unsplash.com/photo-1527525428-127499795a54?auto=format&fit=crop&w=1200&q=80', title: 'Major Mitchell\'s Cockatoo', location: 'Conservation Dome', camera: 'Nikon Z7', year: '2026' }
            ],
            birds_conures: [
                { id: 'bco1', url: 'https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?auto=format&fit=crop&w=1200&q=80', title: 'Sun Conure Pair', location: 'Feather\'s Family Aviary', camera: 'Sony A7RIV', year: '2026' },
                { id: 'bco2', url: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=1200&q=80', title: 'Green-Cheeked Conure', location: 'Breeding Facility', camera: 'Canon R5', year: '2026' },
                { id: 'bco3', url: 'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&w=1200&q=80', title: 'Peach-faced Lovebirds', location: 'Care Station', camera: 'Sony A7III', year: '2025' },
                { id: 'bco4', url: 'https://images.unsplash.com/photo-1548608166-d9648eecc732?auto=format&fit=crop&w=1200&q=80', title: 'Budgerigars', location: 'Breeding Facility', camera: 'Nikon Z7', year: '2026' }
            ],
            birds_finches: [
                { id: 'bf1', url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80', title: 'Gouldian Finch', location: 'Conservation Dome', camera: 'Sony A7RIV', year: '2026' },
                { id: 'bf2', url: 'https://images.unsplash.com/photo-1452570053594-1b985d6ea890?auto=format&fit=crop&w=1200&q=80', title: 'Exotic Canary', location: 'Feather\'s Family Aviary', camera: 'Canon R5', year: '2026' },
                { id: 'bf3', url: 'https://images.unsplash.com/photo-1522856263595-59c402ad2866?auto=format&fit=crop&w=1200&q=80', title: 'Zebra Finch', location: 'Care Station', camera: 'Sony A7III', year: '2025' },
                { id: 'bf4', url: 'https://images.unsplash.com/photo-1551085254-e96b210db58a?auto=format&fit=crop&w=1200&q=80', title: 'Exotic Songbirds', location: 'Breeding Facility', camera: 'Nikon Z7', year: '2026' }
            ],
            rats_wistar: [
                { id: 'rw1', url: 'https://images.unsplash.com/photo-1617957718614-8c23f060c2d0?auto=format&fit=crop&w=1200&q=80', title: 'Wistar Albino Rat', location: 'Lab Breeding Facility', camera: 'Canon R5', year: '2026' },
                { id: 'rw2', url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80', title: 'Wistar Specimen', location: 'Quality Assurance Lab', camera: 'Sony A7RIV', year: '2026' }
            ],
            rats_sprague: [
                { id: 'rs1', url: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=1200&q=80', title: 'Sprague Dawley White Rat', location: 'Lab Breeding Facility', camera: 'Sony A7RIV', year: '2026' },
                { id: 'rs2', url: 'https://images.unsplash.com/photo-1559757175-5700def83ba1?auto=format&fit=crop&w=1200&q=80', title: 'Sprague Dawley Breeder', location: 'Clean Breeding Room', camera: 'Canon R5', year: '2026' }
            ],
            rats_long_evans: [
                { id: 'rle1', url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80', title: 'Long-Evans Hooded Rat', location: 'Lab Breeding Facility', camera: 'Sony A7III', year: '2025' },
                { id: 'rle2', url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80', title: 'Long-Evans Breeder', location: 'Clean Breeding Room', camera: 'Nikon Z7', year: '2026' }
            ]
        };

        const generalMix = [
            { id: 'gm1', url: 'https://images.unsplash.com/photo-1552728089-57bdde30ebd3?auto=format&fit=crop&w=1200&q=80', title: 'Blue & Gold Macaw', location: 'Feather\'s Family Aviary', camera: 'Sony A7RIV', year: '2026' },
            { id: 'gm2', url: 'https://images.unsplash.com/photo-1544982503-9f984c14501a?auto=format&fit=crop&w=1200&q=80', title: 'Umbrella Cockatoo', location: 'Breeding Facility', camera: 'Canon R5', year: '2026' },
            { id: 'gm3', url: 'https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?auto=format&fit=crop&w=1200&q=80', title: 'Sun Conure Pair', location: 'Feather\'s Family Aviary', camera: 'Sony A7III', year: '2026' },
            { id: 'gm4', url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80', title: 'Gouldian Finch', location: 'Conservation Dome', camera: 'Nikon Z7', year: '2026' },
            { id: 'gm5', url: 'https://images.unsplash.com/photo-1617957718614-8c23f060c2d0?auto=format&fit=crop&w=1200&q=80', title: 'Wistar Albino Rat', location: 'Lab Breeding Facility', camera: 'Canon R5', year: '2026' }
        ];

        return fallbacks[tag] || generalMix;
    }

    async fetchGalleryImages(tag = "portfolio") {
        // First try to use Cloudinary images if the user has configured public IDs
        const cloudinaryImages = this.getCloudinaryImages();
        const categoryImages = cloudinaryImages[tag];

        if (categoryImages) {
            const hasRealImages = categoryImages.some(img => img.publicId && img.publicId.trim() !== '');
            if (hasRealImages) {
                return categoryImages.map(img => ({
                    ...img,
                    url: this.buildUrl(img.publicId)
                }));
            }
        }

        // Fallback: try the Cloudinary list API (requires setup)
        try {
            const response = await fetch(`https://res.cloudinary.com/${this.cloudName}/image/list/${tag}.json`);
            if (!response.ok) throw new Error("List not found or not enabled.");
            const data = await response.json();
            return data.resources.map((img, index) => ({
                id: img.public_id,
                url: `https://res.cloudinary.com/${this.cloudName}/image/upload/f_auto,q_auto,w_1200/${img.public_id}.jpg`,
                title: img.context?.custom?.title || `Photo ${index + 1}`,
                location: img.context?.custom?.location || '',
                camera: img.context?.custom?.camera || '',
                year: img.context?.custom?.year || (img.created_at ? new Date(img.created_at).getFullYear().toString() : '2026')
            }));
        } catch (error) {
            console.warn(`Cloudinary images not available for "${tag}". Using fallback gallery.`);
            return this.getFallbackImages(tag);
        }
    }
}

window.CloudinaryManager = CloudinaryManager;
