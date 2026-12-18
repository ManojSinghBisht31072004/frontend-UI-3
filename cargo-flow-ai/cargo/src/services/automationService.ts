import { INITIAL_AUTOMATIONS } from '@/data/mockData';
import { readStorage, writeStorage } from '@/services/storage';
import type { AutomationTemplate } from '@/types/logistics';

const STORAGE_KEY = 'automations';

export const automationService = {
  getAll(): AutomationTemplate[] {
    return readStorage<AutomationTemplate[]>(STORAGE_KEY, INITIAL_AUTOMATIONS);
  },

  saveAll(items: AutomationTemplate[]): AutomationTemplate[] {
    writeStorage(STORAGE_KEY, items);
    return items;
  },

  toggleStatus(id: string): AutomationTemplate[] {
    const next = this.getAll().map((item) =>
      item.id === id
        ? {
            ...item,
            status: item.status === 'Active' ? ('Paused' as const) : ('Active' as const),
          }
        : item
    );
    return this.saveAll(next);
  },

  recordExecution(id: string): AutomationTemplate[] {
    const next = this.getAll().map((item) =>
      item.id === id
        ? {
            ...item,
            executions: item.executions + 1,
            lastExecuted: 'Just now',
          }
        : item
    );
    return this.saveAll(next);
  },
};
