import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { useEffect } from 'react';

interface DemoWalkthroughModalProps {
  open: boolean;
  onClose: () => void;
  onEnterApp: () => void;
}

const STEPS = [
  {
    number: '01',
    title: 'Log updates in seconds from any room',
    body: 'Caregivers select a resident, pick an activity category, attach a photo if helpful, and flag anything that needs clinical follow-up.',
  },
  {
    number: '02',
    title: 'Instant shift visibility for physicians & nurses',
    body: 'Every update flows into the unified resident timeline alongside vitals trends, helping incoming shifts spot changes before handoff.',
  },
  {
    number: '03',
    title: 'Clear summaries ready for family peace of mind',
    body: 'Keep care digests, mobility progress reports, and curated daily moments organized in one calm workspace.',
  },
];

export function DemoWalkthroughModal({
  open,
  onClose,
  onEnterApp,
}: DemoWalkthroughModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B241F]/65 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-label="How CareTrack works"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-2xl border border-[#E1E7E4] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#E1E7E4] flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[#102621]">
            How CareTrack connects your team
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg border border-[#E1E7E4] flex items-center justify-center text-[#4B605A] hover:bg-[#F5F7F6] cursor-pointer"
            aria-label="Close walkthrough"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {STEPS.map((step) => (
            <div key={step.number} className="flex gap-4">
              <span className="font-mono text-xs font-semibold text-[#1F7A63] pt-0.5 tabular-nums">
                {step.number}
              </span>
              <div>
                <h3 className="text-sm font-semibold text-[#102621]">
                  {step.title}
                </h3>
                <p className="text-sm text-[#4B605A] leading-relaxed mt-1">
                  {step.body}
                </p>
              </div>
            </div>
          ))}

          <div className="pt-4 border-t border-[#F0F4F2] flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#166534]">
              <CheckCircle2 className="w-4 h-4" />
              Sample data loaded locally
            </span>
            <button
              type="button"
              onClick={() => {
                onClose();
                onEnterApp();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1F7A63] text-white text-sm font-medium hover:bg-[#186350] transition-colors cursor-pointer"
            >
              Open Live Workspace
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
