import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck } from 'lucide-react';
import { SafeImage } from './SafeImage';

export const FinalCTA: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#EFEBDF]">
      <div className="relative min-h-[300px] sm:min-h-[340px] flex items-center justify-center">
        <div className="absolute inset-0">
          <SafeImage
            src="/images/cta-living-room.jpg"
            alt="Serene luxury renovated living room with soft cream sofa and natural sunlight"
            className="w-full h-full object-cover object-center"
            fallbackTitle="Luxury Living Room Renovation"
          />
          <div
            className="absolute inset-0 bg-[#F7F5ED]/72 backdrop-blur-[1px]"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-[720px] mx-auto px-5 py-14 text-center">
          <h2 className="font-serif text-[34px] sm:text-[44px] font-semibold text-[#292A24] leading-[1.12] mb-3">
            Ready to Renovate Your Home?
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#3F4138] mb-7">
            Let&apos;s discuss your project and bring your vision to life.
          </p>
          <Link
            to="/estimate"
            className="inline-flex items-center gap-2.5 bg-[#26351C] hover:bg-[#192416] text-white text-[14px] font-medium px-7 py-3.5 rounded-sm transition-colors shadow-sm"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>Request a Free Estimate</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
