import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import { FinalCTA } from '@/components/FinalCTA';
import { PageHeader } from '@/components/PageHeader';
import { SafeImage } from '@/components/SafeImage';
import { PROJECTS } from '@/data/projects';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : undefined;

  if (!project) {
    return (
      <section className="bg-[#F7F5ED] py-20">
        <div className="max-w-[720px] mx-auto px-5 text-center">
          <h1 className="font-serif text-[36px] font-semibold text-[#292A24] mb-3">
            Project Not Found
          </h1>
          <p className="text-[15px] text-[#5C5E54] mb-6">
            The requested portfolio entry could not be found.
          </p>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 bg-[#26351C] text-white text-[13px] font-medium px-5 py-3 rounded-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Projects</span>
          </Link>
        </div>
      </section>
    );
  }

  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <>
      <PageHeader
        eyebrow={`SAMPLE PORTFOLIO · ${project.category.toUpperCase()}`}
        title={project.title}
        description={project.summary}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Projects', to: '/projects' },
          { label: project.title },
        ]}
      />

      <section className="bg-[#F7F5ED] py-14 sm:py-18">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-10">
          {/* Primary Photography */}
          <div className="aspect-[16/9] max-h-[580px] w-full rounded-sm overflow-hidden border border-[#E4E0D5] bg-[#EFEBDF]">
            <SafeImage
              src={project.image}
              alt={project.imageAlt}
              className="w-full h-full object-cover"
            />
          </div>

          {/* 4-column Highlights Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {project.highlights.map((highlight) => (
              <div
                key={highlight.label}
                className="bg-white border border-[#E4E0D5] rounded-sm p-5"
              >
                <span className="block text-[11px] uppercase tracking-[0.12em] text-[#77776E] mb-1">
                  {highlight.label}
                </span>
                <span className="font-serif text-[21px] font-semibold text-[#292A24]">
                  {highlight.value}
                </span>
              </div>
            ))}
          </div>

          {/* Project Narrative + Scope */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white border border-[#E4E0D5] rounded-sm p-7 sm:p-9">
              <div className="flex items-center gap-2 text-[13px] text-[#5C5E54] mb-4">
                <MapPin className="w-4 h-4 text-[#26351C]" />
                <span>{project.location}</span>
              </div>
              <h2 className="font-serif text-[28px] font-semibold text-[#292A24] mb-4">
                Project Overview &amp; Architectural Notes
              </h2>
              <p className="text-[15px] leading-[1.75] text-[#5C5E54] mb-6">
                {project.narrative}
              </p>

              <Link
                to={`/estimate?service=${encodeURIComponent(project.category)}`}
                className="inline-flex items-center gap-2 bg-[#26351C] hover:bg-[#192416] text-white text-[13px] font-medium px-6 py-3 rounded-sm transition-colors"
              >
                <span>Plan a Similar {project.category}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-5 bg-[#EFEBDF]/80 border border-[#E4E0D5] rounded-sm p-7 sm:p-9">
              <h3 className="font-serif text-[24px] font-semibold text-[#292A24] mb-4">
                Reference Scope of Work
              </h3>
              <ul className="space-y-3.5">
                {project.scope.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[14px] text-[#3F4138]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#26351C] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Navigation Footer */}
          <div className="pt-6 border-t border-[#E4E0D5] flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-[14px] font-medium text-[#292A24] hover:text-[#26351C]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Sample Projects</span>
            </Link>

            <Link
              to={`/projects/${nextProject.slug}`}
              className="inline-flex items-center gap-2 text-[14px] font-medium text-[#26351C] hover:underline underline-offset-4"
            >
              <span>Next: {nextProject.title}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
};
