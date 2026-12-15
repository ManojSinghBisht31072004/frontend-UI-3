import type { TransformationItem } from '@/types';

export const TRANSFORMATIONS_DATA: TransformationItem[] = [
  {
    id: 'swirl-correction',
    title: 'Swirl Mark & Clear-Coat Clarity Restoration',
    category: 'Paint Correction',
    vehicleLabel: 'BMW Sapphire Black · 50/50 Hood Test Panel',
    summary:
      'Automated tunnel washes leave micro-marring that scatters light and dulls black BMW clear coat. Two-stage machine polishing levels defects to restore deep, mirror-black reflection.',
    mode: 'interactive-split',
    beforeImage: '/images/service-paint-correction.png',
    afterImage: '/images/service-paint-correction.png',
    beforeLabel: 'Before · Wash Swirls',
    afterLabel: 'After · Mirror Gloss',
    metrics: [
      { label: 'Process', value: 'Two-Stage Machine Polish' },
      { label: 'Lighting Check', value: 'Color-Match Inspection LED' },
      { label: 'Finish', value: 'Filler-Free Clarity' },
    ],
  },
  {
    id: 'ceramic-protection',
    title: 'Hydrophobic Ceramic Coating & Water Behavior',
    category: 'Ceramic Coating',
    vehicleLabel: 'BMW Clear Coat · SiO2 Hydrophobic Shield',
    summary:
      'Once paint is decontaminated and polished, ceramic coating forms a tight molecular barrier. Rainwater beads cleanly and rolls off with road dust, keeping your BMW cleaner longer.',
    mode: 'editorial-pair',
    beforeImage: '/images/bmw-exterior-front.jpg',
    afterImage: '/images/service-ceramic.png',
    beforeLabel: 'Stage 1 · Decontamination Prep',
    afterLabel: 'Stage 2 · Ceramic Water Beading',
    metrics: [
      { label: 'Surface Tension', value: 'Tight Spherical Beading' },
      { label: 'UV Defense', value: 'Clear-Coat Oxidation Shield' },
      { label: 'Water Supply', value: '0-PPM Deionized Rinse' },
    ],
  },
  {
    id: 'cabin-revival',
    title: 'Exterior Wash to M Sport Cabin Revival',
    category: 'Full BMW Detail',
    vehicleLabel: 'BMW M4 Competition · Inside & Out',
    summary:
      'From spotless bi-color M wheels and mirror-gloss Portimao Blue paint to dry-touch matte Merino leather and carbon trim, every surface receives patient driveway care.',
    mode: 'editorial-pair',
    beforeImage: '/images/bmw-hero-splash.jpg',
    afterImage: '/images/bmw-interior-cabin.jpg',
    beforeLabel: 'Exterior · Driveway Rinse',
    afterLabel: 'Interior · Showroom M Cabin',
    metrics: [
      { label: 'Sanitization', value: 'Dry Vapor Steam' },
      { label: 'Leather Finish', value: 'OEM Matte, Zero Grease' },
      { label: 'Touchpoints', value: 'Carbon Trim & Stitching' },
    ],
  },
];
