import { useSearchParams } from 'react-router-dom';
import { Check, MapPin, ShieldCheck } from 'lucide-react';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { siteConfig } from '@/config';
import { PageHero } from '@/components/PageHero';
import { AssessmentForm } from '@/components/AssessmentForm';

export function AssessmentPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') ?? '';

  useDocumentMeta({
    title: 'Request a Free Home Care Assessment | GraceWell Home Care Tulsa',
    description:
      'Schedule a complimentary, no-obligation in-home care assessment in Tulsa, Oklahoma with GraceWell Home Care.',
    canonicalPath: '/request-assessment',
  });

  return (
    <>
      <PageHero
        kicker="Free Care Assessment"
        title="Let’s Design a Care Plan Around Your Loved One."
        description="Tell us a little about your family’s needs in Tulsa or surrounding communities. Our complimentary assessment helps explore routines, safety, and the right pace of support."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Request a Free Assessment' }]}
      />

      <section className="py-16 sm:py-20 bg-ivory-100">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <AssessmentForm initialService={initialService} />
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-ivory-300 bg-ivory-200/70 p-7 space-y-5">
              <h2 className="font-serif text-2xl font-semibold text-forest-800">
                What to Expect During Your Assessment
              </h2>
              <ul className="space-y-4 text-sm text-pine-700">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest-800 text-gold-300">
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <span>
                    <strong className="text-pine-900">Warm, Unhurried Conversation:</strong> We listen
                    to your loved one’s routines, personality, and priorities before suggesting
                    anything.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest-800 text-gold-300">
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <span>
                    <strong className="text-pine-900">Home Comfort & Safety Review:</strong> We look
                    together at everyday walkways, lighting, and daily routines around the house.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest-800 text-gold-300">
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <span>
                    <strong className="text-pine-900">Clear Schedule & Care Proposal:</strong> Receive
                    a tailored recommendation with zero obligation to begin until your family is
                    ready.
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-ivory-300 bg-ivory-50 p-7 shadow-card space-y-4">
              <div className="flex items-center gap-3 text-forest-800">
                <MapPin className="h-5 w-5 text-gold-600 shrink-0" aria-hidden="true" />
                <h3 className="font-serif text-lg font-semibold">Communities We Serve</h3>
              </div>
              <p className="text-sm leading-relaxed text-pine-700">
                Serving {siteConfig.serviceArea}, including{' '}
                {siteConfig.surroundingCommunities.join(', ')}.
              </p>
              <div className="pt-3 border-t border-ivory-200 flex items-start gap-2.5 text-xs text-pine-600">
                <ShieldCheck className="h-4 w-4 text-forest-800 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Your inquiry is treated with respect and confidentiality. See our Privacy Policy
                  for details.
                </span>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
