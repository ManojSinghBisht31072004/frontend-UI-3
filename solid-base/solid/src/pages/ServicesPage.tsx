import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FinalCTA } from '@/components/FinalCTA';
import { PageHeader } from '@/components/PageHeader';
import { ServiceCard } from '@/components/ServiceCard';
import { SERVICES } from '@/data/services';

export const ServicesPage: React.FC = () => {
  return (
    <>
      <PageHeader
        eyebrow="OUR SERVICES"
        title="Complete Residential Renovation & Construction Services"
        description="Explore our six core renovation disciplines across St. Catharines and the Niagara Region. Select any service below to review deliverables, materials, and timelines."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
      />

      <section className="bg-[#F7F5ED] py-14 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} variant="detailed" />
            ))}
          </div>

          <div className="mt-14 bg-[#EFEBDF] border border-[#E4E0D5] rounded-sm p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-[640px]">
              <h2 className="font-serif text-[28px] font-semibold text-[#292A24] mb-2">
                Planning a Multi-Room or Full-Home Remodel?
              </h2>
              <p className="text-[14px] leading-relaxed text-[#5C5E54]">
                Combine kitchen, flooring, bathroom, and structural upgrades under
                one coordinated schedule and single point of contact.
              </p>
            </div>
            <Link
              to="/estimate"
              className="inline-flex items-center gap-2 bg-[#26351C] hover:bg-[#192416] text-white text-[13px] font-medium px-6 py-3.5 rounded-sm transition-colors whitespace-nowrap shrink-0"
            >
              <span>Request a Full-Scope Estimate</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
};
