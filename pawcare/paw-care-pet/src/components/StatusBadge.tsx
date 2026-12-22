import type { AppointmentStatus } from '@/types';

interface StatusBadgeProps {
  status: AppointmentStatus;
}

const STYLE_MAP: Record<AppointmentStatus, string> = {
  Pending: 'bg-amber-50 text-amber-800 border-amber-200/80',
  Confirmed: 'bg-sage-soft text-forest border-sage/60',
  Completed: 'bg-slate-100 text-slate-700 border-slate-200',
  Rejected: 'bg-red-50 text-red-700 border-red-200/80',
  Cancelled: 'bg-stone-100 text-stone-600 border-stone-200',
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap ${STYLE_MAP[status]}`}
    >
      {status}
    </span>
  );
}
