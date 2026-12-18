export type VisitType = 'Video Visit' | 'In-Clinic' | 'Lab Sync';

export type SpecialtyId =
  | 'Primary Care'
  | 'Pediatrics & Family Medicine'
  | 'Mental Health'
  | 'Cardiology'
  | "Women's Health"
  | 'Lab Tests & Diagnostics';

export type UserRole = 'guest' | 'patient' | 'admin';

export interface Doctor {
  id: string;
  name: string;
  credentials: string;
  specialty: SpecialtyId;
  subspecialty: string;
  experienceYears: number;
  rating: number;
  reviewCount: number;
  avatar: string;
  clinicLocation: string;
  acceptedInsurance: string[];
  languages: string[];
  nextAvailableLabel: string;
  timeSlots: string[];
  consultationFee: number;
  copayEstimate: number;
  bio: string;
  education: string;
  ehrSystem: 'Epic FHIR' | 'Cerner / Oracle Health' | 'Zocdoc Sync';
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialty: SpecialtyId;
  doctorAvatar: string;
  visitType: VisitType;
  date: string;
  timeSlot: string;
  status: 'Confirmed' | 'Pending Sync' | 'Completed' | 'Cancelled';
  syncProvider: string;
  syncState: 'Synced' | 'Pending' | 'Failed';
  copayAmount: number;
  paymentStatus: 'Paid' | 'Pending' | 'Refunded';
  reason: string;
  confirmationCode: string;
}

export interface LabResult {
  id: string;
  testName: string;
  panelCode: string;
  orderedBy: string;
  collectedAt: string;
  syncedAt: string;
  sourceLab: 'Quest Diagnostics (Demo)' | 'Labcorp Sync (Demo)';
  status: 'Normal' | 'Attention Needed' | 'Pending';
  summary: string;
  metrics: {
    biomarker: string;
    value: string;
    range: string;
    flag: 'Normal' | 'Elevated' | 'Low';
  }[];
}

export interface Prescription {
  id: string;
  medication: string;
  dosage: string;
  instructions: string;
  prescriber: string;
  pharmacy: string;
  refillsRemaining: number;
  lastFilled: string;
  status: 'Ready for Pickup' | 'Sent via e-Rx Demo' | 'Refill Requested';
}

export interface MedicalDocument {
  id: string;
  title: string;
  category: 'Clinical Summary' | 'Lab Report' | 'Insurance Card' | 'Intake Consent';
  uploadedAt: string;
  fileSize: string;
  status: 'Verified' | 'Uploaded (Demo)' | 'Synced';
}

export interface PaymentTransaction {
  id: string;
  date: string;
  description: string;
  patientName: string;
  amount: number;
  method: string;
  status: 'Succeeded' | 'Pending' | 'Failed' | 'Refunded';
  stripeIntentId: string;
  webhookStatus: 'Delivered (200)' | 'Retrying' | 'Failed (502)';
  invoiceNumber: string;
}

export interface IntegrationItem {
  id: string;
  name: string;
  category: 'Scheduling' | 'Payment' | 'OAuth 2.0' | 'Healthcare Records';
  provider: string;
  endpointLabel: string;
  connected: boolean;
  lastSync: string;
  errorCount: number;
  latencyMs: number;
  statusNote: string;
}

export interface SyncErrorLog {
  id: string;
  integrationName: string;
  category: 'API Failure' | 'Payment Failure' | 'Scheduling Sync' | 'Authentication';
  timestamp: string;
  httpStatus: number;
  message: string;
  retryStatus: 'Pending Retry' | 'Retried (2x)' | 'Auto-Queued' | 'Resolved';
  resolved: boolean;
  payloadPreview: string;
}

export interface AlertRule {
  id: string;
  label: string;
  description: string;
  channel: 'Email' | 'Webhook' | 'Admin Console';
  enabled: boolean;
  recipient: string;
}

export interface AlertEvent {
  id: string;
  title: string;
  severity: 'Critical' | 'Warning' | 'Info';
  timestamp: string;
  channel: string;
  acknowledged: boolean;
}

export interface PatientProfile {
  fullName: string;
  email: string;
  phone: string;
  dob: string;
  address: string;
  emergencyContact: string;
  insuranceProvider: string;
  memberId: string;
  groupNumber: string;
  copay: number;
  coverageStatus: 'Verified via Demo API' | 'Pending Verification';
  allergies: string[];
  conditions: string[];
}
