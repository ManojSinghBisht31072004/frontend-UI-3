import React from 'react';
import { AlertCircle, CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0"
    >
      {toasts.map((toast) => {
        const icon =
          toast.variant === 'success' ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
          ) : toast.variant === 'warning' ? (
            <AlertCircle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
          ) : toast.variant === 'error' ? (
            <XCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
          ) : (
            <Info className="h-4 w-4 text-[#315EFB] shrink-0 mt-0.5" />
          );

        return (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-start gap-3 rounded-md border border-[#E8EAF0] bg-white p-3 shadow-md"
          >
            {icon}
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-[#172033]">{toast.title}</p>
              {toast.description && (
                <p className="mt-0.5 text-xs text-[#64748B] leading-relaxed">{toast.description}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="rounded p-1 text-[#64748B] hover:bg-[#FAFAF8] hover:text-[#172033]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
