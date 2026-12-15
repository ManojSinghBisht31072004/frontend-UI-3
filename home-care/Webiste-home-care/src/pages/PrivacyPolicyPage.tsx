import { Link } from 'react-router-dom';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { siteConfig } from '@/config';
import { PageHero } from '@/components/PageHero';

export function PrivacyPolicyPage() {
  useDocumentMeta({
    title: 'Privacy Policy | GraceWell Home Care',
    description:
      'Review the GraceWell Home Care website privacy policy explaining how inquiry information is handled and protected.',
    canonicalPath: '/privacy-policy',
  });

  return (
    <>
      <PageHero
        kicker="Privacy Policy"
        title="Respecting Your Family’s Privacy"
        description="GraceWell Home Care is committed to treating every family inquiry with care, discretion, and transparency."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]}
      />

      <section className="py-16 sm:py-20 bg-ivory-100">
        <div className="container-page max-w-3xl space-y-8 text-sm sm:text-base leading-relaxed text-pine-700">
          <div className="rounded-2xl border border-ivory-300 bg-ivory-50 p-7 sm:p-9 shadow-card space-y-6">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-forest-800">
                1. Information You Share With Us
              </h2>
              <p className="mt-2">
                When you complete a contact inquiry or request a complimentary care assessment on
                this website, you may choose to provide your name, phone number, email address,
                community, and general care preferences so our team can respond to your request.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-forest-800">
                2. Sensitive Health Information Guidance
              </h2>
              <p className="mt-2">
                Please avoid submitting sensitive medical record numbers, Social Security numbers,
                or detailed clinical diagnoses through general website forms. Detailed care needs
                are best discussed directly with our care coordination team during your personal
                consultation.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-forest-800">
                3. How Information Is Used
              </h2>
              <p className="mt-2">
                Information submitted through this website is used solely to answer your questions,
                schedule consultations, and coordinate requested home care discussions within{' '}
                {siteConfig.serviceArea}. We do not sell or rent visitor contact details to third
                parties.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-forest-800">
                4. Form Integration Notice
              </h2>
              <p className="mt-2">
                Unless a verified form delivery endpoint (<code className="text-xs bg-ivory-200 px-1.5 py-0.5 rounded">VITE_FORM_ENDPOINT</code>)
                is configured by the site administrator, form entries are validated locally in your
                browser and are not transmitted to an external server.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-forest-800">
                5. Questions About This Policy
              </h2>
              <p className="mt-2">
                If you have questions about how your contact information is handled, please reach
                out through our{' '}
                <Link to="/contact" className="font-semibold text-forest-800 underline underline-offset-4">
                  Contact page
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
