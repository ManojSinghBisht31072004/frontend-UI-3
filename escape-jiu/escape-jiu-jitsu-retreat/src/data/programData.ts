import type { FaqItem, HostProfile, ItineraryDay } from '@/src/types/retreat';

export const itineraryDays: ItineraryDay[] = [
  {
    day: 1,
    label: 'Day 01',
    title: 'Arrival & Welcome',
    focus: 'Settle in along the coast',
    summary:
      'Unhurried arrivals into Keramas, time to unwind after international travel, and an evening welcome gathering to meet hosts and fellow guests.',
    items: [
      {
        time: '14:00',
        activity: 'Check-In & Coastal Unwind',
        description: 'Arrive at Hotel Komune, settle into your room, and take in the ocean air.',
        pillar: 'Arrival',
      },
      {
        time: '17:30',
        activity: 'Welcome Gathering at Sunset',
        description: 'Informal introductions, orientation to the week, and light refreshments by the water.',
        pillar: 'Connect',
      },
      {
        time: '19:30',
        activity: 'Opening Community Dinner (Provisional)',
        description: 'A relaxed shared table to mark the start of the retreat.',
        pillar: 'Connect',
      },
    ],
  },
  {
    day: 2,
    label: 'Day 02',
    title: 'Foundations & Ocean Time',
    focus: 'Opening technique & recovery',
    summary:
      'Begin the week with a crisp morning Jiu-Jitsu session followed by an unhurried afternoon to recharge beside the sea.',
    items: [
      {
        time: '08:00',
        activity: 'Morning Jiu-Jitsu Session',
        description: 'Conceptual warm-up, technical drilling, and controlled positional rounds.',
        pillar: 'Train',
      },
      {
        time: '10:30',
        activity: 'Leisurely Breakfast & Free Time',
        description: 'Space to hydrate, swim, read, or watch the morning surf.',
        pillar: 'Recover',
      },
      {
        time: '16:30',
        activity: 'Optional Light Flow or Mobility',
        description: 'Gentle movement session focused on longevity and joint recovery.',
        pillar: 'Recover',
      },
    ],
  },
  {
    day: 3,
    label: 'Day 03',
    title: 'Technique & Island Discovery',
    focus: 'Training paired with local culture',
    summary:
      'Focused technical work in the morning gives way to an optional curated outing to experience eastern Bali beyond the resort.',
    items: [
      {
        time: '08:00',
        activity: 'Technical Workshop & Rounds',
        description: 'Deep dive into connected sequences with guided Q&A.',
        pillar: 'Train',
      },
      {
        time: '13:00',
        activity: 'Local Cultural Excursion (TBC)',
        description: 'Optional afternoon exploring nearby coastal scenery and Balinese heritage.',
        pillar: 'Explore',
      },
      {
        time: '19:00',
        activity: 'Free Evening',
        description: 'Dine at your own pace or unwind beneath the palms.',
        pillar: 'Recover',
      },
    ],
  },
  {
    day: 4,
    label: 'Day 04',
    title: 'Mid-Week Reset & Stillness',
    focus: 'Recovery, ocean, and balance',
    summary:
      'A lighter rhythm designed to let your body absorb the week’s training while savoring the slow pace of coastal Bali.',
    items: [
      {
        time: '09:00',
        activity: 'Slow Morning & Open Ocean Air',
        description: 'No early alarm—sleep in, journal, or enjoy a quiet walk along the beach.',
        pillar: 'Recover',
      },
      {
        time: '14:30',
        activity: 'Optional Restorative Recovery Block',
        description: 'Dedicated recovery time; specific spa or contrast options to be confirmed.',
        pillar: 'Recover',
      },
      {
        time: '17:30',
        activity: 'Sunset Conversation & Casual Drinks',
        description: 'Unstructured community time watching evening light cross the shoreline.',
        pillar: 'Connect',
      },
    ],
  },
  {
    day: 5,
    label: 'Day 05',
    title: 'Flow, Open Mat & Shared Table',
    focus: 'Community exchange on & off the mat',
    summary:
      'Bring together guests and instructors for relaxed technical sharing, coastal exploration, and a memorable group dinner.',
    items: [
      {
        time: '08:00',
        activity: 'Morning Jiu-Jitsu & Open Mat',
        description: 'Collaborative rounds, position troubleshooting, and light sparring.',
        pillar: 'Train',
      },
      {
        time: '12:00',
        activity: 'Afternoon Surf Culture & Free Time',
        description: 'Spend the afternoon enjoying Keramas Beach or lounging poolside.',
        pillar: 'Explore',
      },
      {
        time: '19:00',
        activity: 'Community Dinner Experience (Provisional)',
        description: 'An evening celebrating shared miles, mat hours, and new friendships.',
        pillar: 'Connect',
      },
    ],
  },
  {
    day: 6,
    label: 'Day 06',
    title: 'Closing Session & Evening Toast',
    focus: 'Refining takeaways & celebration',
    summary:
      'Final technical reflections on the mat, an unhurried last afternoon in Bali, and a warm closing evening together.',
    items: [
      {
        time: '08:30',
        activity: 'Closing Jiu-Jitsu Session',
        description: 'Integration workshop reviewing key themes from the week and final rolls.',
        pillar: 'Train',
      },
      {
        time: '13:30',
        activity: 'Final Free Afternoon',
        description: 'Last swims, quiet reflection, and packing at an easy rhythm.',
        pillar: 'Recover',
      },
      {
        time: '18:30',
        activity: 'Closing Sunset Experience (Provisional)',
        description: 'A quiet farewell toast overlooking the water to close the inaugural edition.',
        pillar: 'Connect',
      },
    ],
  },
  {
    day: 7,
    label: 'Day 07',
    title: 'Departure',
    focus: 'Homeward bound',
    summary:
      'Slow final morning before check-out and onward travel across Bali or back home.',
    items: [
      {
        time: '08:30',
        activity: 'Morning Coffee & Farewells',
        description: 'Unhurried goodbyes with new training partners from around the world.',
        pillar: 'Connect',
      },
      {
        time: '11:00',
        activity: 'Check-Out & Onward Travel',
        description: 'Scheduled check-out timing subject to final Hotel Komune confirmation.',
        pillar: 'Departure',
      },
    ],
  },
];

export const hostProfiles: HostProfile[] = [
  {
    id: 'host-lead-instructor',
    monogram: 'LI',
    name: 'Lead Instructor — Name Forthcoming',
    role: 'Head Jiu-Jitsu Instructor',
    statusLabel: 'Placeholder Profile · Pending Announcement',
    bio: 'Biographical profile reserved for the lead instructor of the inaugural Bali retreat. Verified credentials, competition lineage, and teaching history will be published prior to general booking.',
    background: 'Jiu-Jitsu lineage and rank details to be confirmed and inserted here.',
    philosophy: 'Teaching philosophy placeholder — focused on thoughtful fundamentals, calm problem-solving, and approachable training culture.',
    experience: 'Years of coaching and international seminar experience to be listed once confirmed.',
  },
  {
    id: 'host-guest-coach',
    monogram: 'GC',
    name: 'Guest Coach — Name Forthcoming',
    role: 'Technical Workshop Instructor',
    statusLabel: 'Placeholder Profile · Pending Announcement',
    bio: 'Reserved profile for an additional retreat coach supporting technical breakdowns, positional sparring, and individualized feedback throughout the week.',
    background: 'Verified academy background and discipline specialties to be confirmed.',
    philosophy: 'Teaching philosophy placeholder — emphasizing longevity, adaptability, and welcoming practitioners of varied backgrounds.',
    experience: 'Retreat and coaching credentials to be updated prior to public release.',
  },
  {
    id: 'host-experience-director',
    monogram: 'RH',
    name: 'Retreat Host — Name Forthcoming',
    role: 'Hospitality & Community Host',
    statusLabel: 'Placeholder Profile · Pending Announcement',
    bio: 'Reserved profile for the dedicated on-ground retreat host overseeing guest hospitality, daily rhythm, local excursions, and seamless community connection.',
    background: 'Hospitality, travel curation, and wellness coordination background to be inserted here.',
    philosophy: 'Focused on unhurried pacing, warm details, and creating an atmosphere where solo travelers and pairs immediately feel at home.',
    experience: 'International hosting and event experience to be confirmed.',
  },
];

export const faqItems: FaqItem[] = [
  {
    id: 'faq-who',
    category: 'General',
    question: 'Who can attend?',
    answer:
      'Escape retreats are envisioned for adults who appreciate thoughtful Jiu-Jitsu training, international travel, coastal rest, and respectful community. Final minimum age requirements and group size limits will be confirmed when bookings officially open.',
    isProvisional: true,
  },
  {
    id: 'faq-experience',
    category: 'Training',
    question: 'Do I need Jiu-Jitsu experience?',
    answer:
      'Our programming is designed to be welcoming while keeping instruction deeply rewarding for regular practitioners. Specific recommendations regarding beginner participation and gi / no-gi formats will be finalized with our confirmed coaching team.',
    isProvisional: true,
  },
  {
    id: 'faq-included',
    category: 'General',
    question: 'What is included in the retreat?',
    answer:
      'Packages are planned to combine Jiu-Jitsu training sessions, accommodation at Hotel Komune, selected community gatherings, and lifestyle experiences. Because final contract details are still being confirmed, exact inclusions per package tier remain provisional and will be listed before deposits open.',
    isProvisional: true,
  },
  {
    id: 'faq-where',
    category: 'Travel & Booking',
    question: 'Where will the retreat take place?',
    answer:
      'Our inaugural retreat will take place at Hotel Komune in Keramas, Bali, Indonesia—located along Bali’s eastern coastline.',
    isProvisional: false,
  },
  {
    id: 'faq-when',
    category: 'Travel & Booking',
    question: 'When is the Bali retreat?',
    answer:
      'The inaugural Bali edition is planned for November 2027. Exact arrival and departure dates will be announced first to waitlist members prior to public booking.',
    isProvisional: true,
  },
  {
    id: 'faq-reserve',
    category: 'Travel & Booking',
    question: 'How do I reserve my place?',
    answer:
      'Booking and payment collection are structured to run through WeTravel once official trip pages are published. In the meantime, joining the waitlist registers your early interest (in this preview, form submissions are handled locally only) so you can be prepared when live booking opens.',
    isProvisional: true,
  },
  {
    id: 'faq-payment',
    category: 'Travel & Booking',
    question: 'What payment options are available?',
    answer:
      'Placeholder information: Payment plans, deposit amounts, accepted currencies, and cancellation terms will be managed through WeTravel and published in full prior to launch.',
    isProvisional: true,
  },
  {
    id: 'faq-bring',
    category: 'Training',
    question: 'What should I bring?',
    answer:
      'A finalized packing checklist will be shared with confirmed guests ahead of departure. Expect lightweight tropical resort clothing, swimwear, sun protection, and Jiu-Jitsu training attire matching the confirmed gi / no-gi format.',
    isProvisional: true,
  },
  {
    id: 'faq-partners',
    category: 'General',
    question: 'Can non-training partners attend?',
    answer:
      'We intend to accommodate non-training partners who want to share the stay, ocean, culture, and community gatherings. Final partner package pricing and availability will be confirmed alongside the full retreat release.',
    isProvisional: true,
  },
];
