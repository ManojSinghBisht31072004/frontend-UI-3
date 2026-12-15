import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Calendar, Gem, Home, Play, ShieldCheck, Zap } from 'lucide-react';
import { SmartImage } from '@/components/SmartImage';

interface HeroSectionProps {
  onExploreServices?: () => void;
}

const TRUST_ITEMS = [
  { icon: ShieldCheck, title: '100%', subtitle: 'Satisfaction\nGuaranteed' },
  { icon: Home, title: 'We Come', subtitle: 'To You' },
  { icon: Gem, title: 'Premium', subtitle: 'Products' },
];

export function HeroSection({ onExploreServices }: HeroSectionProps) {
  return (
    <section
      aria-label="Hero"
      className="relative overflow-hidden bg-gradient-to-b from-[#DCEEFF] via-[#F2F7FF] to-[#E6F1FF] pt-20 pb-16 lg:pt-[84px] lg:pb-[74px]"
    >
      {/* Full-bleed luxury blue BMW reflective driveway background */}
      <div className="absolute inset-0">
        <SmartImage
          src="/images/hero-bmw-driveway.png"
          alt="Luxury metallic blue BMW sedan splashing crystal-clear water on a sunlit reflective driveway"
          loading="eager"
          className="h-full w-full object-cover object-center"
        />
        {/* Gentle left contrast veil preserving the sunrise glow and keeping the BMW vivid on the right */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-white/75 via-white/45 via-42% to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/45 to-transparent"
        />
      </div>

      {/* Right-side editorial slogan over upper house/sky matching screenshot */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-22 right-8 z-10 hidden text-right xl:block"
      >
        <p className="font-display text-[26px] font-bold italic leading-[1.12] tracking-tight text-white drop-shadow-[0_2px_12px_rgba(7,26,56,0.65)]">
          Drive Clean.
          <br />
          Feel Amazing.
        </p>
        <svg viewBox="0 0 150 12" fill="none" className="mt-1 ml-auto h-2.5 w-36">
          <path
            d="M4 9.5C45 2 104 2 146 7.5"
            stroke="#38BDF8"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Signature smooth S-curve white wave separating hero and 6-card services row */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 92"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 -bottom-px z-10 h-11 w-full sm:h-14 lg:h-[64px]"
      >
        <path
          d="M0,26 C310,2 620,56 960,74 C1180,86 1345,58 1440,28 L1440,92 L0,92 Z"
          fill="#FFFFFF"
        />
      </svg>

      {/* Compact Left Hero Content tuned so Hero + 6 Services cards sit together on the first screen */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[500px]"
        >
          {/* Quiet sky-blue kicker */}
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B68F5] sm:text-[13px]">
            <Zap className="h-3.5 w-3.5 fill-[#0B68F5]" />
            <span>Premium Mobile Car Detailing</span>
          </p>

          {/* Bold 2-line display headline matching screenshot exact emphasis */}
          <h1 className="mt-2.5 font-display text-[clamp(2.25rem,4.1vw,3.5rem)] font-extrabold leading-[1.04] tracking-[-0.028em] text-[#0B1528]">
            Your Car Deserves a{' '}
            <span className="italic text-[#0B68F5]">Flawless</span> Finish.
          </h1>

          <p className="mt-3 max-w-[390px] text-sm font-medium leading-relaxed text-[#1E293B] sm:text-[15.5px]">
            Professional mobile detailing, delivered right to your doorstep.
          </p>

          {/* Primary Blue Pill CTA + Secondary White Watch Our Work CTA */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              to="/book"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#1279FF] to-[#085AE3] px-6 text-sm font-semibold text-white shadow-[0_12px_26px_-8px_rgba(11,104,245,0.65)] transition-all duration-150 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <Calendar className="h-4 w-4" />
              <span>Book Your Detail</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            {onExploreServices ? (
              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-slate-200/90 bg-white px-5 text-sm font-semibold text-[#0B1528] shadow-[0_10px_26px_-12px_rgba(15,23,42,0.2)] transition-all duration-150 hover:border-[#0B68F5]/40 hover:text-[#0B68F5]"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0B68F5] text-white">
                  <Play className="ml-0.5 h-3 w-3 fill-white" />
                </span>
                <span>Watch Our Work</span>
              </button>
            ) : (
              <a
                href="#transformations"
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-slate-200/90 bg-white px-5 text-sm font-semibold text-[#0B1528] shadow-[0_10px_26px_-12px_rgba(15,23,42,0.2)] transition-all duration-150 hover:border-[#0B68F5]/40 hover:text-[#0B68F5]"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0B68F5] text-white">
                  <Play className="ml-0.5 h-3 w-3 fill-white" />
                </span>
                <span>Watch Our Work</span>
              </a>
            )}
          </div>

          {/* 3-Item Trust Strip with vertical dividers */}
          <div className="mt-6 grid max-w-[440px] grid-cols-3 divide-x divide-slate-300/75">
            {TRUST_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`flex items-center gap-2 ${idx === 0 ? 'pr-2.5' : 'px-2.5'}`}
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#0B68F5] shadow-[0_6px_14px_-4px_rgba(11,104,245,0.24)] ring-1 ring-slate-100">
                    <Icon className="h-4 w-4" strokeWidth={2.2} />
                  </div>
                  <p className="text-[11px] font-bold leading-tight text-[#0B1528]">
                    {item.title}
                    <br />
                    <span className="whitespace-pre-line font-medium text-[#475569]">
                      {item.subtitle}
                    </span>
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
