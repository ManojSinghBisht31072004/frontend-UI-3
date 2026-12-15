import type { PricingPackage, VehicleTypeOption } from '@/types';

export const VEHICLE_TYPES: VehicleTypeOption[] = [
  {
    id: 'sedan',
    label: 'Coupe / Sedan',
    examples: 'BMW 2, 3, 4, 5 Series, M3, M4 coupes & sedans',
    priceMultiplier: 1,
    surcharge: 0,
  },
  {
    id: 'suv',
    label: 'SUV / Crossover',
    examples: 'BMW X1, X3, X4, X5 compact & mid-size SUVs',
    priceMultiplier: 1.15,
    surcharge: 30,
  },
  {
    id: 'truck',
    label: 'Truck / Large SUV',
    examples: 'BMW X7, XM, 3-row SUVs & full-size trucks',
    priceMultiplier: 1.3,
    surcharge: 60,
  },
];

export interface PricingPackageWithVisual extends PricingPackage {
  image: string;
  imageAlt: string;
  ctaLabel: string;
}

export const PRICING_PACKAGES: PricingPackageWithVisual[] = [
  {
    id: 'essential',
    name: 'Essential Detail',
    tagline: 'Perfect for a quick refresh.',
    sampleBasePrice: 99,
    estimatedTime: '1.5 – 2 hrs',
    idealFor: 'Well-kept daily drivers needing a spotless refresh',
    image: '/images/bmw-exterior-front.jpg',
    imageAlt: 'Freshly detailed gloss black BMW M4 Coupe in bright daylight',
    ctaLabel: 'Book Now',
    inclusions: [
      'Exterior wash & SiO2 gloss wax',
      'Tire, M wheel & fender cleaning',
      'Spot-free deionized rinse & air dry',
      'Quick interior vacuum & matte wipe',
      'Streak-free interior & exterior glass',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Detail',
    tagline: 'Our most complete service.',
    sampleBasePrice: 149,
    estimatedTime: '3.5 – 4.5 hrs',
    idealFor: 'Our most booked complete driveway restoration',
    featured: true,
    image: '/images/bmw-hero-splash.jpg',
    imageAlt: 'Gleaming metallic blue BMW M4 Coupe freshly washed in a sunny driveway',
    ctaLabel: 'Book Now',
    inclusions: [
      'Everything in Essential Detail',
      'Interior deep steam cleaning & extraction',
      'Clay bar decon & 6-month paint protection',
      'OEM-matte leather cleanse & conditioning',
      'Door jambs, vents, trim & exhaust tips',
    ],
  },
  {
    id: 'ultimate',
    name: 'Ultimate Detail',
    tagline: 'The ultimate care for your car.',
    sampleBasePrice: 199,
    estimatedTime: '5 – 7 hrs',
    idealFor: 'Enthusiasts wanting paint refinement & ceramic shield',
    image: '/images/bmw-full-detail.jpg',
    imageAlt: 'Mirror-gloss metallic royal-blue BMW M3 detailed in a modern driveway',
    ctaLabel: 'Book Now',
    inclusions: [
      'Everything in Premium Detail',
      'Single-stage swirl & gloss machine polish',
      'Long-lasting SiO2 ceramic paint coating',
      'Hydrophobic glass & wheel ceramic seal',
      'Final LED & daylight walkthrough check',
    ],
  },
];

export function calculateSamplePrice(basePrice: number, vehicleId: VehicleTypeOption['id']): number {
  const vehicle = VEHICLE_TYPES.find((v) => v.id === vehicleId);
  return basePrice + (vehicle?.surcharge ?? 0);
}
