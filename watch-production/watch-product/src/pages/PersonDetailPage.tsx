import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { getPersonBySlug } from '@/data/people';
import { projects } from '@/data/projects';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { SafeImage } from '@/components/SafeImage';

export function PersonDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const person = slug ? getPersonBySlug(slug) : undefined;

  useDocumentTitle(
    person
      ? `${person.name} — 4th Watch Productions`
      : 'Profile Not Found — 4th Watch Productions',
  );

  if (!person) {
    return (
      <div className="bg-ivory text-obsidian pt-36 pb-28 px-6 text-center space-y-6">
        <h1 className="font-serif text-5xl font-normal">Profile not found.</h1>
        <Link
          to="/people"
          className="inline-flex items-center gap-2 border-b border-obsidian pb-1 text-[11px] font-medium tracking-[0.22em] uppercase"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Return to People
        </Link>
      </div>
    );
  }

  const associatedProjects = projects.filter((p) =>
    person.selectedProjectSlugs.includes(p.slug),
  );

  return (
    <div className="bg-ivory text-obsidian pt-28 md:pt-36 pb-24">
      <div className="mx-auto max-w-editorial px-6 md:px-12 lg:px-16">
        <Link
          to="/people"
          className="mb-10 inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] uppercase text-obsidian/65 hover:text-bronze-dark transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> All People &amp; Collaborators
        </Link>

        {/* Editorial magazine spread monograph layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch bg-paper border border-obsidian/10 p-6 sm:p-10 lg:p-14">
          <div className="lg:col-span-5 overflow-hidden bg-obsidian">
            <SafeImage
              src={person.portrait}
              alt={person.portraitAlt}
              loading="eager"
              className="h-full w-full min-h-[380px] aspect-[4/5] object-cover object-top"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between space-y-12 py-2">
            <div className="space-y-6">
              <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-bronze-dark">
                {person.role} <span aria-hidden="true">·</span> {person.location}
              </p>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal leading-[0.98] tracking-[-0.02em] text-obsidian">
                {person.name}
              </h1>
              <p className="text-xs tracking-[0.18em] uppercase text-obsidian/55">
                {person.title}
              </p>
              <div className="pt-4 space-y-5 border-t border-obsidian/15">
                {person.biography.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base leading-[1.78] text-obsidian/80 max-w-2xl"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {associatedProjects.length > 0 && (
              <div className="space-y-4 border-t border-obsidian/15 pt-8">
                <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-obsidian/55">
                  Associated Sample Projects
                </p>
                <ul className="divide-y divide-obsidian/12">
                  {associatedProjects.map((project) => (
                    <li key={project.id}>
                      <Link
                        to={`/work/${project.slug}`}
                        className="group flex items-baseline justify-between gap-4 py-3.5 text-obsidian hover:text-bronze-dark transition-colors"
                      >
                        <span className="font-serif text-2xl">{project.title}</span>
                        <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-obsidian/55 group-hover:text-bronze-dark tabular-figures">
                          {project.category} · {project.year}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
