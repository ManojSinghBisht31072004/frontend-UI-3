import type { ProjectItem } from '@/types/content';

// Placeholder portfolio records structured for easy WordPress Custom Post Type migration.
export const projects: ProjectItem[] = [
  {
    id: 'proj-01',
    slug: 'sample-harbor-light',
    title: 'Harbor Light',
    category: 'Film & Television',
    year: '2026',
    runtime: '18 min (Sample)',
    format: '2.39:1 Anamorphic · Digital Cinema',
    featured: true,
    isPlaceholderContent: true,
    summary:
      'Atmospheric coastal narrative study examining quiet resilience at dusk. Placeholder project entry for portfolio review.',
    introduction:
      'A replaceable featured case study demonstrating how long-form narrative or television productions are framed across hero media, story notes, stills, and credits.',
    description: [
      'Conceived as a visual template for flagship film and television entries, this layout balances generous editorial typography with wide-format frames. Each paragraph maps directly to a manageable WordPress editor block.',
      'Replace the title, synopsis, runtime, format metadata, video URL, and production stills through your CMS once final approved credits are supplied by 4th Watch Productions.',
    ],
    heroImage: '/images/project-harbor-light.jpg',
    heroAlt: 'Lone figure standing at the end of a weathered wooden pier at twilight for Harbor Light',
    videoUrl: '',
    videoNote: 'Configurable Vimeo, YouTube, or direct MP4 URL slot',
    gallery: [
      {
        id: 'hl-1',
        src: '/images/project-harbor-light.jpg',
        alt: 'Coastal dusk wide shot on wooden pier',
        caption: 'Wide horizon still — replaceable hero frame',
        aspect: 'wide',
      },
      {
        id: 'hl-2',
        src: '/images/intro-studio-still.jpg',
        alt: 'Behind-the-scenes camera dolly and lighting flag setup',
        caption: 'Soundstage prep and diffusion frame',
        aspect: 'portrait',
      },
      {
        id: 'hl-3',
        src: '/images/about-production-room.jpg',
        alt: 'Evening screening room review of Harbor Light dailies',
        caption: 'Screening room color review study',
        aspect: 'standard',
      },
    ],
    credits: [
      { role: 'Director', name: 'Placeholder Director', personSlug: 'elena-hart-placeholder' },
      { role: 'Director of Photography', name: 'Placeholder Cinematographer', personSlug: 'marcus-cole-placeholder' },
      { role: 'Producer', name: 'Placeholder Producer', personSlug: 'claire-bennett-placeholder' },
      { role: 'Editor', name: 'Placeholder Editor', personSlug: 'david-park-placeholder' },
      { role: 'Production Company', name: '4th Watch Productions (Template Credit)' },
    ],
    relatedSlugs: ['sample-northern-wire', 'sample-silent-glass'],
  },
  {
    id: 'proj-02',
    slug: 'sample-silent-glass',
    title: 'Silent Glass',
    category: 'Commercial',
    year: '2025',
    runtime: '01:30 (Sample)',
    format: '16:9 · Large Format',
    featured: true,
    isPlaceholderContent: true,
    summary:
      'Minimal architectural commercial concept built on stark sunlight, stone geometry, and restrained sound design.',
    introduction:
      'A replaceable commercial campaign template suited for luxury, design, automotive, or architectural film work.',
    description: [
      'Commercial productions often demand immediate visual clarity with concise supporting copy. This page balances crisp technical format notes with an editorial sequence of campaign frames.',
      'In WordPress, campaign spots can store multiple aspect-ratio deliverables, agency credits, and direct client reel links in structured ACF fields.',
    ],
    heroImage: '/images/project-silent-glass.jpg',
    heroAlt: 'Brutalist concrete interior pierced by golden sunlight and dark glass monolith for Silent Glass',
    videoUrl: '',
    videoNote: 'Configurable commercial spot video URL slot',
    gallery: [
      {
        id: 'sg-1',
        src: '/images/project-silent-glass.jpg',
        alt: 'Architectural sunbeam frame inside concrete pavilion',
        caption: 'Primary architectural frame — replaceable commercial still',
        aspect: 'wide',
      },
      {
        id: 'sg-2',
        src: '/images/intro-studio-still.jpg',
        alt: 'Daylight studio dolly camera and overhead silk rig',
        caption: 'Camera rig and overhead diffusion setup',
        aspect: 'portrait',
      },
    ],
    credits: [
      { role: 'Director', name: 'Placeholder Director', personSlug: 'elena-hart-placeholder' },
      { role: 'Producer', name: 'Placeholder Producer', personSlug: 'claire-bennett-placeholder' },
      { role: 'Cinematography', name: 'Placeholder Cinematographer', personSlug: 'marcus-cole-placeholder' },
      { role: 'Sound Design', name: 'Placeholder Sound Partner' },
    ],
    relatedSlugs: ['sample-iron-and-linen', 'sample-harbor-light'],
  },
  {
    id: 'proj-03',
    slug: 'sample-northern-wire',
    title: 'Northern Wire',
    category: 'Documentary',
    year: '2025',
    runtime: '24 min (Sample)',
    format: '16:9 · Natural Light Documentary',
    featured: true,
    isPlaceholderContent: true,
    summary:
      'Observational short documentary template centered on landscape, craft, and intimate human testimony.',
    introduction:
      'Demonstrates the documentary layout pattern with vertical portrait-weighted imagery and quiet narrative cadence.',
    description: [
      'Non-fiction projects benefit from spacious reading columns and room for director notes, subject context, and festival or screening metadata once supplied.',
      'Replace placeholder copy with approved synopsis, filming locations, and contributor credits inside the WordPress Projects editor.',
    ],
    heroImage: '/images/project-northern-wire.jpg',
    heroAlt: 'Misty highland ridge with utility tower at dawn for Northern Wire',
    videoUrl: '',
    videoNote: 'Configurable documentary trailer URL slot',
    gallery: [
      {
        id: 'nw-1',
        src: '/images/project-northern-wire.jpg',
        alt: 'Layered highland fog documentary frame',
        caption: 'Highland exterior frame — replaceable documentary still',
        aspect: 'portrait',
      },
      {
        id: 'nw-2',
        src: '/images/about-production-room.jpg',
        alt: 'Dark timber screening room projection study',
        caption: 'Edit and color review room',
        aspect: 'wide',
      },
    ],
    credits: [
      { role: 'Director', name: 'Placeholder Director', personSlug: 'tomas-reyes-placeholder' },
      { role: 'Producer', name: 'Placeholder Producer', personSlug: 'claire-bennett-placeholder' },
      { role: 'Editor', name: 'Placeholder Editor', personSlug: 'david-park-placeholder' },
    ],
    relatedSlugs: ['sample-harbor-light', 'sample-velvet-hour'],
  },
  {
    id: 'proj-04',
    slug: 'sample-velvet-hour',
    title: 'Velvet Hour',
    category: 'Music & Entertainment',
    year: '2025',
    runtime: '04:12 (Sample)',
    format: '1.85:1 · Live Session Film',
    featured: false,
    isPlaceholderContent: true,
    summary:
      'Tungsten-lit performance film study designed for live sessions, artist portraits, and music visuals.',
    introduction:
      'A replaceable entertainment entry illustrating high-contrast stage lighting paired with minimal editorial notes.',
    description: [
      'Built to accommodate music videos, live performance films, and behind-the-record documentaries with configurable embed URLs for Vimeo or YouTube.',
    ],
    heroImage: '/images/project-velvet-hour.jpg',
    heroAlt: 'Vintage theater stage bathed in tungsten spotlight beams for Velvet Hour',
    videoUrl: '',
    videoNote: 'Configurable performance film URL slot',
    gallery: [
      {
        id: 'vh-1',
        src: '/images/project-velvet-hour.jpg',
        alt: 'Live session stage spotlight frame',
        caption: 'Stage lighting frame — replaceable performance still',
        aspect: 'wide',
      },
    ],
    credits: [
      { role: 'Director', name: 'Placeholder Director', personSlug: 'tomas-reyes-placeholder' },
      { role: 'Cinematographer', name: 'Placeholder Cinematographer', personSlug: 'marcus-cole-placeholder' },
      { role: 'Featured Talent', name: 'Placeholder Artist', personSlug: 'sara-lindholm-placeholder' },
    ],
    relatedSlugs: ['sample-after-the-rain', 'sample-silent-glass'],
  },
  {
    id: 'proj-05',
    slug: 'sample-iron-and-linen',
    title: 'Iron & Linen',
    category: 'Branded Content',
    year: '2024',
    runtime: '03:45 (Sample)',
    format: '16:9 · Brand Monograph',
    featured: false,
    isPlaceholderContent: true,
    summary:
      'Tactile portrait of craft, drapery, and warm workshop light designed for heritage branded storytelling.',
    introduction:
      'A replaceable branded content template showcasing textural imagery and restrained editorial pacing.',
    description: [
      'Structured for partner films that favor atmosphere, craft detail, and authentic documentary observation over conventional advertising.',
    ],
    heroImage: '/images/project-iron-and-linen.svg',
    heroAlt: 'Sculptural warm drapery chiaroscuro placeholder still for Iron and Linen',
    videoUrl: '',
    videoNote: 'Configurable brand film URL slot',
    gallery: [
      {
        id: 'il-1',
        src: '/images/project-iron-and-linen.svg',
        alt: 'Atelier chiaroscuro texture placeholder',
        caption: 'Texture and light study — replaceable brand still',
        aspect: 'wide',
      },
    ],
    credits: [
      { role: 'Director', name: 'Placeholder Director', personSlug: 'elena-hart-placeholder' },
      { role: 'Producer', name: 'Placeholder Producer', personSlug: 'claire-bennett-placeholder' },
      { role: 'Editor', name: 'Placeholder Editor', personSlug: 'david-park-placeholder' },
    ],
    relatedSlugs: ['sample-silent-glass', 'sample-after-the-rain'],
  },
  {
    id: 'proj-06',
    slug: 'sample-after-the-rain',
    title: 'After the Rain',
    category: 'Creative Campaigns',
    year: '2024',
    runtime: '02:05 (Sample)',
    format: '2.00:1 · Campaign Anthology',
    featured: false,
    isPlaceholderContent: true,
    summary:
      'Nocturnal urban atmosphere study featuring rain reflections, sodium streetlamps, and quiet movement.',
    introduction:
      'A replaceable creative campaign placeholder illustrating nocturnal color grading and multi-channel deliverables.',
    description: [
      'Designed as an anthology campaign template allowing stills, teasers, and director cutdowns to live cohesively under one project slug.',
    ],
    heroImage: '/images/project-after-the-rain.svg',
    heroAlt: 'Rain-slicked nocturnal street reflection placeholder still for After the Rain',
    videoUrl: '',
    videoNote: 'Configurable campaign video URL slot',
    gallery: [
      {
        id: 'ar-1',
        src: '/images/project-after-the-rain.svg',
        alt: 'Nocturnal street reflection placeholder',
        caption: 'Night exterior frame — replaceable campaign still',
        aspect: 'wide',
      },
    ],
    credits: [
      { role: 'Director', name: 'Placeholder Director', personSlug: 'tomas-reyes-placeholder' },
      { role: 'Featured Talent', name: 'Placeholder Performer', personSlug: 'sara-lindholm-placeholder' },
      { role: 'Cinematographer', name: 'Placeholder Cinematographer', personSlug: 'marcus-cole-placeholder' },
    ],
    relatedSlugs: ['sample-velvet-hour', 'sample-harbor-light'],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getRelatedProjects(project: ProjectItem): ProjectItem[] {
  return project.relatedSlugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((item): item is ProjectItem => Boolean(item));
}
