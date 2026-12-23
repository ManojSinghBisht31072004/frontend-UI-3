import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ServiceItem } from '@/src/types';
import { ServiceIcon } from '@/src/components/ServiceIcon';
import { SKYFORGE_EASE } from '@/src/components/MotionPrimitives';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
}

export function ServiceModal({ service, onClose }: ServiceModalProps) {
  useEffect(() => {
    if (!service) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [service, onClose]);

  return (
    <AnimatePresence>
      {service && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B111E]/75 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.24, ease: SKYFORGE_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-7 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#397BFA]/10 text-[#397BFA]">
                  <ServiceIcon name={service.iconName} className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#697586]">
                    <span className="tabular-nums">{service.number}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{service.category}</span>
                  </p>
                  <h2
                    id="service-modal-title"
                    className="font-display text-xl font-bold text-[#101827] sm:text-2xl"
                  >
                    {service.title}
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close service details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#101827]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#475569] sm:text-[15px]">
              {service.fullDescription}
            </p>

            <div className="mt-6 border-t border-slate-200 pt-5">
              <h3 className="text-xs font-semibold text-[#101827]">Typical Scope Outline</h3>
              <ul className="mt-3 space-y-2.5">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#475569]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#397BFA]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-5 text-xs text-[#697586]">{service.engagementNote}</p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-full border border-slate-300 px-5 py-2.5 text-sm font-medium text-[#334155] transition-colors hover:bg-slate-50"
              >
                Close
              </button>
              <Link
                to={`/contact?service=${encodeURIComponent(service.title)}`}
                onClick={onClose}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#08142E] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D6FF2]"
              >
                <span>Enquire About This Service</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
