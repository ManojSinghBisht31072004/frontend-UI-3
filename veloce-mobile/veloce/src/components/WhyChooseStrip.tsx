import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Car,
  Gem,
  Leaf,
  ShieldCheck,
} from 'lucide-react';
import { SmartImage } from '@/components/SmartImage';

const PILLARS = [
  { icon: Car, label: 'Mobile\nConvenience' },
  { icon: ShieldCheck, label: 'Professional\nCare' },
  { icon: Gem, label: 'Attention\nto Detail' },
  { icon: Leaf, label: 'Premium\nProducts' },
  { icon: Calendar, label: 'Flexible\nScheduling' },
];

export function WhyChooseStrip() {
  return (
    <section
      id="why-choose-us"
      className="relative overflow-hidden border-y border-slate-200/70 bg-gradient-to-r from-[#F4F8FF] via-white to-[#EEF5FF] py-14 lg:py-16"
    >
      {/* Right-side blended microfiber detailing photograph matching Screenshot 3 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[34%] lg:block"
      >
        <SmartImage
          src="/images/bmw-wheel-maintenance.jpg"
          alt="Spotless BMW M forged bi-color alloy wheel and red M brake caliper freshly rinsed with water"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/75 to-transparent" />
      </div>

      {/* Subtle curved bottom sweep */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 -bottom-px h-7 w-full"
      >
        <path
          d="M0,48 C420,10 980,6 1440,42 L1440,48 L0,48 Z"
          fill="#FFFFFF"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Heading & CTA (4 cols) */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-4 rounded-full bg-[#0B68F5]" />
              <span className="text-[11px] font-bold tracking-[0.14em] text-[#0B68F5]">
                WHY CHOOSE US
              </span>
              <span aria-hidden="true" className="h-[2px] w-4 rounded-full bg-[#0B68F5]" />
            </div>

            <h2 className="mt-2 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0B1528]">
              More Than a Detail, A Premium Experience.
            </h2>
            <p className="mt-2.5 text-sm font-semibold text-[#1E3A8A]">
              Convenient. Professional. Reliable.
            </p>

            <div className="mt-6">
              <Link
                to="/about"
                className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#1279FF] to-[#085AE3] px-6 text-sm font-semibold text-white shadow-[0_10px_24px_-6px_rgba(11,104,245,0.58)] transition-all hover:brightness-105"
              >
                <span>Learn More</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Center-Right 5 Connected Circular Icon Nodes matching Screenshot 3 */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-5 sm:gap-2">
              {PILLARS.map((pillar, index) => {
                const Icon = pillar.icon;
                const isLast = index === PILLARS.length - 1;

                return (
                  <div
                    key={pillar.label}
                    className="relative flex flex-col items-center text-center"
                  >
                    {/* Right arrow connector between nodes on desktop */}
                    {!isLast && (
                      <ArrowRight
                        aria-hidden="true"
                        className="pointer-events-none absolute top-7 -right-2.5 hidden h-4 w-4 text-[#0B68F5]/65 sm:block"
                      />
                    )}

                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#EBF4FF] to-[#DCEBFF] text-[#0B68F5] shadow-[0_10px_22px_-10px_rgba(11,104,245,0.35)] ring-4 ring-white">
                      <Icon className="h-6 w-6" strokeWidth={2} />
                    </div>

                    <p className="mt-3 whitespace-pre-line font-display text-xs font-bold leading-snug text-[#0B1528]">
                      {pillar.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
