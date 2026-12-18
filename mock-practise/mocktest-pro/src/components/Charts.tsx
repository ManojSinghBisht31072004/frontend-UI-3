import React from 'react';

interface TrendPoint {
  label: string;
  value: number;
}

export const PerformanceAreaChart: React.FC<{
  data: TrendPoint[];
  height?: number;
  strokeColor?: string;
}> = ({ data, height = 210, strokeColor = '#4F46E5' }) => {
  const width = 640;
  const padLeft = 36;
  const padRight = 18;
  const padTop = 16;
  const padBottom = 30;
  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;

  const points =
    data.length > 0
      ? data
      : [
          { label: 'No Data', value: 0 },
        ];

  const coords = points.map((pt, idx) => {
    const x =
      points.length === 1
        ? padLeft + chartW / 2
        : padLeft + (idx / (points.length - 1)) * chartW;
    const clamped = Math.max(0, Math.min(100, pt.value));
    const y = padTop + chartH - (clamped / 100) * chartH;
    return { ...pt, x, y };
  });

  const linePath = coords
    .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(' ');

  const areaPath =
    coords.length > 1
      ? `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${(padTop + chartH).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padTop + chartH).toFixed(1)} Z`
      : '';

  const yTicks = [0, 25, 50, 75, 100];

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto min-w-[420px]"
        role="img"
        aria-label="Score performance trend chart"
      >
        <defs>
          <linearGradient id="mtpAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={strokeColor} stopOpacity="0.16" />
            <stop offset="100%" stopColor={strokeColor} stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {yTicks.map((tick) => {
          const y = padTop + chartH - (tick / 100) * chartH;
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke="#E5E7EB"
                strokeDasharray="3 3"
              />
              <text
                x={padLeft - 8}
                y={y + 4}
                textAnchor="end"
                fontSize="11"
                fill="#64748B"
                className="font-mono"
              >
                {tick}%
              </text>
            </g>
          );
        })}

        {areaPath && <path d={areaPath} fill="url(#mtpAreaGrad)" />}
        {coords.length > 1 && (
          <path
            d={linePath}
            fill="none"
            stroke={strokeColor}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {coords.map((pt, idx) => (
          <g key={`${pt.label}-${idx}`}>
            <circle
              cx={pt.x}
              cy={pt.y}
              r="4"
              fill="#FFFFFF"
              stroke={strokeColor}
              strokeWidth="2.5"
            />
            <text
              x={pt.x}
              y={height - 8}
              textAnchor="middle"
              fontSize="11"
              fill="#64748B"
            >
              {pt.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};

export const SubjectBarChart: React.FC<{
  items: { label: string; value: number; color?: string; meta?: string }[];
}> = ({ items }) => {
  if (items.length === 0) {
    return (
      <div className="py-8 text-center text-sm text-slate-500">
        No subject data recorded yet.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((item) => {
        const clamped = Math.max(0, Math.min(100, item.value));
        return (
          <div key={item.label} className="space-y-1.5">
            <div className="flex items-center justify-between gap-4 text-sm">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-medium text-[#172033] truncate">{item.label}</span>
                {item.meta && (
                  <span className="text-xs text-slate-500 whitespace-nowrap">
                    · {item.meta}
                  </span>
                )}
              </div>
              <span className="font-mono text-xs font-semibold text-[#172033] tabular-nums shrink-0">
                {clamped}%
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${clamped}%`,
                  backgroundColor: item.color ?? '#4F46E5',
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const AccuracyDonutChart: React.FC<{
  percentage: number;
  label: string;
  size?: number;
}> = ({ percentage, label, size = 128 }) => {
  const strokeWidth = 11;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, percentage));
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#E5E7EB"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={clamped >= 70 ? '#16A34A' : clamped >= 50 ? '#4F46E5' : '#D97706'}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-display text-2xl font-bold text-[#172033] tabular-nums">
          {clamped}%
        </span>
        <span className="text-[11px] text-slate-500">{label}</span>
      </div>
    </div>
  );
};
