export type UserRole =
  | 'Administrator'
  | 'Finance Manager'
  | 'Operations Analyst'
  | 'Read-only Viewer';

export type DateRangeOption = '7d' | '30d' | '90d';

export type TransactionStatus =
  | 'Completed'
  | 'Pending'
  | 'Processing'
  | 'Failed'
  | 'Reversed';

export type PaymentMethod = 'ACH' | 'FedNow' | 'SWIFT' | 'SEPA' | 'CHIPS' | 'Card';

export interface ProcessingStep {
  label: string;
  timestamp: string;
  state: 'done' | 'current' | 'error';
  detail: string;
}

export interface Transaction {
  id: string;
  reference: string;
  counterparty: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  direction: 'Incoming' | 'Outgoing';
  amount: number;
  currency: 'USD' | 'EUR' | 'GBP';
  method: PaymentMethod;
  date: string;
  time: string;
  status: TransactionStatus;
  fee: number;
  flaggedReason?: string;
  apiResponseCode: number;
  apiLatencyMs: number;
  apiSummary: string;
  errorDetail?: string;
  timeline: ProcessingStep[];
  relatedEvents: string[];
}

export interface BankAccount {
  id: string;
  name: string;
  accountNumber: string;
  institution: string;
  type: 'Treasury' | 'Operating' | 'Settlement' | 'Escrow';
  currency: 'USD' | 'EUR' | 'GBP';
  balance: number;
  availableBalance: number;
  dailyLimit: number;
  status: 'Active' | 'Restricted';
}

export interface Beneficiary {
  id: string;
  name: string;
  bankName: string;
  routingCode: string;
  accountMask: string;
  rail: PaymentMethod;
  currency: 'USD' | 'EUR' | 'GBP';
  verified: boolean;
}

export interface TransferRecord {
  id: string;
  fromAccount: string;
  toLabel: string;
  type: 'Internal' | 'Beneficiary Wire';
  amount: number;
  currency: 'USD' | 'EUR' | 'GBP';
  rail: PaymentMethod;
  date: string;
  status: 'Completed' | 'Processing' | 'Pending' | 'Failed';
  memo: string;
}

export interface Customer {
  id: string;
  name: string;
  company: string;
  email: string;
  avatar: string;
  tier: 'Enterprise' | 'Growth' | 'Institutional';
  status: 'Active' | 'Under Review' | 'Suspended';
  kycVerified: boolean;
  country: string;
  totalVolume: number;
  accountCount: number;
  lastActivity: string;
  riskScore: 'Low' | 'Medium' | 'Elevated';
  ibanOrAccount: string;
  timeline: {
    id: string;
    title: string;
    timestamp: string;
    category: 'KYC' | 'Payment' | 'Account';
  }[];
}

export interface AuditLogEvent {
  id: string;
  timestamp: string;
  actor: string;
  actorRole: UserRole;
  category: 'User Action' | 'Transaction Event' | 'API Event' | 'Login Event' | 'Failed Operation';
  action: string;
  resource: string;
  ipAddress: string;
  status: 'Success' | 'Warning' | 'Failed';
  requestId: string;
  payloadSummary: string;
}

export interface ActiveSession {
  id: string;
  device: string;
  location: string;
  ipAddress: string;
  lastActive: string;
  current: boolean;
}

export interface ApiEndpointConfig {
  id: string;
  label: string;
  endpoint: string;
  authMethod: string;
  status: 'Connected' | 'Degraded' | 'Disconnected';
  lastSuccessfulRequest: string;
  errorCount24h: number;
  avgLatencyMs: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  severity: 'info' | 'warning' | 'error';
  read: boolean;
  targetPath: string;
}

export interface VolumeSeriesPoint {
  label: string;
  volume: number;
  incoming: number;
  outgoing: number;
  count: number;
}

export interface TestSuiteStat {
  id: string;
  category: 'Unit & Store (Vitest)' | 'Component (Vue Test Utils)' | 'E2E Workflows (Playwright)' | 'Accessibility & Contrast';
  suiteName: string;
  totalTests: number;
  passed: number;
  failed: number;
  coveragePct: number;
  durationSec: number;
  lastRun: string;
}
