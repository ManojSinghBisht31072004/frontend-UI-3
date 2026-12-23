/**
 * Central brand configuration for SKYFORGE.
 * Edit company name, contact placeholders, colors, and asset paths here.
 */
export const SITE_CONFIG = {
  brandName: 'SKYFORGE',
  tagline: 'Business & Technology Solutions',
  description:
    'Skyforge helps businesses move forward through thoughtful solutions, reliable execution, and a commitment to getting things done right.',
  contact: {
    email: 'hello@skyforge-example.com',
    phone: '+1 (555) 000-0000',
    location: 'Your City, Country (Placeholder)',
    hours: 'Mon – Fri · 09:00 – 18:00 (Placeholder)',
  },
  social: [
    { label: 'LinkedIn', href: '#contact', key: 'linkedin' as const },
    { label: 'X / Twitter', href: '#contact', key: 'twitter' as const },
    { label: 'GitHub', href: '#contact', key: 'github' as const },
    { label: 'Email', href: 'mailto:hello@skyforge-example.com', key: 'mail' as const },
  ],
  assets: {
    heroCube: '/images/hero-cube.jpg',
    aboutTeam: '/images/about-team.jpg',
    projectSystems: '/images/project-systems.jpg',
    projectCollaboration: '/images/project-collaboration.jpg',
    projectEngineering: '/images/project-engineering.jpg',
  },
  colors: {
    navy: '#08142E',
    navyDeep: '#060F24',
    charcoal: '#132240',
    electric: '#1D6FF2',
    lightSurface: '#F5F8FF',
    muted: '#55647A',
  },
  copyrightYear: 2026,
  demoNotice:
    'Frontend concept prototype using editable sample content and placeholder details. No data is transmitted to a live server.',
} as const;
