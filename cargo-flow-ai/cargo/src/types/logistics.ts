export type DocumentType =
  | 'Commercial Invoice'
  | 'Bill of Lading (BOL)'
  | 'Air Waybill (AWB)'
  | 'Proof of Delivery (POD)';

export type ValidationStatus =
  | 'Validated'
  | 'Needs Review'
  | 'Approved'
  | 'Rejected';

export type FieldStatus = 'verified' | 'warning' | 'missing';

export interface ExtractedField {
  key: keyof ExtractedDocumentFields;
  label: string;
  value: string;
  confidence: number; // 0 to 100
  status: FieldStatus;
  note?: string;
}

export interface ExtractedDocumentFields {
  documentNumber: string;
  shipper: string;
  consignee: string;
  origin: string;
  destination: string;
  shipmentReference: string;
  issueDate: string;
  totalAmount: string;
  currency: string;
  packageCount: string;
  weight: string;
}

export interface LogisticsDocument {
  id: string;
  fileName: string;
  fileType: 'PDF' | 'JPG' | 'PNG' | 'SVG';
  fileSize: string;
  previewUrl: string;
  documentType: DocumentType;
  uploadedAt: string;
  validationStatus: ValidationStatus;
  overallConfidence: number;
  fields: ExtractedField[];
  isUserUploaded?: boolean;
  reviewerNotes?: string;
}

export type ShipmentStatus =
  | 'In Transit'
  | 'Delivered'
  | 'Delayed'
  | 'Customs Hold'
  | 'Exception';

export interface ShipmentEvent {
  id: string;
  timestamp: string;
  location: string;
  title: string;
  description: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

export interface Shipment {
  id: string;
  reference: string;
  customer: string;
  carrier: string;
  mode: 'Ocean' | 'Air' | 'Road';
  origin: string;
  originCode: string;
  destination: string;
  destinationCode: string;
  departureDate: string;
  estimatedDelivery: string;
  status: ShipmentStatus;
  progress: number;
  linkedDocumentIds: string[];
  exceptions: string[];
  events: ShipmentEvent[];
}

export type AutomationStatus = 'Active' | 'Paused';

export interface AutomationTemplate {
  id: string;
  name: string;
  category: 'Document AI' | 'Tracking' | 'Governance';
  description: string;
  trigger: string;
  actions: string[];
  status: AutomationStatus;
  lastExecuted: string;
  executions: number;
  successRate: number;
  avgDuration: string;
}

export type WorkflowNodeCategory =
  | 'trigger'
  | 'classifier'
  | 'ai'
  | 'validation'
  | 'condition'
  | 'approval'
  | 'database'
  | 'notification';

export interface WorkflowNodeData extends Record<string, unknown> {
  label: string;
  subtitle: string;
  category: WorkflowNodeCategory;
  configSummary: string;
  endpointOrModel?: string;
  timeoutSec?: number;
  enabled: boolean;
  executionState?: 'idle' | 'running' | 'completed' | 'failed';
}

export type ActivityStatus = 'Success' | 'Failed' | 'Pending';

export interface ActivityLog {
  id: string;
  timestamp: string;
  workflowName: string;
  trigger: string;
  reference: string;
  status: ActivityStatus;
  duration: string;
  errorDetails?: string;
}

export type IntegrationStatus =
  | 'Connected (Demo)'
  | 'Not Connected'
  | 'Configuration Required';

export interface IntegrationConfig {
  id: string;
  name: string;
  category: string;
  description: string;
  status: IntegrationStatus;
  endpointUrl: string;
  apiKeyConfigured: boolean;
  apiKeyMask: string;
  lastSynced: string;
  envVariableHint: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  highlights?: { label: string; value: string; route?: string }[];
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: 'success' | 'info' | 'warning' | 'error';
}
