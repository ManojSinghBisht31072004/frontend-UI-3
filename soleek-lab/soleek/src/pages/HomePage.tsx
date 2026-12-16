import { ArrowRight, BarChart3, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/Button';
import { ContactForm } from '@/components/ContactForm';
import { Container } from '@/components/Container';
import { DevelopmentStatusCard, HeroDashboard } from '@/components/HeroDashboard';
import { ProcessVisual } from '@/components/ProcessVisual';
import { Reveal } from '@/components/Reveal';
import { Section } from '@/components/Section';
import { SITE_CONFIG } from '@/config';
import { CASE_STUDIES } from '@/data/caseStudies';
import {
  PROCESS_STEPS,
  TECH_STACK,
  THREE_COLUMN_VALUE,
  TRUST_SERVICE_TAGS,
  WHY_CHOOSE_US,
} from '@/data/company';
import { SERVICES } from '@/data/services';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function HomePage() {
  useDocumentTitle(
    'Soleek Lab — Software Development & Digital Solutions',
    SITE_CONFIG.description
  );

  const leadProject = CASE_STUDIES[0];
  const secondaryProjects = CASE_STUDIES.slice(1);

  return (
    <>
      {/* 1. HERO SECTION (Matching attached reference composition) */}
      <section className="relative overflow-hidden border-b border-[#DCE2EC] bg-[#EEF2FA] py-12 md:py-16 lg:min-h-[640px] lg:py-20 flex items-center">
        {/* Desktop Full-Bleed Sunlit Studio Image Layer */}
        <div className="pointer-events-none absolute inset-0 hidden lg:block">
          <img
            src={SITE_CONFIG.assets.heroStudio}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-[78%_center]"
          />
          {/* Smooth left-to-right fade so left typography has crisp contrast and zero seam */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#EEF2FA] via-[#EEF2FA]/92 via-[38%] to-transparent to-[60%]"
          />
        </div>

        <Container className="relative z-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left Content Column */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-7 bg-[#1557E8]" aria-hidden="true" />
                <p className="text-[11.5px] font-bold uppercase tracking-[0.11em] text-[#101B38]">
                  SOFTWARE DEVELOPMENT &amp; DIGITAL SOLUTIONS
                </p>
              </div>

              <h1 className="hero-headline mt-4 font-bold text-[#101B38]">
                We build digital products that move your{' '}
                <span className="text-[#1557E8]">business forward.</span>
              </h1>

              <p className="mt-5 max-w-[440px] text-[15.5px] leading-[1.65] text-[#536078]">
                Soleek Lab helps businesses turn ideas into powerful digital
                products through custom software development, web applications,
                mobile apps, and scalable technology solutions.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  variant="primary"
                  size="lg"
                  to="/contact"
                  className="w-full rounded-full sm:w-auto"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  to="/case-studies"
                  className="w-full rounded-full sm:w-auto"
                >
                  <span>Explore Our Work</span>
                </Button>
              </div>

              {/* Three compact icon pillars matching reference */}
              <div className="mt-10 grid max-w-[460px] grid-cols-3 divide-x divide-[#DCE2EC] pt-2">
                <div className="flex items-center gap-2 pr-3">
                  <Zap className="h-4 w-4 shrink-0 text-[#1557E8]" aria-hidden="true" />
                  <span className="text-[12.5px] font-semibold leading-tight text-[#101B38]">
                    Innovative Solutions
                  </span>
                </div>
                <div className="flex items-center gap-2 px-3">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#1557E8]" aria-hidden="true" />
                  <span className="text-[12.5px] font-semibold leading-tight text-[#101B38]">
                    Reliable Support
                  </span>
                </div>
                <div className="flex items-center gap-2 pl-3">
                  <BarChart3 className="h-4 w-4 shrink-0 text-[#1557E8]" aria-hidden="true" />
                  <span className="text-[12.5px] font-semibold leading-tight text-[#101B38]">
                    Business Growth
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Overlapping Development Status Card on Desktop + Framed Studio Visual on Mobile */}
            <div className="lg:col-span-7">
              <div className="hidden lg:flex lg:min-h-[420px] lg:items-center lg:pl-4 xl:pl-8">
                <DevelopmentStatusCard className="mt-20" />
              </div>
              <HeroDashboard />
            </div>
          </div>
        </Container>
      </section>

      {/* 2. DARK NAVY TRUST SECTION */}
      <section className="bg-[#0D2459] py-12 text-white md:py-16">
        <Container>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <h2 className="max-w-lg text-[24px] font-bold leading-snug text-white sm:text-[28px]">
              Technology solutions built for growing businesses.
            </h2>

            <div className="flex flex-wrap gap-2.5">
              {TRUST_SERVICE_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-white/20 bg-white/5 px-3.5 py-1.5 text-[13px] font-medium text-white/90"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="my-8 border-t border-white/15" />

          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <span className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-white/60">
              OUR TECHNOLOGY STACK
            </span>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px] font-semibold text-white/90">
              {TECH_STACK.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-4">
                  {idx > 0 && (
                    <span className="text-white/25" aria-hidden="true">
                      |
                    </span>
                  )}
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 3. THREE-COLUMN VALUE PROPOSITION */}
      <Section className="border-b border-[#DCE2EC] bg-white">
        <Container>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#DCE2EC]">
            {THREE_COLUMN_VALUE.map((col, idx) => (
              <div
                key={col.title}
                className={`${
                  idx === 0
                    ? 'md:pr-8'
                    : idx === 1
                    ? 'md:px-8'
                    : 'md:pl-8'
                } ${idx > 0 ? 'border-t border-[#DCE2EC] pt-8 md:border-t-0 md:pt-0' : ''}`}
              >
                <h3 className="text-[20px] font-bold text-[#101B38]">
                  {col.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#536078]">
                  {col.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 4. SERVICES SECTION (Structured Two-Column Editorial Grid) */}
      <Section className="border-b border-[#DCE2EC] bg-[#F3F6FC]">
        <Container>
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <h2 className="section-headline font-bold text-[#101B38]">
                  Digital solutions for every stage of your business.
                </h2>
                <p className="mt-3 text-[16px] leading-[1.65] text-[#536078]">
                  From the first idea to a scalable digital product, we help
                  businesses build the right technology.
                </p>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1557E8] whitespace-nowrap shrink-0 hover:text-[#1146BE]"
              >
                <span>All services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 border-t border-[#DCE2EC] md:grid-cols-2 md:gap-x-10">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.slug} delayMs={idx * 45}>
                <Link
                  to={`/services/${service.slug}`}
                  className="group flex items-start justify-between gap-5 border-b border-[#DCE2EC] py-6 transition-colors hover:bg-white/60 px-2 -mx-2 rounded-md"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="text-[13px] font-bold text-[#1557E8] tabular-nums">
                      {service.number}.
                    </span>
                    <div>
                      <h3 className="text-[19px] font-bold text-[#101B38] transition-colors group-hover:text-[#1557E8]">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#536078]">
                        {service.shortDescription}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="mt-1 h-4 w-4 shrink-0 text-[#536078] transition-transform duration-150 group-hover:translate-x-1 group-hover:text-[#1557E8]"
                    aria-hidden="true"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* 5. HOW WE WORK — SUSHRO PROCESS SECTION */}
      <Section id="process" className="border-b border-[#DCE2EC] bg-white scroll-mt-16">
        <Container>
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="section-headline font-bold text-[#101B38]">
                From the first idea to the final product.
              </h2>
              <p className="mt-3 text-[16px] leading-[1.65] text-[#536078]">
                A clear development process that keeps your project moving in
                the right direction.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.stepLabel} delayMs={idx * 50}>
                <div className="flex h-full flex-col justify-between rounded-xl border border-[#DCE2EC] bg-white p-6 shadow-[0_4px_16px_-10px_rgba(16,27,56,0.08)]">
                  <div>
                    <ProcessVisual type={step.visualType} />

                    <div className="mt-5 text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#1557E8]">
                      {step.stepLabel}
                    </div>
                    <h3 className="mt-1.5 text-[19px] font-bold text-[#101B38]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-[1.6] text-[#536078]">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#DCE2EC] pt-3.5">
                    <Link
                      to={`/services/${step.targetSlug}`}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1557E8] hover:text-[#1146BE]"
                    >
                      <span>Learn more</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* 6. FEATURED PROJECTS / CASE STUDIES */}
      <Section className="border-b border-[#DCE2EC] bg-[#F3F6FC]">
        <Container>
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <h2 className="section-headline font-bold text-[#101B38]">
                  Some of the digital experiences we build.
                </h2>
                <p className="mt-2 text-[14.5px] text-[#536078]">
                  Sample demonstration projects showcasing web platforms, cloud
                  software, and mobile products.
                </p>
              </div>
              <Link
                to="/case-studies"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1557E8] whitespace-nowrap shrink-0 hover:text-[#1146BE]"
              >
                <span>View all case studies</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          {/* Lead Wide Project */}
          <Reveal delayMs={60}>
            <article className="mt-10 grid grid-cols-1 overflow-hidden rounded-xl border border-[#DCE2EC] bg-white lg:grid-cols-12">
              <Link
                to={`/case-studies#${leadProject.id}`}
                className="block overflow-hidden border-b border-[#DCE2EC] bg-[#F3F6FC] lg:col-span-7 lg:border-b-0 lg:border-r"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={leadProject.imageSrc}
                    alt={leadProject.title}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                  />
                </div>
              </Link>

              <div className="flex flex-col justify-center p-7 lg:col-span-5 lg:p-9">
                <div className="flex items-center gap-2 text-[12px] font-medium text-[#536078]">
                  <span className="font-semibold text-[#1557E8]">
                    {leadProject.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Demonstration Project</span>
                </div>

                <h3 className="mt-2.5 text-[24px] font-bold leading-snug text-[#101B38]">
                  <Link
                    to={`/case-studies#${leadProject.id}`}
                    className="hover:text-[#1557E8]"
                  >
                    {leadProject.title}
                  </Link>
                </h3>

                <p className="mt-3 text-[15px] leading-[1.65] text-[#536078]">
                  {leadProject.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {leadProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[#DCE2EC] bg-[#F3F6FC] px-2.5 py-1 text-[12px] font-medium text-[#101B38]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6">
                  <Link
                    to={`/case-studies#${leadProject.id}`}
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1557E8] hover:text-[#1146BE]"
                  >
                    <span>View project</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Two Asymmetric Project Previews Below */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {secondaryProjects.map((project, idx) => (
              <Reveal
                key={project.id}
                delayMs={idx * 70}
                className={idx === 0 ? 'lg:col-span-7' : 'lg:col-span-5'}
              >
                <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[#DCE2EC] bg-white">
                  <Link
                    to={`/case-studies#${project.id}`}
                    className="block overflow-hidden border-b border-[#DCE2EC] bg-[#F3F6FC]"
                  >
                    <div
                      className={`${
                        idx === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'
                      } w-full overflow-hidden`}
                    >
                      <img
                        src={project.imageSrc}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                      />
                    </div>
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-center gap-2 text-[12px] font-medium text-[#536078]">
                        <span className="font-semibold text-[#1557E8]">
                          {project.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Demonstration Project</span>
                      </div>

                      <h3 className="mt-2 text-[20px] font-bold text-[#101B38]">
                        <Link
                          to={`/case-studies#${project.id}`}
                          className="hover:text-[#1557E8]"
                        >
                          {project.title}
                        </Link>
                      </h3>

                      <p className="mt-2 text-[14.5px] leading-[1.6] text-[#536078]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE2EC] pt-4">
                      <div className="flex flex-wrap items-center gap-x-2 text-[12px] font-medium text-[#536078]">
                        {project.stack.map((tech, tIdx) => (
                          <span key={tech} className="inline-flex items-center gap-2">
                            {tIdx > 0 && <span aria-hidden="true">·</span>}
                            <span>{tech}</span>
                          </span>
                        ))}
                      </div>
                      <Link
                        to={`/case-studies#${project.id}`}
                        className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1557E8] hover:text-[#1146BE]"
                      >
                        <span>View project</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* 7. ABOUT SOLEEK LAB */}
      <Section className="border-b border-[#DCE2EC] bg-white">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <Reveal>
                <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#1557E8]">
                  About Soleek Lab
                </p>
                <h2 className="section-headline mt-3 font-bold text-[#101B38]">
                  Good technology starts with understanding your business.
                </h2>
                <p className="mt-5 text-[16px] leading-[1.7] text-[#536078]">
                  Soleek Lab works with businesses to design, develop, and
                  improve digital products. We bring together product thinking,
                  user experience, and engineering to create solutions that
                  solve real problems.
                </p>
                <div className="mt-7">
                  <Button variant="secondary" size="md" to="/about">
                    <span>About Soleek Lab</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delayMs={80}>
                <div className="overflow-hidden rounded-xl border border-[#DCE2EC] bg-[#F3F6FC]">
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={SITE_CONFIG.assets.aboutWorkspace}
                      alt="Software engineering workspace with laptop and planning notebook"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* 8. WHY WORK WITH US */}
      <Section className="border-b border-[#DCE2EC] bg-[#F3F6FC]">
        <Container>
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#1557E8]">
                Why Work With Us
              </p>
              <h2 className="section-headline mt-3 font-bold text-[#101B38]">
                Built for clarity, durability, and partnership.
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-x-12 lg:gap-y-10">
            {WHY_CHOOSE_US.map((point, idx) => (
              <Reveal key={point.title} delayMs={idx * 60}>
                <div className="border-t border-[#DCE2EC] pt-6">
                  <h3 className="text-[22px] font-bold text-[#101B38]">
                    {point.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.65] text-[#536078]">
                    {point.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* 9. CONTACT SECTION */}
      <Section id="contact" className="bg-white">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <h2 className="section-headline font-bold text-[#101B38]">
                Have a project in mind?
              </h2>
              <p className="mt-3 text-[16px] leading-[1.65] text-[#536078]">
                Tell us what you&apos;re planning. Let&apos;s discuss how we can
                help.
              </p>

              <div className="mt-8 space-y-4 border-t border-[#DCE2EC] pt-6 text-[14.5px]">
                <div>
                  <div className="text-[12px] font-semibold uppercase tracking-wider text-[#536078]">
                    Email
                  </div>
                  <div className="mt-1 font-semibold text-[#101B38]">
                    {SITE_CONFIG.contactEmailPlaceholder}
                  </div>
                </div>
                <div>
                  <div className="text-[12px] font-semibold uppercase tracking-wider text-[#536078]">
                    Phone
                  </div>
                  <div className="mt-1 font-medium text-[#101B38]">
                    {SITE_CONFIG.contactPhonePlaceholder}
                  </div>
                </div>
                <div>
                  <div className="text-[12px] font-semibold uppercase tracking-wider text-[#536078]">
                    Location
                  </div>
                  <div className="mt-1 font-medium text-[#101B38]">
                    {SITE_CONFIG.officeLocationPlaceholder}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
