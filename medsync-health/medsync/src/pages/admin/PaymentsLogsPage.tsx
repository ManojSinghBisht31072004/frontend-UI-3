import { useState } from 'react';
import {
  RefreshCw,
  CheckCircle2,
  Download,
  Eye,
  X,
  Bell,
  AlertTriangle,
} from 'lucide-react';
import { AdminShell } from '@/pages/admin/AdminShell';
import { useApp } from '@/context/AppContext';
import type { SyncErrorLog } from '@/types/healthcare';
import { downloadTextFile } from '@/utils/download';

export function AdminPaymentsPage() {
  const { transactions } = useApp();

  const totalCount = transactions.length;
  const succeededCount = transactions.filter((t) => t.status === 'Succeeded').length;
  const failedCount = transactions.filter((t) => t.status === 'Failed').length;
  const pendingCount = transactions.filter((t) => t.status === 'Pending').length;

  return (
    <AdminShell>
      <div className="space-y-6">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#0B1F3A]">
            Stripe Payments &amp; Webhook Monitoring
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Simulated Stripe Checkout transaction lifecycle and webhook delivery status. No live
            payments are processed.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 tabular-nums">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-slate-500">Total Transactions</p>
            <p className="mt-2 text-2xl font-bold text-[#0B1F3A]">{totalCount}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-slate-500">Successful Payments</p>
            <p className="mt-2 text-2xl font-bold text-[#0B6B61]">{succeededCount}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-slate-500">Failed Payments</p>
            <p className="mt-2 text-2xl font-bold text-red-600">{failedCount}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-slate-500">Pending Payments</p>
            <p className="mt-2 text-2xl font-bold text-amber-600">{pendingCount}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="text-base font-bold text-[#0B1F3A]">Recent Payment Intents &amp; Webhooks</h3>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-2.5 pr-4 font-semibold">Invoice / Intent</th>
                  <th className="py-2.5 pr-4 font-semibold">Patient</th>
                  <th className="py-2.5 pr-4 font-semibold">Description</th>
                  <th className="py-2.5 pr-4 font-semibold">Amount</th>
                  <th className="py-2.5 pr-4 font-semibold">Status</th>
                  <th className="py-2.5 font-semibold">Webhook</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {transactions.map((tx) => (
                  <tr key={tx.id}>
                    <td className="py-3 pr-4 font-mono text-xs text-slate-600">
                      {tx.invoiceNumber}
                      <div className="text-[11px] text-slate-400">{tx.stripeIntentId}</div>
                    </td>
                    <td className="py-3 pr-4 font-medium text-[#0B1F3A]">{tx.patientName}</td>
                    <td className="py-3 pr-4 text-slate-600">{tx.description}</td>
                    <td className="py-3 pr-4 font-semibold text-[#0B1F3A]">${tx.amount}.00</td>
                    <td
                      className={`py-3 pr-4 text-xs font-bold ${
                        tx.status === 'Succeeded'
                          ? 'text-[#0B6B61]'
                          : tx.status === 'Failed'
                            ? 'text-red-600'
                            : 'text-amber-700'
                      }`}
                    >
                      {tx.status}
                    </td>
                    <td className="py-3 font-mono text-xs text-slate-600">{tx.webhookStatus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}

export function AdminErrorLogsPage() {
  const { errorLogs, retryErrorLog, resolveErrorLog, simulateFailedSyncEvent, showToast } =
    useApp();
  const [filter, setFilter] = useState<
    'All' | 'API Failure' | 'Payment Failure' | 'Scheduling Sync' | 'Authentication'
  >('All');
  const [selectedError, setSelectedError] = useState<SyncErrorLog | null>(null);

  const filteredLogs = errorLogs.filter((log) =>
    filter === 'All' ? true : log.category === filter
  );

  const handleExportLogs = () => {
    downloadTextFile(
      'medsync-demo-error-logs.json',
      JSON.stringify(filteredLogs, null, 2),
      'application/json'
    );
    showToast('Exported filtered error logs to JSON.');
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#0B1F3A]">
              Error Logging &amp; Sync Monitoring
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Inspect simulated API failures, retry synchronization jobs, and export diagnostics.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={simulateFailedSyncEvent}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100"
            >
              <AlertTriangle className="h-3.5 w-3.5" />
              Trigger Sample Error
            </button>
            <button
              type="button"
              onClick={handleExportLogs}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50"
            >
              <Download className="h-3.5 w-3.5" />
              Export Logs
            </button>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {(
            ['All', 'API Failure', 'Payment Failure', 'Scheduling Sync', 'Authentication'] as const
          ).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                filter === cat
                  ? 'bg-[#0B1F3A] text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-2.5 pr-4 font-semibold">Error ID</th>
                  <th className="py-2.5 pr-4 font-semibold">Integration</th>
                  <th className="py-2.5 pr-4 font-semibold">Type / HTTP</th>
                  <th className="py-2.5 pr-4 font-semibold">Status</th>
                  <th className="py-2.5 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/60">
                    <td className="py-3.5 pr-4 font-mono text-xs font-semibold text-[#0B1F3A]">
                      {log.id}
                      <div className="font-sans font-normal text-slate-400">{log.timestamp}</div>
                    </td>
                    <td className="py-3.5 pr-4">
                      <p className="font-semibold text-[#0B1F3A]">{log.integrationName}</p>
                      <p className="max-w-xs truncate text-xs text-slate-500">{log.message}</p>
                    </td>
                    <td className="py-3.5 pr-4 text-xs">
                      <span className="font-medium text-slate-700">{log.category}</span>
                      <div className="font-mono text-red-600">HTTP {log.httpStatus}</div>
                    </td>
                    <td className="py-3.5 pr-4 text-xs">
                      <span
                        className={`font-bold ${
                          log.resolved ? 'text-[#0B6B61]' : 'text-amber-700'
                        }`}
                      >
                        {log.resolved ? 'Resolved' : log.retryStatus}
                      </span>
                    </td>
                    <td className="py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedError(log)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Details
                        </button>
                        {!log.resolved && (
                          <>
                            <button
                              type="button"
                              onClick={() => retryErrorLog(log.id)}
                              className="inline-flex items-center gap-1 rounded-lg bg-[#0D9488] px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-[#0B7C72]"
                            >
                              <RefreshCw className="h-3.5 w-3.5" />
                              Retry
                            </button>
                            <button
                              type="button"
                              onClick={() => resolveErrorLog(log.id)}
                              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                            >
                              Resolve
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Error Details Modal */}
        {selectedError && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 px-4"
            onClick={() => setSelectedError(null)}
          >
            <div
              className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-mono text-xs text-slate-500">{selectedError.id}</p>
                  <h3 className="text-lg font-bold text-[#0B1F3A]">
                    {selectedError.integrationName}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedError(null)}
                  className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-sm text-slate-700">{selectedError.message}</p>
              <div className="mt-4 rounded-xl bg-slate-900 p-4 font-mono text-xs text-slate-100 overflow-x-auto">
                {selectedError.payloadPreview}
              </div>
              <div className="mt-5 flex justify-end gap-2">
                {!selectedError.resolved && (
                  <button
                    type="button"
                    onClick={() => {
                      retryErrorLog(selectedError.id);
                      setSelectedError(null);
                    }}
                    className="rounded-xl bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white"
                  >
                    Retry Sync Now
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedError(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-[#0B1F3A]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminShell>
  );
}

export function AdminAlertsPage() {
  const { alertRules, toggleAlertRule, alertHistory, acknowledgeAlert } = useApp();

  return (
    <AdminShell>
      <div className="space-y-6">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#0B1F3A]">Failed Sync Alerts</h2>
          <p className="mt-1 text-sm text-slate-600">
            Configure simulated notification rules for API sync failures, Stripe webhooks, and
            OAuth errors.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <h3 className="text-base font-bold text-[#0B1F3A]">Notification Preferences</h3>
            <div className="divide-y divide-slate-100">
              {alertRules.map((rule) => (
                <div key={rule.id} className="flex items-start justify-between gap-4 py-3.5">
                  <div>
                    <p className="text-sm font-bold text-[#0B1F3A]">{rule.label}</p>
                    <p className="mt-0.5 text-xs text-slate-600">{rule.description}</p>
                    <p className="mt-1 font-mono text-[11px] text-slate-500">
                      {rule.channel} → {rule.recipient}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleAlertRule(rule.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold shrink-0 ${
                      rule.enabled
                        ? 'bg-[#EDF9F7] text-[#0B6B61]'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {rule.enabled ? 'Enabled' : 'Paused'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <h3 className="text-base font-bold text-[#0B1F3A]">Alert History (Simulated)</h3>
            <div className="divide-y divide-slate-100">
              {alertHistory.map((evt) => (
                <div key={evt.id} className="flex items-start justify-between gap-3 py-3.5">
                  <div className="flex items-start gap-2.5">
                    <Bell
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        evt.severity === 'Critical'
                          ? 'text-red-600'
                          : evt.severity === 'Warning'
                            ? 'text-amber-600'
                            : 'text-[#0D9488]'
                      }`}
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#0B1F3A]">{evt.title}</p>
                      <p className="text-xs text-slate-500 tabular-nums">
                        {evt.severity} · {evt.channel} · {evt.timestamp}
                      </p>
                    </div>
                  </div>
                  {evt.acknowledged ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B6B61] shrink-0">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Ack
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => acknowledgeAlert(evt.id)}
                      className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50 shrink-0"
                    >
                      Acknowledge
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
