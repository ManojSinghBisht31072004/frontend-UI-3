import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ContactSection } from '@/components/ContactSection';
import { DirectionalArrow } from '@/components/DirectionalArrow';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import { PROJECTS } from '@/data/projects';
import { useLanguage } from '@/hooks/useLanguage';
import type { ProjectCategory } from '@/types/language';

const CATEGORIES: ProjectCategory[] = [
  'all',
  'corporate-website',
  'business-application',
  'ecommerce-platform',
];

export function ProjectsPage() {
  const { language, isRtl, t, localizedPath } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');

  const filteredProjects =
    selectedCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <>
      <section className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#3478F6]">
              {t.projects.sectionLabel}
            </p>
            <h1
              className="mt-2 text-3xl font-bold text-[#14243A] sm:text-4xl"
              style={{ letterSpacing: isRtl ? '0' : '-0.025em' }}
            >
              {t.projects.heading}
            </h1>
            <p className="mt-4 text-[16px] leading-relaxed text-[#495568]">
              {t.projects.intro}
            </p>
          </div>

          {/* Horizontal category filter tabs */}
          <div
            role="tablist"
            aria-label={t.projects.sectionLabel}
            className="mt-10 flex flex-wrap gap-2 rounded-lg bg-[#F7F9FC] p-1.5 ring-1 ring-[#E2E8F0] sm:inline-flex"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[38px] whitespace-nowrap rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-white text-[#14243A] shadow-xs ring-1 ring-[#E2E8F0]'
                      : 'text-[#64748B] hover:text-[#14243A]'
                  }`}
                >
                  {t.projects.filters[category]}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {filteredProjects.map((project) => (
              <article
                key={project.slug}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white transition-shadow duration-200 hover:shadow-md"
              >
                <Link
                  to={localizedPath(`/projects/${project.slug}`)}
                  className="block overflow-hidden"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <ResponsiveImage
                    src={project.image}
                    alt={project.imageAlt[language]}
                    containerClassName="aspect-[4/3] w-full"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold text-[#3478F6]">
                    {project.categoryLabel[language]}
                  </p>
                  <h2 className="mt-2 text-xl font-semibold text-[#14243A]">
                    <Link
                      to={localizedPath(`/projects/${project.slug}`)}
                      className="transition-colors hover:text-[#3478F6]"
                    >
                      {project.title[language]}
                    </Link>
                  </h2>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-[#495568]">
                    {project.summary[language]}
                  </p>
                  <div className="mt-6 border-t border-[#E2E8F0] pt-4">
                    <Link
                      to={localizedPath(`/projects/${project.slug}`)}
                      className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#14243A] transition-colors group-hover:text-[#3478F6]"
                    >
                      <span>{t.projects.viewProject}</span>
                      <DirectionalArrow direction="forward" className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 text-xs text-[#64748B]">
            {t.projects.prototypeNotice}
          </p>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
