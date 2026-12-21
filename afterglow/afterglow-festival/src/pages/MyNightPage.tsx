import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CalendarDays, Heart, Smartphone, Trash2 } from 'lucide-react';
import { PerformanceRow } from '@/src/components/PerformanceRow';
import { FESTIVAL_CONFIG } from '@/src/config';
import { FESTIVAL_DAYS } from '@/src/data/days';
import { useMyNight } from '@/src/hooks/useMyNight';
import { FestivalDayId } from '@/src/types/festival';

export function MyNightPage() {
  const { savedPerformances, conflictMap, totalConflictsCount, removePerformance, clearAll } = useMyNight();
  const [selectedDay, setSelectedDay] = useState<FestivalDayId | 'all'>('all');
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const visiblePerformances = useMemo(() => {
    if (selectedDay === 'all') return savedPerformances;
    return savedPerformances.filter((p) => p.dayId === selectedDay);
  }, [savedPerformances, selectedDay]);

  const countsByDay = useMemo(() => {
    const counts: Record<FestivalDayId, number> = { fri: 0, sat: 0, sun: 0 };
    for (const p of savedPerformances) {
      counts[p.dayId] += 1;
    }
    return counts;
  }, [savedPerformances]);

  return (
    <div className="min-h-screen bg-[#0B0C0E] pb-16">
      <section className="border-b border-white/8 bg-[#111317] pt-8 pb-6 sm:pt-12 sm:pb-8">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#F4F5F7]">
                My Night
              </h1>
              <p className="mt-2 inline-flex items-center gap-2 text-sm text-[#C7CCD6]">
                <Smartphone className="h-4 w-4 shrink-0 text-[#C8FF00]" />
                <span>{FESTIVAL_CONFIG.localScheduleNotice}</span>
              </p>
            </div>

            {savedPerformances.length > 0 && (
              <button
                type="button"
                onClick={() => setConfirmClearOpen(true)}
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-white/14 bg-[#171A20] px-4 text-xs font-semibold text-[#C7CCD6] hover:border-[#FF6B2C] hover:text-[#FF9F75] transition-colors self-start sm:self-auto"
              >
                <Trash2 className="h-4 w-4" />
                <span>Clear All</span>
              </button>
            )}
          </div>

          {savedPerformances.length > 0 && (
            <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setSelectedDay('all')}
                className={`min-h-[42px] shrink-0 rounded-xl px-4 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                  selectedDay === 'all'
                    ? 'bg-[#C8FF00] text-[#0B0C0E]'
                    : 'border border-white/12 bg-[#14171D] text-[#C7CCD6]'
                }`}
              >
                All Days ({savedPerformances.length})
              </button>
              {FESTIVAL_DAYS.map((day) => (
                <button
                  key={day.id}
                  type="button"
                  onClick={() => setSelectedDay(day.id)}
                  className={`min-h-[42px] shrink-0 rounded-xl px-4 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                    selectedDay === day.id
                      ? 'bg-[#C8FF00] text-[#0B0C0E]'
                      : 'border border-white/12 bg-[#14171D] text-[#C7CCD6]'
                  }`}
                >
                  {day.label} ({countsByDay[day.id]})
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pt-6 sm:px-6 lg:px-8">
        {totalConflictsCount > 0 && (
          <div
            role="alert"
            className="mb-5 flex items-start gap-3 rounded-2xl border border-[#FF6B2C]/50 bg-[#1F1714] p-4"
          >
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6B2C]" />
            <div>
              <h2 className="text-sm font-bold text-[#FFD4BF]">Schedule Overlap Detected</h2>
              <p className="mt-0.5 text-xs sm:text-sm text-[#E5B8A3]">
                {totalConflictsCount} saved {totalConflictsCount === 1 ? 'set overlaps' : 'sets overlap'} with another performance on the same day. Check the highlighted rows below to decide which stage to prioritize.
              </p>
            </div>
          </div>
        )}

        {savedPerformances.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/18 bg-[#14171D] px-6 py-14 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#C8FF00]/12 text-[#C8FF00]">
              <Heart className="h-7 w-7" />
            </div>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-[#F4F5F7]">
              Your Night Is Wide Open
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#9EA4B0]">
              Tap the My Night button on any artist or set time to build your chronological festival plan. No login needed—everything stays saved right on this device.
            </p>
            <Link
              to="/lineup"
              className="mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#C8FF00] px-7 text-sm font-bold text-[#0B0C0E] hover:bg-[#D6FF3D] transition-colors"
            >
              <CalendarDays className="h-4 w-4" />
              <span>Browse Lineup</span>
            </Link>
          </div>
        ) : visiblePerformances.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#14171D] p-10 text-center">
            <p className="font-display text-2xl font-bold text-[#F4F5F7]">
              Nothing saved for this day yet
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setSelectedDay('all')}
                className="min-h-[42px] rounded-full border border-white/20 px-5 text-sm font-semibold text-[#F4F5F7]"
              >
                Show All Days
              </button>
              <Link
                to={`/lineup?day=${selectedDay}`}
                className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#C8FF00] px-5 text-sm font-bold text-[#0B0C0E]"
              >
                Explore This Day
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {visiblePerformances.map((perf) => (
              <PerformanceRow
                key={perf.id}
                performance={perf}
                isSaved
                mode="my-night"
                showDay={selectedDay === 'all'}
                onToggle={removePerformance}
                conflicts={conflictMap[perf.id] || []}
              />
            ))}
          </div>
        )}

        <p className="mt-8 text-center text-xs text-[#737A87]">
          Note: My Night uses browser localStorage on this device only. Clearing browser data resets your list, and plans do not sync across phones or laptops.
        </p>
      </section>

      {/* In-app Clear Confirmation Modal (never uses window.confirm) */}
      {confirmClearOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="clear-modal-title"
        >
          <div className="w-full max-w-sm rounded-2xl border border-white/14 bg-[#171A20] p-6">
            <h2 id="clear-modal-title" className="font-display text-2xl font-extrabold text-[#F4F5F7]">
              Clear Your My Night Plan?
            </h2>
            <p className="mt-2 text-sm text-[#9EA4B0]">
              This will remove all {savedPerformances.length} saved performances from this device.
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmClearOpen(false)}
                className="min-h-[42px] rounded-xl border border-white/14 px-4 text-sm font-semibold text-[#F4F5F7]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  clearAll();
                  setConfirmClearOpen(false);
                }}
                className="min-h-[42px] rounded-xl bg-[#FF6B2C] px-4 text-sm font-bold text-[#0B0C0E]"
              >
                Clear Schedule
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
