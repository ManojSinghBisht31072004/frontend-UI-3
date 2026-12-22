import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowRight } from 'lucide-react';
import { usePawcareStore } from '@/hooks/usePawcareStore';
import { formatDateLabel, formatRelativeTime } from '@/utils/format';
import { StatusBadge } from '@/components/StatusBadge';

interface AdminOverviewProps {
  activeTab: string;
  onJumpToAppointments: (tab?: string) => void;
}

const CHART_COLORS: Record<string, string> = {
  Pending: '#D99B82',
  Confirmed: '#253B32',
  Completed: '#7E9674',
  Cancelled: '#A6A29A',
  Rejected: '#C2665A',
};

export function AdminOverview({ activeTab, onJumpToAppointments }: AdminOverviewProps) {
  const { appointments, services, vets } = usePawcareStore();

  const total = appointments.length;
  const pending = appointments.filter((a) => a.status === 'Pending').length;
  const confirmed = appointments.filter((a) => a.status === 'Confirmed').length;
  const completed = appointments.filter((a) => a.status === 'Completed').length;

  const statusData = ['Pending', 'Confirmed', 'Completed', 'Cancelled', 'Rejected'].map(
    (status) => ({
      name: status,
      count: appointments.filter((a) => a.status === status).length,
    }),
  );

  const serviceBreakdown = services.map((srv) => ({
    name: srv.title.replace('Veterinary ', 'Vet ').replace(' Services', ''),
    count: appointments.filter((a) => a.serviceId === srv.id || a.serviceName === srv.title)
      .length,
  }));

  if (activeTab === 'activity') {
    const sorted = [...appointments].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );

    return (
      <div className="rounded-[1.25rem] border border-line bg-white">
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <h2 className="font-display text-lg font-semibold text-forest">
            Recent Appointment Activity
          </h2>
          <button
            type="button"
            onClick={() => onJumpToAppointments('all')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-forest hover:text-sage-deep"
          >
            Manage all
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="divide-y divide-line">
          {sorted.map((req) => (
            <div
              key={req.id}
              className="flex flex-col gap-2 px-6 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-sm font-medium text-charcoal">
                  <span className="font-semibold text-forest">{req.petName}</span>{' '}
                  <span className="text-muted">({req.ownerName})</span> · {req.serviceName}
                </p>
                <p className="mt-0.5 text-xs text-muted tabular-nums">
                  {req.id} · Preferred {formatDateLabel(req.preferredDate)} at{' '}
                  {req.preferredTime} · Submitted {formatRelativeTime(req.createdAt)}
                </p>
              </div>
              <StatusBadge status={req.status} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 4 Primary KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Total Requests', value: total, note: `${services.filter((s) => s.active).length} active services` },
          { label: 'Pending Review', value: pending, note: 'Awaiting clinic confirmation' },
          { label: 'Confirmed', value: confirmed, note: `${vets.length} team members available` },
          { label: 'Completed', value: completed, note: 'Recorded demo visits' },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-[1.25rem] border border-line bg-white p-5"
          >
            <p className="text-xs font-medium text-muted">{kpi.label}</p>
            <p className="mt-2 font-display text-3xl font-semibold text-forest tabular-nums">
              {kpi.value}
            </p>
            <p className="mt-1 text-xs text-muted">{kpi.note}</p>
          </div>
        ))}
      </div>

      {/* 2 Clean Overview Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[1.25rem] border border-line bg-white p-6">
          <h2 className="font-display text-base font-semibold text-forest">
            Appointment Status Overview
          </h2>
          <p className="mt-0.5 text-xs text-muted">
            Current distribution of requests stored in this demo.
          </p>
          <div className="mt-5 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusData} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E3DC" />
                <XAxis
                  dataKey="name"
                  tick={{ fill: '#5C635E', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: '#5C635E', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: '#FAF9F5' }}
                  contentStyle={{
                    borderRadius: 12,
                    border: '1px solid #E5E3DC',
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="count" radius={[8, 8, 0, 0]} maxBarSize={44}>
                  {statusData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={CHART_COLORS[entry.name] ?? '#253B32'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-[1.25rem] border border-line bg-white p-6">
          <h2 className="font-display text-base font-semibold text-forest">
            Requests by Service
          </h2>
          <p className="mt-0.5 text-xs text-muted">
            Breakdown across active Pawcare services.
          </p>
          <div className="mt-5 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={serviceBreakdown}
                layout="vertical"
                margin={{ top: 4, right: 16, left: 20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E3DC" />
                <XAxis
                  type="number"
                  allowDecimals={false}
                  tick={{ fill: '#5C635E', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={118}
                  tick={{ fill: '#292D2A', fontSize: 11.5 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: '#FAF9F5' }}
                  contentStyle={{
                    borderRadius: 12,
                    border: '1px solid #E5E3DC',
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="count" fill="#A5B69B" radius={[0, 8, 8, 0]} maxBarSize={26} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Concise Recent Requests Table (5 columns) */}
      <div className="overflow-hidden rounded-[1.25rem] border border-line bg-white">
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <h2 className="font-display text-base font-semibold text-forest">
            Recent Appointment Requests
          </h2>
          <button
            type="button"
            onClick={() => onJumpToAppointments('pending')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-forest hover:text-sage-deep"
          >
            Review pending ({pending})
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-ivory/60 text-xs font-semibold text-muted">
                <th className="px-6 py-3">Request</th>
                <th className="px-4 py-3">Pet &amp; Owner</th>
                <th className="px-4 py-3">Service</th>
                <th className="px-4 py-3">Preferred Date</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {appointments.slice(0, 5).map((item) => (
                <tr
                  key={item.id}
                  onClick={() => onJumpToAppointments('all')}
                  className="cursor-pointer transition-colors hover:bg-ivory/70"
                >
                  <td className="px-6 py-3.5 font-medium text-forest tabular-nums">
                    {item.id}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="font-semibold text-charcoal">{item.petName}</span>{' '}
                    <span className="text-muted">· {item.ownerName}</span>
                  </td>
                  <td className="px-4 py-3.5 text-muted">{item.serviceName}</td>
                  <td className="px-4 py-3.5 text-muted tabular-nums">
                    {formatDateLabel(item.preferredDate)}
                  </td>
                  <td className="px-6 py-3.5">
                    <StatusBadge status={item.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
