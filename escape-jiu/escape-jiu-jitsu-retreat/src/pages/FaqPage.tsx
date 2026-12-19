import { Link } from 'react-router-dom';
import { faqItems } from '@/src/data/programData';
import { PageHero } from '@/src/components/PageHero';
import { FaqAccordion } from '@/src/components/FaqAccordion';

export function FaqPage() {
  return (
    <div className="bg-[#F9F7F3] text-[#1D1C19]">
      <PageHero
        eyebrow="Frequently Asked Questions"
        title="Questions & Details"
        description="Everything you may want to know about training, travel, accommodation, and reservations for our inaugural Bali retreat in November 2027."
        meta="Answers marked provisional remain subject to final confirmation"
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1040px] px-6 md:px-10">
          <FaqAccordion items={faqItems} showFilters defaultOpenId={faqItems[0].id} />

          <div className="mt-16 border-t border-[#E2DBD0] pt-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-[28px] text-[#1D1C19]">
                Have another question?
              </h2>
              <p className="mt-1.5 text-[14px] text-[#5B564D]">
                Reach out directly and we will respond as planning details are finalized.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center border border-[#1D1C19] px-7 py-3 text-[12px] font-medium tracking-[0.14em] uppercase text-[#1D1C19] transition-colors hover:bg-[#1D1C19] hover:text-[#F9F7F3]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
