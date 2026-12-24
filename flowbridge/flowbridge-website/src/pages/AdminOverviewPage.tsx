import { Link } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AdminLayout } from '../components/AdminLayout';
import { SubmissionStatusLabel } from '../components/StatusLabels';
import { useAppContext } from '../context/AppContext';
import { VOLUME_CHART_DATA } from '../data/mockData';
import { formatEur } from '../utils/formatters';

export function AdminOverviewPage() {
  const { applications, payments } = useAppContext();

  const totalApps = applications.length;
  const successfulCount = applications.filter((a) => a.status === 'submitted').length;
  const pendingCount = applications.filter(
    (a) => a.status === 'processing' || a.status === 'ready_to_submit' || a.status === 'draft',
  ).length;
  const attentionCount = applications.filter(
    (a) => a.status === 'failed' || a.status === 'requires_attention',
  ).length;
  const totalPayments = payments
    .filter((p) => p.status === 'successful')
    .reduce((sum, p) => sum + p.amountEur, 0);

  return (
    <AdminLayout
      title="Overview"
      subtitle="Applications, submission throughput, and payment summary."
      headerAction={
        <Link
          to="/admin/applications"
          className="rounded-md bg-[#C4683F] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#A95430] transition-colors whitespace-nowrap"
        >
          Manage Applications
        </Link>
      }
    >
      <div className="space-y-8">
        {/* 4 clean primary KPI cards */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-xl border border-[#E7DBD1] bg-white p-5">
            <p className="text-xs text-[#66584F]">Total Applications</p>
            <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-[#1F1A17]">
              {totalApps}
            </p>
            <p className="mt-1 text-xs text-[#66584F]">{successfulCount} submitted</p>
          </div>

          <div className="rounded-xl border border-[#E7DBD1] bg-white p-5">
            <p className="text-xs text-[#66584F]">Pending / In Queue</p>
            <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-[#1F1A17]">
              {pendingCount}
            </p>
            <p className="mt-1 text-xs text-[#66584F]">Processing &amp; drafts</p>
          </div>

          <div className="rounded-xl border border-[#E7DBD1] bg-white p-5">
            <p className="text-xs text-[#66584F]">Failed / Attention</p>
            <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-[#B42318]">
              {attentionCount}
            </p>
            <p className="mt-1 text-xs text-[#66584F]">Needs operator action</p>
          </div>

          <div className="rounded-xl border border-[#E7DBD1] bg-white p-5">
            <p className="text-xs text-[#66584F]">Total Payments (Demo)</p>
            <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-[#1F1A17]">
              {formatEur(totalPayments)}
            </p>
            <p className="mt-1 text-xs text-[#66584F]">Wise &amp; PayPal EUR</p>
          </div>
        </div>

        {/* 1 core chart + recent activity */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-xl border border-[#E7DBD1] bg-white p-6">
            <div className="flex items-center justify-between gap-2 mb-6">
              <div>
                <h2 className="text-base font-semibold text-[#1F1A17]">Monthly Submissions</h2>
                <p className="text-xs text-[#66584F]">
                  Successful deliveries vs. pending review (sample 6-month trend)
                </p>
              </div>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={VOLUME_CHART_DATA} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#EFE3D8" vertical={false} />
                  <XAxis dataKey="month" tick={{ fill: '#66584F', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#66584F', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#E7DBD1',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="successful" name="Successful" fill="#C4683F" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="pending" name="Pending" fill="#E6C3AA" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-[#E7DBD1] bg-white overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#EFE3D8]">
              <h2 className="text-base font-semibold text-[#1F1A17]">Recent Activity</h2>
              <Link
                to="/admin/applications"
                className="text-xs font-semibold text-[#C4683F] hover:underline"
              >
                Open table →
              </Link>
            </div>
            <div className="divide-y divide-[#F2E8DF]">
              {applications.slice(0, 5).map((app) => (
                <div
                  key={app.id}
                  className="flex items-center justify-between gap-3 px-6 py-3.5 hover:bg-[#FCF8F4]/70"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#1F1A17] truncate">{app.fullName}</p>
                    <p className="text-xs font-mono text-[#66584F] truncate">
                      {app.referenceNumber} · {app.updatedAt}
                    </p>
                  </div>
                  <SubmissionStatusLabel status={app.status} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
