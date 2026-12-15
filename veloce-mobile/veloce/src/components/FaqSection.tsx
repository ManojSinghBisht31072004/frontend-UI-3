import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_DATA } from '@/data/faq';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_DATA[0]?.id ?? null);

  return (
    <section id="faq" className="border-t border-slate-200/80 bg-[#F7FAFF] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-bold tracking-[0.14em] text-[#0B68F5]">COMMON QUESTIONS</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B1528] sm:text-4xl">
              Quick Answers Before We Arrive.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
              Have satin PPF, matte paint, or multiple vehicles in your household? Include a quick
              note when booking so we tailor the prep.
            </p>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {FAQ_DATA.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xs"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left transition-colors hover:text-[#0B68F5]"
                  >
                    <span className="font-display text-base font-bold text-[#0B1528] sm:text-lg">
                      {item.question}
                    </span>
                    {isOpen ? (
                      <Minus className="h-5 w-5 shrink-0 text-[#0B68F5]" />
                    ) : (
                      <Plus className="h-5 w-5 shrink-0 text-[#0B68F5]" />
                    )}
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      className="border-t border-slate-100 px-6 py-5 text-sm leading-relaxed text-[#475569] sm:text-base"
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
    </section>
  );
}
