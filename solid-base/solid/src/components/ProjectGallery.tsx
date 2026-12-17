import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { SafeImage } from './SafeImage';

export const ProjectGallery: React.FC = () => {
  const { ref, isVisible } = useScrollReveal();
  const [startIndex, setStartIndex] = useState(0);

  const visibleCount = 3;
  const maxIndex = Math.max(0, PROJECTS.length - visibleCount);

  const handlePrev = () => {
    setStartIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const displayedProjects = PROJECTS.slice(startIndex, startIndex + visibleCount);

  return (
    <section
      ref={ref}
      className={`relative bg-[#192416] text-[#F7F5ED] py-16 sm:py-20 overflow-hidden reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      {/* Subtle forest gradient depth */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(62,84,45,0.32),transparent_60%)]"
        aria-hidden="true"
      />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="h-[1px] w-7 bg-[#8C9980]" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#C4CCB8]">
                OUR WORK · SAMPLE PORTFOLIO
              </span>
            </div>
            <h2 className="font-serif text-[34px] sm:text-[42px] font-semibold text-white leading-tight">
              Recent Projects
            </h2>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#EFEBDF] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="relative">
          {/* Carousel Prev Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous projects"
            className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-white text-[#26351C] shadow-md hover:bg-[#EFEBDF] transition-colors absolute -left-5 top-1/2 -translate-y-1/2 z-20 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Carousel Next Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next projects"
            className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-white text-[#26351C] shadow-md hover:bg-[#EFEBDF] transition-colors absolute -right-5 top-1/2 -translate-y-1/2 z-20 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {displayedProjects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.slug}`}
                className="group relative aspect-[4/3] rounded-sm overflow-hidden border border-white/15 bg-[#26351C] block"
              >
                <SafeImage
                  src={project.image}
                  alt={project.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  fallbackTitle={project.title}
                />

                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
                  aria-hidden="true"
                />

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="block text-[11px] uppercase tracking-[0.12em] text-[#D7DDD0] mb-1">
                    Sample Portfolio · {project.category}
                  </span>
                  <h3 className="font-serif text-[22px] font-semibold text-white leading-snug mb-1.5">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-[12px] text-[#E4E0D5]">
                    <MapPin className="w-3.5 h-3.5 text-[#C89D54] shrink-0" />
                    <span>{project.location}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Mobile Controls + Pagination Dots */}
          <div className="mt-7 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous project slide"
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/25 text-white hover:bg-white/10 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Project gallery pages">
              {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={startIndex === idx}
                  aria-label={`Show project set ${idx + 1}`}
                  onClick={() => setStartIndex(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    startIndex === idx
                      ? 'w-5 bg-[#EFEBDF]'
                      : 'w-2 bg-white/35 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next project slide"
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/25 text-white hover:bg-white/10 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
