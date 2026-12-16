import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Button } from '@/components/Button';
import { Container } from '@/components/Container';
import { CtaBanner } from '@/components/CtaBanner';
import { Reveal } from '@/components/Reveal';
import { Section } from '@/components/Section';
import { getServiceBySlug, SERVICES } from '@/data/services';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const SERVICE_CONTACT_MAP: Record<string, string> = {
  'web-development': 'Web Application Development',
  'mobile-app-development': 'Mobile App Development',
  'saas-cloud': 'SaaS Development',
  'ui-ux-design': 'UI/UX Design',
  'api-integrations': 'API & System Integrations',
  'cloud-backend': 'Cloud & Backend Development',
};

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug);

  useDocumentTitle(
    service
      ? `${service.title} — Soleek Lab`
      : 'Service Not Found — Soleek Lab',
    service?.heroSummary
  );

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const relatedServices = SERVICES.filter((item) => item.slug !== service.slug).slice(
    0,
    3
  );
  const contactProjectType = SERVICE_CONTACT_MAP[service.slug] ?? '';

  return (
    <>
      <Section spacing="hero" className="border-b border-[#DCE2EC] bg-[#F3F6FC]">
        <Container>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#536078] hover:text-[#1557E8]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to all services</span>
          </Link>

          <div className="mt-7 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#1557E8]">
                {service.heroEyebrow}
              </p>
              <h1 className="hero-headline mt-3 font-bold text-[#101B38]">
                {service.heroTitle}
              </h1>
              <p className="mt-5 max-w-2xl text-[16.5px] leading-[1.68] text-[#536078]">
                {service.heroSummary}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button
                  variant="primary"
                  size="lg"
                  to={`/contact?service=${encodeURIComponent(contactProjectType)}`}
                >
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button variant="secondary" size="lg" to="/case-studies">
                  <span>Explore Our Work</span>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[#DCE2EC] bg-white p-7">
                <h2 className="text-[14px] font-bold uppercase tracking-wider text-[#101B38]">
                  Key Outcomes
                </h2>
                <ul className="mt-4 space-y-3.5 border-t border-[#DCE2EC] pt-4">
                  {service.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2.5 text-[14.5px] leading-relaxed text-[#536078]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#159568]"
                        aria-hidden="true"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Deliverables */}
      <Section className="border-b border-[#DCE2EC] bg-white">
        <Container>
          <Reveal>
            <h2 className="section-headline font-bold text-[#101B38]">
              What We Deliver
            </h2>
          </Reveal>

          <div className="mt-9 grid grid-cols-1 border-t border-[#DCE2EC] md:grid-cols-2 md:gap-x-10">
            {service.deliverables.map((item, idx) => (
              <Reveal key={item.title} delayMs={idx * 50}>
                <div className="border-b border-[#DCE2EC] py-6">
                  <span className="text-[12px] font-bold text-[#1557E8] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-1.5 text-[19px] font-bold text-[#101B38]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-[#536078]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Capabilities & Ideal Fit */}
      <Section className="border-b border-[#DCE2EC] bg-[#F3F6FC]">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              {service.capabilities.map((cap) => (
                <div
                  key={cap.name}
                  className="rounded-xl border border-[#DCE2EC] bg-white p-6"
                >
                  <h3 className="text-[17px] font-bold text-[#101B38]">
                    {cap.name}
                  </h3>
                  <ul className="mt-4 space-y-2 text-[14.5px] text-[#536078]">
                    {cap.items.map((entry) => (
                      <li key={entry} className="flex items-center gap-2">
                        <span className="text-[#1557E8]" aria-hidden="true">
                          —
                        </span>
                        <span>{entry}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5">
              <div className="h-full rounded-xl border border-[#DCE2EC] bg-white p-6">
                <h3 className="text-[17px] font-bold text-[#101B38]">
                  Ideal For
                </h3>
                <ul className="mt-4 space-y-3 text-[14.5px] leading-relaxed text-[#536078]">
                  {service.idealFor.map((fit) => (
                    <li key={fit} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#1557E8]"
                        aria-hidden="true"
                      />
                      <span>{fit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Related Services */}
      <Section spacing="compact" className="bg-white">
        <Container>
          <div className="flex items-center justify-between gap-4 border-b border-[#DCE2EC] pb-4">
            <h2 className="text-[20px] font-bold text-[#101B38]">
              Other Services
            </h2>
            <Link
              to="/services"
              className="text-[13.5px] font-semibold text-[#1557E8] hover:underline"
            >
              View all →
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                to={`/services/${rel.slug}`}
                className="group rounded-xl border border-[#DCE2EC] bg-[#F3F6FC]/40 p-5 transition-colors hover:border-[#1557E8]/50 hover:bg-white"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[16px] font-bold text-[#101B38] group-hover:text-[#1557E8]">
                    {rel.title}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 text-[#536078] group-hover:text-[#1557E8]"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1.5 text-[14px] text-[#536078]">
                  {rel.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBanner
        heading={`Planning a ${service.title} project?`}
        description="Tell us what you're planning. Let's discuss how we can help."
        to={`/contact?service=${encodeURIComponent(contactProjectType)}`}
      />
    </>
  );
}
