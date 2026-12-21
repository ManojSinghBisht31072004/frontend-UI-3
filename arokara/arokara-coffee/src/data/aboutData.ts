import type { PrincipleItem } from '../types/site';

export const ABOUT_PRINCIPLES: PrincipleItem[] = [
  {
    index: '01',
    title: 'Origin Integrity',
    description:
      'We keep our work closely connected to Kainantu and the Eastern Highlands, presenting Papua New Guinea coffee clearly and honestly without exaggerated claims.',
  },
  {
    index: '02',
    title: 'Careful Preparation',
    description:
      'Quality in green coffee is built through steady attention at every stage — from how ripe cherry is received through drying, resting, milling, and bagging.',
  },
  {
    index: '03',
    title: 'Transparent Trade Dialogue',
    description:
      'International buyers need clear lot information, realistic timelines, and responsive communication. We structure our business conversations around factual specifications.',
  },
];

export const BUSINESS_PROFILE_ROWS: { label: string; value: string; note: string }[] = [
  {
    label: 'Trading Name',
    value: 'Arokara Coffee',
    note: 'Brand name presented in this prototype',
  },
  {
    label: 'Legal Entity',
    value: '[Insert registered company name & registration number]',
    note: 'Editable placeholder',
  },
  {
    label: 'Operating Base',
    value: 'Kainantu, Eastern Highlands Province, Papua New Guinea',
    note: 'Primary regional base',
  },
  {
    label: 'Core Business Focus',
    value: 'Green coffee bean processing, preparation, and export supply',
    note: 'B2B commercial focus',
  },
  {
    label: 'Harvest & Availability',
    value: '[Insert confirmed main harvest and shipping months]',
    note: 'Editable placeholder',
  },
  {
    label: 'Certifications / Licenses',
    value: '[Insert verified export license or certification details if applicable]',
    note: 'Do not list unverified certifications',
  },
];
