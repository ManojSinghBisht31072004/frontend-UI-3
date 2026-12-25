import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { VitalPoint } from '../types/care';

interface VitalsChartProps {
  data: VitalPoint[];
  metric: 'heartRate' | 'mobility' | 'spO2';
  onMetricChange: (metric: 'heartRate' | 'mobility' | 'spO2') => void;
}

const METRIC_META = {
  heartRate: {
    label: 'Heart Rate',
    unit: 'bpm',
    color: '#1F7A63',
    domain: [58, 86] as [number, number],
  },
  mobility: {
    label: 'Mobility Score',
    unit: '%',
    color: '#10322B',
    domain: [60, 100] as [number, number],
  },
  spO2: {
    label: 'Oxygen (SpO2)',
    unit: '%',
    color: '#0F6B7A',
    domain: [92, 100] as [number, number],
  },
};

export function VitalsChart({ data, metric, onMetricChange }: VitalsChartProps) {
  const active = METRIC_META[metric];

  return (
    <div className="bg-white border border-[#E1E7E4] rounded-xl p-5 flex flex-col gap-5 h-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-[#102621]">
            Clinical Trend
          </h3>
          <p className="text-xs text-[#6C7F79] mt-0.5">
            {active.label} readings ({active.unit})
          </p>
        </div>
        <div
          className="inline-flex items-center p-1 bg-[#F2F5F3] rounded-lg self-start sm:self-auto"
          role="group"
          aria-label="Vital metric selector"
        >
          {(
            [
              { id: 'heartRate', label: 'Heart Rate' },
              { id: 'mobility', label: 'Mobility' },
              { id: 'spO2', label: 'SpO2' },
            ] as const
          ).map((item) => {
            const isSelected = metric === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onMetricChange(item.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-white text-[#10322B] shadow-xs'
                    : 'text-[#6C7F79] hover:text-[#102621]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-[240px] w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
            <defs>
              <linearGradient id={`vitalGrad-${metric}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={active.color} stopOpacity={0.18} />
                <stop offset="95%" stopColor={active.color} stopOpacity={0.01} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EAEFED" />
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6C7F79', fontSize: 12 }}
              dy={6}
            />
            <YAxis
              domain={active.domain}
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6C7F79', fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#FFFFFF',
                borderColor: '#DCE3DF',
                borderRadius: '10px',
                fontSize: '12px',
                boxShadow: '0 8px 24px rgba(16, 50, 43, 0.08)',
              }}
              labelStyle={{ color: '#102621', fontWeight: 600, marginBottom: '4px' }}
              formatter={(value: unknown) => [
                `${String(value)} ${active.unit}`,
                active.label,
              ]}
            />
            <Area
              type="monotone"
              dataKey={metric}
              stroke={active.color}
              strokeWidth={2.2}
              fill={`url(#vitalGrad-${metric})`}
              activeDot={{ r: 5, fill: active.color, stroke: '#FFFFFF', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
