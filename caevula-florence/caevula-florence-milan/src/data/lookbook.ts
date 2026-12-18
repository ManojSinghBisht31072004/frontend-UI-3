import { LookbookPlate } from '@/src/types';

export const LOOKBOOK_PLATES: LookbookPlate[] = [
  {
    id: 'plate-01',
    plateNumber: 'Plate I · Autumn / Winter 2026',
    title: 'The Quiet Luxury of Form',
    location: 'Via Brera, Milan',
    caption:
      'Tailored double-faced wool in warm chalk worn over fluid ivory knitwear, grounded by the Atelier Tote in Deep Bordeaux.',
    image: '/images/hero-editorial.png',
    collectionSlug: 'architectural-leather',
    featuredProductIds: ['tailored-cashmere-coat', 'atelier-tote-calfskin'],
  },
  {
    id: 'plate-02',
    plateNumber: 'Plate II · Permanent Archive',
    title: 'Hand-Stitched Integrity',
    location: 'Via dei Serragli, Florence',
    caption:
      'Forty-eight hours at the stitching pony. Two harness needles, waxed Irish linen cord, and vegetable-tanned vachetta cut from a single Tuscan bend.',
    image: '/images/atelier-craftsmanship.png',
    collectionSlug: 'florence-atelier',
    featuredProductIds: ['signature-tote-cognac', 'sculpted-brass-buckle-belt'],
  },
  {
    id: 'plate-03',
    plateNumber: 'Plate III · The Architectural Series',
    title: 'Sculptural Everyday Ease',
    location: 'Milan Residence',
    caption:
      'Limestone warmth and unbleached combed cashmere paired with our trapezoidal top-handle calfskin silhouette.',
    image: '/images/editorial-architectural-series.jpg',
    collectionSlug: 'cashmere-studies',
    featuredProductIds: ['fluid-silk-poplin-shirt', 'palio-saddle-crossbody'],
  },
  {
    id: 'plate-04',
    plateNumber: 'Plate IV · Material Study',
    title: 'Brushed Brass & Vegetable Bridle',
    location: 'Santa Croce sull’Arno',
    caption:
      'Travertine warmth meets unplated sand-cast brass and drum-dyed calfskin leatherware built to acquire patina.',
    image: '/images/small-leather-goods.jpg',
    collectionSlug: 'florence-atelier',
    featuredProductIds: ['folded-calfskin-cardholder', 'sculpted-brass-buckle-belt'],
  },
];
