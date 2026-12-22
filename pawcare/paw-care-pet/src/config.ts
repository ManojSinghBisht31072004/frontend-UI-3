export const BRAND_CONFIG = {
  name: import.meta.env.VITE_CLINIC_NAME || 'PAWCARE',
  tagline: 'Compassionate veterinary care, grooming, and wellness for the companions you love.',
  storageKey: 'pawcare_demo_state_v2',
  navLinks: [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Services', to: '/services' },
    { label: 'Our Vets', to: '/vets' },
    { label: 'Contact', to: '/contact' },
  ],
  availableTimeSlots: [
    '09:00 AM',
    '10:00 AM',
    '11:00 AM',
    '01:30 PM',
    '02:30 PM',
    '03:30 PM',
    '04:30 PM',
  ],
  trustHighlights: [
    'Experienced Veterinary Team',
    'Personalized Pet Care',
    'Comprehensive Wellness',
  ],
  imageOptions: [
    { label: 'Vet with Golden Retriever', value: '/images/hero-vet-dog.png' },
    { label: 'Vet with Tabby Cat', value: '/images/vet-cat-checkup.png' },
    { label: 'Pet Grooming Salon', value: '/images/pet-grooming.png' },
    { label: 'Dog & Cat Waiting Lounge', value: '/images/intro-dog-cat.png' },
    { label: 'Vaccination Visit Photo', value: '/images/service-vaccination.jpg' },
    { label: 'Dental Care Photo', value: '/images/service-dental.jpg' },
  ],
} as const;
