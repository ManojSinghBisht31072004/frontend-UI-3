export interface BrandConfig {
  name: string;
  shortName: string;
  tagline: string;
  phone: string;
  email: string;
  cityRegion: string;
  serviceAreas: string[];
  hours: { day: string; time: string }[];
  socials: { label: string; href: string }[];
  reviewPlaceholderNote: string;
  pricingDisclaimer: string;
  bookingBackendNote: string;
}

export const SITE_CONFIG: BrandConfig = {
  name: 'Veloce Detail',
  shortName: 'Veloce',
  tagline: 'Premium mobile car detailing, delivered right to your driveway.',
  phone: import.meta.env.VITE_BUSINESS_PHONE || '+1 (555) 019-2840',
  email: import.meta.env.VITE_BUSINESS_EMAIL || 'bookings@velocedetail.example',
  cityRegion: 'Your Metro Area & Surrounding Suburbs (Editable)',
  serviceAreas: [
    'Downtown & Central District',
    'Westside Residential Estates',
    'North Hills & Lakefront',
    'Eastside Business Park',
    'South Bay & Coastal Drive',
    'Private Garages & Office Lots',
  ],
  hours: [
    { day: 'Monday – Friday', time: '7:30 AM – 6:30 PM' },
    { day: 'Saturday', time: '8:00 AM – 6:00 PM' },
    { day: 'Sunday', time: 'By Private Appointment' },
  ],
  socials: [
    { label: 'Instagram', href: '#contact' },
    { label: 'YouTube', href: '#gallery' },
    { label: 'TikTok', href: '#gallery' },
  ],
  reviewPlaceholderNote:
    'Editable review block — replace with verified Google or client ratings once published.',
  pricingDisclaimer:
    'Sample pricing shown for preview. Update package rates and vehicle adjustments in src/data/pricing.ts.',
  bookingBackendNote:
    'Prototype Mode: This form validates and confirms requests locally. Connect a backend endpoint (VITE_BOOKING_API_URL), SMS/email notifications, and calendar sync before going live.',
};
