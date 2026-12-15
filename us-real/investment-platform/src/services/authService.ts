import { InvestorUser, SavedAnalysisRecord } from '@/types/investment';

const STORAGE_KEYS = {
  user: 'crestline_demo_user_v1',
  savedPropertyIds: 'crestline_saved_properties_v1',
  watchlistIds: 'crestline_watchlist_properties_v1',
  savedAnalyses: 'crestline_saved_analyses_v1',
};

export function isSupabaseConfigured(): boolean {
  return Boolean(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY);
}

export function getStoredUser(): InvestorUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.user);
    return raw ? (JSON.parse(raw) as InvestorUser) : null;
  } catch {
    return null;
  }
}

export function saveStoredUser(user: InvestorUser | null): void {
  if (!user) {
    localStorage.removeItem(STORAGE_KEYS.user);
    return;
  }
  localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
}

export function getSavedPropertyIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.savedPropertyIds);
    return raw ? (JSON.parse(raw) as string[]) : ['prop-aus-01', 'prop-clt-02', 'prop-tpa-03'];
  } catch {
    return ['prop-aus-01', 'prop-clt-02', 'prop-tpa-03'];
  }
}

export function setSavedPropertyIds(ids: string[]): void {
  localStorage.setItem(STORAGE_KEYS.savedPropertyIds, JSON.stringify(ids));
}

export function getWatchlistIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.watchlistIds);
    return raw ? (JSON.parse(raw) as string[]) : ['prop-cmh-05', 'prop-bna-07'];
  } catch {
    return ['prop-cmh-05', 'prop-bna-07'];
  }
}

export function setWatchlistIds(ids: string[]): void {
  localStorage.setItem(STORAGE_KEYS.watchlistIds, JSON.stringify(ids));
}

export function getSavedAnalyses(): SavedAnalysisRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.savedAnalyses);
    return raw ? (JSON.parse(raw) as SavedAnalysisRecord[]) : [];
  } catch {
    return [];
  }
}

export function setSavedAnalyses(records: SavedAnalysisRecord[]): void {
  localStorage.setItem(STORAGE_KEYS.savedAnalyses, JSON.stringify(records));
}
