import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { FinalCTA } from '@/components/FinalCTA';
import { PageHeader } from '@/components/PageHeader';
import { SafeImage } from '@/components/SafeImage';
import { SERVICES } from '@/data/services';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return (
      <section className="bg-[#F7F5ED] py-20">
        <div className="max-w-[720px] mx-auto px-5 text-center">
          <h1 className="font-serif text-[36px] font-semibold text-[#292A24] mb-3">
            Service Not Found
          </h1>
          <p className="text-[15px] text-[#5C5E54] mb-6">
            The requested renovation service could not be located.
          </p>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 bg-[#26351C] text-white text-[13px] font-medium px-5 py-3 rounded-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Services</span>
          </Link>
        </div>
      </section>
    );
  }

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHeader
        eyebrow="SERVICE SPECIFICATION"
        title={service.title}
        description={service.summary}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: service.title },
        ]}
      />

      <section className="bg-[#F7F5ED] py-14 sm:py-18">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Main Content */}
            <div className="lg:col-span-8 space-y-10">
              <div className="aspect-[16/10] rounded-sm overflow-hidden border border-[#E4E0D5] bg-[#EFEBDF]">
                <SafeImage
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h2 className="font-serif text-[28px] font-semibold text-[#292A24] mb-3">
                  Scope &amp; Craftsmanship Overview
                </h2>
                <p className="text-[15px] leading-[1.75] text-[#5C5E54]">
                  {service.overview}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white border border-[#E4E0D5] rounded-sm p-6">
                  <h3 className="font-serif text-[22px] font-semibold text-[#292A24] mb-4">
                    What&apos;s Included
                  </h3>
                  <ul className="space-y-3">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[14px] text-[#3F4138]">
                        <CheckCircle2 className="w-4 h-4 text-[#26351C] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white border border-[#E4E0D5] rounded-sm p-6">
                  <h3 className="font-serif text-[22px] font-semibold text-[#292A24] mb-4">
                    Preferred Materials
                  </h3>
                  <ul className="space-y-3">
                    {service.materials.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[14px] text-[#3F4138]">
                        <CheckCircle2 className="w-4 h-4 text-[#26351C] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="font-serif text-[26px] font-semibold text-[#292A24] mb-5">
                  Execution Sequence
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.processSteps.map((step) => (
                    <div
                      key={step.step}
                      className="bg-[#EFEBDF]/70 border border-[#E4E0D5] rounded-sm p-5"
                    >
                      <h4 className="font-serif text-[19px] font-semibold text-[#26351C] mb-1.5">
                        {step.step}
                      </h4>
                      <p className="text-[13px] leading-relaxed text-[#5C5E54]">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-[#192416] text-[#F7F5ED] rounded-sm p-7">
                <div className="flex items-center gap-2 text-[#C4CCB8] text-[12px] uppercase tracking-wider mb-3">
                  <Clock className="w-4 h-4" />
                  <span>Typical Timeline</span>
                </div>
                <p className="font-serif text-[24px] font-semibold text-white mb-4">
                  {service.typicalTimeline}
                </p>
                <p className="text-[13px] leading-relaxed text-[#C4CCB8] mb-6">
                  Every St. Catharines &amp; Niagara project begins with an
                  on-site measurement and itemized scope review.
                </p>
                <Link
                  to={`/estimate?service=${encodeURIComponent(service.title)}`}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#F7F5ED] hover:bg-white text-[#192416] text-[13px] font-semibold px-5 py-3 rounded-sm transition-colors"
                >
                  <span>Estimate This Service</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="bg-white border border-[#E4E0D5] rounded-sm p-6">
                <h3 className="font-serif text-[21px] font-semibold text-[#292A24] mb-4">
                  Explore Other Services
                </h3>
                <ul className="space-y-3">
                  {otherServices.map((other) => (
                    <li key={other.id}>
                      <Link
                        to={`/services/${other.slug}`}
                        className="flex items-center justify-between text-[14px] text-[#3F4138] hover:text-[#26351C] py-1.5 border-b border-[#E4E0D5] last:border-none"
                      >
                        <span>{other.title}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
};
