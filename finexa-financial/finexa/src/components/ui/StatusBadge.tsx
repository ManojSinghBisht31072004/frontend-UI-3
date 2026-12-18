import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  RefreshCw,
  RotateCcw,
  XCircle,
} from 'lucide-react';

export type BadgeTone = 'success' | 'info' | 'warning' | 'danger' | 'neutral';

interface StatusBadgeProps {
  label: string;
  tone?: BadgeTone;
}

const TONE_MAP: Record<BadgeTone, string> = {
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  info: 'bg-sky-50 text-sky-700 border-sky-200',
  warning: 'bg-amber-50 text-amber-800 border-amber-200',
  danger: 'bg-red-50 text-red-700 border-red-200',
  neutral: 'bg-slate-100 text-slate-700 border-slate-200',
};

function getToneIcon(tone: BadgeTone) {
  switch (tone) {
    case 'success':
      return <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case 'info':
      return <RefreshCw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case 'warning':
      return <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case 'danger':
      return <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    default:
      return <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
  }
}

export function getTransactionTone(status: string): BadgeTone {
  switch (status) {
    case 'Completed':
    case 'Active':
    case 'Connected':
    case 'Success':
      return 'success';
    case 'Processing':
      return 'info';
    case 'Pending':
    case 'Under Review':
    case 'Degraded':
    case 'Warning':
      return 'warning';
    case 'Failed':
    case 'Suspended':
    case 'Disconnected':
    case 'Restricted':
      return 'danger';
    case 'Reversed':
      return 'neutral';
    default:
      return 'neutral';
  }
}

export function StatusBadge({ label, tone }: StatusBadgeProps) {
  const resolvedTone = tone ?? getTransactionTone(label);
  const icon =
    label === 'Reversed' ? (
      <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    ) : (
      getToneIcon(resolvedTone)
    );

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2 py-0.5 text-xs font-medium ${TONE_MAP[resolvedTone]}`}
    >
      {icon}
      <span>{label}</span>
    </span>
  );
}
