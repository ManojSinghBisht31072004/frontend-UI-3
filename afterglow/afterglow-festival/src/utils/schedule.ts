import { ARTISTS } from '@/src/data/artists';
import { FESTIVAL_DAYS } from '@/src/data/days';
import { SCHEDULE } from '@/src/data/schedule';
import { STAGES } from '@/src/data/stages';
import { EnrichedPerformance, FestivalDayId } from '@/src/types/festival';

const DAY_ORDER: Record<FestivalDayId, number> = {
  fri: 0,
  sat: 1,
  sun: 2,
};

export function parseTimeToMinutes(hhmm: string): number {
  const [hoursStr, minutesStr] = hhmm.split(':');
  const hours = Number(hoursStr);
  const minutes = Number(minutesStr);
  return hours * 60 + minutes;
}

export function formatTime12Hour(hhmm: string): string {
  const [hoursStr, minutesStr] = hhmm.split(':');
  let hours = Number(hoursStr) % 24;
  const period = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  return `${hours}:${minutesStr} ${period}`;
}

export function formatTimeRange(start: string, end: string): string {
  return `${formatTime12Hour(start)} – ${formatTime12Hour(end)}`;
}

export const ENRICHED_SCHEDULE: EnrichedPerformance[] = SCHEDULE.map((perf) => {
  const artist = ARTISTS.find((a) => a.id === perf.artistId)!;
  const stage = STAGES.find((s) => s.id === perf.stageId)!;
  const day = FESTIVAL_DAYS.find((d) => d.id === perf.dayId)!;
  return {
    ...perf,
    artist,
    stage,
    day,
    startMinutes: parseTimeToMinutes(perf.startTime),
    endMinutes: parseTimeToMinutes(perf.endTime),
  };
}).sort((a, b) => {
  const dayDiff = DAY_ORDER[a.dayId] - DAY_ORDER[b.dayId];
  if (dayDiff !== 0) return dayDiff;
  return a.startMinutes - b.startMinutes;
});

export function getPerformancesForArtist(artistId: string): EnrichedPerformance[] {
  return ENRICHED_SCHEDULE.filter((p) => p.artistId === artistId);
}

export function doPerformancesOverlap(a: EnrichedPerformance, b: EnrichedPerformance): boolean {
  if (a.id === b.id || a.dayId !== b.dayId) return false;
  return a.startMinutes < b.endMinutes && b.startMinutes < a.endMinutes;
}

export function getConflictsForPerformance(
  target: EnrichedPerformance,
  savedPerformances: EnrichedPerformance[]
): EnrichedPerformance[] {
  return savedPerformances.filter((item) => doPerformancesOverlap(target, item));
}

export function buildConflictMap(savedPerformances: EnrichedPerformance[]): Record<string, EnrichedPerformance[]> {
  const map: Record<string, EnrichedPerformance[]> = {};
  for (const perf of savedPerformances) {
    const conflicts = savedPerformances.filter((other) => doPerformancesOverlap(perf, other));
    if (conflicts.length > 0) {
      map[perf.id] = conflicts;
    }
  }
  return map;
}
