const STORAGE_PREFIX = 'cargoflow_ai_v1_';

export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${key}`);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(value));
  } catch {
    // Ignore quota errors in private browsing
  }
}

export function clearAllDemoStorage(): void {
  try {
    const keys = Object.keys(window.localStorage);
    for (const k of keys) {
      if (k.startsWith(STORAGE_PREFIX)) {
        window.localStorage.removeItem(k);
      }
    }
  } catch {
    // Ignore storage access errors
  }
}
