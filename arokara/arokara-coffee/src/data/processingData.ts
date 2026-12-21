import { SITE_CONFIG } from '../config';
import type { TabSectionItem } from '../types/site';

export const PROCESSING_TABS: TabSectionItem[] = [
  {
    id: 'intake',
    label: '01. Cherry Intake',
    title: 'Coffee Cherry Handling & Reception',
    lead: 'Sound green coffee begins with careful handling between harvest and processing. Intake routines prioritize cleanliness, prompt turnaround, and clear batch separation.',
    image: SITE_CONFIG.images.cherryHarvest,
    imageAlt: 'Hand-picking ripe red coffee cherries in the Papua New Guinea highlands',
    details: [
      {
        heading: 'Receiving & Sorting',
        body: 'Visual inspection upon arrival to review ripeness consistency and separate damaged or unsuitable cherries before preparation.',
      },
      {
        heading: 'Batch Separation',
        body: '[Placeholder: describe how grower lots, dates, or regional deliveries are recorded and kept distinct at intake.]',
      },
    ],
  },
  {
    id: 'preparation',
    label: '02. Processing & Drying',
    title: 'Processing, Washing & Drying Preparation',
    lead: 'Clean processing and patient drying help preserve green coffee stability throughout storage and ocean transit.',
    image: SITE_CONFIG.images.wetMill,
    imageAlt: 'Washed parchment coffee drying evenly across raised mesh beds',
    details: [
      {
        heading: 'Processing Approach',
        body: '[Placeholder: specify confirmed wet-mill workflow details, fermentation/washing steps, and water management practices.]',
      },
      {
        heading: 'Drying Management',
        body: 'Careful spreading and regular turning of parchment coffee to encourage even drying across highland weather cycles. [Placeholder: confirm raised beds, patio, or mechanical drying facilities.]',
      },
    ],
  },
  {
    id: 'milling',
    label: '03. Milling & Grading',
    title: 'Green Bean Sorting, Grading & Resting',
    lead: 'After drying and resting, parchment is prepared into clean exportable green beans graded to agreed buyer specifications.',
    image: SITE_CONFIG.images.greenBeans,
    imageAlt: 'Freshly milled and sorted raw green Arabica coffee beans',
    details: [
      {
        heading: 'Hulling & Cleaning',
        body: '[Placeholder: confirm dry-mill equipment and capabilities once verified by the business.]',
      },
      {
        heading: 'Grading & Defect Removal',
        body: 'Separation by bean size, weight, and visual appearance to achieve consistent lot uniformity prior to bagging.',
      },
    ],
  },
  {
    id: 'quality',
    label: '04. Quality Review',
    title: 'Quality Standards & Pre-Export Checks',
    lead: 'Rather than publishing unverified awards or certifications, Arokara Coffee focuses on clear, measurable quality parameters agreed directly with each buyer.',
    image: SITE_CONFIG.images.exportSacks,
    imageAlt: 'Graded coffee lots stored neatly on pallets in a bright dry warehouse',
    details: [
      {
        heading: 'Moisture & Storage Discipline',
        body: 'Green coffee is held in clean, dry, elevated storage away from direct wall and floor contact prior to final export loading.',
      },
      {
        heading: 'Quality Documentation',
        body: '[Placeholder: list actual internal cupping, moisture testing, or third-party inspection steps performed per export lot.]',
      },
    ],
  },
];

export const FACILITY_EDITABLE_NOTES = [
  {
    heading: 'Processing Capacity',
    value: '[Placeholder: insert confirmed facility throughput / capacity if to be published]',
  },
  {
    heading: 'Equipment & Infrastructure',
    value: '[Placeholder: insert verified pulping, drying, hulling, and sorting equipment list]',
  },
  {
    heading: 'Certifications & Compliance',
    value: '[Placeholder: insert verified food safety, export, or sustainability certifications only]',
  },
  {
    heading: 'Warehouse Location',
    value: 'Kainantu, Eastern Highlands Province, Papua New Guinea [Insert street address]',
  },
];
