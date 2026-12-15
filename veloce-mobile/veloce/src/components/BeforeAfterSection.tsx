import { useCallback, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { TRANSFORMATIONS_DATA } from '@/data/transformations';
import { TESTIMONIALS_DATA } from '@/data/testimonials';
import { SmartImage } from '@/components/SmartImage';

interface BeforeAfterSectionProps {
  showSideTestimonial?: boolean;
}

export function BeforeAfterSection({ showSideTestimonial = true }: BeforeAfterSectionProps) {
  const [activeId, setActiveId] = useState(TRANSFORMATIONS_DATA[0].id);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [reviewIdx, setReviewIdx] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const activeItem =
    TRANSFORMATIONS_DATA.find((item) => item.id === activeId) ?? TRANSFORMATIONS_DATA[0];
  const activeReview = TESTIMONIALS_DATA[reviewIdx] ?? TESTIMONIALS_DATA[0];

  const updateSliderFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setSliderPosition(Math.max(5, Math.min(95, ratio)));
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
    <section id="transformations" className="bg-white py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className={`grid items-stretch gap-7 ${showSideTestimonial ? 'lg:grid-cols-12' : ''}`}>
          {/* Transformation Split Card (matches reference left 8 cols) */}
          <div
            className={`overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-br from-[#F4F8FF] via-white to-[#EEF5FF] shadow-[0_18px_46px_-18px_rgba(15,23,42,0.12)] ${
              showSideTestimonial ? 'lg:col-span-8' : 'w-full'
            }`}
          >
            <div className="grid h-full items-stretch md:grid-cols-12">
              {/* Left Info Panel */}
              <div className="flex flex-col justify-between p-7 sm:p-8 md:col-span-5">
                <div>
                  <p className="text-xs font-bold tracking-[0.14em] text-[#0B68F5]">
                    TRANSFORMATION
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B1528]">
                    Before &amp; After
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                    See the difference professional mobile detailing and machine paint correction
                    make in direct light.
                  </p>

                  {/* Category Switcher */}
                  <div
                    role="tablist"
                    aria-label="Comparison categories"
                    className="mt-5 flex flex-wrap gap-1.5"
                  >
                    {TRANSFORMATIONS_DATA.map((item) => {
                      const active = item.id === activeItem.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => {
                            setActiveId(item.id);
                            setSliderPosition(50);
                          }}
                          className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                            active
                              ? 'bg-[#0B68F5] text-white'
                              : 'bg-white text-[#475569] ring-1 ring-slate-200 hover:text-[#0B68F5]'
                          }`}
                        >
                          {item.category}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 pt-2">
                  <a
                    href="#gallery"
                    className="inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#0B68F5] px-5 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(11,104,245,0.5)] transition-colors hover:bg-[#0854CC]"
                  >
                    <span>View Gallery</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  <span className="text-[11px] font-medium text-[#64748B]">
                    Drag slider ↔
                  </span>
                </div>
              </div>

              {/* Right Interactive Drag Comparison Stage */}
              <div className="md:col-span-7">
                <div
                  ref={containerRef}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  className="relative h-full min-h-[290px] w-full cursor-ew-resize select-none overflow-hidden bg-[#0B1528] touch-none sm:min-h-[340px]"
                >
                  {activeItem.mode === 'interactive-split' ? (
                    <>
                      {/* Base Layer: Full-width Mirror Gloss After */}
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

                      {/* Clipped Top Layer: Full-width Swirled Before */}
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

                  {/* Measured contrast scrim for crisp overlay text */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/65 to-transparent"
                  />
                  <span className="pointer-events-none absolute top-3.5 left-3.5 text-xs font-semibold text-white drop-shadow">
                    {activeItem.beforeLabel}
                  </span>
                  <span className="pointer-events-none absolute top-3.5 right-3.5 text-xs font-semibold text-[#93C5FD] drop-shadow">
                    {activeItem.afterLabel}
                  </span>

                  {/* Clean white circular < > drag handle matching reference */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 w-[2px] bg-white shadow"
                    style={{ left: `${sliderPosition}%` }}
                  >
                    <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#0B68F5] shadow-[0_6px_20px_rgba(11,21,40,0.3)] ring-2 ring-[#0B68F5]/20">
                      <ChevronLeft className="-mr-1 h-4 w-4 stroke-[2.5]" />
                      <ChevronRight className="-ml-1 h-4 w-4 stroke-[2.5]" />
                    </div>
                  </div>

                  <input
                    type="range"
                    min={5}
                    max={95}
                    value={Math.round(sliderPosition)}
                    aria-label={`Compare ${activeItem.beforeLabel} and ${activeItem.afterLabel}`}
                    onChange={(e) => setSliderPosition(Number(e.target.value))}
                    className="sr-only"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Featured Client Review Card (matches reference right 4 cols) */}
          {showSideTestimonial && (
            <aside className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-[#F7FAFF] p-8 shadow-[0_18px_46px_-18px_rgba(15,23,42,0.09)] lg:col-span-4">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <Quote className="h-9 w-9 fill-[#0B68F5]/15 text-[#0B68F5]" />
                  <span className="text-[11px] font-medium text-[#64748B]">
                    Editable Review Template
                  </span>
                </div>

                <blockquote className="mt-5 font-display text-xl font-semibold italic leading-snug text-[#0B1528]">
                  “{activeReview.quote}”
                </blockquote>
              </div>

              <div className="mt-7">
                <div className="flex items-center gap-3.5 border-t border-slate-200/80 pt-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0B68F5]/12 font-display text-sm font-bold text-[#0B68F5]">
                    {String(reviewIdx + 1).padStart(2, '0')}
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-[#0B1528]">
                      {activeReview.clientName}
                    </p>
                    <p className="text-xs text-[#52627A]">
                      {activeReview.vehicleOwned} · {activeReview.serviceUsed}
                    </p>
                    <div
                      className="mt-1 flex items-center gap-0.5 text-[#F59E0B]"
                      aria-hidden="true"
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-[#F59E0B]" />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Pagination controls */}
                <div className="mt-5 flex items-center justify-center gap-2">
                  {TESTIMONIALS_DATA.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-label={`View review template ${idx + 1}`}
                      onClick={() => setReviewIdx(idx)}
                      className={`h-2 rounded-full transition-all duration-200 ${
                        idx === reviewIdx
                          ? 'w-6 bg-[#0B68F5]'
                          : 'w-2 bg-slate-300 hover:bg-slate-400'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}
