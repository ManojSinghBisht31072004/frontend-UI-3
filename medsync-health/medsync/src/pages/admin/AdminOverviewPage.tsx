import { Link } from 'react-router-dom';
import { CalendarCheck2, CheckCircle2, AlertTriangle, CreditCard, ArrowRight } from 'lucide-react';
import { AdminShell } from '@/pages/admin/AdminShell';
import { useApp } from '@/context/AppContext';

const SYNC_VOLUME_BARS = [
  { day: 'Mon', synced: 142, failed: 2 },
  { day: 'Tue', synced: 168, failed: 1 },
  { day: 'Wed', synced: 154, failed: 3 },
  { day: 'Thu', synced: 190, failed: 1 },
  { day: 'Fri', synced: 204, failed: 2 },
  { day: 'Sat', synced: 118, failed: 0 },
  { day: 'Sun', synced: 136, failed: 1 },
];

export function AdminOverviewPage() {
  const { appointments, integrations, errorLogs, transactions, simulateFailedSyncEvent } =
    useApp();

  const openErrors = errorLogs.filter((e) => !e.resolved).length;
  const connectedCount = integrations.filter((i) => i.connected).length;
  const succeededPayments = transactions.filter((t) => t.status === 'Succeeded').length;

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#0B1F3A]">
              Operations &amp; API Overview
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Simulated integration telemetry, scheduling sync health, and payment webhook status.
            </p>
          </div>
          <button
            type="button"
            onClick={simulateFailedSyncEvent}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 text-xs font-semibold text-amber-900 hover:bg-amber-100 shrink-0"
          >
            <AlertTriangle className="h-4 w-4" />
            Simulate Failed Sync Event
          </button>
        </div>

        {/* 4 Primary KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Total Appointments</span>
              <CalendarCheck2 className="h-4 w-4 text-[#0D9488]" />
            </div>
            <p className="mt-2.5 text-2xl font-bold text-[#0B1F3A] tabular-nums">
              {appointments.length}
            </p>
            <p className="mt-1 text-xs text-slate-600">Active prototype schedule records</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Active Integrations</span>
              <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
            </div>
            <p className="mt-2.5 text-2xl font-bold text-[#0B1F3A] tabular-nums">
              {connectedCount} / {integrations.length}
            </p>
            <p className="mt-1 text-xs text-slate-600">Scheduling, Stripe, OAuth, FHIR (Demo)</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Unresolved Sync Errors</span>
              <AlertTriangle className="h-4 w-4 text-amber-600" />
            </div>
            <p className="mt-2.5 text-2xl font-bold text-[#0B1F3A] tabular-nums">{openErrors}</p>
            <Link
              to="/admin/errors"
              className="mt-1 inline-block text-xs font-semibold text-[#0D9488] hover:underline"
            >
              Inspect &amp; Retry Logs →
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Payment Transactions</span>
              <CreditCard className="h-4 w-4 text-indigo-600" />
            </div>
            <p className="mt-2.5 text-2xl font-bold text-[#0B1F3A] tabular-nums">
              {transactions.length} ({succeededPayments} paid)
            </p>
            <Link
              to="/admin/payments"
              className="mt-1 inline-block text-xs font-semibold text-[#0D9488] hover:underline"
            >
              Open Stripe Monitoring →
            </Link>
          </div>
        </div>

        {/* 2 Core Charts */}
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-[#0B1F3A]">
                  7-Day API Synchronization Volume (Sample)
                </h3>
                <p className="text-xs text-slate-500">Successful syncs vs failed retries</p>
              </div>
              <span className="text-xs font-mono text-slate-500 tabular-nums">99.1% demo rate</span>
            </div>

            <div className="mt-6 flex items-end justify-between gap-3 h-44 pt-4">
              {SYNC_VOLUME_BARS.map((bar) => {
                const heightPct = Math.round((bar.synced / 220) * 100);
                return (
                  <div key={bar.day} className="flex flex-1 flex-col items-center gap-2">
                    <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                      {bar.synced}
                    </span>
                    <div className="flex w-full max-w-9 flex-col justify-end h-28 rounded-t-lg bg-slate-100 overflow-hidden">
                      <div
                        style={{ height: `${heightPct}%` }}
                        className="w-full rounded-t-lg bg-gradient-to-t from-[#0D9488] to-[#2BB5A7]"
                      />
                    </div>
                    <span className="text-xs font-medium text-slate-600">{bar.day}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-[#0B1F3A]">Integration Status Summary</h3>
                <p className="text-xs text-slate-500">Quick probe overview across adapters</p>
              </div>
              <Link
                to="/admin/integrations"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D9488] hover:underline"
              >
                Manage
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-5 divide-y divide-slate-100">
              {integrations.map((item) => (
                <div key={item.id} className="flex items-center justify-between py-3 text-sm">
                  <div>
                    <p className="font-semibold text-[#0B1F3A]">{item.name}</p>
                    <p className="font-mono text-xs text-slate-500">{item.endpointLabel}</p>
                  </div>
                  <div className="text-right tabular-nums">
                    <p
                      className={`text-xs font-bold ${
                        item.connected ? 'text-[#0B6B61]' : 'text-red-600'
                      }`}
                    >
                      {item.connected ? 'Connected (Demo)' : 'Disconnected'}
                    </p>
                    <p className="text-xs text-slate-500">{item.latencyMs}ms · {item.lastSync}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
