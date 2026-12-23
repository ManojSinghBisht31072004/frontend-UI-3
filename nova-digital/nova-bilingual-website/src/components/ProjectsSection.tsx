import { Link } from 'react-router-dom';
import { DirectionalArrow } from '@/components/DirectionalArrow';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import { PROJECTS } from '@/data/projects';
import { useLanguage } from '@/hooks/useLanguage';

export function ProjectsSection() {
  const { language, isRtl, t, localizedPath } = useLanguage();

  return (
    <section id="projects" className="bg-[#F4F7FC]">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-3">
            <p
              className={`text-xs font-bold uppercase text-[#0F6FFF] ${
                isRtl ? '' : 'tracking-[0.08em]'
              }`}
            >
              {t.projects.sectionLabel}
            </p>
            <span className="h-px w-8 bg-[#CBD5E1]" aria-hidden="true" />
          </div>

          <h2
            className="mt-3 text-3xl font-bold text-[#0B1F3A] sm:text-[36px]"
            style={{ letterSpacing: isRtl ? '0' : '-0.022em' }}
          >
            {t.projects.heading}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {PROJECTS.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5ECF6] bg-white shadow-[0_8px_24px_rgba(11,31,58,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(11,31,58,0.08)]"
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
                  containerClassName="aspect-[16/10] w-full"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-[19px] font-bold text-[#0B1F3A]">
                  <Link
                    to={localizedPath(`/projects/${project.slug}`)}
                    className="transition-colors hover:text-[#0F6FFF]"
                  >
                    {project.categoryLabel[language]}
                  </Link>
                </h3>

                <p className="mt-2.5 flex-1 text-[14px] leading-relaxed text-[#495568]">
                  {project.summary[language]}
                </p>

                <div className="mt-5">
                  <Link
                    to={localizedPath(`/projects/${project.slug}`)}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#0F6FFF] transition-colors hover:text-[#0B5BD3]"
                  >
                    <span>{t.projects.viewProject}</span>
                    <DirectionalArrow direction="forward" className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
