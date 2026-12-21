import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { FESTIVAL_CONFIG } from '@/src/config';
import { EnrichedPerformance } from '@/src/types/festival';
import { buildConflictMap, ENRICHED_SCHEDULE, getConflictsForPerformance } from '@/src/utils/schedule';

interface MyNightContextValue {
  savedIds: string[];
  savedPerformances: EnrichedPerformance[];
  conflictMap: Record<string, EnrichedPerformance[]>;
  totalConflictsCount: number;
  isSaved: (performanceId: string) => boolean;
  togglePerformance: (performanceId: string) => void;
  addPerformance: (performanceId: string) => void;
  removePerformance: (performanceId: string) => void;
  clearAll: () => void;
  getConflictsWith: (performance: EnrichedPerformance) => EnrichedPerformance[];
}

const MyNightContext = createContext<MyNightContextValue | null>(null);

function loadInitialSavedIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(FESTIVAL_CONFIG.storageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(ENRICHED_SCHEDULE.map((p) => p.id));
    return parsed.filter((id): id is string => typeof id === 'string' && validIds.has(id));
  } catch {
    return [];
  }
}

export function MyNightProvider({ children }: { children: ReactNode }) {
  const [savedIds, setSavedIds] = useState<string[]>(() => loadInitialSavedIds());

  useEffect(() => {
    try {
      window.localStorage.setItem(FESTIVAL_CONFIG.storageKey, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota or private browsing errors gracefully
    }
  }, [savedIds]);

  const isSaved = useCallback((performanceId: string) => savedIds.includes(performanceId), [savedIds]);

  const addPerformance = useCallback((performanceId: string) => {
    setSavedIds((prev) => (prev.includes(performanceId) ? prev : [...prev, performanceId]));
  }, []);

  const removePerformance = useCallback((performanceId: string) => {
    setSavedIds((prev) => prev.filter((id) => id !== performanceId));
  }, []);

  const togglePerformance = useCallback((performanceId: string) => {
    setSavedIds((prev) =>
      prev.includes(performanceId) ? prev.filter((id) => id !== performanceId) : [...prev, performanceId]
    );
  }, []);

  const clearAll = useCallback(() => {
    setSavedIds([]);
  }, []);

  const savedPerformances = useMemo(() => {
    const idSet = new Set(savedIds);
    return ENRICHED_SCHEDULE.filter((perf) => idSet.has(perf.id));
  }, [savedIds]);

  const conflictMap = useMemo(() => buildConflictMap(savedPerformances), [savedPerformances]);

  const totalConflictsCount = useMemo(() => Object.keys(conflictMap).length, [conflictMap]);

  const getConflictsWith = useCallback(
    (performance: EnrichedPerformance) => getConflictsForPerformance(performance, savedPerformances),
    [savedPerformances]
  );

  const value = useMemo<MyNightContextValue>(
    () => ({
      savedIds,
      savedPerformances,
      conflictMap,
      totalConflictsCount,
      isSaved,
      togglePerformance,
      addPerformance,
      removePerformance,
      clearAll,
      getConflictsWith,
    }),
    [
      savedIds,
      savedPerformances,
      conflictMap,
      totalConflictsCount,
      isSaved,
      togglePerformance,
      addPerformance,
      removePerformance,
      clearAll,
      getConflictsWith,
    ]
  );

  return <MyNightContext.Provider value={value}>{children}</MyNightContext.Provider>;
}

export function useMyNight(): MyNightContextValue {
  const ctx = useContext(MyNightContext);
  if (!ctx) {
    throw new Error('useMyNight must be used within MyNightProvider');
  }
  return ctx;
}
