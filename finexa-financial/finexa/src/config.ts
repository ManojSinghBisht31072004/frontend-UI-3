export const APP_CONFIG = {
  appName: import.meta.env.VITE_APP_NAME || 'Finexa',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'https://api.finexa.example.com/v1',
  environment: import.meta.env.VITE_ENVIRONMENT || 'sandbox',
  brandTagline: 'Financial Operations Platform',
  copyrightYear: '2026',
  colors: {
    primary: '#6338F6',
    primaryHover: '#5227E5',
    sidebarBg: '#0F1121',
    canvasBg: '#F8FAFC',
    border: '#E2E8F0',
    success: '#16A34A',
    warning: '#D97706',
    danger: '#DC2626',
    info: '#0284C7',
  },
  roleDescriptions: {
    Administrator: 'Full platform governance, treasury transfers, API credentials, and user roles.',
    'Finance Manager': 'Approve high-value payouts, manage beneficiaries, and export financial reports.',
    'Operations Analyst': 'Monitor transactions, investigate flagged settlements, and review audit logs.',
    'Read-only Viewer': 'Inspect dashboards, ledgers, and compliance reports without write privileges.',
  } as const,
};
