import { useState } from 'react';
import { VolumeSeriesPoint } from '@/types/finance';
import { formatCompactCurrency, formatCurrency, formatNumber } from '@/utils/formatters';

interface SparklineProps {
  points: number[];
  stroke: string;
  fill: string;
}

export function KpiSparkline({ points, stroke, fill }: SparklineProps) {
  const width = 96;
  const height = 34;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = Math.max(1, max - min);

  const coords = points.map((val, idx) => {
    const x = (idx / Math.max(1, points.length - 1)) * width;
    const y = height - 4 - ((val - min) / range) * (height - 8);
    return { x, y };
  });

  const linePath = coords
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');
  const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-9 w-24 shrink-0" aria-hidden="true">
      <path d={areaPath} fill={fill} opacity="0.18" />
      <path d={linePath} fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

interface VolumeChartProps {
  data: VolumeSeriesPoint[];
  metric: 'volume' | 'count';
}

export function TransactionVolumeChart({ data, metric }: VolumeChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number>(data.length - 2);
  const width = 640;
  const height = 220;
  const padLeft = 52;
  const padRight = 18;
  const padTop = 18;
  const padBottom = 32;

  const values = data.map((d) => (metric === 'volume' ? d.volume : d.count));
  const maxVal = Math.max(...values) * 1.12;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const points = data.map((d, idx) => {
    const x = padLeft + (idx / Math.max(1, data.length - 1)) * plotW;
    const val = metric === 'volume' ? d.volume : d.count;
    const y = padTop + plotH - (val / Math.max(1, maxVal)) * plotH;
    return { x, y, val, d };
  });

  const linePath = points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(
    padTop + plotH
  ).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`;

  const gridTicks = [0, 0.25, 0.5, 0.75, 1];
  const activePoint = points[Math.min(hoveredIdx, points.length - 1)];

  return (
    <div className="relative w-full">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full overflow-visible">
        <defs>
          <linearGradient id="finexaVolumeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6338F6" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#6338F6" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {gridTicks.map((ratio) => {
          const y = padTop + plotH - ratio * plotH;
          const labelVal = maxVal * ratio;
          return (
            <g key={ratio}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke="#E2E8F0"
                strokeDasharray="3 3"
              />
              <text
                x={padLeft - 8}
                y={y + 4}
                textAnchor="end"
                className="fill-slate-400 font-mono text-[10px]"
              >
                {metric === 'volume' ? formatCompactCurrency(labelVal) : formatNumber(Math.round(labelVal))}
              </text>
            </g>
          );
        })}

        <path d={areaPath} fill="url(#finexaVolumeGrad)" />
        <path
          d={linePath}
          fill="none"
          stroke="#6338F6"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {activePoint && (
          <g>
            <line
              x1={activePoint.x}
              y1={padTop}
              x2={activePoint.x}
              y2={padTop + plotH}
              stroke="#94A3B8"
              strokeDasharray="3 3"
            />
            <circle
              cx={activePoint.x}
              cy={activePoint.y}
              r="5"
              fill="#6338F6"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
          </g>
        )}

        {points.map((pt, idx) => (
          <g key={pt.d.label}>
            <rect
              x={pt.x - plotW / (points.length * 2)}
              y={padTop}
              width={plotW / points.length}
              height={plotH}
              fill="transparent"
              className="cursor-pointer"
              onMouseEnter={() => setHoveredIdx(idx)}
              onClick={() => setHoveredIdx(idx)}
            />
            {(points.length <= 8 || idx % 2 === 0 || idx === points.length - 1) && (
              <text
                x={pt.x}
                y={height - 8}
                textAnchor="middle"
                className="fill-slate-400 text-[10px]"
              >
                {pt.d.label}
              </text>
            )}
          </g>
        ))}
      </svg>

      {activePoint && (
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs">
          <span className="font-medium text-slate-700">{activePoint.d.label}</span>
          <div className="flex items-center gap-4 font-mono tabular-nums">
            <span className="text-slate-900">
              Total: {metric === 'volume' ? formatCurrency(activePoint.d.volume, 'USD', 0) : `${formatNumber(activePoint.d.count)} tx`}
            </span>
            <span className="text-emerald-700">
              In: {formatCompactCurrency(activePoint.d.incoming)}
            </span>
            <span className="text-slate-600">
              Out: {formatCompactCurrency(activePoint.d.outgoing)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

interface PaymentDonutProps {
  items: { label: string; pct: number; color: string }[];
  totalCount: number;
}

export function PaymentMixDonut({ items, totalCount }: PaymentDonutProps) {
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row">
      <div className="relative h-36 w-36 shrink-0">
        <svg viewBox="0 0 130 130" className="h-full w-full -rotate-90">
          <circle cx="65" cy="65" r={radius} fill="none" stroke="#F1F5F9" strokeWidth="16" />
          {items.map((item) => {
            const dash = (item.pct / 100) * circumference;
            const currentOffset = offset;
            offset += dash;
            return (
              <circle
                key={item.label}
                cx="65"
                cy="65"
                r={radius}
                fill="none"
                stroke={item.color}
                strokeWidth="16"
                strokeDasharray={`${dash} ${circumference}`}
                strokeDashoffset={-currentOffset}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-display text-lg font-bold tabular-nums text-slate-900">
            {formatNumber(totalCount)}
          </span>
          <span className="text-[11px] text-slate-500">Transactions</span>
        </div>
      </div>

      <div className="w-full space-y-2.5">
        {items.map((item) => (
          <div key={item.label} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-slate-700">
              <span
                className="h-2.5 w-2.5 rounded-sm shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span>{item.label}</span>
            </div>
            <span className="font-mono font-semibold tabular-nums text-slate-900">
              {item.pct}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
