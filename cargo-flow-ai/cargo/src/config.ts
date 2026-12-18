export const APP_CONFIG = {
  appName: 'CargoFlow AI',
  appTagline: 'Logistics operations, without the busywork.',
  appSubtitle: 'Logistics Operations Platform',
  modeLabel: 'Demo data',
  colors: {
    canvas: '#FAFAF8',
    surface: '#FFFFFF',
    ink: '#172033',
    muted: '#64748B',
    primary: '#315EFB',
    border: '#E8EAF0',
    success: '#15803D',
  },
  user: {
    name: 'John Doe',
    role: 'Operations Lead',
    email: 'j.doe@cargoflow-demo.io',
    avatarUrl: '/images/avatar-john-doe.svg',
    initials: 'JD',
  },
  env: {
    pythonOcrApiUrl: import.meta.env.VITE_PYTHON_OCR_API_URL || 'http://localhost:8000',
    n8nWebhookBaseUrl: import.meta.env.VITE_N8N_WEBHOOK_BASE_URL || 'http://localhost:5678/webhook',
    logisticsApiUrl: import.meta.env.VITE_LOGISTICS_API_URL || 'https://api.example-carrier.com/v1',
    appMode: import.meta.env.VITE_APP_MODE || 'demo',
  },
} as const;
