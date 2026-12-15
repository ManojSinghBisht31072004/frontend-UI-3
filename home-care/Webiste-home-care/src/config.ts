const envPhoneRaw = import.meta.env.VITE_BUSINESS_PHONE?.trim() ?? '';
const envPhoneDisplay = import.meta.env.VITE_BUSINESS_PHONE_DISPLAY?.trim() ?? '';
const envEmail = import.meta.env.VITE_BUSINESS_EMAIL?.trim() ?? '';
const envAddress = import.meta.env.VITE_BUSINESS_ADDRESS?.trim() ?? '';
const envFormEndpoint = import.meta.env.VITE_FORM_ENDPOINT?.trim() ?? '';
const envSiteUrl = import.meta.env.VITE_SITE_URL?.trim() || 'https://gracewellhc.com';

export const siteConfig = {
  brandName: 'GraceWell Home Care',
  shortName: 'GraceWell',
  tagline: 'Compassion. Care. Community.',
  serviceArea: 'Tulsa, Oklahoma and surrounding communities',
  surroundingCommunities: [
    'Tulsa',
    'Broken Arrow',
    'Jenks',
    'Bixby',
    'Owasso',
    'Sand Springs',
    'Sapulpa',
  ],
  siteUrl: envSiteUrl,
  formEndpoint: envFormEndpoint,
  contact: {
    hasVerifiedPhone: Boolean(envPhoneRaw),
    phoneHref: envPhoneRaw ? `tel:${envPhoneRaw.replace(/[^\d+]/g, '')}` : '',
    phoneDisplay: envPhoneDisplay || envPhoneRaw || '(918) 000-0000',
    phonePlaceholderNotice: !envPhoneRaw
      ? 'Placeholder phone — set VITE_BUSINESS_PHONE in .env to enable verified click-to-call'
      : '',
    hasVerifiedEmail: Boolean(envEmail),
    email: envEmail || 'care@gracewellhc.com',
    emailPlaceholderNotice: !envEmail
      ? 'Placeholder email — set VITE_BUSINESS_EMAIL in .env'
      : '',
    hasVerifiedAddress: Boolean(envAddress),
    address: envAddress || 'Tulsa, Oklahoma (Office address pending verification)',
  },
} as const;
