import { FaqItem, FestivalHighlight } from '@/src/types/festival';

export const FESTIVAL_HIGHLIGHTS: FestivalHighlight[] = [
  {
    id: 'stages',
    kicker: '01',
    title: 'Four Distinct Stages',
    description:
      'From our 12,000-capacity riverfront Main Stage to the raw concrete canopy of the Underground Stage, every sound gets its own architecture.',
    image: '/images/hero-main-stage.jpg',
    accent: 'lime',
  },
  {
    id: 'artists',
    kicker: '02',
    title: 'International Lineup',
    description:
      'Electronic pioneers, breakout indie vocalists, and modular synth virtuosos traveling from London, Berlin, Tokyo, Melbourne, and beyond.',
    image: '/images/artist-luna-rae.jpg',
    accent: 'orange',
  },
  {
    id: 'food',
    kicker: '03',
    title: 'Food & Craft Drinks',
    description:
      'Twenty independent street-food stalls, plant-based late-night kitchens, local craft breweries, and zero-proof botanical bars.',
    image: '/images/festival-crowd-editorial.jpg',
    accent: 'purple',
  },
  {
    id: 'experience',
    kicker: '04',
    title: 'Built for the Night',
    description:
      'Kinetic lighting sculptures, shaded chill meadows, free chilled water points, and clear sightlines designed for stress-free moving between sets.',
    image: '/images/artist-neon-horizon.jpg',
    accent: 'sky',
  },
];

export const TRAVEL_OPTIONS = [
  {
    id: 'shuttle',
    title: 'Festival Shuttle Bus',
    meta: 'Every 15 min · Included with VIP',
    details:
      'Direct return shuttles run continuously from Central Rail Station (North Plaza) to Gate A at Riverside Fields between 11:00 AM and 1:30 AM daily.',
  },
  {
    id: 'train',
    title: 'Regional Rail & Walk',
    meta: '12 min scenic walk',
    details:
      'Alight at Meadowbank Station (fictional sample stop). Follow the illuminated green river path directly to the main ticket scan plaza.',
  },
  {
    id: 'cycle',
    title: 'Secure Bike Park',
    meta: 'Free · 800 racks',
    details:
      'Staffed bicycle parking sits immediately outside Gate B with complimentary basic pump and lock check-in.',
  },
  {
    id: 'stay',
    title: 'Accommodation Partners',
    meta: 'Hotels & River Camp',
    details:
      'Sample boutique hotel blocks and eco-glamping bell tents are located within a 10-minute shuttle loop of the festival perimeter.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-my-night',
    category: 'Schedule',
    question: 'Do I need an account to save artists in My Night?',
    answer:
      'No registration or login is required. My Night saves your selected performances directly in your browser using localStorage so it stays available on this device—even when mobile signal drops inside the crowd.',
  },
  {
    id: 'faq-sync',
    category: 'Schedule',
    question: 'Will my My Night schedule sync to another phone or laptop?',
    answer:
      'No. Because this prototype stores your plan locally on your device without a backend account, switching devices or clearing browser storage will start a fresh schedule.',
  },
  {
    id: 'faq-tickets',
    category: 'Tickets',
    question: 'Are these real festival tickets I can purchase?',
    answer:
      'No. AFTERGLOW FESTIVAL is a fictional website prototype. Ticket availability (840 / 1,200 sold), pricing, and checkout screens are sample demonstrations designed to preview how a WooCommerce store integrates.',
  },
  {
    id: 'faq-reentry',
    category: 'Venue',
    question: 'Can I leave the venue and come back later the same day?',
    answer:
      'Weekend and VIP pass holders can re-enter once per day until 7:00 PM using a valid wristband scan at Gate A.',
  },
  {
    id: 'faq-water',
    category: 'Venue',
    question: 'Can I bring a reusable water bottle?',
    answer:
      'Yes! Empty non-glass reusable bottles up to 750ml are welcome. Free chilled refill stations are positioned beside every stage bar and the Food Village.',
  },
  {
    id: 'faq-safety',
    category: 'Safety',
    question: 'Where are First Aid and quiet welfare tents located?',
    answer:
      'The Medical Hub and Welfare Lounge are clearly signposted between the Main Stage meadow and the entrance plaza, staffed 24/7 during festival hours.',
  },
];
