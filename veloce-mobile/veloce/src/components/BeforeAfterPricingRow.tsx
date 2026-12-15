import { useCallback, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { calculateSamplePrice, PRICING_PACKAGES, VEHICLE_TYPES } from '@/data/pricing';
import { TRANSFORMATIONS_DATA } from '@/data/transformations';
import type { VehicleSizeId } from '@/types';
import { formatCurrency } from '@/utils/booking';
import { SmartImage } from '@/components/SmartImage';

export function BeforeAfterPricingRow() {
  const [activeTransId, setActiveTransId] = useState(TRANSFORMATIONS_DATA[0].id);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleSizeId>('sedan');
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const activeItem =
    TRANSFORMATIONS_DATA.find((item) => item.id === activeTransId) ?? TRANSFORMATIONS_DATA[0];

  const updateSliderFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setSliderPosition(Math.max(6, Math.min(94, ratio)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateSliderFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateSliderFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section
      id="transformations"
      className="bg-gradient-to-b from-white via-[#F7FAFF] to-[#F3F8FF] py-12 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* LEFT (5 Cols): Dramatic Interactive Before & After Card matching Screenshot 2 */}
          <div className="flex flex-col lg:col-span-5">
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              className="relative min-h-[380px] flex-1 cursor-ew-resize select-none overflow-hidden rounded-3xl border border-slate-200/80 bg-[#0B1528] shadow-[0_22px_52px_-20px_rgba(11,21,40,0.28)] touch-none"
            >
              {activeItem.mode === 'interactive-split' ? (
                <>
                  {/* Mirror Gloss After Layer */}
                  <div className="absolute inset-0 grid grid-cols-2">
                    <div className="relative h-full w-full overflow-hidden">
                      <img
                        src={activeItem.afterImage}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        className="h-full w-[200%] max-w-none -translate-x-1/2 -scale-x-100 object-cover"
                      />
                    </div>
                    <div className="relative h-full w-full overflow-hidden">
                      <img
                        src={activeItem.afterImage}
                        alt={activeItem.afterLabel}
                        referrerPolicy="no-referrer"
                        className="h-full w-[200%] max-w-none -translate-x-1/2 object-cover"
                      />
                    </div>
                  </div>

                  {/* Swirl-Marked Before Layer */}
                  <div
                    className="absolute inset-0 grid grid-cols-2"
                    style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                  >
                    <div className="relative h-full w-full overflow-hidden">
                      <img
                        src={activeItem.beforeImage}
                        alt={activeItem.beforeLabel}
                        referrerPolicy="no-referrer"
                        className="h-full w-[200%] max-w-none object-cover"
                      />
                    </div>
                    <div className="relative h-full w-full overflow-hidden">
                      <img
                        src={activeItem.beforeImage}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        className="h-full w-[200%] max-w-none -scale-x-100 object-cover"
                      />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <SmartImage
                    src={activeItem.afterImage}
                    alt={activeItem.afterLabel}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                  >
                    <SmartImage
                      src={activeItem.beforeImage}
                      alt={activeItem.beforeLabel}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </>
              )}

              {/* Contrast scrims */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/60 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/85 via-black/45 to-transparent"
              />

              {/* Top Before & After corner labels matching Screenshot 2 */}
              <span className="pointer-events-none absolute top-4 left-4 rounded-lg bg-[#0B1528]/80 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                Before
              </span>
              <span className="pointer-events-none absolute top-4 right-4 rounded-lg bg-[#0B68F5] px-3.5 py-1 text-xs font-semibold text-white shadow-sm">
                After
              </span>

              {/* Draggable Vertical Line & Circular Handle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-[2px] bg-white shadow"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#0B68F5] shadow-[0_8px_24px_rgba(11,21,40,0.35)] ring-4 ring-white/30">
                  <ChevronLeft className="-mr-1 h-4 w-4 stroke-[2.5]" />
                  <ChevronRight className="-ml-1 h-4 w-4 stroke-[2.5]" />
                </div>
              </div>

              <input
                type="range"
                min={6}
                max={94}
                value={Math.round(sliderPosition)}
                aria-label="Drag to compare before and after detailing finish"
                onChange={(e) => setSliderPosition(Number(e.target.value))}
                className="sr-only"
              />

              {/* Bottom Left Overlay Headline matching Screenshot 2 */}
              <div className="pointer-events-none absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-extrabold leading-tight text-white drop-shadow">
                    See the
                    <br />
                    Amazing Difference
                  </h3>
                  <svg viewBox="0 0 130 10" fill="none" className="mt-1 h-2 w-28">
                    <path
                      d="M3 7.5C40 2 88 2 127 7"
                      stroke="#1D84FF"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <span className="text-[11px] font-medium text-white/85">Drag slider ↔</span>
              </div>
            </div>

            {/* Interactive comparison mode buttons cleanly below stage */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div role="tablist" aria-label="Transformation comparison modes" className="flex gap-1.5">
                {TRANSFORMATIONS_DATA.map((item) => {
                  const selected = item.id === activeItem.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => {
                        setActiveTransId(item.id);
                        setSliderPosition(50);
                      }}
                      className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                        selected
                          ? 'bg-[#0B68F5] text-white'
                          : 'bg-white text-[#475569] ring-1 ring-slate-200 hover:text-[#0B68F5]'
                      }`}
                    >
                      {item.category}
                    </button>
                  );
                })}
              </div>
              <span className="text-[11px] text-[#64748B]">{activeItem.vehicleLabel}</span>
            </div>
          </div>

          {/* RIGHT (7 Cols): Pricing Plans — Choose Your Perfect Package matching Screenshot 2 */}
          <div id="pricing" className="flex flex-col justify-between lg:col-span-7">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="h-[2px] w-4 rounded-full bg-[#0B68F5]" />
                  <span className="text-[11px] font-bold tracking-[0.14em] text-[#0B68F5]">
                    PRICING PLANS
                  </span>
                  <span aria-hidden="true" className="h-[2px] w-4 rounded-full bg-[#0B68F5]" />
                </div>
                <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#0B1528]">
                  Choose Your Perfect Package
                </h2>
              </div>

              {/* Compact Vehicle Size Switcher */}
              <div
                role="group"
                aria-label="Vehicle size pricing switcher"
                className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white p-1 shadow-2xs"
              >
                {VEHICLE_TYPES.map((vehicle) => {
                  const active = selectedVehicle === vehicle.id;
                  const shortLabel =
                    vehicle.id === 'sedan' ? 'Sedan' : vehicle.id === 'suv' ? 'SUV' : 'Truck';
                  return (
                    <button
                      key={vehicle.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedVehicle(vehicle.id)}
                      className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                        active ? 'bg-[#0B68F5] text-white' : 'text-[#475569] hover:text-[#0B68F5]'
                      }`}
                    >
                      {shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3 Vertical Crisp Pricing Cards matching Screenshot 2 */}
            <div className="mt-8 grid flex-1 items-stretch gap-4 sm:grid-cols-3">
              {PRICING_PACKAGES.map((pkg) => {
                const samplePrice = calculateSamplePrice(pkg.sampleBasePrice, selectedVehicle);
                const topInclusions = pkg.inclusions.slice(0, 4);

                return (
                  <div
                    key={pkg.id}
                    className={`relative flex flex-col justify-between rounded-2xl bg-white p-5 transition-all duration-200 ${
                      pkg.featured
                        ? 'border-2 border-[#0B68F5] shadow-[0_20px_44px_-16px_rgba(11,104,245,0.28)]'
                        : 'border border-slate-200/90 shadow-[0_12px_30px_-14px_rgba(15,23,42,0.09)] hover:border-[#0B68F5]/40'
                    }`}
                  >
                    {pkg.featured && (
                      <div className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-gradient-to-r from-[#1279FF] to-[#085AE3] px-3.5 py-1 text-[11px] font-bold text-white shadow-sm">
                        <span>Most Popular</span>
                        <Star className="h-3 w-3 fill-white" />
                      </div>
                    )}

                    <div>
                      <div className="pt-1 text-center">
                        <h3 className="font-display text-lg font-extrabold text-[#0B1528]">
                          {pkg.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#64748B]">{pkg.tagline}</p>
                      </div>

                      <div className="mt-4 flex items-baseline justify-center gap-1.5 border-b border-slate-100 pb-4">
                        <span className="font-display text-3xl font-extrabold tracking-tight text-[#0B68F5] tabular-nums">
                          {formatCurrency(samplePrice)}
                        </span>
                        <span className="text-[11px] font-medium text-[#64748B]">sample</span>
                      </div>

                      <ul className="mt-4 space-y-2.5 text-xs text-[#334155]">
                        {topInclusions.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B68F5]"
                              strokeWidth={2.8}
                            />
                            <span className="leading-snug">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6">
                      <Link
                        to={`/book?package=${pkg.id}&vehicle=${selectedVehicle}`}
                        className={`inline-flex h-10 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 text-xs font-bold transition-all duration-150 ${
                          pkg.featured
                            ? 'bg-gradient-to-r from-[#1279FF] to-[#085AE3] text-white shadow-[0_10px_22px_-6px_rgba(11,104,245,0.6)] hover:brightness-105'
                            : 'border border-slate-200 bg-[#F8FBFF] text-[#0B1528] shadow-2xs hover:border-[#0B68F5] hover:bg-[#EBF3FF] hover:text-[#0B68F5]'
                        }`}
                      >
                        <span>Book Now</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="mt-3 text-right text-[11px] text-[#64748B]">
              Sample rates shown — editable in{' '}
              <span className="font-mono text-[#334155]">src/data/pricing.ts</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
