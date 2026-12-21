import type { FaqItem } from '../types/site';

export const EXPORT_WORKFLOW = [
  {
    index: '01',
    title: 'Enquiry & Requirements',
    description:
      'Share your destination market, preferred grades or processing style, approximate volume, and target delivery window via our enquiry form.',
  },
  {
    index: '02',
    title: 'Lot & Sample Discussion',
    description:
      'Review current seasonal availability, editable specification parameters, and arrange sample discussions where appropriate.',
  },
  {
    index: '03',
    title: 'Contract & Preparation',
    description:
      'Finalize agreed commercial terms, pricing, bagging instructions, lot marking, and pre-shipment quality preparation.',
  },
  {
    index: '04',
    title: 'Dispatch & Documentation',
    description:
      'Coordinate export bagging, warehouse loading, freight handoff, and standard international shipping documentation.',
  },
];

export const EXPORT_LOGISTICS_PLACEHOLDERS = [
  {
    label: 'Primary Origin Base',
    value: 'Kainantu, Eastern Highlands Province, Papua New Guinea',
  },
  {
    label: 'Port of Loading',
    value: '[Placeholder: insert confirmed export port, e.g., Port of Lae]',
  },
  {
    label: 'Incoterms Offered',
    value: '[Placeholder: insert confirmed trading terms, e.g., FOB / CIF / EXW]',
  },
  {
    label: 'Minimum Order Quantities',
    value: '[Placeholder: insert confirmed MOQ — LCL bags or FCL containers]',
  },
  {
    label: 'Typical Export Documentation',
    value:
      '[Confirm applicable documents: e.g., Commercial Invoice, Packing List, Bill of Lading, Certificate of Origin, Phytosanitary Certificate]',
  },
  {
    label: 'Target Shipping Windows',
    value: '[Placeholder: insert confirmed crop availability and dispatch calendar]',
  },
];

export const EXPORT_FAQS: FaqItem[] = [
  {
    id: 'who',
    question: 'Who does Arokara Coffee supply?',
    answer:
      'Arokara Coffee is structured to work with international green coffee importers, specialty wholesalers, traders, and commercial roasters seeking direct enquiries from Kainantu, Papua New Guinea.',
  },
  {
    id: 'specs',
    question: 'Are the specifications and packaging options on this website final?',
    answer:
      'This website is a frontend prototype. Unknown commercial details—including exact varieties, moisture targets, sack weights, certifications, and minimum order quantities—are intentionally marked as editable placeholders until confirmed by the company.',
  },
  {
    id: 'samples',
    question: 'How can buyers enquire about samples or current crop availability?',
    answer:
      'Use the Contact Us page and select "Sample Request" or "Export Supply Enquiry". Include your company name, destination country, and approximate requirements to frame the trade discussion.',
  },
  {
    id: 'shipping',
    question: 'Which shipping ports and Incoterms are available?',
    answer:
      'Final port of loading, freight arrangements, lead times, and Incoterms are confirmed directly during commercial quotation. Placeholder fields are ready in the Export Logistics table above.',
  },
];
