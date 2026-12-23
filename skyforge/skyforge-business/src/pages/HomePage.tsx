import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Headphones, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/src/config';
import {
  ABOUT_CONTENT,
  APPROACH_STEPS,
  DEMO_PROJECTS,
  PRINCIPLES,
  SERVICES,
} from '@/src/data/siteData';
import type { ProjectItem, ServiceItem } from '@/src/types';
import { HeroSection } from '@/src/components/HeroSection';
import { SafeImage } from '@/src/components/SafeImage';
import { PrincipleIcon, ServiceIcon } from '@/src/components/ServiceIcon';
import { ContactForm } from '@/src/components/ContactForm';
import { SupportRequestForm } from '@/src/components/SupportRequestForm';
import { ServiceModal } from '@/src/components/ServiceModal';
import { ProjectModal } from '@/src/components/ProjectModal';
import { Reveal, SKYFORGE_EASE } from '@/src/components/MotionPrimitives';

const SERVICE_ACCENTS = [
  { tile: 'bg-[#E6F0FF] text-[#1D6FF2]', hover: 'group-hover:bg-[#1D6FF2] group-hover:text-white' },
  { tile: 'bg-[#E0F5FE] text-[#0284C7]', hover: 'group-hover:bg-[#0284C7] group-hover:text-white' },
  { tile: 'bg-[#E6EEFF] text-[#3B5BDB]', hover: 'group-hover:bg-[#3B5BDB] group-hover:text-white' },
  { tile: 'bg-[#E0F7F4] text-[#0D9488]', hover: 'group-hover:bg-[#0D9488] group-hover:text-white' },
  { tile: 'bg-[#EDE9FE] text-[#6366F1]', hover: 'group-hover:bg-[#6366F1] group-hover:text-white' },
  { tile: 'bg-[#E4F1FF] text-[#2563EB]', hover: 'group-hover:bg-[#2563EB] group-hover:text-white' },
];

export function HomePage() {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [contactTab, setContactTab] = useState<'enquiry' | 'support'>('enquiry');
  const contactSectionRef = useRef<HTMLElement>(null);

  const openSupportForm = () => {
    setContactTab('support');
    contactSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* 1. Luminous Sky-Blue Hero */}
      <HeroSection />

      {/* 2. About Skyforge */}
      <section id="about" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <div className="inline-flex items-center gap-4">
                <span className="h-px w-10 bg-slate-200" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-[0.14em] text-[#1D6FF2]">
                  {ABOUT_CONTENT.kicker}
                </p>
                <span className="h-px w-10 bg-slate-200" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#08142E] sm:text-4xl">
                {ABOUT_CONTENT.headline}
              </h2>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal x={-20} y={0} className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-3xl border border-blue-100 bg-[#F4F8FF] shadow-[0_20px_50px_-24px_rgba(29,111,242,0.22)]">
                <SafeImage
                  src={SITE_CONFIG.assets.aboutTeam}
                  alt="Skyforge business and technology team collaborating in a bright glass conference room"
                  fallbackTitle="Team collaboration overview"
                  className="aspect-[4/3] h-full w-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal x={20} y={0} delay={0.08} className="flex flex-col justify-center lg:col-span-6">
              <h3 className="font-display text-2xl font-bold leading-snug text-[#08142E] sm:text-[28px]">
                {ABOUT_CONTENT.lead}
              </h3>
              <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-[#42526B]">
                {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2 rounded-full border border-[#08142E]/20 bg-[#F5F8FF] px-6 py-3 text-sm font-medium text-[#08142E] transition-colors hover:border-[#1D6FF2] hover:bg-[#1D6FF2] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FF2]"
                >
                  <span>{ABOUT_CONTENT.cta}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Services */}
      <section
        id="services"
        className="bg-gradient-to-b from-[#F0F6FF] via-[#F6F9FF] to-white py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <div className="inline-flex items-center gap-4">
                <span className="h-px w-10 bg-blue-200/80" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-[0.14em] text-[#1D6FF2]">What We Do</p>
                <span className="h-px w-10 bg-blue-200/80" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#08142E] sm:text-4xl">
                Solutions Designed Around Your Business.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#55647A] sm:text-base">
                Editable sample service categories structured to be tailored once your final
                offerings are confirmed.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => {
              const accent = SERVICE_ACCENTS[index % SERVICE_ACCENTS.length];
              return (
                <Reveal key={service.id} delay={index * 0.06}>
                  <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-7 shadow-[0_6px_24px_-14px_rgba(15,23,42,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-[#1D6FF2]/45 hover:shadow-[0_18px_38px_-18px_rgba(29,111,242,0.25)]">
                    <div>
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-200 ${accent.tile} ${accent.hover}`}
                      >
                        <ServiceIcon name={service.iconName} className="h-5 w-5" />
                      </div>
                      <h3 className="mt-5 font-display text-lg font-semibold text-[#08142E]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#55647A]">
                        {service.shortDescription}
                      </p>
                    </div>

                    <div className="mt-6 pt-2">
                      <button
                        type="button"
                        onClick={() => setActiveService(service)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D6FF2] transition-colors hover:text-[#08142E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FF2] rounded"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                      </button>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Why Skyforge — Vibrant Royal Cobalt to Navy Band */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#08142E] via-[#0F2C6B] to-[#1D6FF2] py-20 text-white lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-cyan-300/20 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 left-1/4 h-80 w-80 rounded-full bg-blue-400/20 blur-[100px]"
        />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#93C5FD]">Why Skyforge</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Why Businesses Work With Skyforge.
              </h2>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((principle, index) => (
              <Reveal key={principle.id} delay={index * 0.07}>
                <div className="flex h-full flex-col rounded-2xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm transition-colors duration-200 hover:bg-white/[0.11]">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-[#BAE6FD]">
                    <PrincipleIcon name={principle.iconName} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-white">
                    {principle.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-blue-100/90">
                    {principle.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Our Approach */}
      <section id="approach" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <div className="inline-flex items-center gap-4">
                <span className="h-px w-10 bg-slate-200" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-[0.14em] text-[#1D6FF2]">
                  Our Approach
                </p>
                <span className="h-px w-10 bg-slate-200" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#08142E] sm:text-4xl">
                A Clear Approach. From Idea to Execution.
              </h2>
            </Reveal>
          </div>

          <div className="relative mt-16">
            {/* Animated vibrant blue-to-cyan connector line on desktop */}
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.9, ease: SKYFORGE_EASE }}
              style={{ transformOrigin: 'left center' }}
              className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[20px] hidden h-[2px] rounded-full bg-gradient-to-r from-[#1D6FF2] via-[#38BDF8] to-[#0D9488] opacity-60 lg:block"
            />

            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {APPROACH_STEPS.map((step, index) => (
                <Reveal key={step.number} delay={index * 0.09}>
                  <div className="relative flex flex-col">
                    <div className="flex items-center gap-3">
                      <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#1D6FF2] to-[#0EA5E9] font-display text-sm font-bold tabular-nums text-white shadow-md shadow-blue-500/25">
                        {step.number}
                      </span>
                      <span className="font-display text-lg font-semibold text-[#08142E]">
                        {step.title}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[#55647A]">{step.summary}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/approach"
              className="group inline-flex items-center gap-2 rounded-full bg-[#EEF4FF] px-6 py-2.5 text-sm font-semibold text-[#1D6FF2] transition-colors hover:bg-[#1D6FF2] hover:text-white"
            >
              <span>View Detailed Process</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Featured Work / Projects */}
      <section
        id="work"
        className="bg-gradient-to-b from-[#F2F7FF] to-[#FFFFFF] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <div className="inline-flex items-center gap-4">
                <span className="h-px w-10 bg-blue-200/80" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-[0.14em] text-[#1D6FF2]">
                  Featured Work
                </p>
                <span className="h-px w-10 bg-blue-200/80" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#08142E] sm:text-4xl">
                Work That Moves Things Forward.
              </h2>
              <p className="mt-4 text-sm text-[#55647A]">
                Demonstration material · Sample project concepts shown until verified case studies
                are supplied.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3">
            {DEMO_PROJECTS.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.08}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_8px_28px_-16px_rgba(15,23,42,0.14)] transition-all duration-200 hover:-translate-y-1 hover:border-[#1D6FF2]/45 hover:shadow-[0_20px_42px_-20px_rgba(29,111,242,0.28)]">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <SafeImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-xs font-medium text-[#55647A]">
                        <span className="font-semibold text-[#1D6FF2]">{project.label}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{project.category}</span>
                      </p>
                      <h3 className="mt-2 font-display text-lg font-semibold text-[#08142E]">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#55647A]">
                        {project.shortDescription}
                      </p>
                    </div>
                    <div className="mt-5">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D6FF2] transition-colors hover:text-[#08142E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FF2] rounded"
                      >
                        <span>View Project</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Contact & Technical Support — Vibrant Sapphire Canvas + Crisp White Card */}
      <section
        id="contact"
        ref={contactSectionRef}
        className="relative scroll-mt-20 overflow-hidden bg-gradient-to-br from-[#08142E] via-[#0C2254] to-[#1646A0] py-20 text-white lg:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-sky-400/20 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-[#397BFA]/25 blur-[110px]"
        />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
            {/* Left Info Column */}
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#93C5FD]">
                Contact &amp; Support
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Have a Project in Mind? Let&apos;s Talk.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-blue-100/90 sm:text-base">
                Tell us what you&apos;re working on and where you need support. Our team will be
                happy to discuss the next steps.
              </p>

              <ul className="mt-8 space-y-4 text-sm text-blue-50">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#7DD3FC]" />
                  <span>{SITE_CONFIG.contact.email}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#7DD3FC]" />
                  <span>{SITE_CONFIG.contact.phone}</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7DD3FC]" />
                  <span>{SITE_CONFIG.contact.location}</span>
                </li>
              </ul>

              <div className="mt-10 border-t border-white/15 pt-8">
                <div className="flex items-center gap-2.5 text-white">
                  <Headphones className="h-5 w-5 text-[#7DD3FC]" />
                  <h3 className="font-display text-lg font-semibold">Need Technical Assistance?</h3>
                </div>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-blue-100/85">
                  Get in touch with our team for technical enquiries, support requests, or ongoing
                  project assistance.
                </p>
                <button
                  type="button"
                  onClick={openSupportForm}
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#08142E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
                >
                  <span>Request Technical Support</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </Reveal>

            {/* Right Bright White Tabbed Form Card */}
            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="rounded-3xl bg-white p-6 text-[#08142E] shadow-2xl sm:p-9">
                <div
                  role="tablist"
                  aria-label="Enquiry type"
                  className="mb-6 grid grid-cols-2 gap-1 rounded-full bg-[#EEF4FF] p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={contactTab === 'enquiry'}
                    onClick={() => setContactTab('enquiry')}
                    className={`rounded-full px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors ${
                      contactTab === 'enquiry'
                        ? 'bg-[#08142E] text-white shadow-sm'
                        : 'text-[#42526B] hover:text-[#08142E]'
                    }`}
                  >
                    Project Enquiry
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={contactTab === 'support'}
                    onClick={() => setContactTab('support')}
                    className={`rounded-full px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors ${
                      contactTab === 'support'
                        ? 'bg-[#08142E] text-white shadow-sm'
                        : 'text-[#42526B] hover:text-[#08142E]'
                    }`}
                  >
                    Technical Support
                  </button>
                </div>

                {contactTab === 'enquiry' ? (
                  <ContactForm surface="light" />
                ) : (
                  <SupportRequestForm surface="light" />
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <ServiceModal service={activeService} onClose={() => setActiveService(null)} />
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  );
}
