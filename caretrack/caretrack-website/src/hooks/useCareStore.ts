import { useCallback, useEffect, useState } from 'react';
import { INITIAL_ACTIVITIES } from '../data/activities';
import { INITIAL_RESIDENTS } from '../data/residents';
import {
  ActivityCategory,
  ActivityMedia,
  ActivityRecord,
  ActivityStatus,
  FacilitySettings,
  Resident,
} from '../types/care';
import { formatTimeNow } from '../utils/formatters';
import {
  DEFAULT_SETTINGS,
  loadFromStorage,
  saveToStorage,
  STORAGE_KEYS,
} from '../utils/storage';

export interface NewActivityInput {
  residentId: string;
  category: ActivityCategory;
  status: ActivityStatus;
  summary: string;
  detailedNotes?: string;
  heartRate?: number;
  bloodPressure?: string;
  spO2?: number;
  media?: ActivityMedia[];
  isDraft?: boolean;
}

export function useCareStore() {
  const [residents] = useState<Resident[]>(INITIAL_RESIDENTS);
  const [selectedResidentId, setSelectedResidentId] = useState<string>(INITIAL_RESIDENTS[0].id);
  const [activities, setActivities] = useState<ActivityRecord[]>(() =>
    loadFromStorage(STORAGE_KEYS.activities, INITIAL_ACTIVITIES)
  );
  const [settings, setSettings] = useState<FacilitySettings>(() =>
    loadFromStorage(STORAGE_KEYS.settings, DEFAULT_SETTINGS)
  );

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.activities, activities);
  }, [activities]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.settings, settings);
  }, [settings]);

  const selectedResident =
    residents.find((r) => r.id === selectedResidentId) ?? residents[0];

  const addActivity = useCallback(
    (input: NewActivityInput) => {
      const resident = residents.find((r) => r.id === input.residentId) ?? residents[0];
      const record: ActivityRecord = {
        id: `act-${Date.now()}`,
        residentId: resident.id,
        residentName: resident.name,
        room: resident.room,
        caregiverName: settings.leadClinician,
        caregiverRole: 'Lead Physician',
        category: input.category,
        status: input.status,
        timestamp: input.isDraft ? 'Draft · Today' : formatTimeNow(),
        dateGroup: 'Today',
        summary: input.summary.trim(),
        detailedNotes: input.detailedNotes?.trim() || undefined,
        vitalsSnapshot:
          input.heartRate || input.bloodPressure || input.spO2
            ? {
                heartRate: input.heartRate,
                bloodPressure: input.bloodPressure || undefined,
                spO2: input.spO2,
              }
            : undefined,
        media: input.media && input.media.length > 0 ? input.media : undefined,
        isDraft: input.isDraft ?? false,
      };
      setActivities((prev) => [record, ...prev]);
      return record;
    },
    [residents, settings.leadClinician]
  );

  const publishDraft = useCallback((id: string) => {
    setActivities((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              isDraft: false,
              status: item.status === 'In Progress' ? 'Completed' : item.status,
              timestamp: formatTimeNow(),
            }
          : item
      )
    );
  }, []);

  const deleteActivity = useCallback((id: string) => {
    setActivities((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const resolveAttention = useCallback((id: string) => {
    setActivities((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: 'Completed' } : item
      )
    );
  }, []);

  const updateSettings = useCallback((partial: Partial<FacilitySettings>) => {
    setSettings((prev) => ({ ...prev, ...partial }));
  }, []);

  const resetAllData = useCallback(() => {
    setActivities(INITIAL_ACTIVITIES);
    setSettings(DEFAULT_SETTINGS);
    setSelectedResidentId(INITIAL_RESIDENTS[0].id);
  }, []);

  return {
    residents,
    selectedResident,
    selectedResidentId,
    setSelectedResidentId,
    activities,
    publishedActivities: activities.filter((a) => !a.isDraft),
    draftActivities: activities.filter((a) => a.isDraft),
    settings,
    addActivity,
    publishDraft,
    deleteActivity,
    resolveAttention,
    updateSettings,
    resetAllData,
  };
}
