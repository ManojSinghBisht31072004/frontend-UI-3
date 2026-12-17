import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, MapPin, Phone } from 'lucide-react';
import { EstimateForm } from '@/components/EstimateForm';
import { PageHeader } from '@/components/PageHeader';
import { SITE_CONFIG } from '@/config';

export const EstimatePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || '';

  return (
    <>
      <PageHeader
        eyebrow="FREE ESTIMATE"
        title="Request a Detailed Renovation Estimate"
        description="Tell us about your home in St. Catharines or the Niagara Region. Share your timeline, budget guidance, and optional photos so we can prepare for an on-site consultation."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Request Estimate' },
        ]}
      />

      <section className="bg-[#F7F5ED] py-14 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8">
              <EstimateForm defaultRenovationType={initialService} />
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-white border border-[#E4E0D5] rounded-sm p-6 sm:p-7">
                <h3 className="font-serif text-[24px] font-semibold text-[#292A24] mb-4">
                  What Happens Next
                </h3>
                <ul className="space-y-4 text-[14px] text-[#5C5E54]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#26351C] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#292A24]">01. Scope Review:</strong>{' '}
                      We review your renovation goals, location, and uploaded
                      room photos.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#26351C] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#292A24]">02. On-Site Visit:</strong>{' '}
                      We schedule an in-home walkthrough to take measurements and
                      discuss finish preferences.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#26351C] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#292A24]">03. Written Estimate:</strong>{' '}
                      Receive a clear, itemized renovation proposal and projected
                      timeline.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="bg-[#192416] text-[#F7F5ED] rounded-sm p-6 sm:p-7 space-y-4">
                <h3 className="font-serif text-[22px] font-semibold text-white">
                  Niagara Service Coverage
                </h3>
                <div className="flex items-start gap-2.5 text-[13px] text-[#C4CCB8]">
                  <MapPin className="w-4 h-4 text-[#94A188] shrink-0 mt-0.5" />
                  <span>{SITE_CONFIG.serviceRegion}</span>
                </div>
                <div className="flex items-start gap-2.5 text-[13px] text-[#C4CCB8]">
                  <Phone className="w-4 h-4 text-[#94A188] shrink-0 mt-0.5" />
                  <span>{SITE_CONFIG.contact.phone}</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
};
