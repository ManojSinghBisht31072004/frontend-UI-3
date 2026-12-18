import React from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  MinusCircle,
  Truck,
  XCircle,
} from 'lucide-react';

interface StatusBadgeProps {
  status: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const normalized = status.toLowerCase();

  if (
    normalized === 'delivered' ||
    normalized === 'approved' ||
    normalized === 'validated' ||
    normalized === 'active' ||
    normalized === 'success' ||
    normalized === 'connected (demo)'
  ) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 border border-emerald-200 whitespace-nowrap">
        <CheckCircle2 className="h-3 w-3 text-emerald-600 shrink-0" />
        <span>{status}</span>
      </span>
    );
  }

  if (normalized === 'in transit') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-medium text-sky-700 border border-sky-200 whitespace-nowrap">
        <Truck className="h-3 w-3 text-sky-600 shrink-0" />
        <span>{status}</span>
      </span>
    );
  }

  if (
    normalized === 'needs review' ||
    normalized === 'pending' ||
    normalized === 'customs hold' ||
    normalized === 'configuration required'
  ) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-800 border border-amber-200 whitespace-nowrap">
        <Clock className="h-3 w-3 text-amber-600 shrink-0" />
        <span>{status}</span>
      </span>
    );
  }

  if (
    normalized === 'delayed' ||
    normalized === 'exception' ||
    normalized === 'rejected' ||
    normalized === 'failed'
  ) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-2.5 py-0.5 text-[11px] font-medium text-rose-700 border border-rose-200 whitespace-nowrap">
        {normalized === 'rejected' || normalized === 'failed' ? (
          <XCircle className="h-3 w-3 text-rose-600 shrink-0" />
        ) : (
          <AlertCircle className="h-3 w-3 text-rose-600 shrink-0" />
        )}
        <span>{status}</span>
      </span>
    );
  }

  if (normalized === 'not connected') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-2.5 py-0.5 text-[11px] font-medium text-violet-700 border border-violet-200 whitespace-nowrap">
        <MinusCircle className="h-3 w-3 text-violet-500 shrink-0" />
        <span>{status}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-700 border border-slate-200 whitespace-nowrap">
      <MinusCircle className="h-3 w-3 text-slate-500 shrink-0" />
      <span>{status}</span>
    </span>
  );
};
