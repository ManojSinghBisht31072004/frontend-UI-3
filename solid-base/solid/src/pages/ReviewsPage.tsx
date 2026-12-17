import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquareQuote } from 'lucide-react';
import { FinalCTA } from '@/components/FinalCTA';
import { PageHeader } from '@/components/PageHeader';
import { Testimonial } from '@/components/Testimonial';
import { TESTIMONIALS } from '@/data/testimonials';

export const ReviewsPage: React.FC = () => {
  return (
    <>
      <PageHeader
        eyebrow="CLIENT REVIEWS"
        title="Homeowner Feedback & Testimonial Placeholders"
        description="Solid Base Renovation publishes verified homeowner testimonials once confirmed by the business owner. Sample placeholders are shown below to illustrate layout and typography."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Reviews' }]}
      />

      <section className="bg-[#F7F5ED] py-14 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-12">
          <div className="bg-[#EFEBDF] border border-[#E4E0D5] rounded-sm p-6 flex items-start gap-3.5">
            <MessageSquareQuote className="w-5 h-5 text-[#26351C] shrink-0 mt-0.5" />
            <div className="text-[14px] text-[#3F4138] leading-relaxed">
              <strong className="text-[#292A24]">Placeholder Notice:</strong> No
              fabricated reviews, ratings, or customer names are published on
              this site. Replace entries in{' '}
              <code className="text-[12px] bg-white px-1.5 py-0.5 border border-[#E4E0D5] rounded-sm">
                src/data/testimonials.ts
              </code>{' '}
              with verified homeowner testimonials once approved.
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-[#E4E0D5] rounded-sm p-6 shadow-[0_2px_10px_rgba(25,36,22,0.04)]"
              >
                <div className="text-[11px] uppercase tracking-[0.12em] text-[#77776E] pb-3 mb-4 border-b border-[#E4E0D5]">
                  Sample Placeholder · {item.projectType}
                </div>
                <Testimonial testimonial={item} />
              </div>
            ))}
          </div>

          <div className="bg-white border border-[#E4E0D5] rounded-sm p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-serif text-[28px] font-semibold text-[#292A24] mb-1.5">
                Worked With Solid Base Renovation?
              </h2>
              <p className="text-[14px] text-[#5C5E54]">
                Share verified project feedback directly through our contact page.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#26351C] hover:bg-[#192416] text-white text-[13px] font-medium px-6 py-3 rounded-sm transition-colors whitespace-nowrap shrink-0"
            >
              <span>Contact Our Team</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
};
