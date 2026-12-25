interface KpiCardProps {
  label: string;
  value: string;
  unit?: string;
  statusText: string;
  statusTone?: 'normal' | 'attention' | 'info';
  subtext: string;
}

export function KpiCard({
  label,
  value,
  unit,
  statusText,
  statusTone = 'normal',
  subtext,
}: KpiCardProps) {
  const toneClass =
    statusTone === 'attention'
      ? 'text-[#9A4B08]'
      : statusTone === 'info'
        ? 'text-[#0F5D6B]'
        : 'text-[#166534]';

  return (
    <div className="bg-white border border-[#E1E7E4] rounded-xl p-5 flex flex-col justify-between gap-3 transition-colors hover:border-[#CDD6D1]">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-xs font-medium text-[#6C7F79] whitespace-nowrap">
          {label}
        </span>
        <span className={`text-xs font-medium whitespace-nowrap ${toneClass}`}>
          {statusText}
        </span>
      </div>
      <div className="flex items-baseline gap-1.5">
        <span className="font-mono text-2xl sm:text-[28px] font-semibold tracking-tight text-[#102621] tabular-nums">
          {value}
        </span>
        {unit ? (
          <span className="text-xs font-medium text-[#6C7F79]">{unit}</span>
        ) : null}
      </div>
      <p className="text-xs text-[#6C7F79] truncate">{subtext}</p>
    </div>
  );
}
