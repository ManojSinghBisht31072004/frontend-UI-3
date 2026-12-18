import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface KpiCardProps {
  label: string;
  value: string | number;
  detail: string;
  icon: LucideIcon;
  tone?: 'indigo' | 'blue' | 'green' | 'slate';
}

const toneClasses: Record<NonNullable<KpiCardProps['tone']>, string> = {
  indigo: 'bg-indigo-50 text-[#4F46E5]',
  blue: 'bg-blue-50 text-[#3B82F6]',
  green: 'bg-emerald-50 text-[#16A34A]',
  slate: 'bg-slate-100 text-slate-700',
};

export const KpiCard: React.FC<KpiCardProps> = ({
  label,
  value,
  detail,
  icon: Icon,
  tone = 'indigo',
}) => {
  return (
    <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-500 truncate">{label}</p>
          <p className="mt-2 font-display text-2xl font-bold tracking-tight text-[#172033] tabular-nums">
            {value}
          </p>
        </div>
        <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${toneClasses[tone]}`}>
          <Icon className="h-4 w-4" />
        </div>
      </div>
      <p className="mt-2.5 text-xs text-slate-500 truncate">{detail}</p>
    </div>
  );
};
