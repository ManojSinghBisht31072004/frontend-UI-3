import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { LegalDocType } from '@/src/types';
import { SKYFORGE_EASE } from '@/src/components/MotionPrimitives';

interface LegalModalProps {
  doc: LegalDocType | null;
  onClose: () => void;
}

export function LegalModal({ doc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!doc) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [doc, onClose]);

  const isPrivacy = doc === 'privacy';

  return (
    <AnimatePresence>
      {doc && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B111E]/75 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: SKYFORGE_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-7 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#697586]">Placeholder Document</p>
                <h2
                  id="legal-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-[#101827]"
                >
                  {isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close legal notice"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#101827]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#475569]">
              {isPrivacy ? (
                <>
                  <p>
                    This placeholder Privacy Policy is provided for layout demonstration purposes.
                    Replace this copy with legal text approved for SKYFORGE prior to production
                    launch.
                  </p>
                  <p>
                    In this frontend prototype, enquiry and technical support forms run entirely in
                    your browser. No personal information is transmitted to external servers or
                    stored in a remote database.
                  </p>
                  <p>
                    When connecting live email or CRM services, document what data is collected, how
                    it is secured, retention periods, and how visitors may request updates or
                    deletion.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    These placeholder Terms and Conditions are included to complete the website
                    structure and navigation. Substitute counsel-reviewed terms before publishing
                    the live site.
                  </p>
                  <p>
                    All service descriptions, sample project cards, and contact placeholders shown
                    in this concept website represent demonstration content only and do not
                    constitute binding offers or verified client claims.
                  </p>
                  <p>
                    Add governing jurisdiction, intellectual property notices, acceptable use
                    guidelines, and liability terms appropriate to your operating entity.
                  </p>
                </>
              )}
            </div>

            <div className="mt-7 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-lg bg-[#101827] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1E293B]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
