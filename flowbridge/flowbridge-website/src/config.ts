export const APP_CONFIG = {
  brandName: import.meta.env.VITE_APP_NAME || 'FLOWBRIDGE',
  mode: import.meta.env.VITE_APP_MODE || 'prototype',
  supportEmail: 'desk@flowbridge-demo.eu',
  officeLocation: 'Amsterdam · Zurich · Brussels',
  externalIntegrationEnabled: import.meta.env.VITE_EXTERNAL_INTEGRATION_ENABLED === 'true',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '',
  palette: {
    canvas: '#FCF8F4',
    forest: '#1F1A17',
    emerald: '#C4683F',
    sage: '#F6ECE4',
    charcoal: '#26201D',
  },
  languages: [
    { code: 'EN', label: 'English' },
    { code: 'DE', label: 'Deutsch' },
    { code: 'FR', label: 'Français' },
  ] as const,
} as const;

export const PARTNER_MARKS = [
  { name: 'NordicDesk', src: '/images/partner-nordic.svg' },
  { name: 'EuroChamber', src: '/images/partner-euro-guild.svg' },
  { name: 'RhineRegistry', src: '/images/partner-rhine.svg' },
  { name: 'AlpenOffice', src: '/images/partner-alpen.svg' },
  { name: 'BeneluxHub', src: '/images/partner-benelux.svg' },
  { name: 'MeridianEU', src: '/images/partner-meridian.svg' },
] as const;
