import { INITIAL_INTEGRATIONS } from '@/data/mockData';
import { readStorage, writeStorage } from '@/services/storage';
import type { IntegrationConfig } from '@/types/logistics';

const STORAGE_KEY = 'integrations';

export const settingsService = {
  getIntegrations(): IntegrationConfig[] {
    return readStorage<IntegrationConfig[]>(STORAGE_KEY, INITIAL_INTEGRATIONS);
  },

  updateIntegration(
    id: string,
    endpointUrl: string,
    apiKeyInput: string
  ): IntegrationConfig[] {
    const trimmedKey = apiKeyInput.trim();
    const mask =
      trimmedKey.length >= 6
        ? `${trimmedKey.slice(0, 4)}••••••••••••${trimmedKey.slice(-4)}`
        : trimmedKey.length > 0
        ? '••••••••••••'
        : '';

    const updated = this.getIntegrations().map((item) => {
      if (item.id !== id) return item;
      const configured = Boolean(endpointUrl.trim()) && (item.apiKeyConfigured || trimmedKey.length > 0);
      return {
        ...item,
        endpointUrl: endpointUrl.trim() || item.endpointUrl,
        apiKeyConfigured: item.apiKeyConfigured || trimmedKey.length > 0,
        apiKeyMask: mask || item.apiKeyMask,
        status: configured ? ('Connected (Demo)' as const) : ('Configuration Required' as const),
        lastSynced: configured ? 'Configured in Demo Session' : item.lastSynced,
      };
    });

    writeStorage(STORAGE_KEY, updated);
    return updated;
  },
};
