import { ProjectItem } from '@/types';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'modern-kitchen-renovation',
    slug: 'modern-kitchen-renovation',
    title: 'Modern Kitchen Renovation',
    category: 'Kitchen Renovation',
    location: 'St. Catharines, ON',
    image: '/images/project-kitchen.jpg',
    imageAlt: 'Sample portfolio modern kitchen renovation with walnut island and charcoal cabinetry',
    isSample: true,
    summary:
      'Sample portfolio showcase illustrating an open-plan kitchen remodel with matte charcoal cabinetry, walnut island, and brass range hood.',
    scope: [
      'Removed dividing partition to create a sunlit open dining sightline',
      'Installed custom walnut waterfall island with quartz-veined stone',
      'Added glass-front display cabinets and brushed brass hood trim',
      'Integrated recessed LED ceiling fixtures and ribbed glass pendants',
    ],
    highlights: [
      { label: 'Portfolio Status', value: 'Sample Content' },
      { label: 'Service Area', value: 'St. Catharines, ON' },
      { label: 'Primary Category', value: 'Kitchen Remodel' },
      { label: 'Reference Scope', value: 'Full Gut & Millwork' },
    ],
    narrative:
      'Presented as sample portfolio photography demonstrating Solid Base Renovation’s architectural direction. Verified project details and before/after documentation can replace this entry once supplied by the business owner.',
  },
  {
    id: 'luxury-bathroom-remodel',
    slug: 'luxury-bathroom-remodel',
    title: 'Luxury Bathroom Remodel',
    category: 'Bathroom Renovation',
    location: 'Niagara Region, ON',
    image: '/images/project-bathroom.jpg',
    imageAlt: 'Sample portfolio luxury bathroom remodel with floating oak double vanity and glass shower',
    isSample: true,
    summary:
      'Sample portfolio showcase featuring a calm limestone-tiled primary bath with floating white oak double vanity and frameless glass shower.',
    scope: [
      'Installed curbless frameless glass enclosure with brushed brass rain shower',
      'Built custom floating white oak double vanity with marble-look slab top',
      'Finished floors and walls in warm honed limestone-effect porcelain',
      'Added wall-mounted sconces and recessed oak-framed mirrors',
    ],
    highlights: [
      { label: 'Portfolio Status', value: 'Sample Content' },
      { label: 'Service Area', value: 'Niagara Region, ON' },
      { label: 'Primary Category', value: 'Bathroom Remodel' },
      { label: 'Reference Scope', value: 'Primary Ensuite' },
    ],
    narrative:
      'Presented as sample portfolio photography representing our spa-grade bathroom finishing standards. Replace with verified Niagara client case study details when ready.',
  },
  {
    id: 'finished-basement',
    slug: 'finished-basement',
    title: 'Finished Basement',
    category: 'Basement Finishing',
    location: 'St. Catharines, ON',
    image: '/images/service-basement.png',
    imageAlt: 'Sample portfolio finished basement lounge with timber ceiling beams and fireplace',
    isSample: true,
    summary:
      'Sample portfolio showcase highlighting a warm lower-level living room with built-in white oak bookcases, linear brass lighting, and hearth.',
    scope: [
      'Framed and insulated perimeter walls with thermal subfloor system',
      'Crafted custom oak fireplace surround and flanking media cabinetry',
      'Installed decorative timber ceiling beams and warm architectural sconces',
      'Laid low-profile neutral broadloom over cushioned acoustic underlay',
    ],
    highlights: [
      { label: 'Portfolio Status', value: 'Sample Content' },
      { label: 'Service Area', value: 'St. Catharines, ON' },
      { label: 'Primary Category', value: 'Basement Finishing' },
      { label: 'Reference Scope', value: 'Lower-Level Suite' },
    ],
    narrative:
      'Presented as sample portfolio photography illustrating how lower levels can achieve main-floor warmth and craftsmanship.',
  },
  {
    id: 'oak-main-floor-hardwood',
    slug: 'oak-main-floor-hardwood',
    title: 'Wide-Plank Oak Flooring',
    category: 'Flooring Installation',
    location: 'Niagara-on-the-Lake, ON',
    image: '/images/service-flooring.jpg',
    imageAlt: 'Sample portfolio wide-plank European white oak flooring in sunlit room',
    isSample: true,
    summary:
      'Sample portfolio showcase demonstrating continuous wide-plank European white oak flooring across an open-concept main living room.',
    scope: [
      'Removed dated carpeting and leveled structural subfloor seams',
      'Installed 7.5-inch matte-finish European white oak planks throughout',
      'Upgraded tall heritage-profile baseboards and window trim',
      'Matched flush wood floor registers for uninterrupted lines',
    ],
    highlights: [
      { label: 'Portfolio Status', value: 'Sample Content' },
      { label: 'Service Area', value: 'Niagara-on-the-Lake, ON' },
      { label: 'Primary Category', value: 'Flooring Installation' },
      { label: 'Reference Scope', value: 'Main Floor Upgrade' },
    ],
    narrative:
      'Presented as sample portfolio photography highlighting precision flooring installation and trim carpentry.',
  },
  {
    id: 'cedar-pergola-deck',
    slug: 'cedar-pergola-deck',
    title: 'Cedar Pergola & Composite Deck',
    category: 'Decks & Outdoor Living',
    location: 'Welland, ON',
    image: '/images/service-decks.jpg',
    imageAlt: 'Sample portfolio custom composite deck and cedar pergola in backyard setting',
    isSample: true,
    summary:
      'Sample portfolio showcase of an elevated composite backyard deck anchored by a custom cedar timber pergola and stone patio steps.',
    scope: [
      'Poured frost-depth concrete footings for deck and pergola posts',
      'Built low-maintenance grey composite decking with cedar trim rails',
      'Framed custom Western Red Cedar shade pergola above seating lounge',
      'Connected deck stairs to natural flagstone lower patio landing',
    ],
    highlights: [
      { label: 'Portfolio Status', value: 'Sample Content' },
      { label: 'Service Area', value: 'Welland, ON' },
      { label: 'Primary Category', value: 'Outdoor Living' },
      { label: 'Reference Scope', value: 'Deck & Pergola' },
    ],
    narrative:
      'Presented as sample portfolio photography illustrating outdoor living structures built for Niagara seasons.',
  },
  {
    id: 'charcoal-stone-exterior',
    slug: 'charcoal-stone-exterior',
    title: 'Modern Exterior Facade',
    category: 'Exterior Renovation',
    location: 'Grimsby, ON',
    image: '/images/service-exterior.jpg',
    imageAlt: 'Sample portfolio renovated modern home exterior with charcoal siding and stone masonry',
    isSample: true,
    summary:
      'Sample portfolio showcase of a full two-story exterior transformation blending charcoal board-and-batten siding with natural stone.',
    scope: [
      'Replaced aged siding with charcoal vertical board-and-batten cladding',
      'Clad center entry tower and garden retaining wall in natural limestone',
      'Installed black-framed windows and solid walnut architectural front door',
      'Laid crisp interlock stone front walkway and perimeter lighting',
    ],
    highlights: [
      { label: 'Portfolio Status', value: 'Sample Content' },
      { label: 'Service Area', value: 'Grimsby, ON' },
      { label: 'Primary Category', value: 'Exterior Renovation' },
      { label: 'Reference Scope', value: 'Full Curb Appeal' },
    ],
    narrative:
      'Presented as sample portfolio photography representing our architectural exterior remodeling capabilities.',
  },
];
