import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  BedDouble,
  Car,
  Compass,
  MapPin,
  Sparkles,
  Users,
  Utensils,
} from 'lucide-react';
import { MEDIA_ASSETS, siteConfig } from '@/src/config/siteConfig';
import {
  experiencePillars,
  galleryItems,
  packageOptions,
} from '@/src/data/retreatData';
import { faqItems, hostProfiles, itineraryDays } from '@/src/data/programData';
import { EditorialImage } from '@/src/components/EditorialImage';
import { Reveal } from '@/src/components/Reveal';
import { PackageCard } from '@/src/components/PackageCard';
import { HostCard } from '@/src/components/HostCard';
import { GalleryMosaic } from '@/src/components/GalleryMosaic';
import { FaqAccordion } from '@/src/components/FaqAccordion';
import { WaitlistForm } from '@/src/components/WaitlistForm';

const INCLUSION_STRIP = [
  { icon: Users, label: 'Scheduled Jiu-Jitsu Sessions & Open Mats (TBC)' },
  { icon: BedDouble, label: 'Hotel Komune Resort Accommodation (TBC)' },
  { icon: Utensils, label: 'Selected Group Meals & Welcome Table (TBC)' },
  { icon: Compass, label: 'Surf Culture & Coastal Excursions (TBC)' },
  { icon: Sparkles, label: 'Recovery & Restorative Downtime (TBC)' },
  { icon: Car, label: 'Arrival Coordination & Amenities (TBC)' },
];

export function HomePage() {
  const previewFaqs = faqItems.slice(0, 4);

  return (
    <div className="bg-[#F9F7F2] text-[#1D1C19]">
      {/* 1. HERO SECTION — Matches reference proportions & left-aligned serif lockup */}
      <section className="relative mt-[74px] flex min-h-[76svh] flex-col justify-center overflow-hidden bg-[#1D1C19] lg:min-h-[82svh]">
        <img
          src={MEDIA_ASSETS.heroOceanfront}
          alt="Oceanfront infinity pool deck and rolling surf wave at Hotel Komune, Keramas, Bali"
          loading="eager"
          decoding="sync"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#161513]/82 via-[#161513]/48 to-[#161513]/22"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 py-20 md:px-10 lg:px-12">
          <div className="max-w-xl">
            <p className="hero-enter text-[11px] font-medium tracking-[0.2em] uppercase text-[#EDE6DA]">
              Escape Jiu Jitsu Retreat Co.
            </p>
            <h1 className="hero-enter-delay-1 mt-4 font-display text-[clamp(2.85rem,5.4vw,4.6rem)] leading-[1.02] font-medium tracking-[-0.015em] text-[#F9F7F2]">
              Find Your Flow.
              <br />
              Escape the Ordinary.
            </h1>
            <p className="hero-enter-delay-2 mt-5 max-w-md font-display text-[20px] leading-[1.45] italic text-[#F5F1EA]/90 md:text-[22px]">
              A curated Jiu-Jitsu and lifestyle retreat in Keramas, Bali — November 2027.
            </p>

            <div className="hero-enter-delay-3 mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/bali-retreat"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#F9F7F2] px-6 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#1D1C19] transition-colors duration-200 hover:bg-[#EAE3D7]"
              >
                Explore the Retreat
              </Link>
              <Link
                to="/waitlist"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#F9F7F2]/75 px-6 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#F9F7F2] transition-colors duration-200 hover:bg-[#F9F7F2]/14"
              >
                Join the Waitlist
              </Link>
            </div>
          </div>
        </div>

        {/* Centered delicate vertical scroll pill cue */}
        <a
          href="#manifesto"
          aria-label="Scroll down"
          className="scroll-cue absolute bottom-6 left-1/2 z-10 hidden h-10 w-6 -translate-x-1/2 items-center justify-center rounded-full border border-[#F9F7F2]/65 text-[#F9F7F2] sm:flex"
        >
          <ArrowDown className="h-3 w-3" strokeWidth={1.6} />
        </a>
      </section>

      {/* 2. MANIFESTO TAGLINE STRIP */}
      <section id="manifesto" className="border-b border-[#E5DEC9] bg-[#F9F7F2] py-6">
        <div className="mx-auto max-w-[1320px] px-6 text-center md:px-10 lg:px-12">
          <p className="text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#3A3732] md:text-[11.5px]">
            {siteConfig.tagline}
          </p>
        </div>
      </section>

      {/* 3. BRAND INTRODUCTION (45/55 Editorial Split) */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <h2 className="font-display text-[clamp(2.2rem,3.6vw,3.15rem)] leading-[1.06] font-medium text-[#1D1C19]">
                More Than a Retreat.
                <br />
                A Different Way to Experience Life.
              </h2>
              <p className="mt-6 text-[14.5px] leading-[1.75] text-[#5B564D]">
                We bring together thoughtful Jiu-Jitsu instruction, boutique coastal
                hospitality, wellness, and genuine connection in extraordinary places.
              </p>
              <p className="mt-4 text-[14.5px] leading-[1.75] text-[#5B564D]">
                Step away from rushed daily routines into a balanced rhythm of focused
                training, ocean stillness, and shared experiences with travelers from
                around the world.
              </p>
            </Reveal>

            <Reveal delay={1} className="lg:col-span-7">
              <div className="group overflow-hidden rounded-xl">
                <EditorialImage
                  src={MEDIA_ASSETS.jiuJitsuSession}
                  alt="Two Jiu-Jitsu practitioners grappling in warm natural sunlight"
                  aspectClassName="aspect-[16/10]"
                  objectPosition="64% 52%"
                  scaleClassName="scale-[1.24]"
                  fallbackTitle="Jiu-Jitsu Training"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. BALI DESTINATION FEATURE (Full-Bleed Soft Sand Band) */}
      <section className="bg-[#EFEAE0] py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="order-2 lg:order-1 lg:col-span-6">
              <div className="group overflow-hidden rounded-xl">
                <EditorialImage
                  src={MEDIA_ASSETS.sunsetInfinityPool}
                  alt="Sunset oceanfront infinity pool overlooking the sea at Hotel Komune, Keramas"
                  aspectClassName="aspect-[16/10.5]"
                  fallbackTitle="Hotel Komune, Keramas"
                />
              </div>
            </Reveal>

            <Reveal delay={1} className="order-1 lg:order-2 lg:col-span-6">
              <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#8C674E]">
                Your Next Chapter Begins in Bali
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.3rem,3.8vw,3.3rem)] leading-[1.05] font-medium text-[#1D1C19]">
                Hotel Komune,
                <br />
                Keramas Beach
              </h2>
              <p className="mt-5 max-w-md text-[14.5px] leading-[1.75] text-[#5B564D]">
                Set beside Bali’s iconic east-coast break, Hotel Komune brings volcanic
                shoreline calm, tropical palms, and oceanfront hospitality together for
                our inaugural November 2027 edition.
              </p>
              <p className="mt-5 flex items-center gap-2 text-[13px] text-[#3A3732]">
                <MapPin className="h-3.5 w-3.5 text-[#8C674E]" strokeWidth={1.6} />
                <span>Keramas, Bali, Indonesia · November 2027</span>
              </p>
              <div className="mt-7">
                <Link
                  to="/bali-retreat"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md border border-[#1D1C19]/40 bg-transparent px-5 py-2.5 text-[11px] font-semibold tracking-[0.13em] uppercase text-[#1D1C19] transition-colors duration-200 hover:border-[#1D1C19] hover:bg-[#1D1C19] hover:text-[#F9F7F2]"
                >
                  Discover the Bali Retreat
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. THE CORE EXPERIENCE — 4-Column Horizontal Card Row */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10 lg:px-12">
          <Reveal>
            <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#8C674E]">
              The Four Pillars
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.3vw,2.75rem)] leading-[1.1] font-medium text-[#1D1C19]">
              The Core Experience
            </h2>
          </Reveal>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {experiencePillars.map((pillar, idx) => (
              <Reveal key={pillar.id} delay={(idx as 0 | 1 | 2 | 3)}>
                <Link
                  to="/experience"
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E2DBD0] bg-[#FBF9F5] transition-all duration-300 hover:shadow-[0_12px_32px_-20px_rgba(29,28,25,0.28)]"
                >
                  <EditorialImage
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    aspectClassName="aspect-[16/10.5]"
                    objectPosition={pillar.imagePosition}
                    scaleClassName={pillar.imageScale}
                    fallbackTitle={pillar.title}
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-sans text-[12px] font-semibold tracking-[0.12em] uppercase text-[#1D1C19]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-[12.5px] leading-[1.6] text-[#5B564D]">
                      {pillar.description}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ACCOMMODATION & PACKAGES (Asymmetric 1 + 3 Row) */}
      <section className="border-t border-[#EAE3D7] bg-[#F3EFE6] py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-8">
            <Reveal className="lg:col-span-3">
              <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#8C674E]">
                Accommodation &amp; Packages
              </p>
              <h2 className="mt-2.5 font-display text-[clamp(2rem,2.9vw,2.65rem)] leading-[1.08] font-medium text-[#1D1C19]">
                Stay Somewhere Extraordinary
              </h2>
              <p className="mt-3 text-[12px] font-semibold text-[#1D1C19]">
                Hotel Komune, Keramas
              </p>
              <p className="mt-3 text-[13px] leading-[1.7] text-[#5B564D]">
                Three editable package concepts for Bali 2027. Final pricing, room
                categories, and inclusions are placeholders pending official launch.
              </p>
              <Link
                to="/packages"
                className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1D1C19] editorial-link"
              >
                Compare Tiers
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </Link>
            </Reveal>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:col-span-9">
              {packageOptions.map((pkg, idx) => (
                <Reveal key={pkg.id} delay={(idx as 0 | 1 | 2)}>
                  <PackageCard pkg={pkg} featured={pkg.id === 'premium'} compact />
                </Reveal>
              ))}
            </div>
          </div>

          {/* 7. WHAT'S INCLUDED — Compact 2x3 Icon Row */}
          <div className="mt-16 border-t border-[#DED6C7] pt-10">
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#8C674E]">
              What’s Included
              <span className="ml-2 font-normal tracking-normal normal-case text-[#7A7368]">
                · Planned elements subject to final retreat arrangements
              </span>
            </p>

            <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              {INCLUSION_STRIP.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-3 text-[13px] text-[#3A3732]">
                  <Icon className="h-4 w-4 shrink-0 text-[#8C674E]" strokeWidth={1.5} />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. PROVISIONAL ITINERARY — Vertical Dot Timeline */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#8C674E]">
                Provisional Itinerary
              </p>
              <h2 className="mt-2.5 font-display text-[clamp(2rem,3.3vw,2.8rem)] leading-[1.08] font-medium text-[#1D1C19]">
                A Week Designed Around Movement, Connection &amp; Discovery
              </h2>
              <p className="mt-4 font-display text-[18px] italic leading-[1.55] text-[#5B564D]">
                All schedules, sessions, and excursions shown here are illustrative and
                subject to final confirmation.
              </p>
              <Link
                to="/itinerary"
                className="mt-7 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md border border-[#1D1C19]/35 px-5 py-2.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1D1C19] transition-colors hover:border-[#1D1C19] hover:bg-[#1D1C19] hover:text-[#F9F7F2]"
              >
                View Full Schedule
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            </Reveal>

            <Reveal delay={1} className="lg:col-span-7">
              <ol className="relative space-y-5 pl-7 before:absolute before:top-2.5 before:bottom-2.5 before:left-[5px] before:w-px before:bg-[#D5CCBC]">
                {itineraryDays.map((day) => (
                  <li key={day.day} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute top-[7px] -left-7 h-2.5 w-2.5 rounded-full border border-[#8C674E] bg-[#F9F7F2]"
                    />
                    <Link
                      to="/itinerary"
                      className="group flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-5"
                    >
                      <span className="w-16 shrink-0 text-[12px] font-semibold tracking-[0.04em] text-[#1D1C19] tabular-nums">
                        Day {day.day}
                      </span>
                      <span className="text-[14.5px] text-[#4E4940] transition-colors group-hover:text-[#1D1C19]">
                        {day.title} — <span className="text-[#7A7368]">{day.focus}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 9. HOSTS & INSTRUCTORS (Asymmetric 1 + 3 Row) */}
      <section className="border-t border-[#EAE3D7] bg-[#F3EFE6] py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-8">
            <Reveal className="lg:col-span-3">
              <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#8C674E]">
                Hosts &amp; Instructors
              </p>
              <h2 className="mt-2.5 font-display text-[clamp(2rem,2.9vw,2.65rem)] leading-[1.08] font-medium text-[#1D1C19]">
                Learn From Passionate Minds
              </h2>
              <p className="mt-4 text-[13px] leading-[1.7] text-[#5B564D]">
                Placeholder profiles reserved for our coaching and hosting team. Confirmed
                names, lineages, and portraits will appear prior to booking launch.
              </p>
              <Link
                to="/hosts"
                className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1D1C19] editorial-link"
              >
                Meet the Team
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </Link>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-9">
              {hostProfiles.map((host, idx) => (
                <Reveal key={host.id} delay={(idx as 0 | 1 | 2)}>
                  <HostCard host={host} compact />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. LIFESTYLE GALLERY — Compact Horizontal Mosaic */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10 lg:px-12">
          <Reveal className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#8C674E]">
                Lifestyle Gallery &amp; Community
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.3vw,2.75rem)] leading-[1.1] font-medium text-[#1D1C19]">
                Moments from the Mat &amp; Ocean
              </h2>
            </div>
            <p className="text-[12px] text-[#7A7368]">Click any photograph to expand</p>
          </Reveal>

          <GalleryMosaic items={galleryItems} compactStrip />

          {/* Subtle honest testimonial placeholder */}
          <p className="mt-10 border-t border-[#E5DEC9] pt-6 text-center text-[12.5px] italic text-[#7A7368]">
            Guest reflections from our inaugural community will be shared here following
            November 2027.
          </p>
        </div>
      </section>

      {/* 11. FAQ + WAITLIST CARD SPLIT */}
      <section className="border-t border-[#EAE3D7] bg-[#F3EFE6] py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#8C674E]">
                Frequently Asked Questions
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.1vw,2.65rem)] leading-[1.1] font-medium text-[#1D1C19]">
                Frequently Asked Questions
              </h2>
              <div className="mt-7">
                <FaqAccordion items={previewFaqs} defaultOpenId="" />
              </div>
              <Link
                to="/faq"
                className="mt-6 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1D1C19] editorial-link"
              >
                View All Questions
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </Link>
            </Reveal>

            <Reveal delay={1} className="lg:col-span-6">
              <div className="rounded-xl border border-[#DDD4C4] bg-[#EBE4D6]/85 p-7 md:p-9">
                <h2 className="font-display text-[30px] leading-[1.12] font-medium text-[#1D1C19] md:text-[34px]">
                  Be First to Experience Escape.
                </h2>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-[#5B564D]">
                  Join the November 2027 Bali retreat waitlist for early access to dates,
                  packages, and booking announcements.
                </p>
                <div className="mt-6">
                  <WaitlistForm compact />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
