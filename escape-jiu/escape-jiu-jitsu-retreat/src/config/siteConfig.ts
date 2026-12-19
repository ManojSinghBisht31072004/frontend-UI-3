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
  /**
   * WeTravel Integration Configuration
   * Replace `bookingUrl` with your official WeTravel trip URL once published.
   * Keep `isLiveConnected` false until live checkout is configured.
   */
  wetravel: {
    isLiveConnected: false,
    bookingUrl: '',
    embedContainerId: 'wetravel-booking-embed',
    placeholderTripLabel: 'Bali Retreat — November 2027 (Draft Trip Configuration)',
    docsHint:
      'Set wetravel.bookingUrl in src/config/siteConfig.ts or provide VITE_WETRAVEL_BOOKING_URL in your .env file to activate the official WeTravel booking link.',
  },
};

export const MEDIA_ASSETS = {
  heroOceanfront: '/assets/aistudio/image_e89e7137.png',
  sunsetInfinityPool: '/assets/aistudio/image_0112f695.png',
  luxurySuite: '/assets/aistudio/image_5bab20db.png',
  jiuJitsuSession: '/assets/aistudio/image_bde1a45c.png',
} as const;
