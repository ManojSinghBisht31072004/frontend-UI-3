import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Star } from 'lucide-react';
import { SITE_CONFIG } from '@/config';
import { calculateSamplePrice, PRICING_PACKAGES, VEHICLE_TYPES } from '@/data/pricing';
import type { VehicleSizeId } from '@/types';
import { formatCurrency } from '@/utils/booking';
import { SmartImage } from '@/components/SmartImage';

export function PricingSection() {
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleSizeId>('sedan');

  return (
    <section
      id="pricing"
      className="bg-gradient-to-b from-[#F4F8FF] via-[#F7FAFF] to-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Centered Header matching reference */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-3">
            <span aria-hidden="true" className="h-[2px] w-8 rounded-full bg-[#0B68F5]/35" />
            <span className="text-xs font-bold tracking-[0.14em] text-[#0B68F5]">
              PRICING PLANS
            </span>
            <span aria-hidden="true" className="h-[2px] w-8 rounded-full bg-[#0B68F5]/35" />
          </div>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B1528] sm:text-4xl">
            Choose Your Detailing Package
          </h2>
          <p className="mt-3 text-sm text-[#52627A]">{SITE_CONFIG.pricingDisclaimer}</p>

          {/* Clean Interactive Vehicle Size Selector */}
          <div
            role="group"
            aria-label="Vehicle size pricing selector"
            className="mt-6 inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-slate-200 bg-white p-1 shadow-sm"
          >
            {VEHICLE_TYPES.map((vehicle) => {
              const active = selectedVehicle === vehicle.id;
              return (
                <button
                  key={vehicle.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedVehicle(vehicle.id)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? 'bg-[#0B68F5] text-white shadow-sm'
                      : 'text-[#475569] hover:text-[#0B68F5]'
                  }`}
                >
                  {vehicle.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Side-Photo Pricing Cards matching the reference */}
        <div className="mt-12 grid items-stretch gap-7 lg:grid-cols-3">
          {PRICING_PACKAGES.map((pkg) => {
            const samplePrice = calculateSamplePrice(pkg.sampleBasePrice, selectedVehicle);

            return (
              <div
                key={pkg.id}
                className={`relative flex flex-col overflow-visible rounded-3xl bg-white transition-all duration-200 ${
                  pkg.featured
                    ? 'border-2 border-[#0B68F5] shadow-[0_24px_56px_-18px_rgba(11,104,245,0.28)] lg:-translate-y-1.5'
                    : 'border border-slate-200/90 shadow-[0_14px_38px_-16px_rgba(15,23,42,0.1)] hover:border-[#0B68F5]/40'
                }`}
              >
                {pkg.featured && (
                  <div className="absolute -top-4 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0B68F5] px-4 py-1 text-xs font-semibold text-white shadow-md">
                    <span>Most Popular</span>
                    <Star className="h-3.5 w-3.5 fill-white" />
                  </div>
                )}

                <div className="grid h-full flex-1 grid-cols-12 overflow-hidden rounded-[22px]">
                  {/* Left Vertical Car Photograph */}
                  <div className="relative col-span-12 h-44 bg-[#EEF5FF] sm:col-span-4 sm:h-auto">
                    <SmartImage
                      src={pkg.image}
                      alt={pkg.imageAlt}
                      fallbackTitle={pkg.name}
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-white/10"
                    />
                  </div>

                  {/* Right Pricing Content */}
                  <div className="col-span-12 flex flex-col justify-between p-6 sm:col-span-8">
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#0B1528]">{pkg.name}</h3>
                      <p className="mt-1 text-xs text-[#52627A]">{pkg.tagline}</p>

                      <div className="mt-4 flex items-baseline gap-2 border-b border-slate-100 pb-4">
                        <span className="font-display text-4xl font-extrabold tracking-tight text-[#0B1528] tabular-nums">
                          {formatCurrency(samplePrice)}
                        </span>
                        <span className="text-xs font-medium text-[#64748B]">
                          sample · {pkg.estimatedTime}
                        </span>
                      </div>

                      <ul className="mt-4 space-y-2.5 text-xs text-[#334155]">
                        {pkg.inclusions.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#0B68F5]"
                              strokeWidth={2.5}
                            />
                            <span className="leading-snug">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-2">
                      <Link
                        to={`/book?package=${pkg.id}&vehicle=${selectedVehicle}`}
                        className={`inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 text-sm font-semibold transition-all duration-150 ${
                          pkg.featured
                            ? 'bg-[#0B68F5] text-white shadow-[0_10px_24px_-8px_rgba(11,104,245,0.65)] hover:bg-[#0854CC]'
                            : 'border border-[#0B68F5]/35 bg-white text-[#0B1528] hover:border-[#0B68F5] hover:bg-[#EBF3FF] hover:text-[#0B68F5]'
                        }`}
                      >
                        <span>{pkg.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
