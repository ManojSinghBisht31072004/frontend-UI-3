import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { APP_CONFIG } from '@/config';
import { projects } from '@/data/projects';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { ProjectEditorialCard } from '@/components/ProjectEditorialCard';
import { SectionHeading } from '@/components/SectionHeading';
import type { ProjectCategory } from '@/types/content';

export function WorkPage() {
  useDocumentTitle('Selected Work — 4th Watch Productions');

  const [category, setCategory] = useState<'All' | ProjectCategory>('All');
  const [viewMode, setViewMode] = useState<'editorial' | 'index'>('editorial');

  const filtered =
    category === 'All'
      ? projects
      : projects.filter((project) => project.category === category);

  return (
    <div className="bg-paper text-obsidian pt-28 md:pt-36 pb-24">
      <div className="mx-auto max-w-editorial px-6 md:px-12 lg:px-16">
        <div className="pb-12 border-b border-obsidian/15">
          <SectionHeading
            label="PORTFOLIO ARCHIVE"
            headline="Selected Projects."
            note="Browse replaceable sample productions by discipline or switch between editorial frames and archive index view."
          />
        </div>

        <div className="mt-8 mb-14 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex items-center gap-6 overflow-x-auto pb-2"
          >
            {APP_CONFIG.projectCategories.map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setCategory(item)}
                  className={`relative whitespace-nowrap shrink-0 pb-2 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors ${
                    active ? 'text-obsidian' : 'text-obsidian/50 hover:text-obsidian'
                  }`}
                >
                  {item}
                  <span
                    className={`absolute inset-x-0 bottom-0 h-px bg-bronze transition-opacity ${
                      active ? 'opacity-100' : 'opacity-0'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4 shrink-0 text-[11px] tracking-[0.2em] uppercase">
            <button
              type="button"
              onClick={() => setViewMode('editorial')}
              className={`pb-1 border-b transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'editorial'
                  ? 'border-bronze text-obsidian'
                  : 'border-transparent text-obsidian/50 hover:text-obsidian'
              }`}
            >
              Editorial
            </button>
            <button
              type="button"
              onClick={() => setViewMode('index')}
              className={`pb-1 border-b transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'index'
                  ? 'border-bronze text-obsidian'
                  : 'border-transparent text-obsidian/50 hover:text-obsidian'
              }`}
            >
              Archive Index
            </button>
          </div>
        </div>

        {viewMode === 'editorial' ? (
          <div className="space-y-20">
            {filtered.map((project, idx) =>
              idx === 0 ? (
                <ProjectEditorialCard key={project.id} project={project} featured />
              ) : null,
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
              {filtered.slice(1).map((project) => (
                <ProjectEditorialCard
                  key={project.id}
                  project={project}
                  aspectClass="aspect-[16/10]"
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto border-t border-obsidian/15">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-obsidian/15 text-[11px] tracking-[0.2em] uppercase text-obsidian/55">
                  <th className="py-4 pr-6 font-medium">Project</th>
                  <th className="py-4 pr-6 font-medium">Category</th>
                  <th className="py-4 pr-6 font-medium">Format</th>
                  <th className="py-4 pr-6 font-medium">Runtime</th>
                  <th className="py-4 pr-6 font-medium">Year</th>
                  <th className="py-4 text-right font-medium">Open</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((project) => (
                  <tr
                    key={project.id}
                    className="border-b border-obsidian/12 hover:bg-ivory/70 transition-colors"
                  >
                    <td className="py-5 pr-6 font-serif text-2xl text-obsidian">
                      <Link
                        to={`/work/${project.slug}`}
                        className="hover:text-bronze-dark transition-colors"
                      >
                        {project.title}
                      </Link>
                    </td>
                    <td className="py-5 pr-6 text-xs tracking-[0.14em] uppercase text-bronze-dark">
                      {project.category}
                    </td>
                    <td className="py-5 pr-6 text-sm text-obsidian/70">{project.format}</td>
                    <td className="py-5 pr-6 text-sm text-obsidian/70 tabular-figures">
                      {project.runtime}
                    </td>
                    <td className="py-5 pr-6 text-sm text-obsidian/70 tabular-figures">
                      {project.year}
                    </td>
                    <td className="py-5 text-right">
                      <Link
                        to={`/work/${project.slug}`}
                        aria-label={`Open ${project.title}`}
                        className="inline-flex items-center justify-end text-obsidian hover:text-bronze-dark transition-colors"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
