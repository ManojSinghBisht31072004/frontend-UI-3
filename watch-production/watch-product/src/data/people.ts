import type { PersonItem } from '@/types/content';

// All names, biographies, and credits below are editable placeholders until approved info is provided.
export const people: PersonItem[] = [
  {
    id: 'person-01',
    slug: 'marcus-cole-placeholder',
    name: 'Cinematographer Profile',
    role: 'Cinematographer',
    title: 'Director of Photography · Placeholder',
    location: 'Location Placeholder',
    portrait: '/images/portrait-cinematographer.png',
    portraitAlt: 'Sample portrait of a cinematographer standing beside a cinema camera rig',
    isPlaceholderContent: true,
    shortBio:
      'Replaceable director of photography profile featuring atmospheric camera lighting and anamorphic craft.',
    biography: [
      'This profile demonstrates the monograph-style People template designed for 4th Watch Productions. Replace the name, portrait, location, and bio with approved collaborator details.',
      'In a WordPress build, each person record links bidirectionally to associated Projects so filmography credits update automatically across the site.',
    ],
    selectedProjectSlugs: [
      'sample-harbor-light',
      'sample-silent-glass',
      'sample-velvet-hour',
      'sample-after-the-rain',
    ],
  },
  {
    id: 'person-02',
    slug: 'elena-hart-placeholder',
    name: 'Director Profile',
    role: 'Director',
    title: 'Narrative & Commercial Director · Placeholder',
    location: 'Location Placeholder',
    portrait: '/images/portrait-placeholder-1.svg',
    portraitAlt: 'Chiaroscuro editorial portrait placeholder slot 1',
    isPlaceholderContent: true,
    shortBio:
      'Replaceable director entry focusing on performance-led storytelling and restrained visual pacing.',
    biography: [
      'Structured to hold a concise biography, director representation contact, reel link, and curated project credits.',
    ],
    selectedProjectSlugs: [
      'sample-harbor-light',
      'sample-silent-glass',
      'sample-iron-and-linen',
    ],
  },
  {
    id: 'person-03',
    slug: 'claire-bennett-placeholder',
    name: 'Producer Profile',
    role: 'Producer',
    title: 'Executive Producer · Placeholder',
    location: 'Location Placeholder',
    portrait: '/images/portrait-placeholder-2.svg',
    portraitAlt: 'Chiaroscuro editorial portrait placeholder slot 2',
    isPlaceholderContent: true,
    shortBio:
      'Replaceable producer profile highlighting development oversight, scheduling, and creative assembly.',
    biography: [
      'Designed for executive producers and line producers coordinating independent narrative, commercial, and documentary slates.',
    ],
    selectedProjectSlugs: [
      'sample-harbor-light',
      'sample-silent-glass',
      'sample-northern-wire',
      'sample-iron-and-linen',
    ],
  },
  {
    id: 'person-04',
    slug: 'tomas-reyes-placeholder',
    name: 'Documentary Director',
    role: 'Director',
    title: 'Documentary & Music Director · Placeholder',
    location: 'Location Placeholder',
    portrait: '/images/portrait-placeholder-3.svg',
    portraitAlt: 'Chiaroscuro editorial portrait placeholder slot 3',
    isPlaceholderContent: true,
    shortBio:
      'Replaceable profile dedicated to observational non-fiction, live sessions, and location campaigns.',
    biography: [
      'Replace with an approved collaborator name, editorial portrait, and verified project associations.',
    ],
    selectedProjectSlugs: [
      'sample-northern-wire',
      'sample-velvet-hour',
      'sample-after-the-rain',
    ],
  },
  {
    id: 'person-05',
    slug: 'david-park-placeholder',
    name: 'Lead Editor Profile',
    role: 'Editor & Post',
    title: 'Senior Editor & Finishing · Placeholder',
    location: 'Location Placeholder',
    portrait: '/images/portrait-placeholder-4.svg',
    portraitAlt: 'Chiaroscuro editorial portrait placeholder slot 4',
    isPlaceholderContent: true,
    shortBio:
      'Replaceable post-production profile covering offline editing, rhythm, and finishing supervision.',
    biography: [
      'Supports post-production partners including editors, colorists, composers, and sound designers.',
    ],
    selectedProjectSlugs: [
      'sample-harbor-light',
      'sample-northern-wire',
      'sample-iron-and-linen',
    ],
  },
  {
    id: 'person-06',
    slug: 'sara-lindholm-placeholder',
    name: 'Featured Talent Profile',
    role: 'Featured Talent',
    title: 'Featured Collaborator · Placeholder',
    location: 'Location Placeholder',
    portrait: '/images/portrait-placeholder-5.svg',
    portraitAlt: 'Chiaroscuro editorial portrait placeholder slot 5',
    isPlaceholderContent: true,
    shortBio:
      'Replaceable slot for recurring on-screen talent, musicians, voices, or featured creative partners.',
    biography: [
      'Showcases how featured talent entries integrate cleanly alongside directors and crew inside the same reusable monograph layout.',
    ],
    selectedProjectSlugs: ['sample-velvet-hour', 'sample-after-the-rain'],
  },
];

export function getPersonBySlug(slug: string): PersonItem | undefined {
  return people.find((person) => person.slug === slug);
}
