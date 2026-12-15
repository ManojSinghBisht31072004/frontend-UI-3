export interface TrustHighlight {
  label: string;
  title: string;
  detail: string;
}

export interface WhyChooseItem {
  index: string;
  title: string;
  description: string;
  metric: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  timeframe: string;
}

export const TRUST_HIGHLIGHTS: TrustHighlight[] = [
  {
    label: 'Reviews (Editable)',
    title: 'Add Verified Google Rating',
    detail: 'Connect your live Google Business Profile score and review count once launched.',
  },
  {
    label: 'Mobile Convenience',
    title: 'Zero Drop-Offs, Zero Waiting Rooms',
    detail: 'Fully self-contained detailing studio with onboard deionized water and quiet power.',
  },
  {
    label: 'Surface Safety',
    title: 'Clear-Coat & Leather Safe Chemistry',
    detail: 'pH-neutral foams, grit-guarded mitts, and non-greasy OEM-matte interior dressings.',
  },
  {
    label: 'Quality Assurance',
    title: 'Panel-by-Panel Inspection',
    detail: 'Every vehicle finishes with a joint walkaround under inspection lighting before handoff.',
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    index: '01.',
    title: 'True Driveway Convenience',
    description:
      'Keep your keys, your schedule, and your weekend. We arrive at your home or office with our own purified water and power—no hoses strung across your yard.',
    metric: '100% Self-Contained Van',
  },
  {
    index: '02.',
    title: 'Studio-Grade Paint Care',
    description:
      'We never use abrasive brushes or recycled rags. Every panel is pre-soaked with citrus foam, washed with plush microfiber, and rinsed with 0-PPM deionized water.',
    metric: 'Spot-Free Rinse Standard',
  },
  {
    index: '03.',
    title: 'Obsessive Attention to Detail',
    description:
      'Lug nut barrels, stitched seat bolsters, fuel filler doors, infotainment bezels, and weather seals receive the same care as the hood and roof.',
    metric: '42-Point Final Checklist',
  },
  {
    index: '04.',
    title: 'Curated Professional Chemistry',
    description:
      'Trusted European and Japanese detailing formulas that protect matte leathers, Alcantara, carbon fiber, satin wraps, and sensitive piano-black trim.',
    metric: 'OEM-Matte Safe Formulas',
  },
  {
    index: '05.',
    title: 'Flexible, Transparent Scheduling',
    description:
      'Clear arrival windows, upfront package pricing by vehicle size, and complimentary weather rescheduling with zero hidden travel surcharges in our core zone.',
    metric: 'Upfront Flat-Rate Tiers',
  },
];

export const HOW_IT_WORKS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Choose Your Service',
    description:
      'Select Essential, Premium, or Ultimate detailing—or request dedicated paint correction or ceramic coating—tailored to your vehicle size.',
    timeframe: 'Takes 60 seconds',
  },
  {
    number: '02',
    title: 'Schedule Your Booking',
    description:
      'Pick your preferred date, arrival window, and driveway or office address. Add notes on specific stains, pet hair, or paint swirls.',
    timeframe: 'Flexible 7-day slots',
  },
  {
    number: '03',
    title: 'Enjoy Your Spotless Car',
    description:
      'Our technician arrives fully equipped, restores your vehicle on-site, and walks you around the finished car to verify every detail.',
    timeframe: 'Walk out to showroom gloss',
  },
];
