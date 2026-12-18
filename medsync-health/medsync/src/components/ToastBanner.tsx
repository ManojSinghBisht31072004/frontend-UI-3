import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export function ToastBanner() {
  const { toast, dismissToast } = useApp();
  if (!toast) return null;

  const toneStyles =
    toast.tone === 'error'
      ? 'bg-red-50 border-red-200 text-red-900'
      : toast.tone === 'info'
        ? 'bg-sky-50 border-sky-200 text-navy-900'
        : 'bg-teal-50 border-teal-200 text-navy-900';

  const Icon =
    toast.tone === 'error' ? AlertCircle : toast.tone === 'info' ? Info : CheckCircle2;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 max-w-md animate-fade-in"
    >
      <div
        className={`flex items-start gap-3 rounded-xl border px-4 py-3 shadow-lg ${toneStyles}`}
      >
        <Icon className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
        <p className="text-sm font-medium leading-snug">{toast.title}</p>
        <button
          type="button"
          onClick={dismissToast}
          aria-label="Dismiss notification"
          className="ml-2 rounded-lg p-1 text-slate-500 hover:bg-white/60 hover:text-slate-900"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
