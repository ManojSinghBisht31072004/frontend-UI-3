import { CheckCircle2 } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export function ToastNotification() {
  const { toastMessage } = useAppContext();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-20 right-4 z-50 flex items-center gap-2.5 rounded-md border border-[#EBC8B1] bg-white px-4 py-2.5 text-sm font-medium text-[#1F1A17] shadow-md"
    >
      <CheckCircle2 className="h-4 w-4 text-[#C4683F] shrink-0" aria-hidden="true" />
      <span>{toastMessage}</span>
    </div>
  );
}
