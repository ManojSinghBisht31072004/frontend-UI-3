import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import type { FaqItem } from '@/src/types/retreat';

interface FaqAccordionProps {
  items: FaqItem[];
  showFilters?: boolean;
  defaultOpenId?: string;
}

const CATEGORIES: Array<'All' | FaqItem['category']> = [
  'All',
  'General',
  'Training',
  'Travel & Booking',
];

export function FaqAccordion({
  items,
  showFilters = false,
  defaultOpenId,
}: FaqAccordionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | FaqItem['category']>('All');
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? items[0]?.id ?? null);

  const visibleItems =
    activeCategory === 'All'
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <div>
      {showFilters && (
        <div
          role="tablist"
          aria-label="Filter frequently asked questions"
          className="mb-10 flex flex-wrap items-center gap-6 border-b border-[#E2DBD0]"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setActiveCategory(category);
                  setOpenId(null);
                }}
                className={`relative pb-3.5 text-[13px] font-medium tracking-[0.04em] transition-colors whitespace-nowrap shrink-0 ${
                  active ? 'text-[#1D1C19]' : 'text-[#7A7368] hover:text-[#1D1C19]'
                }`}
              >
                {category}
                <span
                  className={`absolute inset-x-0 bottom-[-1px] h-[1.5px] bg-[#1D1C19] transition-transform duration-200 ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </div>
      )}

      <div className="divide-y divide-[#E2DBD0] border-t border-b border-[#E2DBD0]">
        {visibleItems.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id}>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-6 py-4.5 text-left transition-colors hover:text-[#4E5A47] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#4E5A47]"
              >
                <span className="font-display text-[21px] leading-[1.25] font-medium text-[#1D1C19] md:text-[22px]">
                  {item.question}
                </span>
                <span className="shrink-0 text-[#5B564D]" aria-hidden="true">
                  {isOpen ? (
                    <Minus className="h-4 w-4" strokeWidth={1.5} />
                  ) : (
                    <Plus className="h-4 w-4" strokeWidth={1.5} />
                  )}
                </span>
              </button>

              <div className="accordion-panel" data-open={isOpen}>
                <div className="accordion-inner">
                  <div className="pb-6 pr-8">
                    <p className="max-w-2xl text-[15px] leading-[1.75] text-[#5B564D]">
                      {item.answer}
                    </p>
                    {item.isProvisional && (
                      <p className="mt-3 text-[12px] tracking-[0.04em] text-[#8C674E]">
                        Provisional detail · Subject to confirmation prior to booking release
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
