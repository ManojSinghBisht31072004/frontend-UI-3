import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass, Ruler, ShieldCheck } from 'lucide-react';
import { FinalCTA } from '@/components/FinalCTA';
import { PageHeader } from '@/components/PageHeader';
import { SafeImage } from '@/components/SafeImage';
import { SITE_CONFIG } from '@/config';

const PROCESS_STEPS = [
  {
    number: '01.',
    title: 'On-Site Assessment & Discovery',
    description:
      'We inspect structural framing, mechanical runs, and natural daylighting at your home in St. Catharines or the Niagara Region before preparing a clear scope.',
  },
  {
    number: '02.',
    title: 'Scope, Materials & Schedule Clarity',
    description:
      'Every millwork specification, tile allowance, and milestone calendar is documented upfront so decisions stay calm and transparent.',
  },
  {
    number: '03.',
    title: 'Clean, Protected Construction',
    description:
      'Dedicated floor protection, dust containment, daily site tidiness, and coordinated licensed trade scheduling respect your household routine.',
  },
  {
    number: '04.',
    title: 'Final Architectural Walkthrough',
    description:
      'We inspect every joint, fixture, and cabinet reveal alongside you prior to handover, ensuring lasting residential durability.',
  },
];

const NIAGARA_COMMUNITIES = [
  'St. Catharines',
  'Niagara-on-the-Lake',
  'Niagara Falls',
  'Welland',
  'Thorold',
  'Pelham & Fonthill',
  'Grimsby',
  'Lincoln & Beamsville',
];

export const AboutPage: React.FC = () => {
  return (
    <>
      <PageHeader
        eyebrow="ABOUT SOLIDBASE"
        title="Thoughtful Residential Renovation Across the Niagara Region"
        description="Based in St. Catharines, Ontario, Solid Base Renovation delivers enduring kitchens, bathrooms, basements, flooring, and exterior improvements."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
      />

      {/* Architectural Philosophy Split */}
      <section className="bg-[#F7F5ED] py-14 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[16/11] rounded-sm overflow-hidden border border-[#E4E0D5] shadow-md">
                <SafeImage
                  src="/images/about-canadian-home.png"
                  alt="Renovated Ontario residence exterior with stone masonry and timber soffits"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#26351C]">
                OUR APPROACH
              </span>
              <h2 className="font-serif text-[32px] sm:text-[38px] font-semibold leading-[1.12] text-[#292A24]">
                Built Around Structure, Material Integrity, and Respect for Your Home
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#5C5E54]">
                Whether opening a heritage St. Catharines main floor or finishing
                a lower-level suite, great renovation work starts beneath the
                surface—level subfloors, properly waterproofed wet areas,
                straight framing, and clean mechanical routing.
              </p>
              <p className="text-[15px] leading-[1.7] text-[#5C5E54]">
                We pair practical Ontario building experience with warm natural
                materials—white oak, walnut, architectural stone, and timeless
                exterior cladding—so upgrades age gracefully long after completion.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3">
                <div className="bg-white border border-[#E4E0D5] p-4 rounded-sm">
                  <Compass className="w-5 h-5 text-[#26351C] mb-2" strokeWidth={1.6} />
                  <h3 className="font-serif text-[18px] font-semibold text-[#292A24]">
                    Local Focus
                  </h3>
                  <p className="text-[12px] text-[#5C5E54] mt-1">
                    Serving {SITE_CONFIG.serviceRegion}.
                  </p>
                </div>

                <div className="bg-white border border-[#E4E0D5] p-4 rounded-sm">
                  <Ruler className="w-5 h-5 text-[#26351C] mb-2" strokeWidth={1.6} />
                  <h3 className="font-serif text-[18px] font-semibold text-[#292A24]">
                    Craft Precision
                  </h3>
                  <p className="text-[12px] text-[#5C5E54] mt-1">
                    Clean sightlines, tight miters, and durable finishes.
                  </p>
                </div>

                <div className="bg-white border border-[#E4E0D5] p-4 rounded-sm">
                  <ShieldCheck className="w-5 h-5 text-[#26351C] mb-2" strokeWidth={1.6} />
                  <h3 className="font-serif text-[18px] font-semibold text-[#292A24]">
                    Credentials Slot
                  </h3>
                  <p className="text-[12px] text-[#77776E] mt-1">
                    Editable placeholder for WSIB, insurance &amp; licensing details.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Process */}
      <section className="bg-[#EFEBDF] border-y border-[#E4E0D5] py-14 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <div className="max-w-[640px] mb-10">
            <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#26351C]">
              HOW WE WORK
            </span>
            <h2 className="font-serif text-[32px] sm:text-[38px] font-semibold text-[#292A24] mt-2">
              A Clear, Predictable Renovation Process
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.number}
                className="bg-white border border-[#E4E0D5] rounded-sm p-6"
              >
                <span className="font-serif text-[28px] font-semibold text-[#26351C]">
                  {item.number}
                </span>
                <h3 className="font-serif text-[21px] font-semibold text-[#292A24] mt-2 mb-2.5">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-[#5C5E54]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="bg-[#F7F5ED] py-14 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-[540px]">
            <h2 className="font-serif text-[30px] font-semibold text-[#292A24] mb-3">
              Communities We Serve Across Niagara
            </h2>
            <p className="text-[14px] leading-relaxed text-[#5C5E54] mb-5">
              Our crews work directly across St. Catharines and surrounding
              municipalities throughout the Niagara Peninsula.
            </p>
            <Link
              to="/estimate"
              className="inline-flex items-center gap-2 bg-[#26351C] hover:bg-[#192416] text-white text-[13px] font-medium px-5 py-3 rounded-sm transition-colors"
            >
              <span>Schedule a Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 flex-1 max-w-[640px]">
            {NIAGARA_COMMUNITIES.map((city) => (
              <div
                key={city}
                className="flex items-center gap-2 bg-white border border-[#E4E0D5] px-3.5 py-2.5 rounded-sm text-[13px] text-[#292A24]"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#26351C] shrink-0" />
                <span>{city}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
};
