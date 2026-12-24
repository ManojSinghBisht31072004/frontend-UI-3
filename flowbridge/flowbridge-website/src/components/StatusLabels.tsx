import { CheckCircle2, Clock, AlertTriangle, XCircle, FileEdit, ArrowRightCircle } from 'lucide-react';
import type { PaymentStatus, SubmissionStatus } from '../types';
import { getPaymentStatusMeta, getSubmissionStatusMeta } from '../utils/formatters';

export function SubmissionStatusLabel({ status }: { status: SubmissionStatus }) {
  const meta = getSubmissionStatusMeta(status);
  const Icon =
    status === 'submitted'
      ? CheckCircle2
      : status === 'processing'
        ? Clock
        : status === 'requires_attention'
          ? AlertTriangle
          : status === 'failed'
            ? XCircle
            : status === 'ready_to_submit'
              ? ArrowRightCircle
              : FileEdit;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md border whitespace-nowrap shrink-0 ${meta.bgClass} ${meta.textClass} ${meta.borderClass}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {meta.label}
    </span>
  );
}

export function PaymentStatusLabel({ status }: { status: PaymentStatus }) {
  const meta = getPaymentStatusMeta(status);
  const Icon =
    status === 'successful'
      ? CheckCircle2
      : status === 'pending'
        ? Clock
        : status === 'failed'
          ? XCircle
          : FileEdit;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md border whitespace-nowrap shrink-0 ${meta.bgClass} ${meta.textClass} ${meta.borderClass}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {meta.label}
    </span>
  );
}
