import { useState } from 'react';
import { Link } from 'react-router-dom';
import { itineraryDays } from '@/src/data/programData';
import { PageHero } from '@/src/components/PageHero';

export function ItineraryPage() {
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const currentDay =
    itineraryDays.find((day) => day.day === selectedDay) ?? itineraryDays[0];

  return (
    <div className="bg-[#F9F7F3] text-[#1D1C19]">
      <PageHero
        eyebrow="Provisional Sample Itinerary"
        title="A Week Designed Around Movement, Connection & Discovery."
        description="Explore a sample seven-day rhythm for Bali 2027. All times, sessions, excursions, and communal gatherings are illustrative and remain subject to final confirmation."
        meta="Editable Sample Schedule · November 2027"
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
          {/* Interactive Day Tabs */}
          <div
            role="tablist"
            aria-label="Select itinerary day"
            className="flex gap-6 overflow-x-auto border-b border-[#E2DBD0] pb-px"
          >
            {itineraryDays.map((day) => {
              const active = day.day === selectedDay;
              return (
                <button
                  key={day.day}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedDay(day.day)}
                  className={`relative shrink-0 pb-4 text-left transition-colors whitespace-nowrap ${
                    active ? 'text-[#1D1C19]' : 'text-[#7A7368] hover:text-[#1D1C19]'
                  }`}
                >
                  <span className="block text-[11px] font-medium tracking-[0.14em] uppercase tabular-nums">
                    {day.label}
                  </span>
                  <span className="mt-1 block font-display text-[20px] leading-none">
                    {day.title.split('&')[0].trim()}
                  </span>
                  <span
                    className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-[#1D1C19] transition-transform duration-200 ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Active Day Detail */}
          <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-[12px] font-medium tracking-[0.14em] uppercase text-[#8C674E] tabular-nums">
                {currentDay.label} · {currentDay.focus}
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.2rem,3.6vw,3.15rem)] leading-[1.08] font-normal text-[#1D1C19]">
                {currentDay.title}
              </h2>
              <p className="mt-5 text-[15px] leading-[1.75] text-[#5B564D]">
                {currentDay.summary}
              </p>
              <p className="mt-6 border-t border-[#E2DBD0] pt-4 text-[12px] leading-[1.6] text-[#7A7368]">
                Provisional schedule notice: Exact session times, instructors, and local
                excursions will be finalized prior to departure.
              </p>
            </div>

            <div className="lg:col-span-7">
              <ol className="divide-y divide-[#E2DBD0] border-t border-b border-[#E2DBD0]">
                {currentDay.items.map((entry) => (
                  <li
                    key={`${currentDay.day}-${entry.time}`}
                    className="grid grid-cols-1 gap-2 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                  >
                    <div className="sm:col-span-3">
                      <span className="font-mono text-[13px] text-[#5B564D] tabular-nums">
                        {entry.time}
                      </span>
                      <p className="mt-1 text-[11px] font-medium tracking-[0.12em] uppercase text-[#8C674E]">
                        {entry.pillar}
                      </p>
                    </div>
                    <div className="sm:col-span-9">
                      <h3 className="font-display text-[26px] leading-snug text-[#1D1C19]">
                        {entry.activity}
                      </h3>
                      <p className="mt-1.5 text-[15px] leading-[1.7] text-[#5B564D]">
                        {entry.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-[#E2DBD0] pt-10">
            <p className="text-[14px] text-[#5B564D]">
              Want the confirmed schedule as soon as it is finalized?
            </p>
            <Link
              to="/waitlist"
              className="inline-flex min-h-[46px] items-center justify-center bg-[#1D1C19] px-7 py-3 text-[12px] font-medium tracking-[0.14em] uppercase text-[#F9F7F3] transition-colors hover:bg-[#4E5A47]"
            >
              Join the Waitlist
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
