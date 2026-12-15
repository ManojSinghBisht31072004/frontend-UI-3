import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { whyChoosePillars } from '@/data/siteContent';
import { PageHero } from '@/components/PageHero';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import { FinalCtaBanner } from '@/components/FinalCtaBanner';

export function WhyGraceWellPage() {
  useDocumentMeta({
    title: 'Why Choose GraceWell Home Care | Tulsa, Oklahoma',
    description:
      'Discover what makes GraceWell Home Care a trusted partner for Tulsa families: individualized care plans, respect for dignity, family communication, and compassionate caregivers.',
    canonicalPath: '/why-gracewell',
  });

  return (
    <>
      <PageHero
        kicker="Why GraceWell"
        title="More Than Care. A Relationship Built on Trust."
        description="Families invite GraceWell into their lives during moments that matter deeply. Here is what guides every visit, care plan, and conversation."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Why GraceWell' }]}
        actions={
          <Link to="/request-assessment" className="btn-primary">
            <span>Request a Free Assessment</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />

      <section className="py-16 sm:py-20 bg-ivory-100">
        <div className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-ivory-300 bg-ivory-50 shadow-card">
              <img
                src="/images/why-gracewell-trust.jpg"
                alt="Individualized home care planning checklist representing GraceWell's tailored approach"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest-800">
              Thoughtful Care Standards Centered on Your Loved One
            </h2>
            <p className="text-base leading-relaxed text-pine-700">
              Rather than forcing families into rigid templates, we shape support around daily
              routines, personal comfort, and open family communication.
            </p>
            <div className="space-y-4 pt-2">
              {whyChoosePillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="flex items-start gap-3.5 rounded-2xl border border-ivory-300 bg-ivory-50 p-5"
                >
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest-800 text-gold-300">
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-forest-800">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-pine-700">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <HowItWorksSection />
      <FinalCtaBanner />
    </>
  );
}
