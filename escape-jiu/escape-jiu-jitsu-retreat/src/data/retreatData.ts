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
    heroImage: MEDIA_ASSETS.sunsetInfinityPool,
    heroImageAlt: 'Sunset oceanfront infinity pool and palm-lined terrace overlooking the sea at Keramas, Bali',
    featured: true,
  },
];

export const experiencePillars: ExperiencePillar[] = [
  {
    id: 'train',
    number: '01',
    title: 'Train',
    subtitle: 'Technical Jiu-Jitsu with space to breathe',
    description:
      'Jiu-Jitsu sessions designed to develop technique, confidence, and connection. Morning workshops and relaxed positional rounds balance rigor with curiosity—welcoming dedicated practitioners alongside thoughtful travelers.',
    detailNote: 'Session frequency and training schedule remain provisional pending final program release.',
    image: MEDIA_ASSETS.jiuJitsuSession,
    imageAlt: 'Two Jiu-Jitsu practitioners in white and blue gis training in warm morning light',
    imagePosition: '64% 52%',
    imageScale: 'scale-[1.24]',
  },
  {
    id: 'recover',
    number: '02',
    title: 'Recover',
    subtitle: 'Unhurried rest beside the ocean',
    description:
      'Time to relax, recharge, and enjoy a balanced lifestyle. Between sessions, trade fluorescent mats for warm coastal breezes, quiet afternoons by the water, and restorative stillness.',
    detailNote: 'Specific wellness or spa inclusions are subject to final retreat arrangements.',
    image: MEDIA_ASSETS.luxurySuite,
    imageAlt: 'Calm minimalist suite with arched windows, warm plaster walls, and natural ocean light',
    imagePosition: 'center center',
  },
  {
    id: 'explore',
    number: '03',
    title: 'Explore',
    subtitle: 'Coastal rhythms and eastern Bali',
    description:
      'Experience Bali’s culture, landscapes, beaches, and local surroundings. From watching morning sets break along Keramas Beach to unhurried excursions across the island, each day invites genuine discovery.',
    detailNote: 'Curated local excursions will be announced alongside the confirmed itinerary.',
    image: MEDIA_ASSETS.heroOceanfront,
    imageAlt: 'Oceanfront terrace with umbrellas overlooking a rolling surf wave at Keramas, Bali',
    imagePosition: 'center center',
  },
  {
    id: 'connect',
    number: '04',
    title: 'Connect',
    subtitle: 'Shared meals and lasting community',
    description:
      'Build meaningful relationships with like-minded people from around the world. Great retreats linger long after the last roll—shaped through sunset conversations, shared meals, and genuine camaraderie.',
    detailNote: 'Planned community gatherings and group dinners are subject to final confirmation.',
    image: MEDIA_ASSETS.sunsetInfinityPool,
    imageAlt: 'Golden sunset sky reflected across a quiet coastal pool framed by palm trees',
    imagePosition: 'center center',
  },
];

export const packageOptions: PackageOption[] = [
  {
    id: 'essential',
    name: 'Essential Retreat',
    tierLabel: 'Tier 01 · Editable Placeholder',
    summary:
      'A focused entry option centered on core Jiu-Jitsu training, resort accommodation, and shared retreat gatherings.',
    pricePlaceholder: 'Pricing to be announced',
    priceNote: 'Placeholder — final rate & deposit structure not yet published',
    accommodationType: 'Accommodation category to be confirmed (shared or standard room placeholder)',
    availabilityLabel: 'Availability: Waitlist priority (unconfirmed)',
    image: MEDIA_ASSETS.heroOceanfront,
    imageAlt: 'Oceanfront view beside the pool deck and rolling waves in Keramas',
    imagePosition: 'center center',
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
    tierLabel: 'Tier 02 · Editable Placeholder',
    summary:
      'Designed for guests seeking elevated room comfort alongside the complete training, recovery, and coastal lifestyle program.',
    pricePlaceholder: 'Pricing to be announced',
    priceNote: 'Placeholder — final rate & deposit structure not yet published',
    accommodationType: 'Accommodation category to be confirmed (upgraded suite placeholder)',
    availabilityLabel: 'Availability: Waitlist priority (unconfirmed)',
    image: MEDIA_ASSETS.luxurySuite,
    imageAlt: 'Minimalist warm-toned suite interior with arched windows and ocean horizon',
    imagePosition: 'center center',
    highlights: [
      'Full access to scheduled Jiu-Jitsu training sessions (provisional)',
      'Upgraded accommodation option at Hotel Komune (subject to confirmation)',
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
    tierLabel: 'Tier 03 · Editable Placeholder',
    summary:
      'Our most expansive stay option for travelers wishing to pair private comfort with tailored hospitality and curated local experiences.',
    pricePlaceholder: 'Pricing to be announced',
    priceNote: 'Placeholder — final rate & deposit structure not yet published',
    accommodationType: 'Accommodation category to be confirmed (private villa or signature suite placeholder)',
    availabilityLabel: 'Availability: Limited allocation (unconfirmed)',
    image: MEDIA_ASSETS.sunsetInfinityPool,
    imageAlt: 'Twilight infinity pool overlooking the Indian Ocean lined with palm silhouettes',
    imagePosition: 'center center',
    highlights: [
      'Full access to scheduled Jiu-Jitsu training sessions (provisional)',
      'Signature private accommodation option (subject to confirmation)',
      'Additional private lifestyle or recovery sessions (TBC)',
      'Dedicated concierge coordination for travel arrival (planned)',
    ],
    inclusions: [
      'Provisional training program access',
      'Signature accommodation (TBC)',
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
    id: 'gal-wave',
    title: 'Morning Swell at Keramas',
    category: 'Coast & Surf',
    caption: 'Calm shade beside the ocean deck as clean east-coast surf rolls across the reef.',
    image: MEDIA_ASSETS.heroOceanfront,
    imageAlt: 'Poolside umbrellas overlooking a breaking ocean wave at Keramas, Bali',
    span: 'wide',
  },
  {
    id: 'gal-suite',
    title: 'Quiet Interior Light',
    category: 'Suite & Calm',
    caption: 'Warm natural plaster, arched framing, and ocean light designed for deep recovery between sessions.',
    image: MEDIA_ASSETS.luxurySuite,
    imageAlt: 'Serene neutral hotel suite with arched windows and soft natural daylight',
    span: 'standard',
  },
  {
    id: 'gal-roll',
    title: 'Technical Flow on the Mat',
    category: 'On the Mat',
    caption: 'Focused movement and respectful exchange—the quiet core of every Escape retreat.',
    image: MEDIA_ASSETS.jiuJitsuSession,
    imageAlt: 'Two Jiu-Jitsu practitioners exchanging grips during a warm sunlit training round',
    imagePosition: '64% 52%',
    imageScale: 'scale-[1.24]',
    span: 'standard',
  },
  {
    id: 'gal-sunset',
    title: 'Dusk Over the Indian Ocean',
    category: 'Resort Life',
    caption: 'Evening color settling over the infinity pool and palms—where training days turn into long conversations.',
    image: MEDIA_ASSETS.sunsetInfinityPool,
    imageAlt: 'Pastel sunset sky over oceanfront infinity pool and coconut palms in Bali',
    span: 'wide',
  },
];
