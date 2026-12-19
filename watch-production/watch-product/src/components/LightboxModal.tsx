import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SafeImage } from '@/components/SafeImage';

export interface LightboxSlide {
  src: string;
  alt: string;
  title?: string;
  caption?: string;
  meta?: string;
}

interface LightboxModalProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function LightboxModal({
  slides,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % slides.length);
      }
      if (event.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + slides.length) % slides.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, onClose, onNavigate, slides.length]);

  if (activeIndex === null || !slides[activeIndex]) return null;
  const current = slides[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title || current.alt}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-obsidian/96 p-5 md:p-10 text-ivory"
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-[11px] tracking-[0.22em] uppercase text-muted tabular-figures">
          Frame {activeIndex + 1} / {slides.length}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="inline-flex h-10 w-10 items-center justify-center text-ivory hover:text-bronze transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-bronze"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div
        className="relative my-6 flex flex-1 items-center justify-center min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {slides.length > 1 && (
          <button
            type="button"
            onClick={() =>
              onNavigate((activeIndex - 1 + slides.length) % slides.length)
            }
            aria-label="Previous frame"
            className="absolute left-0 md:left-4 z-10 inline-flex h-11 w-11 items-center justify-center bg-obsidian/70 border border-ivory/20 text-ivory hover:border-bronze hover:text-bronze transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <SafeImage
          src={current.src}
          alt={current.alt}
          className="max-h-[72vh] w-auto max-w-full object-contain"
        />

        {slides.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % slides.length)}
            aria-label="Next frame"
            className="absolute right-0 md:right-4 z-10 inline-flex h-11 w-11 items-center justify-center bg-obsidian/70 border border-ivory/20 text-ivory hover:border-bronze hover:text-bronze transition-colors"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      <div
        className="mx-auto max-w-3xl text-center space-y-1"
        onClick={(e) => e.stopPropagation()}
      >
        {current.title && (
          <p className="font-serif text-2xl text-ivory">{current.title}</p>
        )}
        {current.caption && (
          <p className="text-sm text-ivory/75">{current.caption}</p>
        )}
        {current.meta && (
          <p className="text-[11px] tracking-[0.18em] uppercase text-muted pt-1">
            {current.meta}
          </p>
        )}
      </div>
    </div>
  );
}
