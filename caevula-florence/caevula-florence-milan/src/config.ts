export const BRAND_CONFIG = {
  name: 'CAEVULA',
  origin: 'Florence & Milan',
  announcement: 'Complimentary worldwide express shipping & bespoke concierge service',
  currency: 'EUR',
  currencySymbol: '€',
  freeShippingThreshold: 400,
  standardShippingFee: 25,
  expressShippingFee: 0,
  colors: {
    ivory: '#F7F5F0',
    white: '#FFFFFF',
    charcoal: '#202020',
    taupe: '#A99B8A',
    beige: '#E8E1D7',
    stone: '#88847F',
  },
  atelierAddress: 'Via dei Serragli 118, 50124 Firenze FI, Italy',
  milanShowroom: 'Via Solferino 18, 20121 Milano MI, Italy',
  conciergeEmail: 'concierge@caevula.example',
} as const;

export const DESKTOP_NAV_LINKS = [
  { label: 'New Arrivals', to: '/new-arrivals' },
  { label: 'Collections', to: '/collections' },
  { label: 'Leather Goods', to: '/category/leather-goods' },
  { label: 'Ready-to-Wear', to: '/category/ready-to-wear' },
  { label: 'The Atelier', to: '/brand-story' },
  { label: 'Editorial', to: '/editorial' },
] as const;
