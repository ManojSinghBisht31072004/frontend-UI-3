import { CheckCircle2, Info, X } from 'lucide-react';
import { usePawcareStore } from '@/hooks/usePawcareStore';

export function Toast() {
  const { toast, dismissToast } = usePawcareStore();

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[60] flex max-w-sm items-center gap-3 rounded-xl border border-line bg-forest px-4 py-3 text-sm font-medium text-ivory shadow-lg"
    >
      {toast.tone === 'info' ? (
        <Info className="h-4 w-4 shrink-0 text-peach" />
      ) : (
        <CheckCircle2 className="h-4 w-4 shrink-0 text-sage" />
      )}
      <span className="flex-1">{toast.text}</span>
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="rounded-md p-1 text-ivory/70 transition-colors hover:text-ivory"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
