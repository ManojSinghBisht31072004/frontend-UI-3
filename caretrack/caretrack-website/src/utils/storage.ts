import { FacilitySettings } from '../types/care';

export const STORAGE_KEYS = {
  activities: 'caretrack_activities_v1',
  settings: 'caretrack_settings_v1',
} as const;

export const DEFAULT_SETTINGS: FacilitySettings = {
  facilityName: 'Oakridge Senior Residence & Rehab',
  wingName: 'East Courtyard Wing',
  leadClinician: 'Dr. Sarah Jenkins',
  autoNotifyFamily: true,
  dailyDigestEmail: true,
  attentionEscalationMinutes: 30,
  thresholds: {
    minHeartRate: 55,
    maxHeartRate: 100,
    minSpO2: 94,
    dailyFluidTargetL: 2.0,
  },
};

export function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveToStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully in restricted environments
  }
}
