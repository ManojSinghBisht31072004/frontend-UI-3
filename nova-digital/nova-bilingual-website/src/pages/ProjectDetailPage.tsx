import { Link, Navigate, useParams } from 'react-router-dom';
import { Check } from 'lucide-react';
import { ContactSection } from '@/components/ContactSection';
import { DirectionalArrow } from '@/components/DirectionalArrow';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import { PROJECTS } from '@/data/projects';
import { useLanguage } from '@/hooks/useLanguage';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { language, isRtl, t, localizedPath } = useLanguage();

  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return <Navigate to={localizedPath('/projects')} replace />;
  }

  return (
    <>
      <article className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          {/* Breadcrumb Back Link with mirrored arrow */}
          <Link
            to={localizedPath('/projects')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#495568] transition-colors hover:text-[#14243A]"
          >
            <DirectionalArrow direction="back" className="h-4 w-4" />
            <span>{t.projects.backToProjects}</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-[#3478F6]">
                {project.categoryLabel[language]}
              </p>
              <h1
                className="mt-2 text-3xl font-bold text-[#14243A] sm:text-4xl"
                style={{ letterSpacing: isRtl ? '0' : '-0.025em' }}
              >
                {project.title[language]}
              </h1>
              <p className="mt-5 text-[16px] leading-relaxed text-[#495568]">
                {project.overview[language]}
              </p>

              <p className="mt-5 text-xs text-[#64748B]">
                {t.projects.prototypeNotice}
              </p>

              <div className="mt-8">
                <Link
                  to={localizedPath('/contact')}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#3478F6] px-6 py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#2563EB]"
                >
                  <span>{t.projects.startSimilarProject}</span>
                  <DirectionalArrow direction="forward" className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F7F9FC]">
                <ResponsiveImage
                  src={project.image}
                  alt={project.imageAlt[language]}
                  loading="eager"
                  containerClassName="aspect-[4/3] w-full"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#E2E8F0] pt-12 md:grid-cols-2">
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-[#14243A]">
                {t.projects.scopeHeading}
              </h2>
              <ul className="mt-5 space-y-3.5">
                {project.scope[language].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-[15px] text-[#495568]">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#3478F6]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-[#14243A]">
                {t.projects.highlightsHeading}
              </h2>
              <ul className="mt-5 space-y-3.5">
                {project.bilingualHighlights[language].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-[15px] text-[#495568]">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#3478F6]" aria-hidden="true" />
                    <span dir="auto">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </article>

      <ContactSection />
    </>
  );
}
