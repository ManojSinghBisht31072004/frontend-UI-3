import { useMemo, useState } from 'react';
import { ArrowRight, Search, ShieldCheck } from 'lucide-react';
import { TransactionDrawer } from '@/components/transactions/TransactionDrawer';
import { EmptyState } from '@/components/ui/EmptyState';
import { SectionTabs } from '@/components/ui/SectionTabs';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useFinexaStore } from '@/hooks/useFinexaStore';
import { Customer, Transaction } from '@/types/finance';
import { formatCurrency } from '@/utils/formatters';

export function CustomersPage() {
  const { customers, transactions, selectedCustomerId, setSelectedCustomerId } = useFinexaStore();
  const [activeTab, setActiveTab] = useState<'directory' | 'profile'>('directory');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<Customer['status'] | 'All'>('All');
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);

  const filteredCustomers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return customers.filter((c) => {
      if (statusFilter !== 'All' && c.status !== statusFilter) return false;
      if (
        q &&
        !c.name.toLowerCase().includes(q) &&
        !c.company.toLowerCase().includes(q) &&
        !c.id.toLowerCase().includes(q) &&
        !c.country.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [customers, search, statusFilter]);

  const activeCustomer =
    customers.find((c) => c.id === selectedCustomerId) ?? customers[0];

  const customerTransactions = useMemo(
    () => transactions.filter((t) => t.customerId === activeCustomer.id),
    [transactions, activeCustomer.id]
  );

  const openProfile = (customerId: string) => {
    setSelectedCustomerId(customerId);
    setActiveTab('profile');
  };

  return (
    <div>
      <SectionTabs
        activeTab={activeTab}
        onChange={(id) => setActiveTab(id as typeof activeTab)}
        tabs={[
          { id: 'directory', label: 'Customer Directory', count: customers.length },
          { id: 'profile', label: 'Customer Profile' },
        ]}
      />

      <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
        {activeTab === 'directory' && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                  Institutional &amp; Business Customers
                </h1>
                <p className="mt-0.5 text-sm text-slate-500">
                  Select any customer record to inspect KYB verification, account details, and ledger history.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by customer, company, ID, or country..."
                  className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-xs focus:border-brand-600 focus:outline-none"
                />
              </div>

              <div className="inline-flex rounded-lg bg-slate-100 p-1">
                {(['All', 'Active', 'Under Review', 'Suspended'] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      statusFilter === status
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {filteredCustomers.length === 0 ? (
              <EmptyState
                title="No customers match your filter"
                description="Clear your search text or switch back to All customers."
                actionLabel="Reset Search"
                onAction={() => {
                  setSearch('');
                  setStatusFilter('All');
                }}
              />
            ) : (
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-slate-200 bg-slate-50 text-slate-500">
                      <tr>
                        <th className="px-5 py-3 font-medium">Customer</th>
                        <th className="px-4 py-3 font-medium">Tier &amp; Region</th>
                        <th className="px-4 py-3 font-medium">Risk &amp; KYB</th>
                        <th className="px-4 py-3 text-right font-medium">30d Volume</th>
                        <th className="px-4 py-3 font-medium">Status</th>
                        <th className="px-5 py-3 text-right font-medium">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredCustomers.map((cust) => (
                        <tr
                          key={cust.id}
                          onClick={() => openProfile(cust.id)}
                          className="cursor-pointer transition-colors hover:bg-slate-50"
                        >
                          <td className="px-5 py-3.5">
                            <div className="flex items-center gap-3">
                              <img
                                src={cust.avatar}
                                alt={cust.name}
                                className="h-8 w-8 rounded-full shrink-0"
                              />
                              <div>
                                <p className="font-semibold text-slate-900">{cust.company}</p>
                                <p className="text-[11px] text-slate-500">
                                  {cust.name} · <span className="font-mono">{cust.id}</span>
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3.5 text-slate-700">
                            {cust.tier} · {cust.country}
                          </td>
                          <td className="px-4 py-3.5 text-slate-700">
                            {cust.kycVerified ? 'KYB Verified' : 'KYB Expired'} · {cust.riskScore} Risk
                          </td>
                          <td className="px-4 py-3.5 text-right font-mono font-semibold tabular-nums text-slate-900">
                            {formatCurrency(cust.totalVolume, 'USD', 0)}
                          </td>
                          <td className="px-4 py-3.5">
                            <StatusBadge label={cust.status} />
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            <span className="inline-flex items-center gap-1 font-medium text-brand-600">
                              <span>Profile</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </span>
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

        {activeTab === 'profile' && (
          <div className="space-y-6">
            {/* Customer Selector Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-4">
                <img
                  src={activeCustomer.avatar}
                  alt={activeCustomer.name}
                  className="h-12 w-12 rounded-full"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h1 className="font-display text-xl font-bold text-slate-900">
                      {activeCustomer.company}
                    </h1>
                    <StatusBadge label={activeCustomer.status} />
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Primary Contact: {activeCustomer.name} · {activeCustomer.email} ·{' '}
                    <span className="font-mono">{activeCustomer.id}</span>
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-500">
                  Switch Customer Profile
                </label>
                <select
                  value={activeCustomer.id}
                  onChange={(e) => setSelectedCustomerId(e.target.value)}
                  className="mt-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800"
                >
                  {customers.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.company} ({c.id})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-4">
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <h2 className="font-display text-sm font-semibold text-slate-900">
                    Account &amp; Compliance Summary
                  </h2>
                  <dl className="mt-4 space-y-3 text-xs">
                    <div className="flex justify-between border-b border-slate-100 pb-2">
                      <dt className="text-slate-500">Total Volume</dt>
                      <dd className="font-mono font-semibold tabular-nums text-slate-900">
                        {formatCurrency(activeCustomer.totalVolume, 'USD', 0)}
                      </dd>
                    </div>
                    <div className="flex justify-between border-b border-slate-100 pb-2">
                      <dt className="text-slate-500">Linked Sub-Accounts</dt>
                      <dd className="font-mono tabular-nums text-slate-900">
                        {activeCustomer.accountCount}
                      </dd>
                    </div>
                    <div className="flex justify-between border-b border-slate-100 pb-2">
                      <dt className="text-slate-500">KYB Status</dt>
                      <dd className="inline-flex items-center gap-1 font-medium text-slate-900">
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                        {activeCustomer.kycVerified ? 'Verified' : 'Expired'}
                      </dd>
                    </div>
                    <div className="flex justify-between border-b border-slate-100 pb-2">
                      <dt className="text-slate-500">Settlement IBAN / Acct</dt>
                      <dd className="font-mono text-[11px] text-slate-800">
                        {activeCustomer.ibanOrAccount}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-slate-500">Jurisdiction</dt>
                      <dd className="text-slate-900">{activeCustomer.country}</dd>
                    </div>
                  </dl>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <h2 className="font-display text-sm font-semibold text-slate-900">
                    Customer Activity Timeline
                  </h2>
                  <div className="mt-4 space-y-3">
                    {activeCustomer.timeline.map((ev) => (
                      <div key={ev.id} className="border-b border-slate-100 pb-2.5 text-xs last:border-0">
                        <p className="font-medium text-slate-900">{ev.title}</p>
                        <p className="mt-0.5 text-[11px] text-slate-500">
                          {ev.category} · <span className="font-mono">{ev.timestamp}</span>
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-8">
                <div className="border-b border-slate-200 px-5 py-4">
                  <h2 className="font-display text-base font-semibold text-slate-900">
                    Customer Transaction &amp; Payment History
                  </h2>
                </div>
                {customerTransactions.length === 0 ? (
                  <div className="p-6">
                    <EmptyState
                      title="No recent transactions"
                      description="Transactions initiated by or for this customer will appear here."
                    />
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-slate-200 bg-slate-50 text-slate-500">
                        <tr>
                          <th className="px-5 py-3 font-medium">Tx ID</th>
                          <th className="px-4 py-3 font-medium">Counterparty</th>
                          <th className="px-4 py-3 font-medium">Rail</th>
                          <th className="px-4 py-3 text-right font-medium">Amount</th>
                          <th className="px-5 py-3 font-medium">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {customerTransactions.map((tx) => (
                          <tr
                            key={tx.id}
                            onClick={() => setSelectedTx(tx)}
                            className="cursor-pointer hover:bg-slate-50"
                          >
                            <td className="px-5 py-3 font-mono font-medium text-brand-700">
                              #{tx.id}
                            </td>
                            <td className="px-4 py-3 text-slate-900">{tx.counterparty}</td>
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
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <TransactionDrawer transaction={selectedTx} onClose={() => setSelectedTx(null)} />
    </div>
  );
}
