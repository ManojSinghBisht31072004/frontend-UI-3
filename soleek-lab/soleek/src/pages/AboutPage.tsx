import { ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/Button';
import { Container } from '@/components/Container';
import { CtaBanner } from '@/components/CtaBanner';
import { Reveal } from '@/components/Reveal';
import { Section } from '@/components/Section';
import { SITE_CONFIG } from '@/config';
import {
  ENGAGEMENT_MODELS,
  PROCESS_STEPS,
  TECH_STACK,
  WHY_CHOOSE_US,
} from '@/data/company';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const STACK_GROUPS = [
  {
    group: 'Frontend & Interfaces',
    items: ['React', 'Next.js', 'TypeScript', 'Component Libraries'],
  },
  {
    group: 'Backend & APIs',
    items: ['Node.js', 'Laravel', 'PHP', 'REST & GraphQL'],
  },
  {
    group: 'Data & Cloud',
    items: ['PostgreSQL', 'AWS', 'CI/CD Pipelines', 'Automated QA'],
  },
];

export function AboutPage() {
  useDocumentTitle(
    'About Soleek Lab — Software Development & Digital Solutions',
    'Soleek Lab works with businesses to design, develop, and improve digital products.'
  );

  return (
    <>
      <Section spacing="hero" className="border-b border-[#DCE2EC] bg-[#F3F6FC]">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#1557E8]">
                About Soleek Lab
              </p>
              <h1 className="hero-headline mt-3 font-bold text-[#101B38]">
                Good technology starts with understanding your business.
              </h1>
              <p className="mt-5 text-[16.5px] leading-[1.68] text-[#536078]">
                Soleek Lab works with businesses to design, develop, and improve
                digital products. We bring together product thinking, user
                experience, and engineering to create solutions that solve real
                problems.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button variant="primary" size="lg" to="/contact">
                  <span>Start a Project</span>
                </Button>
                <Button variant="secondary" size="lg" to="/services">
                  <span>Explore Services</span>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-[#DCE2EC] bg-white">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={SITE_CONFIG.assets.aboutWorkspace}
                    alt="Soleek Lab software development workspace"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Why Work With Us */}
      <Section className="border-b border-[#DCE2EC] bg-white">
        <Container>
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="section-headline font-bold text-[#101B38]">
                How We Approach Every Product
              </h2>
              <p className="mt-3 text-[16px] text-[#536078]">
                Clear engineering standards and long-term collaboration from
                discovery through post-launch support.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {WHY_CHOOSE_US.map((pillar, idx) => (
              <Reveal key={pillar.title} delayMs={idx * 60}>
                <div className="border-t border-[#DCE2EC] pt-6">
                  <h3 className="text-[20px] font-bold text-[#101B38]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.65] text-[#536078]">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Technology Stack */}
      <Section className="border-b border-[#DCE2EC] bg-[#F3F6FC]">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="section-headline font-bold text-[#101B38]">
                Our Technology Stack
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.65] text-[#536078]">
                We build on mature, widely supported frameworks and cloud
                platforms so your software remains fast and maintainable.
              </p>
              <p className="mt-5 text-[14.5px] font-semibold text-[#101B38]">
                {TECH_STACK.join(' · ')}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-7">
              {STACK_GROUPS.map((group) => (
                <div
                  key={group.group}
                  className="rounded-xl border border-[#DCE2EC] bg-white p-5"
                >
                  <h3 className="text-[15px] font-bold text-[#101B38]">
                    {group.group}
                  </h3>
                  <ul className="mt-3.5 space-y-2 text-[14px] text-[#536078]">
                    {group.items.map((tech) => (
                      <li key={tech} className="flex items-center gap-2">
                        <Check
                          className="h-3.5 w-3.5 shrink-0 text-[#1557E8]"
                          aria-hidden="true"
                        />
                        <span>{tech}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Engagement Models & Process */}
      <Section className="bg-white">
        <Container>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="section-headline font-bold text-[#101B38]">
              How We Collaborate
            </h2>
            <Button variant="primary" size="md" to="/contact">
              <span>Discuss Your Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2">
            {ENGAGEMENT_MODELS.map((model) => (
              <div
                key={model.name}
                className="rounded-xl border border-[#DCE2EC] bg-[#F3F6FC]/50 p-7"
              >
                <h3 className="text-[20px] font-bold text-[#101B38]">
                  {model.name}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#536078]">
                  {model.summary}
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-[#DCE2EC] pt-4 text-[14px] text-[#101B38]">
                  {model.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#1557E8]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 border-t border-[#DCE2EC] pt-8 sm:grid-cols-2 lg:grid-cols-3">
            {PROCESS_STEPS.map((step) => (
              <div key={step.stepLabel}>
                <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#1557E8]">
                  {step.stepLabel} — {step.title}
                </div>
                <p className="mt-1 text-[14px] text-[#536078]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBanner />
    </>
  );
}
