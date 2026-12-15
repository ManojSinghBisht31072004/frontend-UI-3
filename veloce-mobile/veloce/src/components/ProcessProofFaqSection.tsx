import { useState } from 'react';
import {
  CalendarCheck,
  Car,
  ChevronLeft,
  ChevronRight,
  Clock,
  Minus,
  Plus,
  Star,
} from 'lucide-react';
import { FAQ_DATA } from '@/data/faq';
import { TESTIMONIALS_DATA } from '@/data/testimonials';

const SIMPLE_STEPS = [
  { number: '1', label: 'Choose Your Service', icon: CalendarCheck },
  { number: '2', label: 'Schedule Your Booking', icon: Clock },
  { number: '3', label: 'Enjoy Your Spotless Car', icon: Car },
];

export function ProcessProofFaqSection() {
  const [reviewIdx, setReviewIdx] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_DATA[0]?.id ?? null);

  const activeReview = TESTIMONIALS_DATA[reviewIdx] ?? TESTIMONIALS_DATA[0];
  const quickFaqs = FAQ_DATA.slice(0, 4);

  const prevReview = () =>
    setReviewIdx((idx) => (idx - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  const nextReview = () =>
    setReviewIdx((idx) => (idx + 1) % TESTIMONIALS_DATA.length);

  return (
    <section
      id="how-it-works"
      className="border-t border-slate-200/70 bg-gradient-to-b from-[#F7FAFF] to-white py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Column 1: How It Works (3 Simple Steps) */}
          <div className="lg:col-span-4">
            <p className="text-xs font-bold tracking-[0.14em] text-[#0B68F5]">HOW IT WORKS</p>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#0B1528]">
              In 3 Simple Steps
            </h2>

            <div className="relative mt-8 grid grid-cols-3 gap-3">
              {/* Connecting blue line behind numbered circles */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-3.5 right-10 left-10 h-[2px] bg-[#0B68F5]/25"
              />

              {SIMPLE_STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.number} className="relative flex flex-col items-center text-center">
                    <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-[#0B68F5] font-mono text-xs font-bold text-white shadow-sm ring-4 ring-[#F7FAFF]">
                      {step.number}
                    </span>
                    <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200/90 bg-white text-[#0B1528] shadow-sm">
                      <Icon className="h-5 w-5 text-[#0B68F5]" strokeWidth={1.9} />
                    </div>
                    <p className="mt-3 text-xs font-semibold leading-snug text-[#1E293B]">
                      {step.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Column 2: What Our Clients Say (Editable Review Carousel) */}
          <div
            id="testimonials"
            className="border-y border-slate-200/80 py-8 lg:col-span-4 lg:border-x lg:border-y-0 lg:px-8 lg:py-0"
          >
            <p className="text-xs font-bold tracking-[0.14em] text-[#0B68F5]">
              WHAT OUR CLIENTS SAY
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#0B1528]">
              Trusted. Recommended.
            </h2>

            <div className="mt-5 flex items-center gap-2">
              <button
                type="button"
                onClick={prevReview}
                aria-label="Previous client review template"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-[#475569] transition-colors hover:border-[#0B68F5] hover:text-[#0B68F5]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex-1 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
                <p className="text-[11px] font-medium text-[#64748B]">
                  Editable Placeholder · {activeReview.serviceUsed}
                </p>
                <blockquote className="mt-2 text-xs italic leading-relaxed text-[#334155]">
                  “{activeReview.quote}”
                </blockquote>
                <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
                  <span className="font-display text-xs font-bold text-[#0B1528]">
                    {activeReview.clientName}
                  </span>
                  <div className="flex items-center gap-0.5 text-[#F59E0B]" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-[#F59E0B]" />
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={nextReview}
                aria-label="Next client review template"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-[#475569] transition-colors hover:border-[#0B68F5] hover:text-[#0B68F5]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2">
              {TESTIMONIALS_DATA.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Select review template ${idx + 1}`}
                  onClick={() => setReviewIdx(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === reviewIdx ? 'w-5 bg-[#0B68F5]' : 'w-2 bg-slate-300'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Column 3: FAQ Quick Answers */}
          <div id="faq" className="lg:col-span-4">
            <p className="text-xs font-bold tracking-[0.14em] text-[#0B68F5]">FAQ</p>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#0B1528]">
              Quick Answers
            </h2>

            <div className="mt-5 space-y-2.5">
              {quickFaqs.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-2xs"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`home-faq-${item.id}`}
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-xs font-semibold text-[#0B1528] transition-colors hover:text-[#0B68F5] sm:text-sm"
                    >
                      <span>{item.question}</span>
                      {isOpen ? (
                        <Minus className="h-4 w-4 shrink-0 text-[#0B68F5]" />
                      ) : (
                        <Plus className="h-4 w-4 shrink-0 text-[#0B68F5]" />
                      )}
                    </button>
                    {isOpen && (
                      <div
                        id={`home-faq-${item.id}`}
                        className="border-t border-slate-100 px-4 py-3 text-xs leading-relaxed text-[#475569]"
                      >
                        {item.answer}
                      </div>
                    )}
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
