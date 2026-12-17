import React from 'react';
import { PageHeader } from '@/components/PageHeader';
import { SITE_CONFIG } from '@/config';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export const LegalPage: React.FC<LegalPageProps> = ({ mode }) => {
  const isPrivacy = mode === 'privacy';

  return (
    <>
      <PageHeader
        eyebrow="LEGAL INFORMATION"
        title={isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
        description={`Template ${
          isPrivacy ? 'privacy policy' : 'terms of service'
        } placeholder for ${
          SITE_CONFIG.fullName
        }. Review and replace with legal counsel-approved language prior to public launch.`}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: isPrivacy ? 'Privacy Policy' : 'Terms of Service' },
        ]}
      />

      <section className="bg-[#F7F5ED] py-14 sm:py-18">
        <div className="max-w-[860px] mx-auto px-4 sm:px-8">
          <div className="bg-white border border-[#E4E0D5] rounded-sm p-7 sm:p-10 space-y-6 text-[14px] leading-[1.75] text-[#45473E]">
            {isPrivacy ? (
              <>
                <div>
                  <h2 className="font-serif text-[24px] font-semibold text-[#292A24] mb-2">
                    1. Information Collected
                  </h2>
                  <p>
                    When you submit an estimate or contact form on{' '}
                    {SITE_CONFIG.websiteUrl}, we collect only the contact and
                    project details you voluntarily provide (such as name,
                    email, phone number, property postal code, and optional
                    project photographs).
                  </p>
                </div>
                <div>
                  <h2 className="font-serif text-[24px] font-semibold text-[#292A24] mb-2">
                    2. How Information Is Used
                  </h2>
                  <p>
                    Submitted details are used solely to review renovation
                    feasibility, schedule on-site consultations, and communicate
                    written project estimates.
                  </p>
                </div>
                <div>
                  <h2 className="font-serif text-[24px] font-semibold text-[#292A24] mb-2">
                    3. Owner Contact Details
                  </h2>
                  <p>
                    For privacy requests, contact {SITE_CONFIG.fullName} at{' '}
                    {SITE_CONFIG.contact.email}.
                  </p>
                </div>
              </>
            ) : (
              <>
                <div>
                  <h2 className="font-serif text-[24px] font-semibold text-[#292A24] mb-2">
                    1. Website Information &amp; Sample Content
                  </h2>
                  <p>
                    Portfolio entries, testimonial placeholders, and credential
                    summaries displayed on this website are provided for general
                    informational reference. Formal construction scopes,
                    timelines, and pricing are governed exclusively by a signed
                    written renovation contract.
                  </p>
                </div>
                <div>
                  <h2 className="font-serif text-[24px] font-semibold text-[#292A24] mb-2">
                    2. Estimates &amp; Consultations
                  </h2>
                  <p>
                    Submitting an online estimate request does not establish a
                    binding construction agreement. All project pricing requires
                    an on-site inspection in Ontario.
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
};
