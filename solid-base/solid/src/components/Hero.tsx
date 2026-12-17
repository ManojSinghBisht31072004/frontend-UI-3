import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import { SITE_CONFIG } from '@/config';
import { SafeImage } from './SafeImage';

export const Hero: React.FC = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#F7F5ED]">
      {/* Desktop / Tablet Full-Bleed Architectural Background */}
      <div className="relative min-h-[460px] sm:min-h-[540px] lg:min-h-[600px] flex items-center">
        <div className="absolute inset-0">
          <SafeImage
            src="/images/hero-open-plan.png"
            alt="Luxury renovated open-plan kitchen with marble waterfall island, warm wood cabinetry, pendant lighting, and sunlit living room"
            className="w-full h-full object-cover object-center brightness-[0.82] contrast-[1.16] saturate-[1.14]"
            fallbackTitle="Open-Plan Luxury Home Renovation"
          />
          {/* Tight left-side scrim for headline legibility while keeping full image strength across center and right */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#F7F5ED]/92 via-[#F7F5ED]/35 sm:via-[#F7F5ED]/20 to-black/25"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto w-full px-5 sm:px-8 py-14 sm:py-20">
          <div className="max-w-[560px]">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-7 bg-[#26351C]" aria-hidden="true" />
              <span className="text-[11px] sm:text-[12px] font-semibold tracking-[0.14em] uppercase text-[#26351C]">
                RENOVATION &amp; REMODELING EXPERTS
              </span>
            </div>

            <h1 className="font-serif text-[40px] sm:text-[52px] lg:text-[62px] font-semibold leading-[1.06] tracking-[-0.01em] text-[#292A24] mb-5">
              Build. Renovate.
              <br />
              Transform Your Home.
            </h1>

            <p className="text-[16px] sm:text-[17px] leading-[1.6] text-[#3F4138] max-w-[430px] mb-8">
              Premium home renovations across {SITE_CONFIG.serviceRegion}.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                to="/estimate"
                className="inline-flex items-center gap-2 bg-[#26351C] hover:bg-[#192416] text-white text-[14px] font-medium px-6 py-3.5 rounded-sm transition-colors whitespace-nowrap shrink-0 shadow-sm"
              >
                <span>Get a Free Estimate</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/projects"
                className="inline-flex items-center gap-2 bg-[#F7F5ED]/90 hover:bg-white text-[#292A24] border border-[#C8C3B4] text-[14px] font-medium px-6 py-3.5 rounded-sm transition-colors whitespace-nowrap shrink-0"
              >
                <span>View Our Projects</span>
                <Play className="w-3.5 h-3.5 text-[#26351C]" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
