export const APP_CONFIG = {
  brandName: 'MedSync Health',
  legalEntity: 'MedSync Health Systems (Prototype)',
  kicker: 'CLINICAL & TELEHEALTH API PLATFORM · PROTOTYPE',
  heroHeadline: 'Healthcare Connected.\nCare Simplified.',
  heroSubheadline:
    'Book same-day doctor visits, consult top specialists via live video, and sync medical records on our secure, API-driven platform.',
  prototypeNotice:
    'Interactive frontend prototype using fictional sample data. Not connected to live EHR, OAuth 2.0, or Stripe production systems. Production deployment requires independent security & HIPAA review and Business Associate Agreements (BAAs) before handling PHI.',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'https://api.example.medsync-prototype.local/v1',
  oauthClientId: import.meta.env.VITE_OAUTH_CLIENT_ID || 'medsync_demo_client_id_placeholder',
  oauthRedirectUri: import.meta.env.VITE_OAUTH_REDIRECT_URI || 'http://localhost:3000/auth/callback',
  stripePublishableKey:
    import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_placeholder_do_not_use_live_keys',
};
