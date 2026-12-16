import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/Button';
import { Container } from '@/components/Container';
import { CtaBanner } from '@/components/CtaBanner';
import { Reveal } from '@/components/Reveal';
import { Section } from '@/components/Section';
import { SERVICES } from '@/data/services';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const DELIVERY_PILLARS = [
  {
    id: 'discovery',
    label: 'Discovery & Design',
    title: 'Clear Product Scope Before Development Begins',
    description:
      'We define user journeys, wireframes, and technical requirements early so engineering sprints stay focused.',
    bullets: [
      'Requirements discovery and workflow mapping',
      'Information architecture and clean UI wireframes',
      'Milestone plan and technical architecture blueprint',
    ],
  },
  {
    id: 'engineering',
    label: 'Engineering',
    title: 'Clean, Maintainable Full-Stack Software',
    description:
      'Modular frontend interfaces paired with structured backend APIs and relational PostgreSQL schemas.',
    bullets: [
      'Type-safe React and Next.js web applications',
      'Node.js and Laravel backend services',
      'Peer code reviews and technical documentation',
    ],
  },
  {
    id: 'reliability',
    label: 'Testing & Launch',
    title: 'Reliable Releases and Ongoing Support',
    description:
      'Thorough QA verification and structured cloud deployments ensure updates roll out smoothly.',
    bullets: [
      'Functional, responsive, and performance testing',
      'Managed AWS infrastructure and CI/CD pipelines',
      'Post-launch maintenance and iterative improvements',
    ],
  },
] as const;

export function ServicesPage() {
  useDocumentTitle(
    'Services — Soleek Lab | Software Development & Digital Solutions',
    'Digital solutions for every stage of your business: Web Applications, Mobile Apps, SaaS, UI/UX Design, API Integrations, and Cloud & Backend.'
  );

  const [activePhase, setActivePhase] = useState<'discovery' | 'engineering' | 'reliability'>('discovery');
  const currentPhase =
    DELIVERY_PILLARS.find((p) => p.id === activePhase) ?? DELIVERY_PILLARS[0];

  return (
    <>
      <Section spacing="hero" className="border-b border-[#DCE2EC] bg-[#F3F6FC]">
        <Container>
          <div className="max-w-3xl">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#1557E8]">
              OUR SERVICES
            </p>
            <h1 className="hero-headline mt-3 font-bold text-[#101B38]">
              Digital solutions for every stage of your business.
            </h1>
            <p className="mt-4 max-w-2xl text-[16.5px] leading-[1.65] text-[#536078]">
              From the first idea to a scalable digital product, we help
              businesses build the right technology.
            </p>
            <div className="mt-7">
              <Button variant="primary" size="lg" to="/contact">
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* Two-Column Structured Service List */}
      <Section className="border-b border-[#DCE2EC] bg-white">
        <Container>
          <div className="grid grid-cols-1 border-t border-[#DCE2EC] md:grid-cols-2 md:gap-x-10">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.slug} delayMs={idx * 45}>
                <Link
                  to={`/services/${service.slug}`}
                  className="group flex items-start justify-between gap-5 border-b border-[#DCE2EC] py-7 transition-colors hover:bg-[#F3F6FC]/60 px-2 -mx-2 rounded-md"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="text-[13px] font-bold text-[#1557E8] tabular-nums">
                      {service.number}.
                    </span>
                    <div>
                      <h2 className="text-[20px] font-bold text-[#101B38] group-hover:text-[#1557E8]">
                        {service.title}
                      </h2>
                      <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#536078]">
                        {service.shortDescription}
                      </p>
                      <p className="mt-2 text-[13.5px] text-[#536078]/85">
                        {service.heroSummary}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="mt-1 h-4 w-4 shrink-0 text-[#536078] transition-transform group-hover:translate-x-1 group-hover:text-[#1557E8]"
                    aria-hidden="true"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Delivery Standards Panel */}
      <Section className="bg-[#F3F6FC]">
        <Container>
          <div className="rounded-xl border border-[#DCE2EC] bg-white p-7 sm:p-10">
            <div className="flex flex-col justify-between gap-6 border-b border-[#DCE2EC] pb-6 lg:flex-row lg:items-center">
              <div>
                <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#1557E8]">
                  HOW WE DELIVER
                </p>
                <h2 className="mt-1.5 text-[26px] font-bold text-[#101B38] sm:text-[30px]">
                  Structured from Discovery to Launch
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Delivery stages"
                className="inline-flex flex-wrap gap-1.5 rounded-lg border border-[#DCE2EC] bg-[#F3F6FC] p-1"
              >
                {DELIVERY_PILLARS.map((pillar) => {
                  const selected = pillar.id === activePhase;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActivePhase(pillar.id)}
                      className={`rounded-md px-3.5 py-2 text-[13.5px] font-semibold whitespace-nowrap transition-colors ${
                        selected
                          ? 'bg-[#1557E8] text-white'
                          : 'text-[#536078] hover:text-[#101B38]'
                      }`}
                    >
                      {pillar.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div role="tabpanel" className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <h3 className="text-[21px] font-bold text-[#101B38]">
                  {currentPhase.title}
                </h3>
                <p className="mt-2.5 text-[15.5px] leading-[1.65] text-[#536078]">
                  {currentPhase.description}
                </p>
              </div>
              <div className="lg:col-span-6">
                <ul className="space-y-3 border-t border-[#DCE2EC] pt-4 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
                  {currentPhase.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-[14.5px] text-[#101B38]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#159568]"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <CtaBanner />
    </>
  );
}
