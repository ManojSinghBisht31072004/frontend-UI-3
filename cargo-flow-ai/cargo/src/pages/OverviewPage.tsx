import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, FileCheck2, Package, ShieldCheck } from 'lucide-react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { StatusBadge } from '@/components/StatusBadge';
import { useApp } from '@/context/AppContext';
import { OVERVIEW_ACTIVITY_SERIES, OVERVIEW_DOCUMENT_SERIES } from '@/data/mockData';

const DOC_BAR_COLORS: Record<string, string> = {
  Invoices: 'bg-[#3B82F6]',
  BOL: 'bg-violet-500',
  AWB: 'bg-emerald-500',
  POD: 'bg-amber-500',
};

export const OverviewPage: React.FC = () => {
  const navigate = useNavigate();
  const { documents, shipments, activityLogs, approveDocument } = useApp();

  const pendingDocuments = useMemo(
    () => documents.filter((d) => d.validationStatus === 'Needs Review'),
    [documents]
  );

  const pendingApprovalCount = 26 - (3 - Math.min(3, pendingDocuments.length));
  const documentsProcessedCount = 3842 + Math.max(0, documents.length - 5);
  const maxDocCount = Math.max(...OVERVIEW_DOCUMENT_SERIES.map((d) => d.count));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-[#172033]">Overview</h1>
          <p className="mt-1 text-sm text-[#64748B]">
            A clear picture of your logistics operations.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigate('/documents')}
            className="rounded-lg bg-[#3B82F6] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#2563EB] transition-colors cursor-pointer"
          >
            Upload document
          </button>
          <button
            type="button"
            onClick={() => navigate('/shipments')}
            className="rounded-lg border border-[#E8EAF0] bg-white px-3.5 py-2 text-xs font-medium text-[#172033] hover:bg-slate-50 transition-colors cursor-pointer"
          >
            View shipments
          </button>
        </div>
      </div>

      {/* 4 Colorful, Simple & Professional KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-sky-900">Total shipments</p>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500 text-white">
              <Package className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-semibold tracking-tight text-[#172033] tabular-nums">
              1,284
            </span>
            <span className="text-xs font-semibold text-emerald-700 tabular-nums">+12.5%</span>
          </div>
        </div>

        <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-emerald-900">Documents processed</p>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-white">
              <FileCheck2 className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-semibold tracking-tight text-[#172033] tabular-nums">
              {documentsProcessedCount.toLocaleString()}
            </span>
            <span className="text-xs font-semibold text-emerald-700 tabular-nums">+18.2%</span>
          </div>
        </div>

        <div
          onClick={() => navigate('/documents')}
          className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 hover:border-amber-300 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-amber-900">Pending approvals</p>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500 text-white">
              <Clock className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-semibold tracking-tight text-[#172033] tabular-nums">
              {pendingApprovalCount}
            </span>
            <span className="text-xs font-medium text-amber-800">Needs review</span>
          </div>
        </div>

        <div className="rounded-xl border border-violet-200 bg-violet-50/60 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-violet-900">Automation success rate</p>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600 text-white">
              <ShieldCheck className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-semibold tracking-tight text-[#172033] tabular-nums">
              96.8%
            </span>
            <span className="text-xs font-semibold text-emerald-700 tabular-nums">+2.1%</span>
          </div>
        </div>
      </section>

      {/* Two-Column Operational Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left Column */}
        <div className="xl:col-span-7 space-y-6">
          {/* Shipment Activity Chart */}
          <section className="rounded-xl border border-[#E8EAF0] bg-white p-5">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h2 className="text-sm font-semibold text-[#172033]">Shipment activity</h2>
                <p className="text-xs text-[#64748B]">
                  Weekly shipments vs completed deliveries (sample data)
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs text-[#64748B]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#3B82F6]" />
                  Shipments
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
                  Deliveries
                </span>
              </div>
            </div>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={OVERVIEW_ACTIVITY_SERIES} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E8EAF0" vertical={false} />
                  <XAxis
                    dataKey="day"
                    tick={{ fontSize: 11, fill: '#64748B' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: '#64748B' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#E8EAF0',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="shipments"
                    name="Shipments"
                    stroke="#3B82F6"
                    strokeWidth={2.5}
                    dot={{ r: 3.5, fill: '#3B82F6' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="deliveries"
                    name="Deliveries"
                    stroke="#10B981"
                    strokeWidth={2.5}
                    dot={{ r: 3.5, fill: '#10B981' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Recent Shipments Table */}
          <section className="rounded-xl border border-[#E8EAF0] bg-white overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E8EAF0]">
              <h2 className="text-sm font-semibold text-[#172033]">Recent shipments</h2>
              <button
                type="button"
                onClick={() => navigate('/shipments')}
                className="text-xs font-medium text-[#3B82F6] hover:underline cursor-pointer"
              >
                View all
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-[#E8EAF0] text-[#64748B] font-medium">
                  <tr>
                    <th className="px-5 py-2.5">Reference</th>
                    <th className="px-4 py-2.5">Customer</th>
                    <th className="px-4 py-2.5">Route</th>
                    <th className="px-4 py-2.5">Status</th>
                    <th className="px-5 py-2.5 text-right">Est. delivery</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8EAF0]">
                  {shipments.slice(0, 5).map((s) => (
                    <tr
                      key={s.id}
                      onClick={() => navigate('/shipments')}
                      className="hover:bg-slate-50/80 transition-colors cursor-pointer"
                    >
                      <td className="px-5 py-3 font-mono font-semibold text-[#172033] tabular-nums">
                        {s.reference}
                      </td>
                      <td className="px-4 py-3 text-[#172033]">{s.customer}</td>
                      <td className="px-4 py-3 font-mono text-[#64748B] whitespace-nowrap">
                        {s.originCode} → {s.destinationCode}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={s.status} />
                      </td>
                      <td className="px-5 py-3 text-right font-mono text-[#64748B] tabular-nums">
                        {s.estimatedDelivery}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="xl:col-span-5 space-y-6">
          {/* Document Processing Status */}
          <section className="rounded-xl border border-[#E8EAF0] bg-white p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#172033]">Document processing status</h2>
              <button
                type="button"
                onClick={() => navigate('/documents')}
                className="text-xs font-medium text-[#3B82F6] hover:underline cursor-pointer"
              >
                Open workspace
              </button>
            </div>

            <div className="space-y-3">
              {OVERVIEW_DOCUMENT_SERIES.map((item) => {
                const pct = Math.round((item.count / maxDocCount) * 100);
                const barClass = DOC_BAR_COLORS[item.type] || 'bg-[#3B82F6]';
                return (
                  <div key={item.type} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#172033] font-medium">{item.type}</span>
                      <span className="font-mono text-[#64748B] tabular-nums">
                        {item.count.toLocaleString()}
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${barClass}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Pending Approvals */}
          <section className="rounded-xl border border-[#E8EAF0] bg-white overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E8EAF0]">
              <h2 className="text-sm font-semibold text-[#172033]">
                Pending approvals ({pendingDocuments.length})
              </h2>
              <button
                type="button"
                onClick={() => navigate('/documents')}
                className="text-xs font-medium text-[#3B82F6] hover:underline cursor-pointer"
              >
                Review all
              </button>
            </div>
            <div className="divide-y divide-[#E8EAF0]">
              {pendingDocuments.length === 0 ? (
                <p className="px-5 py-6 text-center text-xs text-[#64748B]">
                  All sample documents have been reviewed.
                </p>
              ) : (
                pendingDocuments.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-slate-50/70 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#172033] truncate">{doc.fileName}</p>
                      <p className="text-[11px] text-[#64748B]">
                        {doc.documentType} · {doc.overallConfidence}% confidence
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => approveDocument(doc.id)}
                        className="rounded-md bg-emerald-500 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-emerald-600 cursor-pointer"
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate('/documents')}
                        className="rounded-md border border-[#E8EAF0] bg-white px-2.5 py-1 text-[11px] font-medium text-[#172033] hover:bg-slate-50 cursor-pointer"
                      >
                        Inspect
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Recent Workflow Activity */}
          <section className="rounded-xl border border-[#E8EAF0] bg-white overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E8EAF0]">
              <h2 className="text-sm font-semibold text-[#172033]">Recent workflow activity</h2>
              <button
                type="button"
                onClick={() => navigate('/activity')}
                className="text-xs font-medium text-[#3B82F6] hover:underline cursor-pointer"
              >
                All logs
              </button>
            </div>
            <div className="divide-y divide-[#E8EAF0]">
              {activityLogs.slice(0, 4).map((log) => (
                <div key={log.id} className="flex items-center justify-between gap-3 px-5 py-3">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#172033] truncate">
                      {log.workflowName}
                    </p>
                    <p className="text-[11px] font-mono text-[#64748B] truncate">
                      {log.reference} · {log.duration}
                    </p>
                  </div>
                  <StatusBadge status={log.status} />
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
