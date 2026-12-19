import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { APP_CONFIG } from '@/config';
import { siteContent } from '@/data/siteContent';
import { projects } from '@/data/projects';
import { people } from '@/data/people';
import { collaborators } from '@/data/collaborators';
import { behindTheScenesItems } from '@/data/behindTheScenes';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { SafeImage } from '@/components/SafeImage';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { ProjectEditorialCard } from '@/components/ProjectEditorialCard';
import { PersonPortraitCard } from '@/components/PersonPortraitCard';
import { LightboxModal, type LightboxSlide } from '@/components/LightboxModal';
import { ContactForm } from '@/components/ContactForm';
import type { ProjectCategory } from '@/types/content';

export function HomePage() {
  useDocumentTitle('4th Watch Productions — Independent Film & Media Production');

  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((item) => item.category === activeCategory);

  const featuredLead = filteredProjects[0];
  const supportingProjects = filteredProjects.slice(1, 5);

  const btsSlides: LightboxSlide[] = behindTheScenesItems.map((item) => ({
    src: item.src,
    alt: item.alt,
    title: item.title,
    caption: item.caption,
    meta: item.productionNote,
  }));

  const scrollToWork = () => {
    const target = document.getElementById('selected-work');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div>
      {/* B. Cinematic Hero */}
      <section className="relative min-h-[92vh] md:min-h-screen w-full overflow-hidden bg-obsidian text-ivory flex items-end">
        <SafeImage
          src={siteContent.hero.image}
          alt={siteContent.hero.imageAlt}
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="film-scrim-hero absolute inset-0" aria-hidden="true" />
        <div className="film-scrim-bottom absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 mx-auto w-full max-w-editorial px-6 pb-16 pt-32 md:px-12 md:pb-24 lg:px-16">
          <div className="max-w-2xl space-y-6">
            <p className="font-sans text-[11px] font-medium tracking-[0.28em] uppercase text-ivory/85">
              {siteContent.hero.label}
            </p>
            <h1 className="font-serif text-[3.4rem] sm:text-7xl lg:text-[5.75rem] font-normal leading-[0.94] tracking-[-0.02em] text-ivory">
              {siteContent.hero.headlineLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <p className="max-w-lg text-base sm:text-lg leading-relaxed text-ivory/85">
              {siteContent.hero.supportingCopy}
            </p>
            <p className="text-[11px] tracking-[0.24em] uppercase text-ivory/70">
              {siteContent.hero.categoryLine}
            </p>
            <div className="pt-4 flex flex-wrap items-center gap-x-8 gap-y-4">
              <button
                type="button"
                onClick={scrollToWork}
                className="inline-flex items-center gap-3 bg-ivory px-7 py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase text-obsidian hover:bg-bronze hover:text-ivory transition-colors duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-bronze"
              >
                {siteContent.hero.primaryCta}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 border-b border-ivory/60 pb-1 text-[11px] font-medium tracking-[0.22em] uppercase text-ivory hover:text-bronze hover:border-bronze transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                {siteContent.hero.secondaryCta}
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* C. Introductory Brand Statement — Warm Ivory */}
      <section className="bg-ivory text-obsidian">
        <div className="mx-auto max-w-editorial px-6 py-24 md:px-12 md:py-32 lg:px-16">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between space-y-10">
                <div className="space-y-6">
                  <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-bronze-dark">
                    {siteContent.intro.label}
                  </p>
                  <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-normal leading-[1.04] tracking-[-0.015em] text-obsidian">
                    {siteContent.intro.headline}
                  </h2>
                  <p className="max-w-xl text-base sm:text-lg leading-[1.7] text-obsidian/75">
                    {siteContent.intro.copy}
                  </p>
                </div>
                <div className="pt-8 border-t border-obsidian/15 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs tracking-[0.06em] text-obsidian/60">
                    {APP_CONFIG.positioning}
                  </p>
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] uppercase text-obsidian hover:text-bronze-dark transition-colors whitespace-nowrap shrink-0"
                  >
                    Our House <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col">
                <div className="flex-1 overflow-hidden bg-obsidian">
                  <SafeImage
                    src={siteContent.intro.image}
                    alt={siteContent.intro.imageAlt}
                    className="h-full w-full min-h-[340px] object-cover"
                  />
                </div>
                <p className="mt-3 text-xs text-obsidian/55">
                  {siteContent.intro.caption}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* D. Selected Work — Soft White Editorial Portfolio */}
      <section id="selected-work" className="bg-paper text-obsidian scroll-mt-20">
        <div className="mx-auto max-w-editorial px-6 py-24 md:px-12 md:py-32 lg:px-16">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 pb-10 border-b border-obsidian/15">
              <SectionHeading
                label={siteContent.workSection.label}
                headline={siteContent.workSection.headline}
                note={siteContent.workSection.note}
              />
              <Link
                to="/work"
                className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] uppercase text-obsidian hover:text-bronze-dark transition-colors whitespace-nowrap shrink-0 self-start lg:self-end"
              >
                All Projects <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label="Filter selected projects by category"
            className="mt-8 mb-14 flex items-center gap-6 overflow-x-auto pb-2"
          >
            {APP_CONFIG.projectCategories.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`relative whitespace-nowrap shrink-0 pb-2 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-bronze ${
                    active ? 'text-obsidian' : 'text-obsidian/50 hover:text-obsidian'
                  }`}
                >
                  {category}
                  <span
                    className={`absolute inset-x-0 bottom-0 h-px bg-bronze transition-opacity duration-200 ${
                      active ? 'opacity-100' : 'opacity-0'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {featuredLead ? (
            <div className="space-y-20 md:space-y-24">
              <Reveal>
                <ProjectEditorialCard project={featuredLead} featured />
              </Reveal>

              {supportingProjects.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-x-10 gap-y-16 items-start">
                  {supportingProjects.map((project, index) => {
                    const isWide = index === 0 || index === 3;
                    const colSpan = isWide ? 'md:col-span-7' : 'md:col-span-5';
                    const aspect = isWide ? 'aspect-[16/10]' : 'aspect-[4/5]';
                    return (
                      <Reveal key={project.id} className={colSpan}>
                        <ProjectEditorialCard project={project} aspectClass={aspect} />
                      </Reveal>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <div className="py-16 border-t border-b border-obsidian/15 text-center space-y-4">
              <p className="font-serif text-3xl text-obsidian">
                No projects in this category yet.
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory('All')}
                className="text-[11px] font-medium tracking-[0.22em] uppercase text-bronze-dark border-b border-bronze pb-0.5"
              >
                Show all projects
              </button>
            </div>
          )}
        </div>
      </section>

      {/* F. People & Collaborators — Warm Black Contrast Band */}
      <section className="bg-obsidian text-ivory">
        <div className="mx-auto max-w-editorial px-6 py-24 md:px-12 md:py-32 lg:px-16">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 pb-12 border-b border-ivory/12">
              <SectionHeading
                tone="dark"
                label={siteContent.peopleSection.label}
                headline={siteContent.peopleSection.headline}
                note={siteContent.peopleSection.subcopy}
              />
              <Link
                to="/people"
                className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] uppercase text-ivory hover:text-bronze transition-colors whitespace-nowrap shrink-0 self-start lg:self-end"
              >
                View Roster <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-14">
            {people.slice(0, 4).map((person) => (
              <Reveal key={person.id}>
                <PersonPortraitCard person={person} tone="dark" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* G. About 4th Watch Productions — Warm Ivory */}
      <section className="bg-ivory text-obsidian">
        <div className="mx-auto max-w-editorial px-6 py-24 md:px-12 md:py-32 lg:px-16">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
              <div className="lg:col-span-6 overflow-hidden bg-obsidian">
                <SafeImage
                  src={siteContent.aboutSection.image}
                  alt={siteContent.aboutSection.imageAlt}
                  className="h-full w-full min-h-[320px] object-cover"
                />
              </div>

              <div className="lg:col-span-6 flex flex-col justify-between space-y-10">
                <div className="space-y-6">
                  <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-bronze-dark">
                    {siteContent.aboutSection.label}
                  </p>
                  <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.06] text-obsidian">
                    {siteContent.aboutSection.headline}
                  </h2>
                  <p className="font-serif text-2xl leading-snug text-obsidian/85">
                    {siteContent.aboutSection.lead}
                  </p>
                  {siteContent.aboutSection.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-sm sm:text-base leading-[1.7] text-obsidian/72">
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-8 border-t border-obsidian/15">
                  {siteContent.aboutSection.pillars.map((pillar) => (
                    <div key={pillar.number} className="space-y-1.5">
                      <p className="text-[11px] tracking-[0.2em] uppercase text-bronze-dark tabular-figures">
                        {pillar.number}. {pillar.title}
                      </p>
                      <p className="text-xs leading-relaxed text-obsidian/70">
                        {pillar.copy}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* H. Behind the Scenes — Deep Charcoal Gallery */}
      <section className="bg-charcoal text-ivory">
        <div className="mx-auto max-w-editorial px-6 py-24 md:px-12 md:py-32 lg:px-16">
          <Reveal>
            <div className="pb-12 border-b border-ivory/12">
              <SectionHeading
                tone="dark"
                label="BEHIND THE SCENES"
                headline="Craft in motion."
                note="Select any frame to open the full-resolution lightbox study."
              />
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
            {behindTheScenesItems.map((item, idx) => {
              const spanClass =
                idx === 0
                  ? 'md:col-span-8'
                  : idx === 1
                    ? 'md:col-span-4 md:row-span-2'
                    : idx === 2
                      ? 'md:col-span-4'
                      : idx === 3
                        ? 'md:col-span-4'
                        : 'md:col-span-12';
              const heightClass =
                idx === 0
                  ? 'aspect-[16/9]'
                  : idx === 1
                    ? 'aspect-[4/5] md:h-full'
                    : idx === 4
                      ? 'aspect-[21/9]'
                      : 'aspect-[4/3]';

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className={`group relative overflow-hidden bg-obsidian text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-bronze ${spanClass}`}
                >
                  <div className={`w-full overflow-hidden ${heightClass}`}>
                    <SafeImage
                      src={item.src}
                      alt={item.alt}
                      className="h-full w-full object-cover transition-transform duration-700 ease-cinema group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 pb-2">
                    <span className="font-serif text-xl text-ivory group-hover:text-bronze transition-colors">
                      {item.title}
                    </span>
                    <span className="text-[11px] tracking-[0.16em] uppercase text-muted">
                      {item.productionNote}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* I. Clients & Collaborators — Soft White */}
      <section className="bg-paper text-obsidian">
        <div className="mx-auto max-w-editorial px-6 py-20 md:px-12 md:py-24 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-10 border-b border-obsidian/15">
            <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-obsidian">
              {siteContent.collaboratorsSection.heading}
            </p>
            <p className="max-w-md text-xs text-obsidian/55 md:text-right">
              {siteContent.collaboratorsSection.note}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-10 pt-12">
            {collaborators.map((partner) => (
              <div key={partner.id} className="space-y-2">
                <p className="font-serif text-xl tracking-[0.08em] text-obsidian/80">
                  {partner.name}
                </p>
                <p className="text-[11px] tracking-[0.16em] uppercase text-obsidian/50">
                  {partner.discipline}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* J. Contact Section — Warm Black */}
      <section id="contact" className="bg-obsidian text-ivory">
        <div className="mx-auto max-w-editorial px-6 py-24 md:px-12 md:py-32 lg:px-16">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
              <div className="lg:col-span-5 space-y-6">
                <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-bronze">
                  {siteContent.contactSection.label}
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-normal leading-[1.04] text-ivory">
                  {siteContent.contactSection.headline}
                </h2>
                <p className="text-base leading-relaxed text-ivory/75 max-w-md">
                  {siteContent.contactSection.supportingCopy}
                </p>
                <div className="pt-8 border-t border-ivory/12 space-y-2 text-xs text-muted">
                  <p>{siteContent.contactSection.locationLabel}</p>
                  <p>{siteContent.contactSection.responseWindow}</p>
                  <p className="pt-2">
                    <a
                      href={`mailto:${APP_CONFIG.contactEmail}`}
                      className="text-ivory/85 hover:text-bronze transition-colors"
                    >
                      {APP_CONFIG.contactEmail}
                    </a>
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ContactForm tone="dark" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <LightboxModal
        slides={btsSlides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}
