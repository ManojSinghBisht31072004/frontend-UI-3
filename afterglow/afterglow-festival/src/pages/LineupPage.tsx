import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CalendarDays, LayoutGrid, Search, X } from 'lucide-react';
import { ArtistVisual } from '@/src/components/ArtistVisual';
import { PerformanceRow } from '@/src/components/PerformanceRow';
import { ARTISTS } from '@/src/data/artists';
import { FESTIVAL_DAYS } from '@/src/data/days';
import { STAGES } from '@/src/data/stages';
import { useMyNight } from '@/src/hooks/useMyNight';
import { FestivalDayId, StageId } from '@/src/types/festival';
import { ENRICHED_SCHEDULE, formatTime12Hour } from '@/src/utils/schedule';

export function LineupPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialDay = (searchParams.get('day') as FestivalDayId) || 'fri';
  const validDay: FestivalDayId = FESTIVAL_DAYS.some((d) => d.id === initialDay) ? initialDay : 'fri';
  const initialStage = (searchParams.get('stage') as StageId | 'all') || 'all';
  const validStage: StageId | 'all' =
    initialStage === 'all' || STAGES.some((s) => s.id === initialStage) ? initialStage : 'all';

  const [selectedDay, setSelectedDay] = useState<FestivalDayId>(validDay);
  const [selectedStage, setSelectedStage] = useState<StageId | 'all'>(validStage);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'timetable' | 'artists'>('timetable');

  const { isSaved, togglePerformance, getConflictsWith, savedIds } = useMyNight();

  const updateDay = (day: FestivalDayId) => {
    setSelectedDay(day);
    const next = new URLSearchParams(searchParams);
    next.set('day', day);
    setSearchParams(next, { replace: true });
  };

  const updateStage = (stage: StageId | 'all') => {
    setSelectedStage(stage);
    const next = new URLSearchParams(searchParams);
    if (stage === 'all') {
      next.delete('stage');
    } else {
      next.set('stage', stage);
    }
    setSearchParams(next, { replace: true });
  };

  const filteredPerformances = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ENRICHED_SCHEDULE.filter((perf) => {
      if (perf.dayId !== selectedDay) return false;
      if (selectedStage !== 'all' && perf.stageId !== selectedStage) return false;
      if (q) {
        const hay = `${perf.artist.name} ${perf.artist.genre} ${perf.stage.name}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedDay, selectedStage, searchQuery]);

  const filteredArtists = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ARTISTS.filter((artist) => {
      if (selectedStage !== 'all') {
        const playsOnStage = ENRICHED_SCHEDULE.some(
          (p) => p.artistId === artist.id && p.stageId === selectedStage
        );
        if (!playsOnStage) return false;
      }
      if (q) {
        const hay = `${artist.name} ${artist.genre} ${artist.country}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [searchQuery, selectedStage]);

  return (
    <div className="min-h-screen bg-[#0B0C0E] pb-16">
      {/* Page header */}
      <section className="border-b border-white/8 bg-[#111317] pt-8 pb-6 sm:pt-12 sm:pb-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#F4F5F7]">
                Lineup & Timetable
              </h1>
              <p className="mt-1.5 max-w-2xl text-sm sm:text-base text-[#9EA4B0]">
                Filter by day or stage, search artists, and tap to save sets straight to your local My Night plan.
              </p>
            </div>

            <Link
              to="/my-night"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#C8FF00]/50 bg-[#14171D] px-5 text-sm font-semibold text-[#C8FF00] hover:bg-[#C8FF00] hover:text-[#0B0C0E] transition-colors whitespace-nowrap self-start sm:self-auto"
            >
              <span>My Night ({savedIds.length})</span>
            </Link>
          </div>

          {/* Search + View mode */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737A87]" />
              <label htmlFor="lineup-search" className="sr-only">
                Search artists, genres, or stages
              </label>
              <input
                id="lineup-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search artist, genre, or stage..."
                className="h-12 w-full rounded-xl border border-white/12 bg-[#0B0C0E] pl-10 pr-10 text-sm text-[#F4F5F7] placeholder:text-[#737A87] focus:border-[#C8FF00] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#9EA4B0] hover:text-[#F4F5F7]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="inline-flex rounded-xl border border-white/12 bg-[#0B0C0E] p-1 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setViewMode('timetable')}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-4 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                  viewMode === 'timetable'
                    ? 'bg-[#C8FF00] text-[#0B0C0E]'
                    : 'text-[#9EA4B0] hover:text-[#F4F5F7]'
                }`}
              >
                <CalendarDays className="h-4 w-4" />
                <span>Timetable</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('artists')}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-4 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                  viewMode === 'artists'
                    ? 'bg-[#C8FF00] text-[#0B0C0E]'
                    : 'text-[#9EA4B0] hover:text-[#F4F5F7]'
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
                <span>Artists</span>
              </button>
            </div>
          </div>

          {/* Day tabs (timetable mode) */}
          {viewMode === 'timetable' && (
            <div className="mt-5 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap" role="tablist" aria-label="Select festival day">
              {FESTIVAL_DAYS.map((day) => {
                const active = selectedDay === day.id;
                return (
                  <button
                    key={day.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => updateDay(day.id)}
                    className={`min-h-[44px] rounded-xl px-3 sm:px-5 text-xs sm:text-sm font-bold tracking-wide transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#C8FF00] text-[#0B0C0E]'
                        : 'border border-white/12 bg-[#14171D] text-[#C7CCD6] hover:border-white/30'
                    }`}
                  >
                    <span className="sm:hidden">{day.label}</span>
                    <span className="hidden sm:inline">{day.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Stage filter buttons */}
          <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => updateStage('all')}
              className={`min-h-[38px] shrink-0 rounded-lg px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                selectedStage === 'all'
                  ? 'bg-[#F4F5F7] text-[#0B0C0E]'
                  : 'border border-white/10 bg-[#14171D] text-[#9EA4B0] hover:text-[#F4F5F7]'
              }`}
            >
              All Stages
            </button>
            {STAGES.map((stage) => (
              <button
                key={stage.id}
                type="button"
                onClick={() => updateStage(stage.id)}
                className={`min-h-[38px] shrink-0 rounded-lg px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  selectedStage === stage.id
                    ? 'bg-[#F4F5F7] text-[#0B0C0E]'
                    : 'border border-white/10 bg-[#14171D] text-[#9EA4B0] hover:text-[#F4F5F7]'
                }`}
              >
                {stage.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
        {viewMode === 'timetable' ? (
          <>
            <div className="mb-4 flex items-center justify-between text-xs sm:text-sm text-[#9EA4B0]">
              <span>
                Showing <strong className="text-[#F4F5F7]">{filteredPerformances.length}</strong> sets
              </span>
              <span>Times listed locally · Overlaps highlighted in orange</span>
            </div>

            {filteredPerformances.length > 0 ? (
              <div className="space-y-3">
                {filteredPerformances.map((perf) => {
                  const saved = isSaved(perf.id);
                  const conflicts = getConflictsWith(perf);
                  return (
                    <PerformanceRow
                      key={perf.id}
                      performance={perf}
                      isSaved={saved}
                      onToggle={togglePerformance}
                      conflicts={saved ? conflicts : []}
                    />
                  );
                })}
              </div>
            ) : (
              <div className="rounded-2xl border border-white/10 bg-[#14171D] p-10 text-center">
                <p className="font-display text-2xl font-bold text-[#F4F5F7]">No performances match</p>
                <p className="mt-1 text-sm text-[#9EA4B0]">
                  Try clearing your search or selecting All Stages.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    updateStage('all');
                  }}
                  className="mt-4 min-h-[42px] rounded-full bg-[#C8FF00] px-6 text-sm font-bold text-[#0B0C0E]"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredArtists.map((artist) => {
              const sets = ENRICHED_SCHEDULE.filter((p) => p.artistId === artist.id);
              return (
                <Link
                  key={artist.id}
                  to={`/artists/${artist.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-white/8 bg-[#14171D] hover:border-[#C8FF00]/50 transition-colors"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <ArtistVisual
                      artist={artist}
                      className="transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#14171D] via-transparent to-transparent"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-semibold text-[#C8FF00]">
                      {artist.genre}
                      <span aria-hidden="true" className="mx-1.5 text-[#5E6572]">
                        ·
                      </span>
                      <span className="text-[#9EA4B0] font-normal">{artist.country}</span>
                    </p>
                    <h2 className="mt-1 font-display text-3xl font-extrabold text-[#F4F5F7]">
                      {artist.name}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm text-[#9EA4B0]">{artist.shortBio}</p>
                    <div className="mt-4 pt-3 border-t border-white/8 font-mono-tabular text-xs text-[#C7CCD6]">
                      {sets.map((s) => `${s.day.label} ${formatTime12Hour(s.startTime)} · ${s.stage.shortName}`).join(' / ')}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
