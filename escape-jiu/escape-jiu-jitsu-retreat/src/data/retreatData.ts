import { MEDIA_ASSETS } from '@/src/config/siteConfig';
import type {
  ExperiencePillar,
  GalleryItem,
  InclusionItem,
  PackageOption,
  RetreatDestination,
} from '@/src/types/retreat';

export const destinations: RetreatDestination[] = [
  {
    id: 'bali-2027',
    slug: 'bali-retreat',
    name: 'Bali, Indonesia',
    location: 'Keramas, Bali',
    country: 'Indonesia',
    venue: 'Hotel Komune',
    dateLabel: 'November 2027',
    status: 'Inaugural Edition',
    headline: 'Your Next Chapter Begins in Bali.',
    summary:
      'Set along the volcanic shoreline of Keramas on Bali’s east coast, our inaugural edition brings focused Jiu-Jitsu training, unhurried coastal living, and shared table culture together at Hotel Komune.',
    heroImage: MEDIA_ASSETS.sanctuaryOceanPool,
    heroImageAlt: 'Oceanfront infinity pool overlooking the volcanic shoreline at Keramas, Bali',
    featured: true,
  },
];

export const sanctuaryGallery = [
  {
    id: 'sanc-pool',
    src: MEDIA_ASSETS.sanctuaryOceanPool,
    alt: 'Oceanfront infinity pool and coconut palms overlooking Keramas black-sand beach',
    title: 'Oceanfront Infinity Pool',
    subtitle: 'Volcanic coast · Morning stillness',
  },
  {
    id: 'sanc-pavilion',
    src: MEDIA_ASSETS.sanctuaryGardenPavilion,
    alt: 'Open-air Balinese wooden movement pavilion nestled inside lush tropical courtyard',
    title: 'Garden Movement Pavilion',
    subtitle: 'Volcanic stone & canopy shade',
  },
  {
    id: 'sanc-restaurant',
    src: MEDIA_ASSETS.sanctuaryOceanRestaurant,
    alt: 'Open-air oceanfront dining terrace with woven pendant lamps overlooking the Indian Ocean',
    title: 'Oceanfront Dining Terrace',
    subtitle: 'Woven lanterns · Shared table',
  },
];

export const philosophyGallery = [
  {
    id: 'phil-resort',
    src: MEDIA_ASSETS.philosophyResortWalk,
    alt: 'Retreat guests walking barefoot along a palm-lined stone pathway beside an emerald resort pool in Bali',
    title: 'Between Surf & Mat',
  },
  {
    id: 'phil-group',
    src: MEDIA_ASSETS.philosophyGroupWalk,
    alt: 'Two Jiu-Jitsu practitioners grappling inside a sunlit studio',
    title: 'Focused Technical Exchange',
  },
];

export const experiencePillars: ExperiencePillar[] = [
  {
    id: 'train',
    number: '01',
    title: 'Train',
    subtitle: 'Technical Jiu-Jitsu in open air',
    description:
      'Jiu-Jitsu sessions designed to develop technique, confidence, and connection—balancing focused drilling with calm positional rounds.',
    detailNote: 'Session frequency and training schedule remain provisional pending final program release.',
    image: MEDIA_ASSETS.pillarMartialArts,
    imageAlt: 'Two Jiu-Jitsu practitioners practicing technique inside a shaded Balinese pavilion',
  },
  {
    id: 'recover',
    number: '02',
    title: 'Recover',
    subtitle: 'Unhurried rest & plunge calm',
    description:
      'Time to relax, recharge, and enjoy a balanced lifestyle—quiet stone-pool recovery and ocean breezes between training days.',
    detailNote: 'Specific wellness or spa inclusions are subject to final retreat arrangements.',
    image: MEDIA_ASSETS.pillarPoolWellness,
    imageAlt: 'Dark stone outdoor hydrotherapy plunge pool surrounded by lush Balinese foliage',
  },
  {
    id: 'explore',
    number: '03',
    title: 'Explore',
    subtitle: 'Keramas surf & island coast',
    description:
      'Experience Bali’s culture, landscapes, beaches, and local surroundings—from morning waves to unhurried coastal excursions.',
    detailNote: 'Curated local excursions will be announced alongside the confirmed itinerary.',
    image: MEDIA_ASSETS.pillarSurfing,
    imageAlt: 'Lone surfer carving a clean turquoise morning wave off the volcanic coast of Bali',
  },
  {
    id: 'connect',
    number: '04',
    title: 'Connect',
    subtitle: 'Bonfires & shared evening table',
    description:
      'Build meaningful relationships with like-minded people from around the world through sunset conversations and shared meals.',
    detailNote: 'Planned community gatherings and group dinners are subject to final confirmation.',
    image: MEDIA_ASSETS.pillarBeachfire,
    imageAlt: 'Small retreat group gathered warmly around a glowing beach bonfire at sunset under palms',
  },
];

export const packageOptions: PackageOption[] = [
  {
    id: 'essential',
    name: 'Essential Retreat',
    tierLabel: '01 · Editable Placeholder',
    summary:
      'A focused stay pairing coastal villa comfort with scheduled Jiu-Jitsu sessions and shared retreat gatherings.',
    pricePlaceholder: 'Pricing to be announced',
    priceNote: 'Placeholder — final rate & deposit structure not yet published',
    accommodationType: 'Beach Villa category placeholder (subject to final confirmation)',
    availabilityLabel: 'Availability: Waitlist priority (unconfirmed)',
    image: MEDIA_ASSETS.accommodationBeachVilla,
    imageAlt: 'Thatched beachfront villa terrace with linen hammock overlooking the Indian Ocean',
    highlights: [
      'Full access to scheduled Jiu-Jitsu training sessions (provisional)',
      'Resort accommodation during retreat dates (room type TBC)',
      'Welcome gathering and closing retreat evening (planned)',
      'Community access prior to departure',
    ],
    inclusions: [
      'Provisional training program access',
      'Hotel Komune stay (configuration TBC)',
      'Selected group meals (TBC)',
      'Pre-departure retreat briefing',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Retreat',
    tierLabel: '02 · Editable Placeholder',
    summary:
      'Designed for guests seeking serene ocean-view comfort alongside the complete training, recovery, and coastal lifestyle program.',
    pricePlaceholder: 'Pricing to be announced',
    priceNote: 'Placeholder — final rate & deposit structure not yet published',
    accommodationType: 'Ocean View Suite category placeholder (subject to final confirmation)',
    availabilityLabel: 'Availability: Waitlist priority (unconfirmed)',
    image: MEDIA_ASSETS.accommodationOceanRoom,
    imageAlt: 'Minimalist ivory-toned ocean suite with arched windows and warm natural light',
    highlights: [
      'Full access to scheduled Jiu-Jitsu training sessions (provisional)',
      'Upgraded ocean-view room option at Hotel Komune (TBC)',
      'Expanded recovery and lifestyle experiences (TBC)',
      'Priority selection for optional excursions',
    ],
    inclusions: [
      'Provisional training program access',
      'Upgraded suite accommodation (TBC)',
      'Selected group meals & welcome table (TBC)',
      'Planned recovery experience allowance (TBC)',
    ],
  },
  {
    id: 'ultimate',
    name: 'Ultimate Retreat',
    tierLabel: '03 · Editable Placeholder',
    summary:
      'Our most expansive stay option pairing secluded private pool stillness with tailored hospitality and curated local experiences.',
    pricePlaceholder: 'Pricing to be announced',
    priceNote: 'Placeholder — final rate & deposit structure not yet published',
    accommodationType: 'Private Pool Villa category placeholder (subject to confirmation)',
    availabilityLabel: 'Availability: Limited allocation (unconfirmed)',
    image: MEDIA_ASSETS.accommodationPrivatePool,
    imageAlt: 'Secluded Balinese private pool villa with shaded linen daybed and lush courtyard',
    highlights: [
      'Full access to scheduled Jiu-Jitsu training sessions (provisional)',
      'Signature private accommodation option (subject to confirmation)',
      'Additional private lifestyle or recovery sessions (TBC)',
      'Dedicated concierge coordination for travel arrival (planned)',
    ],
    inclusions: [
      'Provisional training program access',
      'Signature private villa accommodation (TBC)',
      'Selected meals & curated experiences (TBC)',
      'Arrival transfer coordination (subject to final terms)',
    ],
  },
];

export const inclusionItems: InclusionItem[] = [
  {
    id: 'inc-training',
    category: 'Training',
    title: 'Jiu-Jitsu Training Sessions',
    description:
      'Structured technical instruction, guided drilling, and supervised open training tailored for a balanced retreat week.',
    statusNote: 'Subject to final schedule confirmation',
  },
  {
    id: 'inc-stay',
    category: 'Accommodation',
    title: 'Retreat Accommodation',
    description:
      'Stay on property at Hotel Komune, Keramas, Bali. Room categories, occupancy options, and check-in windows will be confirmed upon booking release.',
    statusNote: 'Subject to final room allocation',
  },
  {
    id: 'inc-lifestyle',
    category: 'Experiences',
    title: 'Selected Lifestyle Experiences',
    description:
      'Optional coastal outings, surf viewing, and curated cultural moments across eastern Bali designed to complement time on the mats.',
    statusNote: 'Subject to final retreat arrangements',
  },
  {
    id: 'inc-community',
    category: 'Community',
    title: 'Community Activities',
    description:
      'Welcome introductions, shared group dinners, and a closing evening gathering bringing guests and hosts together.',
    statusNote: 'Subject to final retreat arrangements',
  },
  {
    id: 'inc-recovery',
    category: 'Wellness',
    title: 'Recovery & Relaxation Experiences',
    description:
      'Dedicated unscheduled hours, restorative mobility concepts, and calm coastal environments between training days.',
    statusNote: 'Specific amenities to be confirmed',
  },
  {
    id: 'inc-amenities',
    category: 'Hospitality',
    title: 'Additional Retreat Amenities',
    description:
      'Pre-departure guidance, arrival coordination notes, and any commemorative retreat items will be detailed inside the finalized booking packet.',
    statusNote: 'Placeholder — details forthcoming',
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-boards',
    title: 'Board Rack at Dusk',
    category: 'Coast & Surf',
    caption: 'Handcrafted wooden and matte ivory boards resting inside warm bamboo shade.',
    image: MEDIA_ASSETS.gallerySurfboards,
    imageAlt: 'Handcrafted wooden surfboards stacked on a weathered teak rack in Bali',
    span: 'standard',
  },
  {
    id: 'gal-waves',
    title: 'Morning Swell at Keramas',
    category: 'Coast & Surf',
    caption: 'Clean east-coast reef waves viewed right beside the pool terrace.',
    image: MEDIA_ASSETS.galleryOceanWaves,
    imageAlt: 'Poolside umbrellas overlooking rolling surf break at Keramas, Bali',
    span: 'standard',
  },
  {
    id: 'gal-sunset',
    title: 'Dusk Over the Indian Ocean',
    category: 'Resort Life',
    caption: 'Evening color settling over palms and water—where mat days soften into conversation.',
    image: MEDIA_ASSETS.gallerySunsetPool,
    imageAlt: 'Sunset sky reflected across an oceanfront infinity pool lined with palms',
    span: 'standard',
  },
  {
    id: 'gal-pavilion',
    title: 'Dawn on the Mats',
    category: 'On the Mat',
    caption: 'Early morning technique inside an open-air Balinese pavilion above the shoreline.',
    image: MEDIA_ASSETS.heroOceanfront,
    imageAlt: 'Jiu-Jitsu training inside an oceanfront Balinese pavilion at sunrise',
    span: 'standard',
  },
  {
    id: 'gal-dining',
    title: 'Oceanfront Dining Pavilion',
    category: 'Community',
    caption: 'Warm woven pendant lamps and handcrafted timber tables facing the afternoon tide.',
    image: MEDIA_ASSETS.sanctuaryOceanRestaurant,
    imageAlt: 'Open-air timber dining pavilion overlooking the turquoise ocean in Bali',
    span: 'standard',
  },
  {
    id: 'gal-garden',
    title: 'Quiet Garden Sanctuary',
    category: 'Garden',
    caption: 'Volcanic stepping stones leading into a shaded timber movement pavilion.',
    image: MEDIA_ASSETS.sanctuaryGardenPavilion,
    imageAlt: 'Shaded wooden movement pavilion surrounded by tropical ferns in Bali',
    span: 'standard',
  },
];
