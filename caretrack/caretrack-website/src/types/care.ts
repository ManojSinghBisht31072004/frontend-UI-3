export type AppSection =
  | 'overview'
  | 'care'
  | 'workspace'
  | 'team'
  | 'settings';

export type CareTab = 'timeline' | 'residents' | 'vitals';
export type WorkspaceTab = 'log' | 'drafts';
export type TeamTab = 'directory' | 'documents' | 'gallery';
export type SettingsTab = 'facility' | 'thresholds' | 'data';

export type TimeRange = 'today' | '7d' | '30d';

export type ActivityCategory =
  | 'Daily Activities'
  | 'Meals'
  | 'Health'
  | 'Exercise'
  | 'Medication';

export type ActivityStatus = 'Completed' | 'In Progress' | 'Requires Attention';

export interface Resident {
  id: string;
  name: string;
  room: string;
  careStage: string;
  age: number;
  avatar?: string;
  initials: string;
  accentBg: string;
  primaryClinician: string;
  familyContact: string;
  status: 'Stable' | 'Monitoring' | 'Recovery';
  heartRate: number;
  bloodPressure: string;
  spO2: number;
  mobilityScore: number;
  fluidIntakeL: number;
  fluidTargetL: number;
  lastUpdated: string;
}

export interface ActivityMedia {
  id: string;
  src: string;
  caption: string;
  album: 'Mobility' | 'Nutrition' | 'Recreation' | 'Clinical';
  date: string;
  residentId: string;
}

export interface ActivityRecord {
  id: string;
  residentId: string;
  residentName: string;
  room: string;
  caregiverName: string;
  caregiverRole: string;
  category: ActivityCategory;
  status: ActivityStatus;
  timestamp: string;
  dateGroup: 'Today' | 'Yesterday' | 'This Week';
  summary: string;
  detailedNotes?: string;
  vitalsSnapshot?: {
    heartRate?: number;
    bloodPressure?: string;
    spO2?: number;
  };
  media?: ActivityMedia[];
  isDraft?: boolean;
}

export interface VitalPoint {
  label: string;
  heartRate: number;
  systolic: number;
  diastolic: number;
  spO2: number;
  mobility: number;
  fluidL: number;
  recordedBy: string;
  time: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  shift: string;
  status: 'On Duty' | 'Break' | 'Off Shift';
  assignedCount: number;
  email: string;
  phone: string;
  avatar?: string;
  initials: string;
  tone: string;
}

export interface CareDocument {
  id: string;
  title: string;
  category: 'Clinical Summary' | 'PT Assessment' | 'Medication Audit' | 'Family Brief';
  residentName: string;
  updatedAt: string;
  author: string;
  size: string;
  summary: string;
}

export interface AlertThresholds {
  minHeartRate: number;
  maxHeartRate: number;
  minSpO2: number;
  dailyFluidTargetL: number;
}

export interface FacilitySettings {
  facilityName: string;
  wingName: string;
  leadClinician: string;
  autoNotifyFamily: boolean;
  dailyDigestEmail: boolean;
  attentionEscalationMinutes: number;
  thresholds: AlertThresholds;
}
