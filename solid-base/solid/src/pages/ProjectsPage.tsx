import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { FinalCTA } from '@/components/FinalCTA';
import { PageHeader } from '@/components/PageHeader';
import { SafeImage } from '@/components/SafeImage';
import { PROJECTS } from '@/data/projects';

const CATEGORIES = [
  'All Projects',
  'Kitchen Renovation',
  'Bathroom Renovation',
  'Basement Finishing',
  'Flooring Installation',
  'Decks & Outdoor Living',
  'Exterior Renovation',
];

export const ProjectsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All Projects');

  const filteredProjects =
    selectedCategory === 'All Projects'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <>
      <PageHeader
        eyebrow="PORTFOLIO · SAMPLE WORK"
        title="Renovation Projects & Architectural Showcase"
        description="Browse sample portfolio entries illustrating our design and build direction across kitchens, bathrooms, basements, flooring, decks, and exteriors."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Projects' }]}
      />

      <section className="bg-[#F7F5ED] py-14 sm:py-18">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E4E0D5]">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects by category">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-2 text-[12px] font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#26351C] text-white'
                        : 'bg-white border border-[#E4E0D5] text-[#292A24] hover:bg-[#EFEBDF]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <span className="text-[12px] text-[#77776E] whitespace-nowrap">
              Sample portfolio placeholders ({filteredProjects.length})
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.slug}`}
                className="group bg-white border border-[#E4E0D5] rounded-sm overflow-hidden shadow-[0_2px_10px_rgba(25,36,22,0.04)] hover:shadow-[0_10px_24px_rgba(25,36,22,0.08)] transition-all flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#EFEBDF] relative">
                  <SafeImage
                    src={project.image}
                    alt={project.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-[#77776E] mb-2">
                    <span>Sample Portfolio</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                  </div>

                  <h2 className="font-serif text-[24px] font-semibold text-[#292A24] mb-2">
                    {project.title}
                  </h2>

                  <p className="text-[14px] leading-relaxed text-[#5C5E54] mb-4 flex-1">
                    {project.summary}
                  </p>

                  <div className="pt-4 border-t border-[#E4E0D5] flex items-center justify-between text-[13px]">
                    <span className="inline-flex items-center gap-1.5 text-[#5C5E54]">
                      <MapPin className="w-3.5 h-3.5 text-[#26351C]" />
                      <span>{project.location}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-[#26351C] group-hover:underline underline-offset-4">
                      <span>View Project</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
};
