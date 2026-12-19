/**
 * Central brand and integration configuration for Escape Jiu Jitsu Retreat Co.
 * Update values here to customize destinations, contact details, or WeTravel URLs.
 */

export const siteConfig = {
  brandName: 'Escape Jiu Jitsu Retreat Co.',
  wordmark: 'ESCAPE',
  wordmarkSub: 'Jiu Jitsu Retreat Co.',
  tagline: 'Train with purpose. Travel with intention. Escape the ordinary.',
  supportingMessage:
    'Curated Jiu-Jitsu and lifestyle retreats in extraordinary destinations. Train, recharge, explore, and connect with a community that shares your passion.',
  inauguralRetreat: {
    venue: 'Hotel Komune',
    location: 'Keramas, Bali, Indonesia',
    shortLocation: 'Keramas, Bali',
    dateLabel: 'November 2027',
    statusLabel: 'Inaugural Edition · Waitlist Open',
    coordinates: '8°35′S · 115°20′E',
  },
  contact: {
    email: 'hello@escapejiujitsuretreat.com',
    instagramHandle: '@escapejiujitsuretreat',
    instagramUrl: 'https://instagram.com',
    locationNote: 'Operating internationally · First retreat in Bali, Indonesia',
  },
  wetravel: {
    isLiveConnected: false,
    bookingUrl: '',
    embedContainerId: 'wetravel-booking-embed',
    placeholderTripLabel: 'Bali Retreat — November 2027 (Draft Trip Configuration)',
    docsHint:
      'Set wetravel.bookingUrl in src/config/siteConfig.ts or provide VITE_WETRAVEL_BOOKING_URL in your .env file to activate the official WeTravel booking link.',
  },
};

/**
 * Full-resolution, cohesive photography with zero duplicate major cards across the homepage.
 */
export const MEDIA_ASSETS = {
  heroOceanfront: '/src/assets/images/hero_bali_pavilion_1797659394722.jpg',
  // Sanctuary (3 unique)
  sanctuaryOceanPool: '/src/assets/images/sanctuary_ocean_pool_1797659396264.jpg',
  sanctuaryGardenPavilion: '/src/assets/images/sanctuary_garden_pavilion_1797659600467.jpg',
  sanctuaryOceanRestaurant: '/src/assets/images/sanctuary_dining_terrace_1797659396099.jpg',
  // Pillars (4 unique)
  pillarMartialArts: '/src/assets/images/pillar_training_pavilion_1797659396804.jpg',
  pillarPoolWellness: '/src/assets/images/pillar_plunge_recovery_1797659396327.jpg',
  pillarSurfing: '/src/assets/images/pillar_surf_keramas_1797659598868.jpg',
  pillarBeachfire: '/src/assets/images/pillar_beachfire_community_1797659597783.jpg',
  // Philosophy (2 unique)
  philosophyResortWalk: '/src/assets/images/philosophy_resort_walk_1797659599321.jpg',
  philosophyGroupWalk: '/assets/aistudio/image_bde1a45c.png',
  // Accommodations (3 unique)
  accommodationBeachVilla: '/src/assets/images/accommodation_ocean_villa_1797659398018.jpg',
  accommodationOceanRoom: '/assets/aistudio/image_5bab20db.png',
  accommodationPrivatePool: '/src/assets/images/accommodation_private_pool_1797659601248.jpg',
  // Gallery highlights
  gallerySurfboards: '/src/assets/images/gallery_surfboard_rack_1797659600029.jpg',
  galleryOceanWaves: '/assets/aistudio/image_e89e7137.png',
  gallerySunsetPool: '/assets/aistudio/image_0112f695.png',

  // Aliases kept for secondary pages
  sunsetInfinityPool: '/src/assets/images/sanctuary_ocean_pool_1797659396264.jpg',
  luxurySuite: '/assets/aistudio/image_5bab20db.png',
  jiuJitsuSession: '/src/assets/images/pillar_training_pavilion_1797659396804.jpg',
} as const;
