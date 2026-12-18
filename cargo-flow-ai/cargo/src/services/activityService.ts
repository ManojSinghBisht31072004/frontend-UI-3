import { INITIAL_ACTIVITY_LOGS } from '@/data/mockData';
import { readStorage, writeStorage } from '@/services/storage';
import type { ActivityLog } from '@/types/logistics';

const STORAGE_KEY = 'activity_logs';

export const activityService = {
  getAll(): ActivityLog[] {
    return readStorage<ActivityLog[]>(STORAGE_KEY, INITIAL_ACTIVITY_LOGS);
  },

  addLog(entry: Omit<ActivityLog, 'id' | 'timestamp'>): ActivityLog[] {
    const newEntry: ActivityLog = {
      ...entry,
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().slice(0, 19).replace('T', ' '),
    };
    const updated = [newEntry, ...this.getAll()];
    writeStorage(STORAGE_KEY, updated);
    return updated;
  },
};
