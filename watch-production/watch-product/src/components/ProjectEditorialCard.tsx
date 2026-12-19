import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SafeImage } from '@/components/SafeImage';
import type { ProjectItem } from '@/types/content';

interface ProjectEditorialCardProps {
  project: ProjectItem;
  aspectClass?: string;
  featured?: boolean;
  tone?: 'light' | 'dark';
}

export function ProjectEditorialCard({
  project,
  aspectClass = 'aspect-[16/10]',
  featured = false,
  tone = 'light',
}: ProjectEditorialCardProps) {
  const isDark = tone === 'dark';

  if (featured) {
    return (
      <Link
        to={`/work/${project.slug}`}
        className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch focus:outline-none focus-visible:ring-1 focus-visible:ring-bronze"
      >
        <div className="lg:col-span-8 overflow-hidden bg-obsidian">
          <SafeImage
            src={project.heroImage}
            alt={project.heroAlt}
            loading="eager"
            className="h-full w-full aspect-[16/10] lg:aspect-[16/9] object-cover transition-transform duration-700 ease-cinema group-hover:scale-[1.03]"
          />
        </div>
        <div className="lg:col-span-4 flex flex-col justify-between py-1">
          <div className="space-y-5">
            <p className={`text-[11px] font-medium tracking-[0.2em] uppercase tabular-figures ${isDark ? 'text-muted' : 'text-bronze-dark'}`}>
              {project.category} <span aria-hidden="true">·</span> {project.year}
            </p>
            <h3 className={`font-serif text-4xl sm:text-5xl font-normal leading-[1.05] transition-colors duration-300 ${isDark ? 'text-ivory group-hover:text-bronze' : 'text-obsidian group-hover:text-bronze-dark'}`}>
              {project.title}
            </h3>
            <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-ivory/75' : 'text-obsidian/70'}`}>
              {project.summary}
            </p>
          </div>
          <div className={`mt-8 pt-6 border-t flex items-center justify-between text-[11px] font-medium tracking-[0.22em] uppercase ${isDark ? 'border-ivory/15 text-ivory/85' : 'border-obsidian/15 text-obsidian'}`}>
            <span>View Production</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/work/${project.slug}`}
      className="group block focus:outline-none focus-visible:ring-1 focus-visible:ring-bronze"
    >
      <div className={`overflow-hidden bg-obsidian ${aspectClass}`}>
        <SafeImage
          src={project.heroImage}
          alt={project.heroAlt}
          className="h-full w-full object-cover transition-transform duration-700 ease-cinema group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className={`font-serif text-2xl sm:text-3xl font-normal leading-tight transition-colors duration-300 ${isDark ? 'text-ivory group-hover:text-bronze' : 'text-obsidian group-hover:text-bronze-dark'}`}>
          {project.title}
        </h3>
        <span className={`shrink-0 text-[11px] tracking-[0.18em] uppercase tabular-figures ${isDark ? 'text-muted' : 'text-obsidian/55'}`}>
          {project.year}
        </span>
      </div>
      <p className={`mt-1.5 text-[11px] tracking-[0.18em] uppercase ${isDark ? 'text-bronze' : 'text-bronze-dark'}`}>
        {project.category}
      </p>
      <p className={`mt-2.5 text-sm leading-relaxed max-w-md ${isDark ? 'text-ivory/70' : 'text-obsidian/68'}`}>
        {project.summary}
      </p>
    </Link>
  );
}
