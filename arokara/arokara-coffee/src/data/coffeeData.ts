import { SITE_CONFIG } from '../config';
import type { TabSectionItem } from '../types/site';

export const COFFEE_TABS: TabSectionItem[] = [
  {
    id: 'origin',
    label: 'Origin & Varieties',
    title: 'Eastern Highlands Green Arabica Profile',
    lead: 'All specifications below are structured as editable fields so Arokara Coffee can publish verified crop-year lot sheets without placeholder claims.',
    image: SITE_CONFIG.images.greenBeans,
    imageAlt: 'Sorted unroasted green Arabica coffee beans on jute cloth',
    details: [
      {
        heading: 'Growing Region',
        body: 'Kainantu, Eastern Highlands Province, Papua New Guinea. [Optional: add specific valley or village catchment details once confirmed.]',
        meta: 'Coordinates: 6.29° S, 145.86° E',
      },
      {
        heading: 'Elevation Range',
        body: '[Placeholder: insert verified farm/catchment elevation range in meters above sea level.]',
        meta: 'Editable field',
      },
      {
        heading: 'Coffee Varieties',
        body: '[Placeholder: list confirmed cultivated Arabica varieties available for the current season.]',
        meta: 'Editable field',
      },
      {
        heading: 'Processing Options',
        body: '[Placeholder: confirm available preparations such as Washed, Honey, or Natural lots.]',
        meta: 'Editable field',
      },
    ],
  },
  {
    id: 'specifications',
    label: 'Quality Specifications',
    title: 'Technical Green Bean Ledger',
    lead: 'Commercial buyers rely on transparent pre-shipment parameters. Replace each placeholder below with measured laboratory or mill values before live distribution.',
    details: [
      {
        heading: 'Available Grades',
        body: '[Placeholder: insert confirmed export grades and screening definitions.]',
        meta: 'Standard spec sheet field',
      },
      {
        heading: 'Screen Size',
        body: '[Placeholder: insert verified screen size distribution, e.g., Screen 15/16/17+.]',
        meta: 'Standard spec sheet field',
      },
      {
        heading: 'Moisture Content',
        body: '[Placeholder: insert target moisture percentage range measured prior to bagging.]',
        meta: 'Standard spec sheet field',
      },
      {
        heading: 'Defect Tolerance & Sorting',
        body: '[Placeholder: insert confirmed primary/secondary defect limits per lot grade.]',
        meta: 'Standard spec sheet field',
      },
      {
        heading: 'Cup Characteristics',
        body: '[Placeholder: insert verified cupping notes from the active harvest sample table.]',
        meta: 'Crop-year dependent',
      },
      {
        heading: 'Water Activity & Density',
        body: '[Placeholder: insert optional physical lab values if measured at dispatch.]',
        meta: 'Optional field',
      },
    ],
  },
  {
    id: 'packaging',
    label: 'Packaging & Samples',
    title: 'Bagging Options & Sample Requests',
    lead: 'Confirm exact packing formats, net weights, and sample dispatch terms directly with the Arokara Coffee trade desk during your enquiry.',
    image: SITE_CONFIG.images.exportSacks,
    imageAlt: 'Clean warehouse stacked with plain unmarked natural jute coffee sacks',
    details: [
      {
        heading: 'Standard Export Bags',
        body: '[Placeholder: confirm standard natural jute sack weight (e.g., 60 kg or buyer-requested format).]',
        meta: 'Editable field',
      },
      {
        heading: 'Protective Inner Liners',
        body: '[Placeholder: confirm whether hermetic or moisture-barrier liners are offered on request.]',
        meta: 'Editable field',
      },
      {
        heading: 'Lot Identification',
        body: '[Placeholder: describe stenciling, lot code, and traceability tags applied to each shipment.]',
        meta: 'Editable field',
      },
      {
        heading: 'Offer & Pre-Shipment Samples',
        body: 'Commercial roasters and importers may enquire to request current crop availability and discuss sample dispatch requirements.',
        meta: 'Available on enquiry',
      },
    ],
  },
];
