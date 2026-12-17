import React from 'react';
import { Link } from 'react-router-dom';
import { TESTIMONIALS } from '@/data/testimonials';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Testimonial } from './Testimonial';

export const TestimonialsSection: React.FC = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      ref={ref}
      className={`bg-[#F7F5ED] py-16 sm:py-20 border-b border-[#E4E0D5] reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="text-center mb-11">
          <div className="inline-flex items-center gap-3 mb-2">
            <span className="h-[1px] w-8 bg-[#C8C3B4]" aria-hidden="true" />
            <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#5C5E54]">
              CLIENT REVIEWS
            </span>
            <span className="h-[1px] w-8 bg-[#C8C3B4]" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-[32px] sm:text-[40px] font-semibold text-[#292A24]">
            What Our Clients Say
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-0 lg:divide-x lg:divide-[#E4E0D5]">
          {TESTIMONIALS.map((item) => (
            <Testimonial key={item.id} testimonial={item} />
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-[12px] text-[#77776E]">
            Sample testimonial placeholders displayed above — verified homeowner
            reviews will appear here once supplied.{' '}
            <Link
              to="/reviews"
              className="text-[#26351C] font-medium underline underline-offset-4 hover:text-[#192416]"
            >
              Visit Reviews Page
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};
