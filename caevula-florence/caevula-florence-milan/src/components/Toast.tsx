import { X } from 'lucide-react';
import { useStore } from '@/src/context/StoreContext';

export function Toast() {
  const { toastMessage, dismissToast } = useStore();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 lg:bottom-6 right-4 lg:right-6 z-50 max-w-sm bg-[#202020] text-[#F7F5F0] px-5 py-3.5 border border-[#3A3835] flex items-center justify-between gap-4 transition-opacity duration-200"
    >
      <span className="text-xs tracking-[0.04em] leading-relaxed">{toastMessage}</span>
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="text-[#A99B8A] hover:text-[#F7F5F0] p-1 cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
