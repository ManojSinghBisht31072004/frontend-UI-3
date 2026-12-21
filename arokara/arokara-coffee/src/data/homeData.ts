import { SITE_CONFIG } from '../config';
import type {
  CapabilityItem,
  FeatureBlock,
  JourneyStep,
  SpecificationItem,
} from '../types/site';

export const COFFEE_JOURNEY: JourneyStep[] = [
  {
    index: '01',
    title: 'Sourcing',
    summary: 'Coffee sourced from Papua New Guinea’s growing regions.',
    detail:
      'Focused on Highland coffee communities in and around Kainantu, Eastern Highlands Province, respecting regional origin and seasonal harvests.',
    image: SITE_CONFIG.images.cherryHarvest,
    imageAlt: 'Highland farmer carefully harvesting ripe red Arabica coffee cherries',
  },
  {
    index: '02',
    title: 'Processing',
    summary: 'Green coffee bean processing and preparation.',
    detail:
      'Structured handling from cherry intake through wet and dry preparation stages aimed at clean, consistent green bean output.',
    image: SITE_CONFIG.images.wetMill,
    imageAlt: 'Parchment coffee beans drying evenly on sunlit raised mesh beds in the highlands',
  },
  {
    index: '03',
    title: 'Quality',
    summary: 'Careful attention to consistency and quality standards.',
    detail:
      'Systematic moisture monitoring, sorting, grading, and lot review tailored to international importer and roaster expectations.',
    image: SITE_CONFIG.images.greenBeans,
    imageAlt: 'Sorted raw unroasted green Arabica coffee beans on natural woven jute cloth',
  },
  {
    index: '04',
    title: 'Export',
    summary: 'Preparing coffee for international buyers and markets.',
    detail:
      'Orderly bagging, storage, and export documentation preparation for overseas coffee buyers, wholesalers, and commercial roasters.',
    image: SITE_CONFIG.images.exportSacks,
    imageAlt: 'Stacked unmarked natural jute coffee export sacks inside a clean warehouse',
  },
];

export const PROCESSING_CAPABILITIES: CapabilityItem[] = [
  {
    index: '01',
    title: 'Coffee Cherry Handling',
    description:
      'Receiving, inspection, and careful handling of harvested coffee cherries to preserve bean integrity before preparation begins.',
    notes: 'Intake parameters: [Insert confirmed receiving and sorting procedure]',
    image: SITE_CONFIG.images.cherryHarvest,
    imageAlt: 'Ripe crimson Arabica coffee cherries on branch during hand harvest',
  },
  {
    index: '02',
    title: 'Processing & Preparation',
    description:
      'Structured pulping, washing, and drying workflows adapted to highland weather conditions and buyer lot requirements.',
    notes: 'Methods offered: [Insert confirmed processing methods — e.g., Washed, Honey, Natural]',
    image: SITE_CONFIG.images.wetMill,
    imageAlt: 'Raised drying beds filled with parchment coffee overlooking forested hills',
  },
  {
    index: '03',
    title: 'Green Bean Sorting & Grading',
    description:
      'Post-drying hulling, density separation, size screening, and visual inspection to prepare uniform export-ready green coffee lots.',
    notes: 'Available grades: [Insert confirmed PNG screen sizes and grade standards]',
    image: SITE_CONFIG.images.greenBeans,
    imageAlt: 'Close-up photograph of uniform milled green coffee beans',
  },
  {
    index: '04',
    title: 'Packaging & Export Preparation',
    description:
      'Packing graded green coffee into clean export bags with organized lot identification, dry warehouse storage, and shipment readiness.',
    notes: 'Bagging options: [Insert confirmed sack weights and optional inner liners]',
    image: SITE_CONFIG.images.exportSacks,
    imageAlt: 'Rows of plain jute burlap export sacks on clean wooden pallets',
  },
];

export const COFFEE_QUALITY_SPECS: SpecificationItem[] = [
  {
    id: 'origin',
    label: 'Origin & Growing Region',
    value: 'Kainantu, Eastern Highlands, Papua New Guinea',
    placeholderNote: 'Editable: add specific sub-districts or catchment areas if required.',
  },
  {
    id: 'varieties',
    label: 'Coffee Varieties',
    value: '[Placeholder: insert confirmed Arabica varieties]',
    placeholderNote: 'Confirm exact cultivars (e.g., Typica, Bourbon, Arusha, Mundo Novo) before publishing.',
  },
  {
    id: 'processing',
    label: 'Processing Methods',
    value: '[Placeholder: insert confirmed processing methods]',
    placeholderNote: 'Specify whether lots are Washed, Pulped Natural, Honey, or Natural.',
  },
  {
    id: 'grades',
    label: 'Available Grades',
    value: '[Placeholder: insert confirmed export grades]',
    placeholderNote: 'List actual available grades and screening designations.',
  },
  {
    id: 'moisture',
    label: 'Moisture & Quality Specifications',
    value: '[Placeholder: insert target moisture % & defect tolerance]',
    placeholderNote: 'Confirm measured moisture, water activity, and grading tolerances per lot.',
  },
  {
    id: 'packaging',
    label: 'Packaging Options',
    value: '[Placeholder: insert sack weight & liner options]',
    placeholderNote: 'Confirm standard jute bag weight (kg) and barrier liner availability.',
  },
];

export const WHY_AROKARA: FeatureBlock[] = [
  {
    index: '01',
    title: 'Papua New Guinea Origin',
    description:
      'Operating directly from Kainantu in the Eastern Highlands, grounded in one of the Pacific’s established coffee-producing regions.',
  },
  {
    index: '02',
    title: 'Focus on Quality',
    description:
      'A disciplined approach to cherry handling, drying, sorting, and lot consistency designed around commercial green coffee standards.',
  },
  {
    index: '03',
    title: 'Processing & Export Capabilities',
    description:
      'Integrated green bean preparation and export readiness focused on clear specifications, orderly packaging, and reliable presentation.',
  },
  {
    index: '04',
    title: 'Direct Business Enquiries',
    description:
      'Straightforward communication with international importers, wholesalers, and roasters to discuss current availability and sourcing needs.',
  },
];
