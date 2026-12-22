import type { PawcareState } from '@/types';
import { BRAND_CONFIG } from '@/config';

export function loadState(): PawcareState | null {
  try {
    const raw = window.localStorage.getItem(BRAND_CONFIG.storageKey);
    if (!raw) return null;
    return JSON.parse(raw) as PawcareState;
  } catch {
    return null;
  }
}

export function saveState(state: PawcareState): void {
  try {
    window.localStorage.setItem(BRAND_CONFIG.storageKey, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

export function clearState(): void {
  try {
    window.localStorage.removeItem(BRAND_CONFIG.storageKey);
  } catch {
    // Ignore storage removal errors
  }
}
