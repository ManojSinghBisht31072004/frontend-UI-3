import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, MapPin, Star } from 'lucide-react';
import { ArtistCarousel } from '@/src/components/ArtistCarousel';
import { CountdownTimer } from '@/src/components/CountdownTimer';
import { NewsletterForm } from '@/src/components/NewsletterForm';
import { PerformanceRow } from '@/src/components/PerformanceRow';
import { TicketProgressBar } from '@/src/components/TicketProgressBar';
import { FESTIVAL_CONFIG } from '@/src/config';
import { FESTIVAL_DAYS } from '@/src/data/days';
import { FESTIVAL_HIGHLIGHTS } from '@/src/data/info';
import { STAGES } from '@/src/data/stages';
import { TICKET_PRODUCTS } from '@/src/data/tickets';
import { useMyNight } from '@/src/hooks/useMyNight';
import { FestivalDayId, StageId } from '@/src/types/festival';
import { ENRICHED_SCHEDULE, formatTime12Hour } from '@/src/utils/schedule';

export function HomePage() {
  const [selectedDay, setSelectedDay] = useState<FestivalDayId>('fri');
  const [selectedStage, setSelectedStage] = useState<StageId | 'all'>('all');
  const { savedPerformances, isSaved, togglePerformance, getConflictsWith, totalConflictsCount } = useMyNight();

  // Featured carousel shows one headline slot per distinct featured artist
  const featuredPerformances = useMemo(() => {
    const order = ['dj-zenith', 'luna-rae', 'the-voyager', 'neon-horizon', 'echo-pulse', 'solar-drift'];
    return order
      .map((artistId) => ENRICHED_SCHEDULE.find((p) => p.artistId === artistId && p.isHeadliner) || ENRICHED_SCHEDULE.find((p) => p.artistId === artistId))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));
  }, []);

  const previewSchedule = useMemo(() => {
    return ENRICHED_SCHEDULE.filter((perf) => {
      if (perf.dayId !== selectedDay) return false;
      if (selectedStage !== 'all' && perf.stageId !== selectedStage) return false;
      return true;
    }).slice(0, 4);
  }, [selectedDay, selectedStage]);

  const homeTicketTiers = useMemo(
    () => TICKET_PRODUCTS.filter((t) => t.id !== 'early-bird'),
    []
  );

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-white/8 bg-[#0B0C0E]">
        <img
          src="/images/hero-main-stage.jpg"
          alt="AFTERGLOW FESTIVAL Main Stage illuminated with electric lime and amber lights over a cheering dusk crowd"
          loading="eager"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B0C0E] via-[#0B0C0E]/82 to-[#0B0C0E]/28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E] via-transparent to-[#0B0C0E]/45"
        />

        <div className="relative mx-auto flex min-h-[620px] max-w-6xl flex-col justify-center px-4 py-14 sm:px-6 sm:py-20 lg:min-h-[680px] lg:px-8">
          <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-[#D2D6DF]">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4 text-[#C8FF00]" />
              {FESTIVAL_CONFIG.datesLabel}
            </span>
            <span aria-hidden="true" className="text-[#737A87]">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-[#C8FF00]" />
              {FESTIVAL_CONFIG.locationLabel}
            </span>
          </p>

          <h1 className="mt-4 max-w-3xl font-display text-[clamp(3rem,8vw,5.4rem)] font-extrabold leading-[0.94] tracking-tight text-[#F4F5F7] text-balance">
            <span className="block">{FESTIVAL_CONFIG.heroHeadlineTop}</span>
            <span className="block">{FESTIVAL_CONFIG.heroHeadlineMid}</span>
            <span className="block text-[#C8FF00]">{FESTIVAL_CONFIG.heroHeadlineAccent}</span>
          </h1>

          <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#D2D6DF]">
            {FESTIVAL_CONFIG.heroSupporting}
          </p>

          <div className="mt-7">
            <CountdownTimer />
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to="/tickets"
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#C8FF00] px-8 text-sm font-extrabold tracking-wide text-[#0B0C0E] hover:bg-[#D6FF3D] transition-colors whitespace-nowrap"
            >
              <span>GET TICKETS</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/lineup"
              className="inline-flex min-h-[50px] items-center justify-center rounded-full border border-white/25 bg-[#0B0C0E]/55 px-8 text-sm font-bold tracking-wide text-[#F4F5F7] backdrop-blur-sm hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors whitespace-nowrap"
            >
              EXPLORE LINEUP
            </Link>
          </div>
        </div>
      </section>

      {/* 2. FEATURED ARTISTS CAROUSEL */}
      <section className="border-b border-white/8 bg-[#111317] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ArtistCarousel performances={featuredPerformances} />
        </div>
      </section>

      {/* 3. LINEUP & TIMETABLE PREVIEW */}
      <section className="border-b border-white/8 bg-[#0B0C0E] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F4F5F7]">
                Lineup & Timetable
              </h2>
              <p className="mt-1 text-sm text-[#9EA4B0]">
                Browse Friday through Sunday sets and tap to build your personal schedule.
              </p>
            </div>
            <Link
              to="/lineup"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#C8FF00] hover:text-[#D6FF3D] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Full Timetable</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Day tabs */}
          <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Festival day">
            {FESTIVAL_DAYS.map((day) => {
              const active = selectedDay === day.id;
              return (
                <button
                  key={day.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedDay(day.id)}
                  className={`min-h-[42px] rounded-xl px-4 text-xs sm:text-sm font-bold tracking-wide transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#C8FF00] text-[#0B0C0E]'
                      : 'border border-white/12 bg-[#14171D] text-[#C7CCD6] hover:border-white/30'
                  }`}
                >
                  {day.shortLabel}
                </button>
              );
            })}
          </div>

          {/* Stage filter strip */}
          <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setSelectedStage('all')}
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
                onClick={() => setSelectedStage(stage.id)}
                className={`min-h-[38px] shrink-0 rounded-lg px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  selectedStage === stage.id
                    ? 'bg-[#F4F5F7] text-[#0B0C0E]'
                    : 'border border-white/10 bg-[#14171D] text-[#9EA4B0] hover:text-[#F4F5F7]'
                }`}
              >
                {stage.shortName}
              </button>
            ))}
          </div>

          <div className="mt-6 space-y-3">
            {previewSchedule.length > 0 ? (
              previewSchedule.map((perf) => (
                <PerformanceRow
                  key={perf.id}
                  performance={perf}
                  isSaved={isSaved(perf.id)}
                  onToggle={togglePerformance}
                  conflicts={isSaved(perf.id) ? getConflictsWith(perf) : []}
                />
              ))
            ) : (
              <p className="rounded-2xl border border-white/8 bg-[#14171D] p-6 text-sm text-[#9EA4B0]">
                No sets scheduled on this stage for the selected day. Switch stages or explore the full timetable.
              </p>
            )}
          </div>

          <div className="mt-6">
            <Link
              to={`/lineup?day=${selectedDay}${selectedStage !== 'all' ? `&stage=${selectedStage}` : ''}`}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/20 px-6 text-sm font-semibold text-[#F4F5F7] hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors"
            >
              <span>View Full Timetable</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. MY NIGHT LOCAL SCHEDULE CALLOUT */}
      <section className="border-b border-white/8 bg-[#111317] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 rounded-2xl border border-dashed border-[#C8FF00]/55 bg-[#14171D] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#C8FF00]">
                <Star className="h-4 w-4 fill-[#C8FF00]" />
                <span>MY NIGHT</span>
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold leading-none text-[#F4F5F7]">
                {savedPerformances.length > 0
                  ? `${savedPerformances.length} ${savedPerformances.length === 1 ? 'set' : 'sets'} saved for your weekend.`
                  : 'Build your personal lineup. No account needed.'}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#C7CCD6]">
                {FESTIVAL_CONFIG.localScheduleNotice} Spot set overlaps automatically before you head into the crowd.
              </p>

              {savedPerformances.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm text-[#F4F5F7]">
                  {savedPerformances.slice(0, 3).map((perf) => (
                    <span key={perf.id} className="font-mono-tabular text-[#D2D6DF]">
                      <span className="text-[#C8FF00]">{formatTime12Hour(perf.startTime)}</span>{' '}
                      {perf.artist.name}
                    </span>
                  ))}
                  {savedPerformances.length > 3 && (
                    <span className="text-[#9EA4B0]">+{savedPerformances.length - 3} more</span>
                  )}
                  {totalConflictsCount > 0 && (
                    <span className="font-semibold text-[#FF9F75]">
                      · Overlap warning active
                    </span>
                  )}
                </div>
              )}
            </div>

            <Link
              to="/my-night"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#C8FF00] px-7 text-sm font-bold text-[#0B0C0E] hover:bg-[#D6FF3D] transition-colors whitespace-nowrap"
            >
              <span>
                {savedPerformances.length > 0
                  ? `View My Schedule (${savedPerformances.length})`
                  : 'Open My Night'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. FESTIVAL INTRODUCTION EDITORIAL */}
      <section className="relative overflow-hidden border-b border-white/8 bg-[#0B0C0E]">
        <div className="mx-auto grid max-w-6xl lg:grid-cols-[1.15fr_1fr] lg:items-stretch">
          <div className="relative min-h-[280px] sm:min-h-[380px]">
            <img
              src="/images/festival-crowd-editorial.jpg"
              alt="Festival crowd strolling beneath warm string lights and food stalls at Riverside Fields during golden hour"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center px-4 py-12 sm:px-8 lg:px-12 lg:py-16">
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold leading-[0.98] text-[#F4F5F7] text-balance">
              Music, River Air, and Late-Night Energy.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#C7CCD6]">
              For three September nights, Riverside Fields transforms into a playground of heavy basslines, sunlit indie choruses, kinetic stage architecture, and independent street food. Whether you come for main-stage anthems or intimate modular synth sets under the canopy, every walkway is mapped so you spend less time queueing and more time inside the music.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <div>
                <p className="font-display text-3xl font-extrabold text-[#C8FF00]">4</p>
                <p className="text-xs text-[#9EA4B0]">Curated Stages</p>
              </div>
              <div>
                <p className="font-display text-3xl font-extrabold text-[#F4F5F7]">12+</p>
                <p className="text-xs text-[#9EA4B0]">Sample Acts</p>
              </div>
              <div>
                <p className="font-display text-3xl font-extrabold text-[#F4F5F7]">3 Days</p>
                <p className="text-xs text-[#9EA4B0]">18–20 Sep 2027</p>
              </div>
            </div>
            <div className="mt-7">
              <Link
                to="/info"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#C8FF00] hover:underline"
              >
                <span>About the Festival</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FESTIVAL HIGHLIGHTS */}
      <section className="border-b border-white/8 bg-[#111317] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F4F5F7]">
              Festival Highlights
            </h2>
            <Link
              to="/info?tab=stages"
              className="text-sm font-bold text-[#C8FF00] hover:underline whitespace-nowrap shrink-0"
            >
              Explore Stages
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FESTIVAL_HIGHLIGHTS.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-white/8 bg-[#171A20]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#171A20] via-transparent to-transparent"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="font-mono-tabular text-xs font-semibold text-[#C8FF00]">
                    {item.kicker}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-extrabold text-[#F4F5F7]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9EA4B0]">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TICKET SALES CTA SECTION */}
      <section className="border-b border-white/8 bg-[#0B0C0E] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#F4F5F7]">
              Your Weekend Starts Here.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#9EA4B0]">
              First release passes are moving fast. All prices and availability counts below are sample figures.
            </p>
          </div>

          <TicketProgressBar />

          <div className="mt-5 divide-y divide-white/8 rounded-2xl border border-white/10 bg-[#14171D]">
            {homeTicketTiers.map((tier) => (
              <div
                key={tier.id}
                className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h3 className="font-display text-2xl font-extrabold text-[#F4F5F7]">
                    {tier.name}
                    <span className="ml-2 font-sans text-sm font-normal text-[#9EA4B0]">
                      · {tier.subtitle}
                    </span>
                  </h3>
                  <p className="mt-0.5 text-xs text-[#9EA4B0]">{tier.availabilityLabel}</p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <span className="font-mono-tabular text-2xl font-bold text-[#F4F5F7]">
                    {tier.currencySymbol}
                    {tier.price}
                  </span>
                  <Link
                    to={`/tickets?select=${tier.id}`}
                    className={`inline-flex min-h-[44px] items-center justify-center rounded-full px-6 text-sm font-bold transition-colors whitespace-nowrap ${
                      tier.featured
                        ? 'bg-[#C8FF00] text-[#0B0C0E] hover:bg-[#D6FF3D]'
                        : 'border border-white/20 text-[#F4F5F7] hover:border-[#C8FF00] hover:text-[#C8FF00]'
                    }`}
                  >
                    Buy Now
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs text-[#737A87]">
            Prototype checkout preview · Designed for future WooCommerce ticket product integration.
          </p>
        </div>
      </section>

      {/* 8. NEWSLETTER / WAITLIST */}
      <section className="bg-[#111317] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <NewsletterForm />
        </div>
      </section>
    </div>
  );
}
