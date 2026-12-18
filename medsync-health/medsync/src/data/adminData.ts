import type { AlertEvent, AlertRule, IntegrationItem, SyncErrorLog } from '@/types/healthcare';

export interface SchedulingProviderConfig {
  id: string;
  name: string;
  protocol: string;
  connected: boolean;
  lastSuccessfulSync: string;
  failedSyncCount: number;
  responseStatus: string;
  endpointLabel: string;
  syncIntervalMinutes: number;
}

export const INITIAL_INTEGRATIONS: IntegrationItem[] = [
  {
    id: 'int-scheduling',
    name: 'Unified Scheduling API',
    category: 'Scheduling',
    provider: 'Epic / Cerner / Zocdoc Adapter (Demo)',
    endpointLabel: 'POST /api/v1/scheduling/appointments',
    connected: true,
    lastSync: '2 mins ago',
    errorCount: 1,
    latencyMs: 142,
    statusNote: 'Simulated bi-directional slot polling healthy.',
  },
  {
    id: 'int-stripe',
    name: 'Stripe Billing & Webhooks',
    category: 'Payment',
    provider: 'Stripe Checkout Sandbox (Demo)',
    endpointLabel: 'POST /api/v1/webhooks/stripe',
    connected: true,
    lastSync: '4 mins ago',
    errorCount: 1,
    latencyMs: 118,
    statusNote: 'Test-mode Checkout intents & webhook signature parser active.',
  },
  {
    id: 'int-oauth',
    name: 'OAuth 2.0 Identity Provider',
    category: 'OAuth 2.0',
    provider: 'SMART on FHIR / OIDC Demo',
    endpointLabel: 'POST /oauth2/token (Placeholder)',
    connected: true,
    lastSync: '11 mins ago',
    errorCount: 1,
    latencyMs: 96,
    statusNote: 'Access token refresh simulated; secrets stored server-side in production.',
  },
  {
    id: 'int-records',
    name: 'Healthcare Record Sync',
    category: 'Healthcare Records',
    provider: 'HL7 FHIR R4 & Lab Gateway (Demo)',
    endpointLabel: 'GET /api/v1/fhir/DiagnosticReport',
    connected: true,
    lastSync: '1 hour ago',
    errorCount: 1,
    latencyMs: 204,
    statusNote: 'Sample Observation & DiagnosticReport bundle sync active.',
  },
];

export const INITIAL_SCHEDULING_PROVIDERS: SchedulingProviderConfig[] = [
  {
    id: 'prov-epic',
    name: 'Epic Systems (Demo)',
    protocol: 'FHIR R4 Appointment / Slot API',
    connected: true,
    lastSuccessfulSync: 'Dec 18, 2026 · 01:38 AM',
    failedSyncCount: 1,
    responseStatus: '200 OK (Simulated)',
    endpointLabel: 'https://sandbox.example.local/epic/fhir/R4/Slot',
    syncIntervalMinutes: 5,
  },
  {
    id: 'prov-cerner',
    name: 'Cerner / Oracle Health (Demo)',
    protocol: 'HL7 FHIR Scheduling Adapter',
    connected: true,
    lastSuccessfulSync: 'Dec 18, 2026 · 01:35 AM',
    failedSyncCount: 0,
    responseStatus: '200 OK (Simulated)',
    endpointLabel: 'https://sandbox.example.local/oracle-health/r4/Appointment',
    syncIntervalMinutes: 10,
  },
  {
    id: 'prov-zocdoc',
    name: 'Zocdoc Availability Feed (Demo)',
    protocol: 'REST Webhook + Slot Sync',
    connected: false,
    lastSuccessfulSync: 'Dec 18, 2026 · 12:10 AM',
    failedSyncCount: 2,
    responseStatus: '503 Upstream Timeout (Simulated)',
    endpointLabel: 'https://sandbox.example.local/zocdoc/v2/timeslots',
    syncIntervalMinutes: 15,
  },
];

export const INITIAL_ERROR_LOGS: SyncErrorLog[] = [
  {
    id: 'ERR-2026-409',
    integrationName: 'Zocdoc Availability Feed (Demo)',
    category: 'Scheduling Sync',
    timestamp: 'Dec 18, 2026 · 01:28 AM',
    httpStatus: 503,
    message: 'Simulated upstream provider slot lock timeout after 3000ms.',
    retryStatus: 'Pending Retry',
    resolved: false,
    payloadPreview:
      '{ "provider": "zocdoc_demo", "doctorId": "dr-elena-rostova", "slot": "2026-12-19T10:45:00Z" }',
  },
  {
    id: 'ERR-2026-408',
    integrationName: 'Stripe Billing & Webhooks',
    category: 'Payment Failure',
    timestamp: 'Dec 18, 2026 · 12:52 AM',
    httpStatus: 402,
    message: 'Simulated test card declined (insufficient_funds) on intent pi_demo_fail_9921.',
    retryStatus: 'Retried (2x)',
    resolved: false,
    payloadPreview:
      '{ "event": "payment_intent.payment_failed", "intentId": "pi_demo_fail_9921", "amount": 3000 }',
  },
  {
    id: 'ERR-2026-407',
    integrationName: 'OAuth 2.0 Identity Provider',
    category: 'Authentication',
    timestamp: 'Dec 17, 2026 · 11:14 PM',
    httpStatus: 401,
    message: 'Simulated expired short-lived OAuth bearer token during background FHIR poll.',
    retryStatus: 'Auto-Queued',
    resolved: false,
    payloadPreview:
      '{ "grant_type": "refresh_token", "client_id": "medsync_demo_client_id_placeholder", "scope": "patient/*.read" }',
  },
  {
    id: 'ERR-2026-405',
    integrationName: 'Epic Systems (Demo)',
    category: 'API Failure',
    timestamp: 'Dec 17, 2026 · 08:40 PM',
    httpStatus: 429,
    message: 'Simulated rate-limit threshold reached on sandbox patient lookup endpoint.',
    retryStatus: 'Resolved',
    resolved: true,
    payloadPreview:
      '{ "resourceType": "OperationOutcome", "issue": [{ "code": "throttled", "diagnostics": "Demo backoff applied" }] }',
  },
];

export const INITIAL_ALERT_RULES: AlertRule[] = [
  {
    id: 'rule-sync',
    label: 'Failed API Synchronization Alerts',
    description: 'Notify operations engineers immediately when an EHR or scheduling sync fails twice.',
    channel: 'Email',
    enabled: true,
    recipient: 'ops-alerts@medsync-prototype.example',
  },
  {
    id: 'rule-payment',
    label: 'Stripe Payment & Webhook Failure Alerts',
    description: 'Trigger alert on HTTP 4xx/5xx webhook responses or failed patient copay intents.',
    channel: 'Email',
    enabled: true,
    recipient: 'billing-ops@medsync-prototype.example',
  },
  {
    id: 'rule-oauth',
    label: 'OAuth 2.0 Token & Authentication Alerts',
    description: 'Send alert when OAuth refresh tokens fail or expire before scheduled renewal.',
    channel: 'Admin Console',
    enabled: true,
    recipient: 'security-team@medsync-prototype.example',
  },
];

export const INITIAL_ALERT_HISTORY: AlertEvent[] = [
  {
    id: 'ALR-91',
    title: 'Zocdoc Demo Feed returned 503 Timeout (ERR-2026-409)',
    severity: 'Critical',
    timestamp: 'Dec 18, 2026 · 01:29 AM',
    channel: 'Email + Console',
    acknowledged: false,
  },
  {
    id: 'ALR-90',
    title: 'Stripe Sandbox Webhook retry triggered for INV-2026-4319',
    severity: 'Warning',
    timestamp: 'Dec 18, 2026 · 12:53 AM',
    channel: 'Email',
    acknowledged: false,
  },
  {
    id: 'ALR-88',
    title: 'OAuth 2.0 token auto-rotated in sandbox environment',
    severity: 'Info',
    timestamp: 'Dec 17, 2026 · 11:16 PM',
    channel: 'Console',
    acknowledged: true,
  },
];
