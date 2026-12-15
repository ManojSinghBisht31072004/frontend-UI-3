import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Car,
  Crown,
  Settings,
  ShieldCheck,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { SERVICES_DATA } from '@/data/services';
import { formatCurrency } from '@/utils/booking';
import { SmartImage } from '@/components/SmartImage';

interface ServicesSectionProps {
  variant?: 'compact' | 'detailed';
}

const SERVICE_META: Record<string, { icon: typeof Car; shortSubtitle: string }> = {
  'exterior-detailing': { icon: Car, shortSubtitle: "Restore Your Car's Shine" },
  'interior-deep-cleaning': { icon: Sparkles, shortSubtitle: 'Fresh & Healthy Interior' },
  'full-detail': { icon: Crown, shortSubtitle: 'Complete Care Package' },
  'paint-correction': { icon: Wand2, shortSubtitle: 'Remove Imperfections' },
  'ceramic-coating': { icon: ShieldCheck, shortSubtitle: 'Long-Lasting Protection' },
  'maintenance-detailing': { icon: Settings, shortSubtitle: 'Keep It Looking New' },
};

export function ServicesSection({ variant = 'compact' }: ServicesSectionProps) {
  if (variant === 'detailed') {
    return (
      <section id="services" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES_DATA.map((service) => {
              const meta = SERVICE_META[service.id] ?? {
                icon: Car,
                shortSubtitle: service.subtitle,
              };
              const Icon = meta.icon;
              return (
                <article
                  key={service.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_14px_34px_-16px_rgba(15,23,42,0.1)] transition-all duration-200 hover:-translate-y-1 hover:border-[#0B68F5]/40 hover:shadow-[0_22px_42px_-16px_rgba(11,104,245,0.2)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF5FF]">
                    <SmartImage
                      src={service.image}
                      alt={service.imageAlt}
                      fallbackTitle={service.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="relative flex flex-1 flex-col p-6">
                    <div className="-mt-11 mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#1A84FF] to-[#085AE3] text-white shadow-md ring-4 ring-white">
                      <Icon className="h-5 w-5" />
                    </div>

                    <p className="text-xs font-medium text-[#52627A]">
                      <span>{service.duration}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="font-mono font-semibold text-[#0B68F5] tabular-nums">
                        Sample from {formatCurrency(service.startingSamplePrice)}
                      </span>
                    </p>

                    <h2 className="mt-2 font-display text-xl font-bold text-[#0B1528]">
                      {service.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-[#334155]">
                      {service.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B68F5]"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-1">
                      <Link
                        to={`/book?package=${service.recommendedPackageId}&service=${encodeURIComponent(
                          service.title,
                        )}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B68F5] transition-colors hover:text-[#0854CC]"
                      >
                        <span>Book {service.title}</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="services" className="bg-white pt-1 pb-10 lg:pt-2 lg:pb-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Compact Section Header aligned directly under Hero wave */}
        <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2">
              <span aria-hidden="true" className="h-[2px] w-4 rounded-full bg-[#0B68F5]" />
              <span className="text-[11px] font-bold tracking-[0.14em] text-[#0B68F5]">
                OUR SERVICES
              </span>
              <span aria-hidden="true" className="h-[2px] w-4 rounded-full bg-[#0B68F5]" />
            </div>
            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#0B1528] sm:text-[1.85rem]">
              Complete Detailing Solutions
            </h2>
          </div>

          <Link
            to="/services"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-bold text-[#0B68F5] transition-colors hover:text-[#0854CC] sm:text-sm"
          >
            <span>View All Services</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* 6 Crisp Floating-Icon Service Cards fitting cleanly on the first screen */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {SERVICES_DATA.map((service) => {
            const meta = SERVICE_META[service.id] ?? {
              icon: Car,
              shortSubtitle: service.subtitle,
            };
            const Icon = meta.icon;

            return (
              <Link
                key={service.id}
                to={`/book?package=${service.recommendedPackageId}&service=${encodeURIComponent(
                  service.title,
                )}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_12px_28px_-14px_rgba(15,23,42,0.14)] transition-all duration-200 hover:-translate-y-1 hover:border-[#0B68F5]/45 hover:shadow-[0_18px_36px_-14px_rgba(11,104,245,0.22)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF5FF]">
                  <SmartImage
                    src={service.image}
                    alt={service.imageAlt}
                    fallbackTitle={service.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                  />
                </div>

                <div className="relative flex flex-1 flex-col px-3.5 pt-5 pb-4">
                  <div className="absolute -top-4 left-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#1A84FF] to-[#085AE3] text-white shadow-[0_6px_14px_-2px_rgba(11,104,245,0.5)] ring-[3px] ring-white transition-transform duration-200 group-hover:scale-105">
                    <Icon className="h-4 w-4" strokeWidth={2.2} />
                  </div>

                  <h3 className="font-display text-[14.5px] font-bold leading-snug text-[#0B1528] transition-colors group-hover:text-[#0B68F5]">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-[11.5px] leading-snug text-[#52627A]">
                    {meta.shortSubtitle}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
