import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Play } from 'lucide-react';
import { getProjectBySlug, getRelatedProjects } from '@/data/projects';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { SafeImage } from '@/components/SafeImage';
import { VideoModal } from '@/components/VideoModal';
import { LightboxModal, type LightboxSlide } from '@/components/LightboxModal';
import { ProjectEditorialCard } from '@/components/ProjectEditorialCard';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const [videoOpen, setVideoOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useDocumentTitle(
    project
      ? `${project.title} — 4th Watch Productions`
      : 'Project Not Found — 4th Watch Productions',
  );

  if (!project) {
    return (
      <div className="bg-paper text-obsidian pt-36 pb-28 px-6 text-center space-y-6">
        <p className="text-[11px] tracking-[0.24em] uppercase text-bronze-dark">
          Archive Lookup
        </p>
        <h1 className="font-serif text-5xl font-normal">Project not found.</h1>
        <p className="text-sm text-obsidian/65 max-w-md mx-auto">
          The requested production record could not be located in the current sample archive.
        </p>
        <Link
          to="/work"
          className="inline-flex items-center gap-2 border-b border-obsidian pb-1 text-[11px] font-medium tracking-[0.22em] uppercase"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Return to Work
        </Link>
      </div>
    );
  }

  const related = getRelatedProjects(project);
  const gallerySlides: LightboxSlide[] = project.gallery.map((frame) => ({
    src: frame.src,
    alt: frame.alt,
    title: project.title,
    caption: frame.caption,
    meta: `${project.category} · ${project.year}`,
  }));

  return (
    <div>
      {/* Cinematic Project Hero */}
      <section className="relative min-h-[78vh] w-full overflow-hidden bg-obsidian text-ivory flex items-end">
        <SafeImage
          src={project.heroImage}
          alt={project.heroAlt}
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="film-scrim-hero absolute inset-0" aria-hidden="true" />
        <div className="film-scrim-bottom absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 mx-auto w-full max-w-editorial px-6 pb-14 pt-32 md:px-12 md:pb-20 lg:px-16">
          <Link
            to="/work"
            className="mb-8 inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] uppercase text-ivory/80 hover:text-bronze transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Back to Selected Work
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div className="max-w-3xl space-y-4">
              <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-bronze tabular-figures">
                {project.category} <span aria-hidden="true">·</span> {project.year}{' '}
                <span aria-hidden="true">·</span> {project.runtime}
              </p>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal leading-[0.98] text-ivory">
                {project.title}
              </h1>
              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-ivory/80">
                {project.introduction}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              className="inline-flex items-center gap-3 self-start lg:self-end bg-ivory px-7 py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase text-obsidian hover:bg-bronze hover:text-ivory transition-colors whitespace-nowrap shrink-0"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" /> Watch Showreel
            </button>
          </div>
        </div>
      </section>

      {/* Editorial Narrative & Metadata */}
      <section className="bg-ivory text-obsidian">
        <div className="mx-auto max-w-editorial px-6 py-20 md:px-12 md:py-28 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-bronze-dark">
                Project Overview
              </p>
              {project.description.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base sm:text-lg leading-[1.75] text-obsidian/80"
                >
                  {paragraph}
                </p>
              ))}
              {project.isPlaceholderContent && (
                <p className="pt-4 text-xs text-obsidian/55 border-t border-obsidian/12">
                  Placeholder template entry. All project details, stills, credits, and video links map directly to editable WordPress fields.
                </p>
              )}
            </div>

            <div className="lg:col-span-5 space-y-8">
              <div className="border-t border-obsidian/15 pt-5">
                <p className="text-[11px] tracking-[0.22em] uppercase text-obsidian/55">
                  Technical Format
                </p>
                <p className="mt-2 font-serif text-2xl text-obsidian">{project.format}</p>
              </div>
              <div className="border-t border-obsidian/15 pt-5">
                <p className="text-[11px] tracking-[0.22em] uppercase text-obsidian/55">
                  Credits &amp; Collaborators
                </p>
                <dl className="mt-4 divide-y divide-obsidian/12">
                  {project.credits.map((credit) => (
                    <div
                      key={`${credit.role}-${credit.name}`}
                      className="flex items-baseline justify-between gap-4 py-3 text-sm"
                    >
                      <dt className="text-obsidian/60">{credit.role}</dt>
                      <dd className="text-right text-obsidian font-medium">
                        {credit.personSlug ? (
                          <Link
                            to={`/people/${credit.personSlug}`}
                            className="underline decoration-bronze/60 underline-offset-4 hover:text-bronze-dark transition-colors"
                          >
                            {credit.name}
                          </Link>
                        ) : (
                          credit.name
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Varied Production Gallery */}
      <section className="bg-paper text-obsidian">
        <div className="mx-auto max-w-editorial px-6 py-20 md:px-12 md:py-28 lg:px-16 space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-obsidian/15 pb-6">
            <div>
              <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-bronze-dark">
                Production Stills
              </p>
              <h2 className="mt-2 font-serif text-4xl font-normal">Gallery</h2>
            </div>
            <p className="text-xs text-obsidian/55">
              Select any still for full-screen view.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {project.gallery.map((frame, index) => {
              const span =
                frame.aspect === 'wide'
                  ? 'md:col-span-12'
                  : frame.aspect === 'portrait'
                    ? 'md:col-span-5'
                    : 'md:col-span-7';
              const ratio =
                frame.aspect === 'wide'
                  ? 'aspect-[16/9]'
                  : frame.aspect === 'portrait'
                    ? 'aspect-[4/5]'
                    : 'aspect-[4/3]';
              return (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className={`group text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-bronze ${span}`}
                >
                  <div className={`overflow-hidden bg-obsidian ${ratio}`}>
                    <SafeImage
                      src={frame.src}
                      alt={frame.alt}
                      className="h-full w-full object-cover transition-transform duration-700 ease-cinema group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-3 text-xs text-obsidian/60">{frame.caption}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {related.length > 0 && (
        <section className="bg-obsidian text-ivory">
          <div className="mx-auto max-w-editorial px-6 py-20 md:px-12 md:py-24 lg:px-16 space-y-12">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ivory/15 pb-6">
              <div>
                <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-bronze">
                  Continue Exploring
                </p>
                <h2 className="mt-2 font-serif text-4xl font-normal">
                  Related Projects
                </h2>
              </div>
              <Link
                to="/work"
                className="text-[11px] font-medium tracking-[0.22em] uppercase text-ivory/80 hover:text-bronze transition-colors"
              >
                All Work <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {related.map((item) => (
                <ProjectEditorialCard key={item.id} project={item} tone="dark" />
              ))}
            </div>
          </div>
        </section>
      )}

      <VideoModal
        isOpen={videoOpen}
        onClose={() => setVideoOpen(false)}
        title={project.title}
        initialUrl={project.videoUrl}
        videoNote={project.videoNote}
      />

      <LightboxModal
        slides={gallerySlides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}
