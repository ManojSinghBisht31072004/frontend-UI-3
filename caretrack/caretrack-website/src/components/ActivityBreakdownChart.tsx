import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

interface BreakdownPoint {
  name: string;
  completed: number;
  attention: number;
}

interface ActivityBreakdownChartProps {
  data: BreakdownPoint[];
}

export function ActivityBreakdownChart({ data }: ActivityBreakdownChartProps) {
  return (
    <div className="bg-white border border-[#E1E7E4] rounded-xl p-5 flex flex-col gap-5 h-full">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-base font-semibold text-[#102621]">
            Care Completion
          </h3>
          <p className="text-xs text-[#6C7F79] mt-0.5">
            Completed vs flagged updates by category
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs text-[#6C7F79] shrink-0">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-[#1F7A63]" />
            Done
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-[#D9822B]" />
            Flagged
          </span>
        </div>
      </div>

      <div className="h-[240px] w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 6, left: -18, bottom: 0 }} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EAEFED" />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6C7F79', fontSize: 12 }}
              dy={6}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6C7F79', fontSize: 12 }}
            />
            <Tooltip
              cursor={{ fill: '#F3F6F4' }}
              contentStyle={{
                backgroundColor: '#FFFFFF',
                borderColor: '#DCE3DF',
                borderRadius: '10px',
                fontSize: '12px',
                boxShadow: '0 8px 24px rgba(16, 50, 43, 0.08)',
              }}
            />
            <Bar dataKey="completed" name="Completed" fill="#1F7A63" radius={[4, 4, 0, 0]} maxBarSize={26} />
            <Bar dataKey="attention" name="Attention" fill="#D9822B" radius={[4, 4, 0, 0]} maxBarSize={26} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
