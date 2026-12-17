import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Handshake, Layers, Leaf } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { SafeImage } from './SafeImage';

export const AboutSection: React.FC = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      ref={ref}
      className={`relative overflow-hidden bg-[#F7F5ED] border-t border-[#E4E0D5] py-16 sm:py-22 reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      {/* Subtle forest-green architectural edge panel behind left photo */}
      <div
        className="hidden lg:block absolute left-0 top-24 bottom-24 w-16 bg-[#26351C]/85"
        aria-hidden="true"
      />

      {/* Understated Canadian maple-leaf architectural outline on right background */}
      <svg
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute right-6 top-16 w-48 h-48 text-[#D8D3C4]/50"
      >
        <path
          d="M60 12L66 32L81 26L74 44L93 47L83 58L94 72L72 74L75 88L60 80V108M60 80L45 88L48 74L26 72L37 58L27 47L46 44L39 26L54 32L60 12Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="aspect-[16/10] overflow-hidden rounded-sm shadow-[0_14px_34px_rgba(25,36,22,0.12)] border border-[#E4E0D5] bg-[#EFEBDF]">
              <SafeImage
                src="/images/about-canadian-home.png"
                alt="Beautifully renovated modern Canadian home exterior in Ontario with natural stone and warm cedar lighting"
                className="w-full h-full object-cover"
                fallbackTitle="Modern Canadian Home Exterior"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#5C5E54]">
                ABOUT SOLIDBASE
              </span>
              <span className="h-[1px] w-8 bg-[#C8C3B4]" aria-hidden="true" />
            </div>

            <h2 className="font-serif text-[32px] sm:text-[38px] font-semibold leading-[1.12] text-[#292A24] mb-4">
              Your Local Renovation Partner in Ontario
            </h2>

            <p className="text-[15px] leading-[1.7] text-[#5C5E54] mb-7">
              Solid Base Renovation is a Canadian renovation and construction
              company based in St. Catharines, Ontario. We specialize in
              high-quality home renovations, modern upgrades, and custom
              construction solutions tailored to your lifestyle.
            </p>

            <div className="grid grid-cols-3 gap-3 py-4 border-y border-[#E4E0D5] mb-7">
              <div className="flex items-center gap-2">
                <Handshake
                  className="w-5 h-5 text-[#26351C] shrink-0"
                  strokeWidth={1.6}
                />
                <span className="text-[12px] sm:text-[13px] font-medium text-[#292A24] leading-tight">
                  Experienced Team
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Layers
                  className="w-5 h-5 text-[#26351C] shrink-0"
                  strokeWidth={1.6}
                />
                <span className="text-[12px] sm:text-[13px] font-medium text-[#292A24] leading-tight">
                  Premium Quality
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Leaf
                  className="w-5 h-5 text-[#26351C] shrink-0"
                  strokeWidth={1.6}
                />
                <span className="text-[12px] sm:text-[13px] font-medium text-[#292A24] leading-tight">
                  Proudly Canadian
                </span>
              </div>
            </div>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 bg-[#26351C] hover:bg-[#192416] text-white text-[13px] font-medium px-6 py-3 rounded-sm transition-colors"
            >
              <span>Learn More About Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
