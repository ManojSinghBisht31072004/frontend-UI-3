import type { ServiceItem } from '@/types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'exterior-detailing',
    index: '01.',
    title: 'Exterior Detailing',
    subtitle: "Restore Your Car's Shine",
    description:
      'A methodical hand wash using pH-neutral snow foam, deionized spot-free water, deep BMW wheel barrel cleaning, and a crisp hydrophobic sealant.',
    duration: '1.5 – 2 hrs',
    startingSamplePrice: 99,
    image: '/images/bmw-exterior-front.jpg',
    imageAlt: 'Freshly detailed gloss black BMW M4 Coupe showing twin kidney grille and mirror paint finish',
    highlights: [
      'pH-neutral snow foam pre-soak & grit-guarded wash',
      'Wheel faces, barrels & tire satin UV dressing',
      'Spot-free deionized rinse & streak-free glass',
    ],
    featured: true,
    recommendedPackageId: 'essential',
  },
  {
    id: 'interior-deep-cleaning',
    index: '02.',
    title: 'Interior Deep Cleaning',
    subtitle: 'Fresh & Healthy Interior',
    description:
      'Detailed cabin restoration targeting every stitch, vent, bolster, and carpet fiber—leaving BMW Merino and Vernasca leather supple, dry-touch, and factory-matte.',
    duration: '2 – 3.5 hrs',
    startingSamplePrice: 129,
    image: '/images/bmw-interior-cabin.jpg',
    imageAlt: 'Sunlit spotless BMW M4 interior with clean M Sport leather bucket seats and carbon fiber console',
    highlights: [
      'Dry-vapor steam sanitization across touchpoints',
      'Hot-water fabric & floor mat stain extraction',
      'pH-balanced leather cleansing & matte conditioning',
    ],
    recommendedPackageId: 'premium',
  },
  {
    id: 'full-detail',
    index: '03.',
    title: 'Full Car Detailing',
    subtitle: 'Complete Care Package',
    description:
      'Our signature bumper-to-bumper package pairing exterior decontamination and polymer sealant with a full interior steam and leather restoration.',
    duration: '3.5 – 5 hrs',
    startingSamplePrice: 149,
    image: '/images/bmw-full-detail.jpg',
    imageAlt: 'Freshly detailed metallic royal-blue BMW M3 sedan parked in a bright modern stone driveway',
    highlights: [
      'Complete exterior wash, clay bar & 6-month sealant',
      'Deep interior vacuum, steam clean & leather care',
      'Door jambs, trunk seal & exhaust tips finished',
    ],
    featured: true,
    recommendedPackageId: 'premium',
  },
  {
    id: 'paint-correction',
    index: '04.',
    title: 'Paint Correction',
    subtitle: 'Remove Imperfections',
    description:
      'Precision single- and two-stage machine polishing that removes wash swirls, light scratches, haze, and oxidation to restore deep factory clarity.',
    duration: '4 – 7 hrs',
    startingSamplePrice: 299,
    image: '/images/service-paint-correction.png',
    imageAlt: 'Split BMW black hood comparison showing swirl-marked paint before correction and mirror-gloss finish after polishing',
    highlights: [
      'Color-match LED swirl inspection on every panel',
      'Compound & jeweling polish tailored to clear coat',
      'Isopropyl wipe-down for true filler-free reflection',
    ],
    recommendedPackageId: 'ultimate',
  },
  {
    id: 'ceramic-coating',
    index: '05.',
    title: 'Ceramic Coating',
    subtitle: 'Long-Lasting Protection',
    description:
      'Pro-grade SiO2 ceramic protection bonded to polished clear coat, creating tight spherical water beading, intense gloss, and effortless washes.',
    duration: '5 – 8 hrs',
    startingSamplePrice: 449,
    image: '/images/service-ceramic.png',
    imageAlt: 'Macro photograph of crisp hydrophobic water droplets beading on ceramic-coated gloss black automotive paint',
    highlights: [
      'Includes gloss-enhancement prep machine polish',
      'Extreme water shedding & road-grime resistance',
      'UV clear-coat protection for years of gloss',
    ],
    recommendedPackageId: 'ultimate',
  },
  {
    id: 'maintenance-detailing',
    index: '06.',
    title: 'Maintenance Detailing',
    subtitle: 'Keep It Looking New',
    description:
      'Tailored for returning clients to keep ceramic-coated and freshly detailed BMW finishes immaculate on a bi-weekly or monthly driveway plan.',
    duration: '1 – 1.5 hrs',
    startingSamplePrice: 89,
    image: '/images/bmw-wheel-maintenance.jpg',
    imageAlt: 'Spotless BMW M forged bi-color alloy wheel and red M brake caliper freshly rinsed with water droplets',
    highlights: [
      'Gentle foam wash & ceramic SiO2 gloss topper',
      'Quick interior vacuum, dust sweep & glass polish',
      'Flexible recurring home or office scheduling',
    ],
    recommendedPackageId: 'essential',
  },
];
