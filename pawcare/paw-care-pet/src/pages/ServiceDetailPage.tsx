import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock } from 'lucide-react';
import { usePawcareStore } from '@/hooks/usePawcareStore';
import { ImageFrame } from '@/components/ImageFrame';

export function ServiceDetailPage() {
  const { slug } = useParams();
  const { services, vets } = usePawcareStore();

  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return (
      <section className="bg-ivory py-24 text-center">
        <div className="mx-auto max-w-lg px-5">
          <h1 className="font-display text-3xl font-semibold text-forest">
            Service Not Found
          </h1>
          <p className="mt-3 text-sm text-muted">
            That service may have been moved or hidden in the clinic dashboard.
          </p>
          <Link
            to="/services"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-semibold text-ivory"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Services
          </Link>
        </div>
      </section>
    );
  }

  const matchingVets = vets.filter((v) =>
    v.servicesOffered.some(
      (name) => name.toLowerCase() === service.title.toLowerCase(),
    ),
  );

  return (
    <section className="bg-ivory py-12 lg:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-sage-deep"
        >
          <ArrowLeft className="h-4 w-4" />
          All Services
        </Link>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ImageFrame
              src={service.image}
              alt={service.title}
              objectPosition={service.imagePosition ?? '50% 35%'}
              className="aspect-[4/3] w-full rounded-[1.5rem] shadow-[0_18px_42px_rgba(37,59,50,0.09)]"
            />
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage-deep">
              {service.category}
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-forest sm:text-4xl">
              {service.title}
            </h1>
            <div className="mt-3 flex items-center gap-2 text-sm text-muted">
              <Clock className="h-4 w-4 text-sage-deep" />
              <span>Typical visit: {service.duration}</span>
            </div>

            <p className="mt-5 text-base leading-relaxed text-charcoal/85">
              {service.fullDescription}
            </p>

            <div className="mt-8 rounded-[1.25rem] border border-line bg-white p-6">
              <h2 className="font-display text-base font-semibold text-forest">
                What This Visit Includes
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-muted">
                {service.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage-deep" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {service.preparationTips.length > 0 && (
              <div className="mt-5 rounded-[1.25rem] bg-sage-soft/75 p-6">
                <h2 className="font-display text-base font-semibold text-forest">
                  Helpful Before Your Visit
                </h2>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-forest/85">
                  {service.preparationTips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to={`/book?service=${encodeURIComponent(service.id)}`}
                className="inline-flex flex-1 items-center justify-center rounded-xl bg-forest px-6 py-3.5 text-sm font-semibold text-ivory transition-colors hover:bg-forest-hover"
              >
                Request {service.title}
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-xl border border-line bg-white px-6 py-3.5 text-sm font-semibold text-forest hover:bg-sage-soft/60"
              >
                Ask a Question
              </Link>
            </div>
          </div>
        </div>

        {matchingVets.length > 0 && (
          <div className="mt-16 border-t border-line pt-12">
            <h2 className="font-display text-2xl font-semibold text-forest">
              Team Members Offering {service.title}
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {matchingVets.map((vet) => (
                <Link
                  key={vet.id}
                  to={`/book?service=${encodeURIComponent(service.id)}&vet=${encodeURIComponent(vet.id)}`}
                  className="flex items-center gap-4 rounded-[1.25rem] border border-line bg-white p-4 transition-colors hover:border-sage"
                >
                  <ImageFrame
                    src={vet.image}
                    alt={vet.name}
                    className="h-14 w-14 shrink-0 rounded-full"
                  />
                  <div>
                    <p className="font-display text-sm font-semibold text-forest">
                      {vet.name}
                    </p>
                    <p className="text-xs text-muted">{vet.role}</p>
                    <p className="mt-1 text-xs font-semibold text-sage-deep">
                      Request with vet →
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
