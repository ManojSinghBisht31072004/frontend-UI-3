import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { careServices } from '@/data/services';
import { PageHero } from '@/components/PageHero';
import { ServiceCard } from '@/components/ServiceCard';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import { FinalCtaBanner } from '@/components/FinalCtaBanner';

export function ServicesPage() {
  useDocumentMeta({
    title: 'Our Home Care Services | GraceWell Home Care Tulsa, OK',
    description:
      'Explore personalized in-home care services in Tulsa, Oklahoma: Personal Care, Dementia Support, Hospital-to-Home, Respite Care, Overnight & 24-Hour Care, RN Medication Management, and Fall Prevention.',
    canonicalPath: '/services',
  });

  return (
    <>
      <PageHero
        kicker="Our Care Services"
        title="Personalized In-Home Care for Every Stage of Support."
        description="From friendly companionship and personal routines to Registered Nurse medication oversight and around-the-clock assistance, we tailor every plan around your loved one in Tulsa."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Services' }]}
        actions={
          <Link to="/request-assessment" className="btn-primary">
            <Calendar className="h-4 w-4 text-gold-400" aria-hidden="true" />
            <span>Request a Free Assessment</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />

      <section className="py-16 sm:py-24 bg-ivory-100">
        <div className="container-page">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {careServices.map((service) => (
              <ServiceCard key={service.slug} service={service} variant="detailed" />
            ))}
          </div>

          <div className="mt-14 rounded-3xl border border-ivory-300 bg-ivory-200/70 p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-800">
                Not Sure Which Combination of Services Fits Best?
              </h2>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-pine-700">
                Many families combine two or three areas of support—such as Personal Care paired with
                Mobility & Fall Prevention or Hospital-to-Home Recovery alongside RN Medication
                Management. We will help map out the right plan during a free consultation.
              </p>
            </div>
            <Link to="/request-assessment" className="btn-gold shrink-0">
              <span>Talk With a Care Advisor</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <HowItWorksSection />
      <FinalCtaBanner />
    </>
  );
}
