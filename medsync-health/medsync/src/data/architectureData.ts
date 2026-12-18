export interface ArchitectureLayer {
  title: string;
  stack: string;
  responsibilities: string[];
}

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    title: 'Frontend Layer',
    stack: 'React 18+ · TypeScript · Tailwind CSS · Vite / Next.js',
    responsibilities: [
      'Responsive public marketing funnel, interactive booking flow, and patient portal',
      'Client-side schema validation with accessible error states and consent enforcement',
      'Role-scoped admin monitoring views with zero embedded API secrets',
    ],
  },
  {
    title: 'Backend API Layer',
    stack: 'Node.js (Express / Fastify) or Laravel · REST & Webhook Workers',
    responsibilities: [
      'Server-side validation, rate limiting, and Role-Based Access Control (RBAC)',
      'Idempotent Stripe webhook verification and asynchronous EHR sync job queues',
      'Centralized error logging, dead-letter retries, and alerting dispatch',
    ],
  },
  {
    title: 'Database & Storage',
    stack: 'PostgreSQL or MySQL · Encrypted Object Storage',
    responsibilities: [
      'Relational storage for patients, appointments, payments, and integration sync logs',
      'Append-only audit trail recording every record read, upload, and permission change',
      'Pre-signed short-lived URLs for medical document uploads in encrypted buckets',
    ],
  },
  {
    title: 'External Integrations & Security',
    stack: 'FHIR / Scheduling APIs · Stripe · OAuth 2.0 · SMTP / Transactional Email',
    responsibilities: [
      'TLS 1.3 encryption in transit and KMS-managed AES-256 encryption at rest',
      'OAuth 2.0 authorization code flow with server-side token vaulting',
      'Production deployment requires formal HIPAA security assessment and signed BAAs',
    ],
  },
];

export interface HandoverChecklistGroup {
  title: string;
  items: { label: string; detail: string; done: boolean }[];
}

export const HANDOVER_CHECKLISTS: HandoverChecklistGroup[] = [
  {
    title: 'Integration Inventory & API Configuration',
    items: [
      { label: 'Scheduling Provider Adapters', detail: 'Epic FHIR, Cerner/Oracle Health, and Zocdoc feed schemas mapped', done: true },
      { label: 'Stripe Checkout & Webhook Endpoint', detail: 'Test mode payment intents, receipts, and webhook retry handlers prototyped', done: true },
      { label: 'OAuth 2.0 SMART on FHIR Config', detail: 'Authorization, token URLs, scopes, and expiry monitor UI ready', done: true },
      { label: 'Production Vendor BAAs & Sandbox Keys', detail: 'Requires client vendor onboarding before production go-live', done: false },
    ],
  },
  {
    title: 'Environment Variables & Deployment',
    items: [
      { label: 'Client VITE_* Variables Documented', detail: 'Defined in .env.example with zero hardcoded credentials', done: true },
      { label: 'Server Secret Vaulting (Production)', detail: 'STRIPE_SECRET_KEY, OAUTH_CLIENT_SECRET, DB_URL stay strictly server-side', done: false },
      { label: 'Vercel / Static SPA Rewrite Config', detail: 'vercel.json rewrite rule verified for deep-linked React Router routes', done: true },
      { label: 'TLS, WAF & Audit Log Retention', detail: 'Configure managed cloud secrets and log archival during production rollout', done: false },
    ],
  },
];

export interface SampleTestCase {
  id: string;
  name: string;
  area: 'Scheduling' | 'Payments' | 'Auth & Security' | 'Forms & Sync';
  expectedOutcome: string;
  status: 'Pass' | 'Fail';
  lastRun: string;
}

export const INITIAL_TEST_CASES: SampleTestCase[] = [
  {
    id: 'TC-01',
    name: 'Successful appointment creation & confirmation code',
    area: 'Scheduling',
    expectedOutcome: 'Valid patient details + slot produce confirmation code and sync entry',
    status: 'Pass',
    lastRun: 'Dec 18, 2026 · 01:30 AM',
  },
  {
    id: 'TC-02',
    name: 'Failed appointment synchronization capture',
    area: 'Scheduling',
    expectedOutcome: 'Upstream 503 logs ERR record and queues admin alert notification',
    status: 'Pass',
    lastRun: 'Dec 18, 2026 · 01:28 AM',
  },
  {
    id: 'TC-03',
    name: 'Successful simulated Stripe checkout & invoice download',
    area: 'Payments',
    expectedOutcome: 'Test checkout marks appointment Paid and generates receipt INV-*',
    status: 'Pass',
    lastRun: 'Dec 18, 2026 · 01:14 AM',
  },
  {
    id: 'TC-04',
    name: 'Failed payment webhook handling (HTTP 402/502)',
    area: 'Payments',
    expectedOutcome: 'Payment failure sets webhookStatus to Retrying and creates error log',
    status: 'Pass',
    lastRun: 'Dec 18, 2026 · 12:52 AM',
  },
  {
    id: 'TC-05',
    name: 'OAuth 2.0 token expiry & reconnect flow',
    area: 'Auth & Security',
    expectedOutcome: 'Simulated 401 triggers Reconnect flow without exposing secrets',
    status: 'Pass',
    lastRun: 'Dec 17, 2026 · 11:15 PM',
  },
  {
    id: 'TC-06',
    name: 'Secure patient intake form validation & consent gate',
    area: 'Forms & Sync',
    expectedOutcome: 'Blocks submission when required clinical fields or consent are missing',
    status: 'Pass',
    lastRun: 'Dec 18, 2026 · 01:05 AM',
  },
  {
    id: 'TC-07',
    name: 'Unauthorized role access check (Guest → Admin)',
    area: 'Auth & Security',
    expectedOutcome: 'Prompts demo role authentication banner before admin actions',
    status: 'Pass',
    lastRun: 'Dec 18, 2026 · 12:40 AM',
  },
  {
    id: 'TC-08',
    name: 'Retry failed synchronization recovery',
    area: 'Scheduling',
    expectedOutcome: 'Simulated Zocdoc 503 awaiting manual Retry Sync verification in console',
    status: 'Fail',
    lastRun: 'Dec 18, 2026 · 01:28 AM',
  },
];
