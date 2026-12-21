import { Link } from 'react-router-dom';
import { AlertTriangle, Check, Plus, Trash2 } from 'lucide-react';
import { ArtistVisual } from '@/src/components/ArtistVisual';
import { EnrichedPerformance } from '@/src/types/festival';
import { formatTimeRange } from '@/src/utils/schedule';

interface PerformanceRowProps {
  performance: EnrichedPerformance;
  isSaved: boolean;
  onToggle: (performanceId: string) => void;
  conflicts?: EnrichedPerformance[];
  mode?: 'timetable' | 'my-night';
  showDay?: boolean;
}

export function PerformanceRow({
  performance,
  isSaved,
  onToggle,
  conflicts = [],
  mode = 'timetable',
  showDay = false,
}: PerformanceRowProps) {
  const hasConflict = conflicts.length > 0;

  return (
    <article
      className={`group flex flex-col gap-3 rounded-2xl border p-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-4 transition-colors ${
        hasConflict
          ? 'border-[#FF6B2C]/55 bg-[#1D1715]'
          : 'border-white/8 bg-[#14171D] hover:border-white/16'
      }`}
    >
      <Link
        to={`/artists/${performance.artist.slug}`}
        className="flex min-w-0 flex-1 items-center gap-3.5"
      >
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-white/10">
          <ArtistVisual artist={performance.artist} size="thumb" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#9EA4B0]">
            <span className="font-mono-tabular font-semibold text-[#F4F5F7]">
              {formatTimeRange(performance.startTime, performance.endTime)}
            </span>
            {showDay && (
              <>
                <span aria-hidden="true">·</span>
                <span>{performance.day.label}</span>
              </>
            )}
          </div>

          <h3 className="mt-0.5 truncate font-display text-2xl font-extrabold leading-tight text-[#F4F5F7] group-hover:text-[#C8FF00] transition-colors">
            {performance.artist.name}
          </h3>

          <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-xs text-[#9EA4B0]">
            <span style={{ color: performance.stage.accentHex }} className="font-semibold">
              {performance.stage.name}
            </span>
            <span aria-hidden="true">·</span>
            <span>{performance.artist.genre}</span>
          </p>

          {hasConflict && (
            <p className="mt-2 inline-flex items-start gap-1.5 text-xs font-medium text-[#FF9F75]">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF6B2C]" />
              <span>
                Overlaps with{' '}
                {conflicts.map((c) => `${c.artist.name} (${c.stage.shortName})`).join(', ')}
              </span>
            </p>
          )}
        </div>
      </Link>

      <div className="flex shrink-0 items-center justify-end gap-2 sm:pl-2">
        {mode === 'my-night' ? (
          <button
            type="button"
            onClick={() => onToggle(performance.id)}
            aria-label={`Remove ${performance.artist.name} from My Night`}
            className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-1.5 rounded-xl border border-white/14 bg-[#1B1F27] px-4 text-sm font-medium text-[#F4F5F7] hover:border-[#FF6B2C] hover:text-[#FF9F75] transition-colors whitespace-nowrap"
          >
            <Trash2 className="h-4 w-4" />
            <span>Remove</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onToggle(performance.id)}
            aria-label={
              isSaved
                ? `Remove ${performance.artist.name} from My Night`
                : `Add ${performance.artist.name} to My Night`
            }
            className={`inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-1.5 rounded-xl px-4 text-sm font-semibold transition-colors whitespace-nowrap ${
              isSaved
                ? 'bg-[#C8FF00] text-[#0B0C0E] hover:bg-[#D6FF3D]'
                : 'border border-white/14 bg-[#1B1F27] text-[#F4F5F7] hover:border-[#C8FF00] hover:text-[#C8FF00]'
            }`}
          >
            {isSaved ? (
              <>
                <Check className="h-4 w-4" />
                <span>Saved</span>
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                <span>My Night</span>
              </>
            )}
          </button>
        )}
      </div>
    </article>
  );
}
