import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ProjectItem } from '@/src/types';
import { SafeImage } from '@/src/components/SafeImage';
import { SKYFORGE_EASE } from '@/src/components/MotionPrimitives';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B111E]/75 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.24, ease: SKYFORGE_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#101827]">
              <SafeImage
                src={project.image}
                alt={project.imageAlt}
                darkFallback
                fallbackTitle={project.title}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#101827]/80 text-white backdrop-blur-sm transition-colors hover:bg-[#101827]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-7 sm:p-8">
              <p className="text-xs font-medium text-[#697586]">
                <span className="text-[#397BFA]">{project.label}</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>{project.category}</span>
              </p>

              <h2
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-bold text-[#101827]"
              >
                {project.title}
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-[15px]">
                {project.overview}
              </p>

              <div className="mt-6 border-t border-slate-200 pt-5">
                <h3 className="text-xs font-semibold text-[#101827]">Example Scope Items</h3>
                <ul className="mt-3 space-y-2.5">
                  {project.scope.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#475569]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#397BFA]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-5 text-xs text-[#697586]">{project.deliverableSummary}</p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 px-5 py-2.5 text-sm font-medium text-[#334155] transition-colors hover:bg-slate-50"
                >
                  Close
                </button>
                <Link
                  to={`/contact?service=${encodeURIComponent(project.category)}`}
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#08142E] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D6FF2]"
                >
                  <span>Discuss a Similar Project</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
