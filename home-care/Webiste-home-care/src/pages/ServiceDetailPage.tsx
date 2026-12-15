import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, Check } from 'lucide-react';
import { careServices, getServiceBySlug } from '@/data/services';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FinalCtaBanner } from '@/components/FinalCtaBanner';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function ServiceDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug);

  useDocumentMeta({
    title: service
      ? `${service.title} in Tulsa, OK | GraceWell Home Care`
      : 'Service Not Found | GraceWell Home Care',
    description: service
      ? `${service.shortDescription} Serving Tulsa, Oklahoma and surrounding communities.`
      : 'Requested home care service could not be found.',
    canonicalPath: service ? `/services/${service.slug}` : '/services',
  });

  if (!service) {
    return <NotFoundPage />;
  }

  const relatedServices = careServices.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <>
      {/* Service Detail Hero */}
      <section className="border-b border-ivory-300 bg-gradient-to-b from-ivory-200/75 to-ivory-100 py-12 sm:py-18">
        <div className="container-page">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Our Services', to: '/services' },
              { label: service.title },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <div className="editorial-kicker">
                <span className="h-px w-6 bg-gold-400" aria-hidden="true" />
                <span>Tulsa In-Home Care Service</span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-forest-800 leading-[1.12]">
                {service.title}
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-pine-700">
                {service.heroSummary}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to={`/request-assessment?service=${encodeURIComponent(service.slug)}`}
                  className="btn-primary"
                >
                  <Calendar className="h-4 w-4 text-gold-400" aria-hidden="true" />
                  <span>Request Assessment for This Service</span>
                </Link>
                <Link to="/services" className="btn-secondary">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>All Services</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-ivory-300 bg-ivory-50 shadow-elevated">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Details */}
      <section className="py-16 sm:py-20 bg-ivory-100">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-10">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-800">
                What Support Can Include
              </h2>
              <p className="mt-2 text-sm sm:text-base text-pine-700">
                Every visit is shaped around your loved one’s comfort, preferences, and safety.
              </p>
              <ul className="mt-6 space-y-3.5">
                {service.includedSupport.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3.5 rounded-xl border border-ivory-300 bg-ivory-50 p-4"
                  >
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage-100 text-forest-800">
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                    </span>
                    <span className="text-sm sm:text-base leading-relaxed text-pine-900">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-800">
                Common Questions
              </h2>
              <div className="mt-5 space-y-4">
                {service.faq.map((entry) => (
                  <div
                    key={entry.question}
                    className="rounded-2xl border border-ivory-300 bg-ivory-50 p-6"
                  >
                    <h3 className="font-serif text-lg font-semibold text-forest-800">
                      {entry.question}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-pine-700">{entry.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column Sidebar */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-ivory-300 bg-ivory-200/70 p-7">
              <h2 className="font-serif text-2xl font-semibold text-forest-800">
                Who This Helps Most
              </h2>
              <ul className="mt-4 space-y-3">
                {service.whoItHelps.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-pine-700">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gold-500 shrink-0" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-ivory-300 bg-ivory-50 p-7 shadow-card">
              <h2 className="font-serif text-2xl font-semibold text-forest-800">
                Benefits for Your Family
              </h2>
              <ul className="mt-4 space-y-3">
                {service.familyBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm leading-relaxed text-pine-700">
                    <Check className="h-4 w-4 text-forest-800 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-5 border-t border-ivory-200">
                <Link
                  to={`/request-assessment?service=${encodeURIComponent(service.slug)}`}
                  className="btn-gold w-full justify-center"
                >
                  <span>Schedule a Free Assessment</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Internal Links to Related Services */}
      <section className="py-14 sm:py-18 bg-ivory-200/60 border-t border-ivory-300">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-800">
                Related Care Services
              </h2>
              <p className="mt-1 text-sm text-pine-700">
                Explore additional ways GraceWell supports families across Tulsa.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-800 hover:text-gold-600"
            >
              <span>View All 7 Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                to={`/services/${rel.slug}`}
                className="group rounded-2xl border border-ivory-300 bg-ivory-50 p-6 shadow-card hover:border-forest-800/30 transition-all"
              >
                <h3 className="font-serif text-xl font-semibold text-forest-800 group-hover:text-gold-600 transition-colors">
                  {rel.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-pine-700">{rel.shortDescription}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-forest-800">
                  <span>Explore Service</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
