import React from 'react';
import { Star } from 'lucide-react';
import { TestimonialItem } from '@/types';

interface TestimonialProps {
  testimonial: TestimonialItem;
}

export const Testimonial: React.FC<TestimonialProps> = ({ testimonial }) => {
  return (
    <article className="px-2 sm:px-6 py-2 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-start gap-2.5 mb-3">
          <span
            className="font-serif text-[46px] leading-none text-[#A3A694] select-none -mt-2"
            aria-hidden="true"
          >
            “
          </span>
          <p className="text-[14px] leading-[1.65] text-[#3F4138]">
            {testimonial.quote}
          </p>
        </div>
      </div>

      <div className="mt-5 pl-7 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[#EFEBDF] border border-[#D8D3C4] flex items-center justify-center text-[12px] font-semibold text-[#26351C] shrink-0">
          {testimonial.initials}
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-1 mb-1" aria-label="Sample rating placeholder">
            {Array.from({ length: testimonial.rating }).map((_, index) => (
              <Star
                key={index}
                className="w-3.5 h-3.5 text-[#D89B2B] fill-[#D89B2B]"
              />
            ))}
            <span className="text-[11px] text-[#77776E] ml-1.5">
              Sample Placeholder
            </span>
          </div>

          <div className="text-[13px] text-[#292A24] leading-snug">
            <span className="font-semibold">— {testimonial.clientLabel}</span>
            <span className="text-[#77776E] ml-1.5">{testimonial.location}</span>
          </div>
        </div>
      </div>
    </article>
  );
};
