import { useMemo, useState } from 'react';
import { ExternalLink, Search, Shield, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { APP_CONFIG } from '@/config';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { SectionTabs } from '@/components/ui/SectionTabs';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useFinexaStore } from '@/hooks/useFinexaStore';
import { AuditLogEvent, UserRole } from '@/types/finance';

const ROLES: UserRole[] = [
  'Administrator',
  'Finance Manager',
  'Operations Analyst',
  'Read-only Viewer',
];

const PERMISSION_MATRIX = [
  { capability: 'View Executive Dashboards & Balances', admin: true, fm: true, analyst: true, viewer: true },
  { capability: 'Inspect Transaction Details & Audit Logs', admin: true, fm: true, analyst: true, viewer: true },
  { capability: 'Approve Held Transactions & Retry Failures', admin: true, fm: true, analyst: true, viewer: false },
  { capability: 'Create Payments & Treasury Transfers', admin: true, fm: true, analyst: false, viewer: false },
  { capability: 'Manage API Keys, Roles & Security Policies', admin: true, fm: false, analyst: false, viewer: false },
];

export function SecurityGovernancePage() {
  const navigate = useNavigate();
  const { auditLogs, sessions, revokeSession, role, setRole } = useFinexaStore();

  const [activeTab, setActiveTab] = useState<'logs' | 'sessions' | 'auth'>('logs');
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<AuditLogEvent['category'] | 'All'>('All');
  const [statusFilter, setStatusFilter] = useState<AuditLogEvent['status'] | 'All'>('All');
  const [selectedEvent, setSelectedEvent] = useState<AuditLogEvent | null>(null);

  const filteredLogs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return auditLogs.filter((log) => {
      if (categoryFilter !== 'All' && log.category !== categoryFilter) return false;
      if (statusFilter !== 'All' && log.status !== statusFilter) return false;
      if (
        q &&
        !log.actor.toLowerCase().includes(q) &&
        !log.action.toLowerCase().includes(q) &&
        !log.id.toLowerCase().includes(q) &&
        !log.resource.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [auditLogs, search, categoryFilter, statusFilter]);

  return (
    <div>
      <SectionTabs
        activeTab={activeTab}
        onChange={(id) => setActiveTab(id as typeof activeTab)}
        tabs={[
          { id: 'logs', label: 'Activity & Audit Logs', count: auditLogs.length },
          { id: 'sessions', label: 'Access & Sessions', count: sessions.length },
          { id: 'auth', label: 'Auth Flows Preview' },
        ]}
      />

      <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
        {activeTab === 'logs' && (
          <>
            <div>
              <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                System Activity &amp; Audit Logs
              </h1>
              <p className="mt-0.5 text-sm text-slate-500">
                Click any audit event to inspect its request ID, actor context, and JSON payload.
              </p>
            </div>

            <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-4">
              <div className="relative sm:col-span-2">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter by actor, action, resource..."
                  className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-xs focus:border-brand-600 focus:outline-none"
                />
              </div>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value as AuditLogEvent['category'] | 'All')}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700"
              >
                <option value="All">All Event Types</option>
                <option value="User Action">User Action</option>
                <option value="Transaction Event">Transaction Event</option>
                <option value="API Event">API Event</option>
                <option value="Login Event">Login Event</option>
                <option value="Failed Operation">Failed Operation</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as AuditLogEvent['status'] | 'All')}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700"
              >
                <option value="All">All Statuses</option>
                <option value="Success">Success</option>
                <option value="Warning">Warning</option>
                <option value="Failed">Failed</option>
              </select>
            </div>

            {filteredLogs.length === 0 ? (
              <EmptyState
                title="No matching audit events"
                description="Reset your category or status filters to view all recorded events."
                actionLabel="Reset Filters"
                onAction={() => {
                  setSearch('');
                  setCategoryFilter('All');
                  setStatusFilter('All');
                }}
              />
            ) : (
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-slate-200 bg-slate-50 text-slate-500">
                      <tr>
                        <th className="px-5 py-3 font-medium">Timestamp</th>
                        <th className="px-4 py-3 font-medium">Actor</th>
                        <th className="px-4 py-3 font-medium">Event Type</th>
                        <th className="px-4 py-3 font-medium">Action</th>
                        <th className="px-5 py-3 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredLogs.map((log) => (
                        <tr
                          key={log.id}
                          onClick={() => setSelectedEvent(log)}
                          className="cursor-pointer hover:bg-slate-50"
                        >
                          <td className="px-5 py-3 font-mono tabular-nums text-slate-500">
                            {log.timestamp}
                          </td>
                          <td className="px-4 py-3">
                            <p className="font-medium text-slate-900">{log.actor}</p>
                            <p className="text-[11px] text-slate-500">{log.actorRole}</p>
                          </td>
                          <td className="px-4 py-3 text-slate-700">{log.category}</td>
                          <td className="px-4 py-3 text-slate-800">{log.action}</td>
                          <td className="px-5 py-3">
                            <StatusBadge label={log.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}

        {activeTab === 'sessions' && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h2 className="font-display text-base font-semibold text-slate-900">
                  Interactive Role-Based Access Switcher
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Test how permissions adapt across Administrator, Finance Manager, Operations
                  Analyst, and Read-only Viewer roles.
                </p>

                <div className="mt-4 space-y-2">
                  {ROLES.map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      className={`w-full rounded-lg border p-3 text-left transition-colors ${
                        role === r
                          ? 'border-brand-600 bg-brand-50/60'
                          : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-900">{r}</span>
                        {role === r && (
                          <span className="text-[11px] font-semibold text-brand-600">Active</span>
                        )}
                      </div>
                      <p className="mt-1 text-[11px] text-slate-600">
                        {APP_CONFIG.roleDescriptions[r]}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h2 className="font-display text-base font-semibold text-slate-900">
                  Active Sessions
                </h2>
                <div className="mt-4 space-y-3">
                  {sessions.map((sess) => (
                    <div
                      key={sess.id}
                      className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-3 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-slate-900">
                          {sess.device}{' '}
                          {sess.current && (
                            <span className="text-emerald-700 font-medium">(Current)</span>
                          )}
                        </p>
                        <p className="mt-0.5 text-slate-500">
                          {sess.location} · <span className="font-mono">{sess.ipAddress}</span> ·{' '}
                          {sess.lastActive}
                        </p>
                      </div>
                      {!sess.current && (
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => revokeSession(sess.id)}
                        >
                          Revoke
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-7">
              <div className="border-b border-slate-200 px-6 py-4">
                <h2 className="font-display text-base font-semibold text-slate-900">
                  Role Permission Matrix
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Illustrative RBAC policy model enforced across routes and API actions.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 text-slate-500">
                    <tr>
                      <th className="px-5 py-3 font-medium">Capability</th>
                      <th className="px-3 py-3 text-center font-medium">Admin</th>
                      <th className="px-3 py-3 text-center font-medium">Finance Mgr</th>
                      <th className="px-3 py-3 text-center font-medium">Analyst</th>
                      <th className="px-3 py-3 text-center font-medium">Viewer</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {PERMISSION_MATRIX.map((row) => (
                      <tr key={row.capability}>
                        <td className="px-5 py-3 font-medium text-slate-800">{row.capability}</td>
                        <td className="px-3 py-3 text-center font-mono">
                          {row.admin ? 'Allow' : '—'}
                        </td>
                        <td className="px-3 py-3 text-center font-mono">
                          {row.fm ? 'Allow' : '—'}
                        </td>
                        <td className="px-3 py-3 text-center font-mono">
                          {row.analyst ? 'Allow' : '—'}
                        </td>
                        <td className="px-3 py-3 text-center font-mono">
                          {row.viewer ? 'Allow' : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'auth' && (
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <Shield className="mt-0.5 h-5 w-5 text-brand-600" />
                <div>
                  <h2 className="font-display text-lg font-semibold text-slate-900">
                    Authentication &amp; Two-Factor Demonstration Screens
                  </h2>
                  <p className="mt-1 max-w-2xl text-xs text-slate-600">
                    Launch the dedicated authentication flow to walk through Login, Forgot Password
                    recovery, 6-digit TOTP verification, and role-based console entry. These screens
                    are frontend UI demonstrations and do not claim production security certification.
                  </p>
                </div>
              </div>
              <Button onClick={() => navigate('/login')}>
                <span>Open Auth Demo Flow</span>
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Audit Event Side Drawer */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/40" role="dialog">
          <div className="flex h-full w-full max-w-md flex-col border-l border-slate-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div>
                <h2 className="font-mono text-sm font-semibold text-slate-900">
                  {selectedEvent.id}
                </h2>
                <p className="text-xs text-slate-500">{selectedEvent.timestamp}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-4 p-6 text-xs">
              <StatusBadge label={selectedEvent.status} />
              <div>
                <p className="text-slate-500">Action</p>
                <p className="mt-0.5 font-semibold text-slate-900">{selectedEvent.action}</p>
              </div>
              <div className="grid grid-cols-2 gap-3 rounded-lg border border-slate-200 p-3">
                <div>
                  <p className="text-slate-500">Actor</p>
                  <p className="mt-0.5 font-medium text-slate-900">{selectedEvent.actor}</p>
                </div>
                <div>
                  <p className="text-slate-500">IP Address</p>
                  <p className="mt-0.5 font-mono text-slate-900">{selectedEvent.ipAddress}</p>
                </div>
                <div>
                  <p className="text-slate-500">Resource</p>
                  <p className="mt-0.5 font-mono text-slate-900">{selectedEvent.resource}</p>
                </div>
                <div>
                  <p className="text-slate-500">Request ID</p>
                  <p className="mt-0.5 font-mono text-slate-900">{selectedEvent.requestId}</p>
                </div>
              </div>
              <div>
                <p className="mb-1.5 font-medium text-slate-700">Payload Snapshot</p>
                <pre className="overflow-x-auto rounded-lg bg-slate-900 p-3 font-mono text-[11px] text-slate-100">
                  {selectedEvent.payloadSummary}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
