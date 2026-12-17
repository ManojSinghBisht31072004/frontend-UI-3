export const SITE_CONFIG = {
  brandName: 'SOLIDBASE',
  brandSubtitle: 'RENOVATION',
  fullName: 'Solid Base Renovation',
  websiteUrl: 'https://solidbaserenovation.ca',
  locationLabel: 'St. Catharines, Ontario, Canada',
  serviceRegion: 'St. Catharines, Niagara Region and surrounding areas',
  contact: {
    // Replace these editable placeholders with verified business contact details.
    phone: import.meta.env.VITE_CONTACT_PHONE || '(XXX) XXX-XXXX · Phone Placeholder',
    phoneHref: import.meta.env.VITE_CONTACT_PHONE
      ? `tel:${import.meta.env.VITE_CONTACT_PHONE.replace(/[^+\d]/g, '')}`
      : '',
    email:
      import.meta.env.VITE_CONTACT_EMAIL || 'contact-placeholder@solidbaserenovation.ca',
    emailHref: import.meta.env.VITE_CONTACT_EMAIL
      ? `mailto:${import.meta.env.VITE_CONTACT_EMAIL}`
      : '',
    addressPlaceholder: 'St. Catharines, Ontario (Office Address Placeholder)',
    hoursPlaceholder: 'Mon–Fri: 8:00 AM – 6:00 PM · Sat: By Appointment (Placeholder)',
    isPlaceholder:
      !import.meta.env.VITE_CONTACT_PHONE && !import.meta.env.VITE_CONTACT_EMAIL,
  },
  estimateEndpoint: import.meta.env.VITE_ESTIMATE_ENDPOINT || '',
  socialLinks: [
    // Add verified social URLs once provided by the business owner.
  ] as Array<{ label: string; href: string }>,
  trustItems: [
    {
      id: 'licensed',
      label: 'Licensed & Insured',
      placeholderNote: 'Verify credentials',
      icon: 'shield' as const,
    },
    {
      id: 'local',
      label: 'Local & Trusted',
      placeholderNote: 'Niagara Region',
      icon: 'users' as const,
    },
    {
      id: 'ontime',
      label: 'On-Time Delivery',
      placeholderNote: 'Milestone schedules',
      icon: 'calendar' as const,
    },
    {
      id: 'quality',
      label: 'Quality Craftsmanship',
      placeholderNote: 'Detail-focused',
      icon: 'award' as const,
    },
    {
      id: 'client',
      label: 'Client Focused',
      placeholderNote: 'Clear communication',
      icon: 'leaf' as const,
    },
  ],
};
