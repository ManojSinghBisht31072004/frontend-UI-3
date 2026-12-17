import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { ServiceCard } from './ServiceCard';

export const ServicesSection: React.FC = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      ref={ref}
      className={`bg-[#F7F5ED] py-16 sm:py-20 reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="text-center max-w-[660px] mx-auto mb-11">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-[1px] w-8 bg-[#C8C3B4]" aria-hidden="true" />
            <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#5C5E54]">
              OUR SERVICES
            </span>
            <span className="h-[1px] w-8 bg-[#C8C3B4]" aria-hidden="true" />
          </div>

          <h2 className="font-serif text-[32px] sm:text-[40px] font-semibold leading-[1.12] text-[#292A24] mb-3.5">
            Complete Renovation &amp; Construction Solutions
          </h2>

          <p className="text-[15px] leading-[1.65] text-[#5C5E54]">
            From modern kitchens to full home makeovers, we bring your vision to
            life with expert craftsmanship and attention to detail.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} variant="compact" />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 bg-white hover:bg-[#EFEBDF] text-[#292A24] border border-[#C8C3B4] text-[13px] font-medium px-6 py-3 rounded-sm transition-colors"
          >
            <span>Explore All Services</span>
            <ArrowRight className="w-4 h-4 text-[#26351C]" />
          </Link>
        </div>
      </div>
    </section>
  );
};
