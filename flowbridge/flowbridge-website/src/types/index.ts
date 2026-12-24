export type SubmissionStatus =
  | 'draft'
  | 'ready_to_submit'
  | 'processing'
  | 'submitted'
  | 'failed'
  | 'requires_attention';

export type PaymentStatus = 'unpaid' | 'pending' | 'successful' | 'failed';
export type PaymentMethod = 'Wise' | 'PayPal';
export type ApplicationPriority = 'Standard' | 'Priority' | 'Express';
export type LanguageCode = 'EN' | 'DE' | 'FR';

export interface UploadedFileItem {
  id: string;
  name: string;
  sizeLabel: string;
  category: string;
  uploadedAt: string;
}

export interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  state: 'completed' | 'active' | 'warning' | 'error' | 'upcoming';
}

export interface ApplicationRecord {
  id: string;
  referenceNumber: string;
  customerId: string;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  companyName: string;
  dateOfBirth: string;
  applicationType: string;
  preferredDate: string;
  priority: ApplicationPriority;
  serviceFeeEur: number;
  notes: string;
  consentAccuracy: boolean;
  consentTransfer: boolean;
  files: UploadedFileItem[];
  status: SubmissionStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentMethod;
  transactionRef: string;
  createdAt: string;
  submittedAt: string;
  updatedAt: string;
  errorMessage?: string;
  integrationResponseCode?: string;
  integrationResponseSummary?: string;
  adminNotes: string[];
  timeline: TimelineEvent[];
}

export interface PaymentRecord {
  id: string;
  transactionRef: string;
  applicationId: string;
  referenceNumber: string;
  customerName: string;
  customerEmail: string;
  method: PaymentMethod;
  amountEur: number;
  feeEur: number;
  status: PaymentStatus;
  date: string;
  description: string;
}

export interface IntegrationLogRecord {
  id: string;
  timestamp: string;
  requestId: string;
  referenceNumber: string;
  endpointLabel: string;
  status: 'delivered' | 'retrying' | 'failed' | 'queued';
  httpCode: number;
  durationMs: number;
  errorMessage?: string;
  retryCount: number;
  retryHistory: Array<{
    attempt: number;
    timestamp: string;
    outcome: string;
  }>;
}

export interface FieldMappingItem {
  id: string;
  websiteField: string;
  websiteKey: string;
  externalField: string;
  externalKey: string;
  required: boolean;
  transform: 'None' | 'Trim' | 'ISO Date' | 'E.164 Phone' | 'Uppercase';
  enabled: boolean;
}

export interface CustomerProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  companyName: string;
  joinedAt: string;
  totalApplications: number;
  marketingConsent: boolean;
  emailNotifications: boolean;
  statusAlerts: boolean;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  category: 'status' | 'payment' | 'privacy';
  relatedRef?: string;
}

export interface CookiePreferences {
  necessary: true;
  functional: boolean;
  analytics: boolean;
  consentRecorded: boolean;
  updatedAt?: string;
}

export interface GdprRequestRecord {
  id: string;
  type: 'access' | 'correction' | 'deletion';
  requesterEmail: string;
  details: string;
  status: 'received' | 'in_review' | 'completed';
  submittedAt: string;
}

export interface ApplicationDraft {
  fullName: string;
  dateOfBirth: string;
  nationality: string;
  email: string;
  phone: string;
  country: string;
  companyName: string;
  applicationType: string;
  preferredDate: string;
  priority: ApplicationPriority;
  paymentMethod: PaymentMethod;
  notes: string;
  consentAccuracy: boolean;
  consentTransfer: boolean;
  files: UploadedFileItem[];
}
