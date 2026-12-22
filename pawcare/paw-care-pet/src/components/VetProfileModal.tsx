import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, CheckCircle2, Globe, X } from 'lucide-react';
import type { Veterinarian } from '@/types';
import { ImageFrame } from '@/components/ImageFrame';

interface VetProfileModalProps {
  vet: Veterinarian | null;
  onClose: () => void;
}

export function VetProfileModal({ vet, onClose }: VetProfileModalProps) {
  useEffect(() => {
    if (!vet) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [vet, onClose]);

  if (!vet) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-forest/45 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vet-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[1.5rem] border border-line bg-ivory shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close veterinarian profile"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-forest transition-colors hover:bg-sage-soft"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid md:grid-cols-5">
          <div className="md:col-span-2">
            <ImageFrame
              src={vet.image}
              alt={vet.name}
              className="aspect-[4/3] w-full md:aspect-auto md:h-full"
            />
          </div>

          <div className="p-6 sm:p-8 md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-sage-deep">
              {vet.role}
            </p>
            <h2
              id="vet-modal-title"
              className="mt-1 font-display text-2xl font-semibold text-forest sm:text-3xl"
            >
              {vet.name}
            </h2>
            <p className="mt-1 text-sm font-medium text-charcoal/80">{vet.specialty}</p>

            <p className="mt-4 text-sm leading-relaxed text-muted">{vet.fullBio}</p>

            <div className="mt-6 space-y-4 border-t border-line pt-5">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
                  Qualifications (Placeholder)
                </h3>
                <ul className="mt-2 space-y-1.5 text-sm text-muted">
                  {vet.qualifications.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage-deep" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
                  Services Offered
                </h3>
                <p className="mt-1.5 text-sm text-charcoal/85">
                  {vet.servicesOffered.join(' · ')}
                </p>
              </div>

              <div className="grid gap-3 pt-1 sm:grid-cols-2">
                <div className="flex items-center gap-2 text-sm text-muted">
                  <Calendar className="h-4 w-4 shrink-0 text-sage-deep" />
                  <span>{vet.availability}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted">
                  <Globe className="h-4 w-4 shrink-0 text-sage-deep" />
                  <span>{vet.languages.join(', ')}</span>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                to={`/book?vet=${encodeURIComponent(vet.id)}`}
                onClick={onClose}
                className="inline-flex flex-1 items-center justify-center rounded-xl bg-forest px-5 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-forest-hover whitespace-nowrap"
              >
                Request Appointment with {vet.name.split(' ')[0]} {vet.name.split(' ')[1]}
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-xl border border-line bg-white px-5 py-3 text-sm font-semibold text-forest transition-colors hover:bg-sage-soft/50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
