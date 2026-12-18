import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Building2,
  Download,
  ShieldCheck,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  KpiSparkline,
  PaymentMixDonut,
  TransactionVolumeChart,
} from '@/components/charts/FinanceCharts';
import { TransactionDrawer } from '@/components/transactions/TransactionDrawer';
import { Button } from '@/components/ui/Button';
import { SectionTabs } from '@/components/ui/SectionTabs';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { VOLUME_SERIES_BY_RANGE } from '@/data/mockFinanceData';
import { useFinexaStore } from '@/hooks/useFinexaStore';
import { DateRangeOption, Transaction } from '@/types/finance';
import { downloadCsv, formatCurrency, formatNumber } from '@/utils/formatters';

export function OverviewPage() {
  const navigate = useNavigate();
  const {
    transactions,
    accounts,
    dateRange,
    setDateRange,
    approveTransaction,
    flagTransaction,
    role,
  } = useFinexaStore();

  const [activeTab, setActiveTab] = useState<'executive' | 'accounts' | 'reports'>('executive');
  const [chartMetric, setChartMetric] = useState<'volume' | 'count'>('volume');
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);

  const series = VOLUME_SERIES_BY_RANGE[dateRange];

  const metrics = useMemo(() => {
    const totalBalance = accounts.reduce((sum, a) => sum + a.balance, 0);
    const incoming = transactions
      .filter((t) => t.direction === 'Incoming' && t.status !== 'Failed')
      .reduce((sum, t) => sum + t.amount, 0);
    const outgoing = transactions
      .filter((t) => t.direction === 'Outgoing' && t.status !== 'Failed')
      .reduce((sum, t) => sum + t.amount, 0);
    const pendingCount = transactions.filter((t) => t.status === 'Pending' || t.status === 'Processing').length;
    const failedCount = transactions.filter((t) => t.status === 'Failed').length;
    const completedCount = transactions.filter((t) => t.status === 'Completed').length;
    const successRate = ((completedCount / Math.max(1, transactions.length - pendingCount)) * 100).toFixed(1);

    return { totalBalance, incoming, outgoing, pendingCount, failedCount, successRate };
  }, [accounts, transactions]);

  const flaggedTx = transactions.find((t) => t.status === 'Pending' && t.flaggedReason);

  const handleExportReport = () => {
    downloadCsv(
      `finexa-ledger-${dateRange}.csv`,
      ['Transaction ID', 'Date', 'Counterparty', 'Method', 'Direction', 'Amount', 'Currency', 'Status'],
      transactions.map((t) => [
        t.id,
        `${t.date} ${t.time}`,
        t.counterparty,
        t.method,
        t.direction,
        t.amount,
        t.currency,
        t.status,
      ])
    );
  };

  return (
    <div>
      <SectionTabs
        activeTab={activeTab}
        onChange={(id) => setActiveTab(id as typeof activeTab)}
        tabs={[
          { id: 'executive', label: 'Executive Overview' },
          { id: 'accounts', label: 'Accounts & Balances', count: accounts.length },
          { id: 'reports', label: 'Reports & Analytics' },
        ]}
      />

      <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
        {/* Header Row with Single Global Date Control */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              {activeTab === 'executive' && 'Good afternoon, Manoj'}
              {activeTab === 'accounts' && 'Treasury & Operating Accounts'}
              {activeTab === 'reports' && 'Financial Reports & Volume Trends'}
            </h1>
            <p className="mt-0.5 text-sm text-slate-500">
              {activeTab === 'executive' && "Here is today's consolidated financial operations summary."}
              {activeTab === 'accounts' && 'Multi-institution liquidity balances and daily disbursement caps.'}
              {activeTab === 'reports' && 'Incoming vs outgoing flows, payment status distribution, and CSV exports.'}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <select
              aria-label="Global date range"
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value as DateRangeOption)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-brand-600 focus:outline-none"
            >
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
            </select>
            <Button variant="secondary" size="sm" onClick={handleExportReport}>
              <Download className="h-3.5 w-3.5" />
              <span>Export CSV</span>
            </Button>
          </div>
        </div>

        {/* TAB 1: EXECUTIVE OVERVIEW */}
        {activeTab === 'executive' && (
          <>
            {/* 4 Primary KPI Cards */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5">
                <div>
                  <p className="text-xs font-medium text-slate-500">Total Account Balance</p>
                  <p className="mt-1.5 font-display text-2xl font-bold tabular-nums text-slate-900">
                    {formatCurrency(metrics.totalBalance, 'USD', 0)}
                  </p>
                  <p className="mt-1 text-xs font-medium text-emerald-700 tabular-nums">
                    +12.4% vs prior period
                  </p>
                </div>
                <KpiSparkline points={[41, 46, 44, 52, 58, 63, 71]} stroke="#6338F6" fill="#6338F6" />
              </div>

              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5">
                <div>
                  <p className="text-xs font-medium text-slate-500">Incoming Payments</p>
                  <p className="mt-1.5 font-display text-2xl font-bold tabular-nums text-slate-900">
                    {formatCurrency(metrics.incoming, 'USD', 0)}
                  </p>
                  <p className="mt-1 text-xs font-medium text-emerald-700 tabular-nums">
                    +6.7% net inflow
                  </p>
                </div>
                <KpiSparkline points={[22, 28, 31, 29, 36, 42, 48]} stroke="#16A34A" fill="#16A34A" />
              </div>

              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5">
                <div>
                  <p className="text-xs font-medium text-slate-500">Outgoing &amp; Pending</p>
                  <p className="mt-1.5 font-display text-2xl font-bold tabular-nums text-slate-900">
                    {formatCurrency(metrics.outgoing, 'USD', 0)}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 tabular-nums">
                    {metrics.pendingCount} pending · {metrics.failedCount} failed
                  </p>
                </div>
                <KpiSparkline points={[18, 22, 20, 26, 25, 30, 32]} stroke="#0284C7" fill="#0284C7" />
              </div>

              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5">
                <div>
                  <p className="text-xs font-medium text-slate-500">Settlement Rate</p>
                  <p className="mt-1.5 font-display text-2xl font-bold tabular-nums text-slate-900">
                    {metrics.successRate}%
                  </p>
                  <p className="mt-1 text-xs font-medium text-amber-700 tabular-nums">
                    48,392 total tx processed
                  </p>
                </div>
                <KpiSparkline points={[97, 98, 98, 99, 98.9, 99.6, 99.8]} stroke="#D97706" fill="#D97706" />
              </div>
            </div>

            {/* 2 Core Charts */}
            <div className="grid gap-5 lg:grid-cols-12">
              <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-8">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-base font-semibold text-slate-900">
                      Transaction Volume
                    </h2>
                    <p className="mt-0.5 font-display text-xl font-bold tabular-nums text-slate-900">
                      $5,742,320{' '}
                      <span className="font-sans text-xs font-medium text-emerald-700">+14.8%</span>
                    </p>
                  </div>

                  <div className="inline-flex rounded-lg bg-slate-100 p-1">
                    <button
                      type="button"
                      onClick={() => setChartMetric('volume')}
                      className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                        chartMetric === 'volume'
                          ? 'bg-brand-600 text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Volume
                    </button>
                    <button
                      type="button"
                      onClick={() => setChartMetric('count')}
                      className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                        chartMetric === 'count'
                          ? 'bg-brand-600 text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Count
                    </button>
                  </div>
                </div>

                <TransactionVolumeChart data={series} metric={chartMetric} />
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 lg:col-span-4">
                <div>
                  <h2 className="font-display text-base font-semibold text-slate-900">
                    Payment Methods
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Rail distribution across {dateRange} window
                  </p>
                </div>

                <div className="my-5">
                  <PaymentMixDonut
                    totalCount={48392}
                    items={[
                      { label: 'Card Payments', pct: 56, color: '#6338F6' },
                      { label: 'Bank Transfer (ACH / FedNow)', pct: 24, color: '#0284C7' },
                      { label: 'SEPA & Global Wires', pct: 12, color: '#16A34A' },
                      { label: 'Other Clearing', pct: 8, color: '#CBD5E1' },
                    ]}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab('reports')}
                  className="inline-flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-medium text-brand-600 hover:text-brand-700"
                >
                  <span>View status &amp; revenue breakdown</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Bottom Split: Recent Transactions (5 rows) + Approval & Compliance */}
            <div className="grid gap-5 lg:grid-cols-12">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-8">
                <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                  <h2 className="font-display text-base font-semibold text-slate-900">
                    Recent Transactions
                  </h2>
                  <button
                    type="button"
                    onClick={() => navigate('/app/transactions')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700"
                  >
                    <span>View Full Ledger</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-slate-200 bg-slate-50 text-slate-500">
                      <tr>
                        <th className="px-5 py-3 font-medium">Tx ID / Time</th>
                        <th className="px-4 py-3 font-medium">Counterparty</th>
                        <th className="px-4 py-3 font-medium">Method</th>
                        <th className="px-4 py-3 text-right font-medium">Amount</th>
                        <th className="px-5 py-3 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {transactions.slice(0, 5).map((tx) => (
                        <tr
                          key={tx.id}
                          onClick={() => setSelectedTx(tx)}
                          className="cursor-pointer transition-colors hover:bg-slate-50"
                        >
                          <td className="px-5 py-3 font-mono text-slate-700 tabular-nums">
                            #{tx.id} · {tx.time}
                          </td>
                          <td className="px-4 py-3 font-medium text-slate-900">{tx.counterparty}</td>
                          <td className="px-4 py-3 text-slate-600">{tx.method}</td>
                          <td className="px-4 py-3 text-right font-mono font-semibold tabular-nums text-slate-900">
                            {formatCurrency(tx.amount, tx.currency)}
                          </td>
                          <td className="px-5 py-3">
                            <StatusBadge label={tx.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-4 lg:col-span-4">
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <h2 className="font-display text-sm font-semibold text-slate-900">
                    Recent Activity &amp; Approvals
                  </h2>
                  {flaggedTx ? (
                    <div className="mt-3 space-y-3">
                      <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3">
                        <p className="text-xs font-semibold text-slate-900">
                          {flaggedTx.customerName} · {formatCurrency(flaggedTx.amount, flaggedTx.currency)}
                        </p>
                        <p className="mt-1 text-xs text-amber-900">{flaggedTx.flaggedReason}</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <Button
                          size="sm"
                          disabled={role === 'Read-only Viewer'}
                          onClick={() => approveTransaction(flaggedTx.id)}
                        >
                          Approve Transaction
                        </Button>
                        <Button
                          variant="secondary"
                          size="sm"
                          disabled={role === 'Read-only Viewer'}
                          onClick={() => flagTransaction(flaggedTx.id)}
                        >
                          Hold &amp; Flag
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <p className="mt-3 text-xs text-slate-500">
                      All flagged transactions have been reviewed and cleared.
                    </p>
                  )}
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <div>
                      <h2 className="font-display text-sm font-semibold text-slate-900">
                        Security &amp; Session Posture
                      </h2>
                      <p className="mt-1 text-xs text-slate-600">
                        Simulated RBAC active as <span className="font-semibold text-slate-900">{role}</span>.
                      </p>
                      <button
                        type="button"
                        onClick={() => navigate('/app/security')}
                        className="mt-2.5 text-xs font-semibold text-brand-600 hover:text-brand-700"
                      >
                        Review Audit Logs →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* TAB 2: ACCOUNTS & BALANCES */}
        {activeTab === 'accounts' && (
          <div className="grid gap-4 md:grid-cols-2">
            {accounts.map((acc) => {
              const utilization = Math.min(
                100,
                Math.round(((acc.balance - acc.availableBalance) / Math.max(1, acc.balance)) * 100)
              );
              return (
                <div
                  key={acc.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-slate-700">
                        <Building2 className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-semibold text-slate-900">
                          {acc.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {acc.institution} · <span className="font-mono">{acc.accountNumber}</span> · {acc.type}
                        </p>
                      </div>
                    </div>
                    <StatusBadge label={acc.status} />
                  </div>

                  <div className="mt-6 grid grid-cols-3 gap-4 border-t border-slate-100 pt-4">
                    <div>
                      <p className="text-[11px] text-slate-500">Ledger Balance</p>
                      <p className="mt-0.5 font-mono text-sm font-bold tabular-nums text-slate-900">
                        {formatCurrency(acc.balance, acc.currency)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-500">Available</p>
                      <p className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-emerald-700">
                        {formatCurrency(acc.availableBalance, acc.currency)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-500">Daily Limit</p>
                      <p className="mt-0.5 font-mono text-sm tabular-nums text-slate-700">
                        {formatCurrency(acc.dailyLimit, acc.currency, 0)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span>Pending Clearing Hold</span>
                      <span className="font-mono tabular-nums">{utilization}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full bg-brand-600"
                        style={{ width: `${Math.max(4, utilization)}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 3: REPORTS & ANALYTICS */}
        {activeTab === 'reports' && (
          <div className="grid gap-5 lg:grid-cols-12">
            <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
              <h2 className="font-display text-base font-semibold text-slate-900">
                Incoming vs Outgoing Cash Flow ({dateRange})
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Period-by-period liquidity comparison across all clearing rails.
              </p>

              <div className="mt-6 space-y-3.5">
                {series.slice(-6).map((pt) => {
                  const maxFlow = Math.max(...series.map((s) => s.incoming));
                  const inPct = Math.round((pt.incoming / maxFlow) * 100);
                  const outPct = Math.round((pt.outgoing / maxFlow) * 100);
                  return (
                    <div key={pt.label} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-slate-700">{pt.label}</span>
                        <span className="font-mono tabular-nums text-slate-600">
                          In {formatCurrency(pt.incoming, 'USD', 0)} · Out{' '}
                          {formatCurrency(pt.outgoing, 'USD', 0)}
                        </span>
                      </div>
                      <div className="flex h-2.5 gap-1 overflow-hidden rounded bg-slate-100">
                        <div className="bg-brand-600" style={{ width: `${inPct * 0.65}%` }} />
                        <div className="bg-sky-500" style={{ width: `${outPct * 0.65}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
              <h2 className="font-display text-base font-semibold text-slate-900">
                Payment Status Distribution
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Live breakdown across {formatNumber(transactions.length)} tracked ledger rows.
              </p>

              <div className="mt-5 space-y-3">
                {(['Completed', 'Processing', 'Pending', 'Failed', 'Reversed'] as const).map((status) => {
                  const count = transactions.filter((t) => t.status === status).length;
                  const pct = Math.round((count / Math.max(1, transactions.length)) * 100);
                  return (
                    <div
                      key={status}
                      className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 px-3.5 py-2.5"
                    >
                      <StatusBadge label={status} />
                      <div className="font-mono text-xs tabular-nums text-slate-700">
                        {count} tx ({pct}%)
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      <TransactionDrawer transaction={selectedTx} onClose={() => setSelectedTx(null)} />
    </div>
  );
}
