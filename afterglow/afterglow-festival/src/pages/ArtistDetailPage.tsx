import { Link, useParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, CalendarDays, Check, Clock, MapPin, Plus } from 'lucide-react';
import { ArtistVisual } from '@/src/components/ArtistVisual';
import { ARTISTS } from '@/src/data/artists';
import { useMyNight } from '@/src/hooks/useMyNight';
import { formatTimeRange, getPerformancesForArtist } from '@/src/utils/schedule';

export function ArtistDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const artist = ARTISTS.find((a) => a.slug === slug);
  const { isSaved, togglePerformance, getConflictsWith } = useMyNight();

  if (!artist) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-display text-4xl font-extrabold text-[#F4F5F7]">Artist Not Found</h1>
        <p className="mt-2 text-sm text-[#9EA4B0]">
          This performer isn’t on the current AFTERGLOW sample lineup.
        </p>
        <Link
          to="/lineup"
          className="mt-6 inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#C8FF00] px-7 text-sm font-bold text-[#0B0C0E]"
        >
          Back to Lineup
        </Link>
      </div>
    );
  }

  const performances = getPerformancesForArtist(artist.id);
  const relatedArtists = artist.relatedIds
    .map((id) => ARTISTS.find((a) => a.id === id))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <div className="min-h-screen bg-[#0B0C0E] pb-16">
      <div className="border-b border-white/8 bg-[#111317]">
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
          <Link
            to="/lineup"
            className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#C7CCD6] hover:text-[#C8FF00] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Lineup</span>
          </Link>
        </div>
      </div>

      {/* Hero Split */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.15fr] lg:items-start">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#14171D]">
            <ArtistVisual artist={artist} size="hero" />
          </div>

          <div className="flex flex-col">
            <p className="text-sm font-semibold text-[#C8FF00]">
              {artist.genre}
              <span aria-hidden="true" className="mx-2 text-[#5E6572]">
                ·
              </span>
              <span className="text-[#9EA4B0] font-normal">{artist.country}</span>
            </p>

            <h1 className="mt-2 font-display text-[clamp(3rem,7vw,5rem)] font-extrabold leading-[0.95] text-[#F4F5F7]">
              {artist.name}
            </h1>

            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#D2D6DF]">{artist.bio}</p>

            {/* Set times & My Night buttons */}
            <div className="mt-8">
              <h2 className="font-display text-2xl font-extrabold text-[#F4F5F7]">
                Performance Schedule
              </h2>
              <div className="mt-3 space-y-3">
                {performances.map((perf) => {
                  const saved = isSaved(perf.id);
                  const conflicts = getConflictsWith(perf);
                  return (
                    <div
                      key={perf.id}
                      className="rounded-2xl border border-white/10 bg-[#14171D] p-4 sm:p-5"
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="space-y-1">
                          <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#F4F5F7]">
                            <CalendarDays className="h-4 w-4 text-[#C8FF00]" />
                            <span>
                              {perf.day.label} ({perf.day.dateLabel})
                            </span>
                          </p>
                          <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#C7CCD6]">
                            <span className="inline-flex items-center gap-1.5 font-mono-tabular">
                              <Clock className="h-4 w-4 text-[#9EA4B0]" />
                              {formatTimeRange(perf.startTime, perf.endTime)}
                            </span>
                            <span
                              className="inline-flex items-center gap-1.5 font-semibold"
                              style={{ color: perf.stage.accentHex }}
                            >
                              <MapPin className="h-4 w-4" />
                              {perf.stage.name}
                            </span>
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => togglePerformance(perf.id)}
                          className={`inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold transition-colors whitespace-nowrap ${
                            saved
                              ? 'bg-[#C8FF00] text-[#0B0C0E] hover:bg-[#D6FF3D]'
                              : 'border border-white/20 bg-[#1B1F27] text-[#F4F5F7] hover:border-[#C8FF00] hover:text-[#C8FF00]'
                          }`}
                        >
                          {saved ? (
                            <>
                              <Check className="h-4 w-4" />
                              <span>Saved in My Night</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-4 w-4" />
                              <span>Add to My Night</span>
                            </>
                          )}
                        </button>
                      </div>

                      {conflicts.length > 0 && (
                        <p className="mt-3 flex items-start gap-2 rounded-xl border border-[#FF6B2C]/35 bg-[#201614] px-3 py-2 text-xs text-[#FF9F75]">
                          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B2C]" />
                          <span>
                            {saved ? 'Conflicts with' : 'Heads up — overlaps with'}{' '}
                            {conflicts.map((c) => `${c.artist.name} (${c.stage.shortName})`).join(', ')}{' '}
                            in your My Night plan.
                          </span>
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Related Artists */}
        {relatedArtists.length > 0 && (
          <div className="mt-16 border-t border-white/8 pt-10">
            <h2 className="font-display text-3xl font-extrabold text-[#F4F5F7]">Related Artists</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {relatedArtists.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/artists/${rel.slug}`}
                  className="group overflow-hidden rounded-2xl border border-white/8 bg-[#14171D] hover:border-[#C8FF00]/45 transition-colors"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <ArtistVisual
                      artist={rel}
                      className="transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs font-semibold text-[#C8FF00]">{rel.genre}</p>
                    <h3 className="mt-0.5 font-display text-2xl font-extrabold text-[#F4F5F7]">
                      {rel.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#9EA4B0]">{rel.country}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
