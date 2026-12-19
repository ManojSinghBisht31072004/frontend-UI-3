import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Check, MapPin } from 'lucide-react';
import { MEDIA_ASSETS, siteConfig } from '@/src/config/siteConfig';
import {
  experiencePillars,
  galleryItems,
  packageOptions,
  philosophyGallery,
  sanctuaryGallery,
} from '@/src/data/retreatData';
import { hostProfiles, itineraryDays } from '@/src/data/programData';
import { EditorialImage } from '@/src/components/EditorialImage';
import { Reveal } from '@/src/components/Reveal';
import { PackageCard } from '@/src/components/PackageCard';
import { HostCard } from '@/src/components/HostCard';
import { GalleryMosaic } from '@/src/components/GalleryMosaic';

export function HomePage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('Full Retreat');
  const [formError, setFormError] = useState('');
  const [waitlistJoined, setWaitlistJoined] = useState(false);

  const handleWaitlistSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    setFormError('');
    setWaitlistJoined(true);
  };

  return (
    <div className="bg-[#F8F5EE] text-[#1A1916]">
      {/* 1. CINEMATIC HERO — Full-bleed luxury magazine presence */}
      <section className="relative flex min-h-[88svh] flex-col justify-end overflow-hidden bg-[#1D1C16] lg:min-h-[94svh]">
        <img
          src={MEDIA_ASSETS.heroOceanfront}
          alt="Jiu-Jitsu practitioners training in an open-air Balinese pavilion overlooking the ocean at sunrise"
          loading="eager"
          decoding="sync"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#181712]/86 via-[#23211A]/46 to-[#181712]/14"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#181712]/78 via-transparent to-[#181712]/32"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 pt-36 pb-12 md:px-10 md:pb-16 lg:px-12 lg:pb-20">
          <div className="max-w-2xl">
            <p className="hero-enter text-[11px] font-medium tracking-[0.26em] uppercase text-[#D8C6A5]">
              Escape Jiu Jitsu Retreat Co.
            </p>
            <h1 className="hero-enter-delay-1 mt-5 font-display text-[clamp(3.15rem,5.9vw,5.2rem)] leading-[1.01] font-normal tracking-[-0.02em] text-[#F8F5EE]">
              The Art of Movement.
              <br />
              The Luxury of Stillness.
            </h1>
            <p className="hero-enter-delay-2 mt-6 max-w-lg text-[15.5px] leading-[1.72] text-[#F0EAE0]/90 md:text-[17px]">
              An extraordinary Jiu-Jitsu and lifestyle retreat nestled above the Indian
              Ocean at Hotel Komune, Keramas, Bali.
            </p>

            <div className="hero-enter-delay-3 mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/bali-retreat"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#F8F5EE] px-8 py-3 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#1A1916] transition-colors duration-200 hover:bg-[#D8C6A5]"
              >
                <span>Explore the Retreat</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </Link>
              <Link
                to="/waitlist"
                className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-[#F8F5EE]/55 bg-[#1A1914]/20 px-8 py-3 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F8F5EE] backdrop-blur-xs transition-colors duration-200 hover:bg-[#F8F5EE]/15"
              >
                Join the Waitlist
              </Link>
            </div>
          </div>

          {/* Quiet editorial metadata hairline row */}
          <div className="mt-14 flex items-end justify-between border-t border-white/18 pt-6 md:mt-20">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11.5px] font-medium tracking-[0.18em] uppercase text-[#EDE6D8]">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#CBB58F]" strokeWidth={1.6} />
                {siteConfig.inauguralRetreat.shortLocation}
              </span>
              <span aria-hidden="true" className="opacity-40">·</span>
              <span>{siteConfig.inauguralRetreat.dateLabel}</span>
              <span aria-hidden="true" className="hidden opacity-40 sm:inline">·</span>
              <span className="hidden text-[#D8C6A5] sm:inline">
                {siteConfig.inauguralRetreat.venue}
              </span>
            </div>

            <a
              href="#philosophy"
              aria-label="Scroll to philosophy"
              className="scroll-cue hidden items-center gap-2 text-[10.5px] font-medium tracking-[0.18em] uppercase text-[#EDE6D8] sm:inline-flex"
            >
              <span>Scroll</span>
              <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </section>

      {/* 2. MANIFESTO & PHILOSOPHY — Warm Ivory Asymmetric Editorial Split */}
      <section id="philosophy" className="py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#8C7550]">
                Manifesto &amp; Philosophy
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.55rem,4.3vw,3.75rem)] leading-[1.02] font-normal tracking-[-0.015em] text-[#1A1916]">
                Train. Breathe.
                <br />
                Disconnect.
              </h2>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E2DAC9] pt-7 sm:grid-cols-2">
                <p className="text-[14px] leading-[1.75] text-[#5B564C]">
                  Escape brings together thoughtful Jiu-Jitsu culture, boutique coastal
                  hospitality, and the unhurried rhythm of Indonesia’s eastern shoreline.
                </p>
                <p className="text-[14px] leading-[1.75] text-[#5B564C]">
                  Guided mat sessions balance technical progression with generous ocean
                  time, shared meals, and intentional stillness between training days.
                </p>
              </div>
            </Reveal>

            <Reveal delay={1} className="grid grid-cols-1 gap-4 sm:grid-cols-12 lg:col-span-7">
              <div className="group overflow-hidden rounded-xl shadow-[0_18px_40px_-28px_rgba(35,33,27,0.3)] sm:col-span-8">
                <EditorialImage
                  src={philosophyGallery[0].src}
                  alt={philosophyGallery[0].alt}
                  aspectClassName="aspect-[16/10] sm:h-[290px] sm:aspect-auto"
                  fallbackTitle={philosophyGallery[0].title}
                />
              </div>
              <div className="group overflow-hidden rounded-xl shadow-[0_18px_40px_-28px_rgba(35,33,27,0.3)] sm:col-span-4">
                <EditorialImage
                  src={philosophyGallery[1].src}
                  alt={philosophyGallery[1].alt}
                  aspectClassName="aspect-[4/3] sm:h-[290px] sm:aspect-auto"
                  objectPosition="64% 52%"
                  scaleClassName="scale-[1.24]"
                  fallbackTitle={philosophyGallery[1].title}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. THE SANCTUARY — Rich Deep Espresso-Olive Full-Bleed Showcase */}
      <section className="bg-[#23211B] py-24 text-[#F8F5EE] lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10 lg:px-12">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#CBB58F]">
                Destination Spotlight
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.2rem,3.9vw,3.35rem)] leading-[1.06] font-normal tracking-[-0.01em] text-[#F8F5EE]">
                The Sanctuary — Hotel Komune, Keramas Beach
              </h2>
            </div>
            <Link
              to="/bali-retreat"
              className="inline-flex shrink-0 items-center gap-2 text-[12px] font-medium tracking-[0.12em] uppercase text-[#D8C6A5] transition-colors hover:text-[#F8F5EE]"
            >
              <span>Discover the Sanctuary</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </Link>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12">
            {sanctuaryGallery.map((item, idx) => (
              <Reveal
                key={item.id}
                delay={(idx as 0 | 1 | 2)}
                className={idx === 0 ? 'md:col-span-5' : idx === 1 ? 'md:col-span-3' : 'md:col-span-4'}
              >
                <figure className="group">
                  <div className="overflow-hidden rounded-xl">
                    <EditorialImage
                      src={item.src}
                      alt={item.alt}
                      aspectClassName="aspect-[4/3] md:h-[340px] md:aspect-auto"
                      fallbackTitle={item.title}
                    />
                  </div>
                  <figcaption className="mt-3.5 flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
                    <span className="font-display text-[20px] font-normal text-[#F8F5EE]">
                      {item.title}
                    </span>
                    <span className="text-[11px] tracking-[0.06em] text-[#B8B0A0]">
                      {item.subtitle}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11.5px] tracking-[0.14em] uppercase text-[#CBB58F]/85">
            <span>Keramas Surf Break</span>
            <span aria-hidden="true" className="opacity-35">·</span>
            <span>Open-Air Pavilion</span>
            <span aria-hidden="true" className="opacity-35">·</span>
            <span>Oceanfront Dining</span>
            <span aria-hidden="true" className="opacity-35">·</span>
            <span>November 2027</span>
          </div>
        </div>
      </section>

      {/* 4. THE FOUR PILLARS OF ESCAPE — Tall Cinematic Overlay Cards */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10 lg:px-12">
          <Reveal className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#8C7550]">
                The Experience
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.2rem,3.6vw,3.15rem)] leading-[1.06] font-normal tracking-[-0.01em] text-[#1A1916]">
                The Four Pillars of Escape
              </h2>
            </div>
            <Link
              to="/experience"
              className="editorial-link shrink-0 text-[12px] font-medium tracking-[0.12em] uppercase text-[#5B564C] hover:text-[#1A1916]"
            >
              <span>Explore All Four</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {experiencePillars.map((pillar, idx) => (
              <Reveal key={pillar.id} delay={(idx as 0 | 1 | 2 | 3)}>
                <Link
                  to="/experience"
                  className="group relative block aspect-[3/4.05] overflow-hidden rounded-xl bg-[#23211B] shadow-[0_18px_40px_-28px_rgba(26,25,22,0.45)]"
                >
                  <img
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#161511]/92 via-[#161511]/38 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-[#F8F5EE]">
                    <p className="text-[10.5px] font-medium tracking-[0.18em] uppercase text-[#D8C6A5] tabular-nums">
                      {pillar.number} · {pillar.title}
                    </p>
                    <h3 className="mt-2 font-display text-[25px] leading-[1.12] font-normal text-[#F8F5EE]">
                      {pillar.subtitle}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-[12.5px] leading-[1.58] text-[#EDE7DA]/88">
                      {pillar.description}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ACCOMMODATIONS & PACKAGES — Soft Alabaster Editorial Spread */}
      <section className="border-t border-[#E2DAC9] bg-[#EDE8DC] py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10 lg:px-12">
          <Reveal className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#8C7550]">
                The Packages
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.2rem,3.6vw,3.15rem)] leading-[1.06] font-normal tracking-[-0.01em] text-[#1A1916]">
                Stay Somewhere Extraordinary
              </h2>
            </div>
            <p className="max-w-xs text-[12.5px] leading-[1.65] text-[#6B6458] sm:text-right">
              Editable placeholder tiers — confirmed pricing &amp; room categories pending
              launch.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {packageOptions.map((pkg, idx) => (
              <Reveal key={pkg.id} delay={(idx as 0 | 1 | 2)}>
                <PackageCard pkg={pkg} featured={pkg.id === 'premium'} compact />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SIDE-BY-SIDE: SAMPLE ITINERARY + HOSTS & INSTRUCTORS */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10 lg:px-12">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#8C7550]">
                Sample Itinerary
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.1rem,3.2vw,2.85rem)] leading-[1.06] font-normal text-[#1A1916]">
                A Week in Rhythm
              </h2>

              <ol className="relative mt-9 space-y-5.5 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[4px] before:w-px before:bg-[#D5CBB7]">
                {itineraryDays.slice(0, 6).map((day) => (
                  <li key={day.day} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute top-[6px] -left-6 h-2.5 w-2.5 rounded-full border border-[#8C7550] bg-[#F8F5EE]"
                    />
                    <Link
                      to="/itinerary"
                      className="group flex items-baseline gap-4 text-[14.5px]"
                    >
                      <span className="w-12 shrink-0 text-[12px] font-semibold text-[#1A1916] tabular-nums">
                        Day {day.day}
                      </span>
                      <span className="text-[#5B564C] transition-colors group-hover:text-[#1A1916]">
                        {day.title}
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>

              <div className="mt-9">
                <Link
                  to="/itinerary"
                  className="editorial-link text-[11.5px] font-semibold tracking-[0.14em] uppercase text-[#1A1916]"
                >
                  <span>Full Provisional Schedule</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={1} className="lg:col-span-7">
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#8C7550]">
                Hosts &amp; Instructors
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.1rem,3.2vw,2.85rem)] leading-[1.06] font-normal text-[#1A1916]">
                Under the Guidance of Dedicated Hosts
              </h2>

              <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-3">
                {hostProfiles.map((host) => (
                  <Link key={host.id} to="/hosts" className="block">
                    <HostCard host={host} compact />
                  </Link>
                ))}
              </div>

              <p className="mt-6 text-[12px] text-[#7A7366]">
                Placeholder profiles pending final instructor announcement.{' '}
                <Link to="/hosts" className="underline underline-offset-4 hover:text-[#1A1916]">
                  View full notes
                </Link>
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. COMMUNITY GALLERY — Crisp Curated Horizontal Strip */}
      <section className="border-t border-[#E5DEC9] bg-[#F8F5EE] py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10 lg:px-12">
          <Reveal className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#8C7550]">
                Community Gallery
              </p>
              <h2 className="mt-2.5 font-display text-[clamp(2rem,3.1vw,2.75rem)] leading-[1.08] font-normal text-[#1A1916]">
                Moments in Light &amp; Motion
              </h2>
            </div>
            <Link
              to="/faq"
              className="editorial-link text-[12px] font-medium tracking-[0.1em] uppercase text-[#5B564C] hover:text-[#1A1916]"
            >
              <span>Questions &amp; Details</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </Reveal>

          <GalleryMosaic items={galleryItems} compactStrip />
        </div>
      </section>

      {/* 8. EDITORIAL MANIFESTO QUOTE PAUSE */}
      <section className="border-t border-[#E5DEC9] bg-[#F8F5EE] py-20 lg:py-24">
        <Reveal className="mx-auto max-w-[920px] px-6 text-center md:px-10">
          <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#8C7550]">
            Escape Philosophy
          </p>
          <blockquote className="mt-6 font-display text-[clamp(2rem,3.8vw,3.15rem)] leading-[1.18] font-normal italic text-[#1A1916]">
            “{siteConfig.tagline}”
          </blockquote>
          <p className="mt-5 text-[12.5px] tracking-[0.06em] text-[#7A7366]">
            Hotel Komune · Keramas, Bali · November 2027
          </p>
        </Reveal>
      </section>

      {/* 9. DARK OLIVE-ESPRESSO INLINE WAITLIST CALLOUT BAND */}
      <section className="bg-[#EDE8DC] px-6 py-16 md:px-10 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-[1320px] rounded-xl bg-[#2E2C23] p-8 text-[#F8F5EE] shadow-[0_24px_60px_-34px_rgba(26,25,22,0.55)] md:p-12 lg:p-14">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-[10.5px] font-medium tracking-[0.22em] uppercase text-[#CBB58F]">
                Priority Access
              </p>
              <h2 className="mt-2.5 font-display text-[clamp(2.15rem,3.6vw,3rem)] leading-[1.06] font-normal text-[#F8F5EE]">
                Be Part of the First Escape.
              </h2>
              <p className="mt-3.5 text-[14px] leading-[1.7] text-[#DDD5C6]">
                November 2027 in Keramas, Bali. Join the priority waitlist for early
                access to confirmed dates, packages, and WeTravel booking release.
              </p>
            </div>

            <div className="lg:col-span-7">
              {waitlistJoined ? (
                <div className="rounded-lg border border-[#CBB58F]/40 bg-[#23211B] p-6">
                  <div className="flex items-center gap-3 text-[#D8C6A5]">
                    <Check className="h-5 w-5" strokeWidth={1.6} />
                    <span className="font-display text-[24px] text-[#F8F5EE]">
                      Thank you, {name}.
                    </span>
                  </div>
                  <p className="mt-2 text-[13px] text-[#CFC7B8]">
                    Your interest is saved locally in this preview only (no external email
                    database is connected).
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setWaitlistJoined(false);
                      setName('');
                      setEmail('');
                    }}
                    className="mt-4 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#D8C6A5] underline underline-offset-4"
                  >
                    Register another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleWaitlistSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (formError) setFormError('');
                      }}
                      aria-label="Full Name"
                      placeholder="Full Name"
                      className="rounded-md border border-white/16 bg-[#23211B]/80 px-4 py-3 text-[13.5px] text-[#F8F5EE] placeholder:text-[#B5AD9E] focus:border-[#CBB58F] focus:outline-none"
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (formError) setFormError('');
                      }}
                      aria-label="Email Address"
                      placeholder="Email Address"
                      className="rounded-md border border-white/16 bg-[#23211B]/80 px-4 py-3 text-[13.5px] text-[#F8F5EE] placeholder:text-[#B5AD9E] focus:border-[#CBB58F] focus:outline-none"
                    />
                    <select
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      aria-label="Interest"
                      className="cursor-pointer rounded-md border border-white/16 bg-[#23211B]/80 px-4 py-3 text-[13.5px] text-[#F8F5EE] focus:border-[#CBB58F] focus:outline-none"
                    >
                      <option value="Full Retreat">Full Retreat</option>
                      <option value="With a Partner">With a Partner</option>
                      <option value="Solo Traveler">Solo Traveler</option>
                      <option value="Future Retreats">Future Retreats</option>
                    </select>
                  </div>

                  {formError && (
                    <p className="text-[12px] text-[#E6B8A2]">{formError}</p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] w-full items-center justify-center rounded-md bg-[#F8F5EE] px-7 py-2.5 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#1A1916] transition-colors hover:bg-[#D8C6A5]"
                  >
                    Join the Waitlist
                  </button>

                  <p className="text-[11px] text-[#B8B0A0]">
                    Local preview only — form entries are not sent or stored on a live
                    server.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
