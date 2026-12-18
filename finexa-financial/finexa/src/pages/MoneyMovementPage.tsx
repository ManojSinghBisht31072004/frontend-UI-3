import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpDown, Plus, Search } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { TransactionDrawer } from '@/components/transactions/TransactionDrawer';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { Modal } from '@/components/ui/Modal';
import { Pagination } from '@/components/ui/Pagination';
import { SectionTabs } from '@/components/ui/SectionTabs';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useFinexaStore } from '@/hooks/useFinexaStore';
import { PaymentMethod, Transaction, TransactionStatus } from '@/types/finance';
import { formatCurrency } from '@/utils/formatters';

export function MoneyMovementPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    transactions,
    accounts,
    beneficiaries,
    transfers,
    customers,
    globalSearch,
    role,
    createPayment,
    createTransfer,
    addBeneficiary,
    retryTransaction,
    approveTransaction,
  } = useFinexaStore();

  const initialTab = (searchParams.get('tab') as 'transactions' | 'payments' | 'transfers') || 'transactions';
  const [activeTab, setActiveTab] = useState<'transactions' | 'payments' | 'transfers'>(initialTab);

  useEffect(() => {
    const t = searchParams.get('tab');
    if (t === 'transactions' || t === 'payments' || t === 'transfers') {
      setActiveTab(t);
    }
  }, [searchParams]);

  // Transactions table state
  const [search, setSearch] = useState(globalSearch);
  const [statusFilter, setStatusFilter] = useState<TransactionStatus | 'All'>('All');
  const [methodFilter, setMethodFilter] = useState<PaymentMethod | 'All'>('All');
  const [minAmount, setMinAmount] = useState('');
  const [sortField, setSortField] = useState<'date' | 'amount'>('date');
  const [sortAsc, setSortAsc] = useState(false);
  const [page, setPage] = useState(1);
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);

  useEffect(() => {
    setSearch(globalSearch);
  }, [globalSearch]);

  // Payment Creation state
  const [payForm, setPayForm] = useState({
    customerId: customers[0].id,
    amount: '24500',
    currency: 'USD' as 'USD' | 'EUR' | 'GBP',
    method: 'FedNow' as PaymentMethod,
    direction: 'Outgoing' as 'Incoming' | 'Outgoing',
  });
  const [payConfirmOpen, setPayConfirmOpen] = useState(false);
  const [payError, setPayError] = useState('');

  // Transfer Creation state
  const [transferForm, setTransferForm] = useState({
    type: 'Internal' as 'Internal' | 'Beneficiary Wire',
    fromAccount: `${accounts[0].name} (${accounts[0].accountNumber})`,
    toAccount: `${accounts[1].name} (${accounts[1].accountNumber})`,
    beneficiaryId: beneficiaries[0].id,
    amount: '50000',
    currency: 'USD' as 'USD' | 'EUR' | 'GBP',
    rail: 'FedNow' as PaymentMethod,
    memo: 'Operating liquidity allocation',
  });
  const [transferConfirmOpen, setTransferConfirmOpen] = useState(false);
  const [beneficiaryModalOpen, setBeneficiaryModalOpen] = useState(false);
  const [newBen, setNewBen] = useState({
    name: '',
    bankName: '',
    routingCode: '',
    accountMask: '**** 1029',
    rail: 'ACH' as PaymentMethod,
    currency: 'USD' as 'USD' | 'EUR' | 'GBP',
  });

  const canWrite = role !== 'Read-only Viewer';

  const filteredTx = useMemo(() => {
    const q = search.trim().toLowerCase();
    const min = Number(minAmount) || 0;
    return transactions
      .filter((tx) => {
        if (statusFilter !== 'All' && tx.status !== statusFilter) return false;
        if (methodFilter !== 'All' && tx.method !== methodFilter) return false;
        if (tx.amount < min) return false;
        if (
          q &&
          !tx.id.toLowerCase().includes(q) &&
          !tx.counterparty.toLowerCase().includes(q) &&
          !tx.customerName.toLowerCase().includes(q) &&
          !tx.method.toLowerCase().includes(q)
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortField === 'amount') {
          return sortAsc ? a.amount - b.amount : b.amount - a.amount;
        }
        const dtA = `${a.date} ${a.time}`;
        const dtB = `${b.date} ${b.time}`;
        return sortAsc ? dtA.localeCompare(dtB) : dtB.localeCompare(dtA);
      });
  }, [transactions, search, statusFilter, methodFilter, minAmount, sortField, sortAsc]);

  const pageSize = 6;
  const paginatedTx = filteredTx.slice((page - 1) * pageSize, page * pageSize);

  const handleTabChange = (next: string) => {
    setActiveTab(next as typeof activeTab);
    setSearchParams({ tab: next });
  };

  const handlePreparePayment = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number(payForm.amount);
    if (!numeric || numeric <= 0) {
      setPayError('Enter a valid payment amount greater than zero.');
      return;
    }
    setPayError('');
    setPayConfirmOpen(true);
  };

  const handleConfirmPayment = () => {
    const cust = customers.find((c) => c.id === payForm.customerId) ?? customers[0];
    createPayment({
      customerName: cust.company,
      customerId: cust.id,
      amount: Number(payForm.amount),
      currency: payForm.currency,
      method: payForm.method,
      direction: payForm.direction,
    });
    setPayConfirmOpen(false);
    handleTabChange('transactions');
  };

  const handleConfirmTransfer = () => {
    const ben = beneficiaries.find((b) => b.id === transferForm.beneficiaryId);
    const toLabel =
      transferForm.type === 'Internal'
        ? transferForm.toAccount
        : `${ben?.name ?? 'Beneficiary'} (${ben?.accountMask ?? '****'})`;
    createTransfer({
      fromAccount: transferForm.fromAccount,
      toLabel,
      type: transferForm.type,
      amount: Number(transferForm.amount),
      currency: transferForm.currency,
      rail: transferForm.rail,
      memo: transferForm.memo,
    });
    setTransferConfirmOpen(false);
  };

  return (
    <div>
      <SectionTabs
        activeTab={activeTab}
        onChange={handleTabChange}
        tabs={[
          { id: 'transactions', label: 'Transactions', count: transactions.length },
          {
            id: 'payments',
            label: 'Payments',
            count: transactions.filter((t) => t.status === 'Failed' || t.status === 'Pending').length,
          },
          { id: 'transfers', label: 'Transfers & Beneficiaries', count: transfers.length },
        ]}
      />

      <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
        {/* TAB 1: TRANSACTIONS */}
        {activeTab === 'transactions' && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                  Transaction Ledger
                </h1>
                <p className="mt-0.5 text-sm text-slate-500">
                  Click any transaction row to inspect its processing timeline and API payload.
                </p>
              </div>
              <Button
                size="sm"
                disabled={!canWrite}
                onClick={() => handleTabChange('payments')}
              >
                <Plus className="h-4 w-4" />
                <span>Create Payment</span>
              </Button>
            </div>

            {/* Filters Bar */}
            <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-5">
              <div className="relative lg:col-span-2">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Filter by ID, customer, counterparty..."
                  className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-xs focus:border-brand-600 focus:outline-none"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value as TransactionStatus | 'All');
                  setPage(1);
                }}
                aria-label="Filter by status"
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 focus:border-brand-600 focus:outline-none"
              >
                <option value="All">All Statuses</option>
                <option value="Completed">Completed</option>
                <option value="Pending">Pending</option>
                <option value="Processing">Processing</option>
                <option value="Failed">Failed</option>
                <option value="Reversed">Reversed</option>
              </select>

              <select
                value={methodFilter}
                onChange={(e) => {
                  setMethodFilter(e.target.value as PaymentMethod | 'All');
                  setPage(1);
                }}
                aria-label="Filter by payment method"
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 focus:border-brand-600 focus:outline-none"
              >
                <option value="All">All Payment Rails</option>
                <option value="FedNow">FedNow</option>
                <option value="ACH">ACH</option>
                <option value="SWIFT">SWIFT</option>
                <option value="SEPA">SEPA</option>
                <option value="CHIPS">CHIPS</option>
                <option value="Card">Card</option>
              </select>

              <input
                type="number"
                value={minAmount}
                onChange={(e) => {
                  setMinAmount(e.target.value);
                  setPage(1);
                }}
                placeholder="Min amount ($)"
                className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-mono tabular-nums focus:border-brand-600 focus:outline-none"
              />
            </div>

            {/* Data Table */}
            {paginatedTx.length === 0 ? (
              <EmptyState
                title="No matching transactions found"
                description="Adjust your search query, status filter, or minimum amount threshold."
                actionLabel="Reset Filters"
                onAction={() => {
                  setSearch('');
                  setStatusFilter('All');
                  setMethodFilter('All');
                  setMinAmount('');
                }}
              />
            ) : (
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-slate-200 bg-slate-50 text-slate-500">
                      <tr>
                        <th className="px-5 py-3 font-medium">Transaction ID</th>
                        <th className="px-4 py-3 font-medium">Customer &amp; Counterparty</th>
                        <th className="px-4 py-3 font-medium">Method</th>
                        <th className="px-4 py-3 font-medium">
                          <button
                            type="button"
                            onClick={() => {
                              setSortField('date');
                              setSortAsc(sortField === 'date' ? !sortAsc : false);
                            }}
                            className="inline-flex items-center gap-1 hover:text-slate-900"
                          >
                            <span>Date</span>
                            <ArrowUpDown className="h-3 w-3" />
                          </button>
                        </th>
                        <th className="px-4 py-3 text-right font-medium">
                          <button
                            type="button"
                            onClick={() => {
                              setSortField('amount');
                              setSortAsc(sortField === 'amount' ? !sortAsc : false);
                            }}
                            className="inline-flex items-center gap-1 hover:text-slate-900"
                          >
                            <span>Amount</span>
                            <ArrowUpDown className="h-3 w-3" />
                          </button>
                        </th>
                        <th className="px-5 py-3 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {paginatedTx.map((tx) => (
                        <tr
                          key={tx.id}
                          onClick={() => setSelectedTx(tx)}
                          className="cursor-pointer transition-colors hover:bg-slate-50"
                        >
                          <td className="px-5 py-3.5 font-mono font-medium text-brand-700">
                            #{tx.id}
                          </td>
                          <td className="px-4 py-3.5">
                            <p className="font-medium text-slate-900">{tx.customerName}</p>
                            <p className="text-[11px] text-slate-500">{tx.counterparty}</p>
                          </td>
                          <td className="px-4 py-3.5 text-slate-700">
                            {tx.method} · {tx.direction}
                          </td>
                          <td className="px-4 py-3.5 font-mono tabular-nums text-slate-600">
                            {tx.date} {tx.time}
                          </td>
                          <td className="px-4 py-3.5 text-right font-mono font-semibold tabular-nums text-slate-900">
                            {formatCurrency(tx.amount, tx.currency)}
                          </td>
                          <td className="px-5 py-3.5">
                            <StatusBadge label={tx.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <Pagination
                  page={page}
                  pageSize={pageSize}
                  totalItems={filteredTx.length}
                  onPageChange={setPage}
                />
              </div>
            )}
          </>
        )}

        {/* TAB 2: PAYMENTS */}
        {activeTab === 'payments' && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Create Payment Instruction
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Simulated payment orchestration form — no real funds are debited or moved.
              </p>

              <form onSubmit={handlePreparePayment} className="mt-5 space-y-4">
                {payError && (
                  <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                    {payError}
                  </p>
                )}

                <div>
                  <label className="block text-xs font-medium text-slate-700">Customer</label>
                  <select
                    value={payForm.customerId}
                    onChange={(e) => setPayForm({ ...payForm, customerId: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-brand-600 focus:outline-none"
                  >
                    {customers.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.company} ({c.id})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700">Direction</label>
                    <select
                      value={payForm.direction}
                      onChange={(e) =>
                        setPayForm({ ...payForm, direction: e.target.value as 'Incoming' | 'Outgoing' })
                      }
                      className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-brand-600 focus:outline-none"
                    >
                      <option value="Outgoing">Outgoing Payout</option>
                      <option value="Incoming">Incoming Collection</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700">Payment Rail</label>
                    <select
                      value={payForm.method}
                      onChange={(e) =>
                        setPayForm({ ...payForm, method: e.target.value as PaymentMethod })
                      }
                      className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-brand-600 focus:outline-none"
                    >
                      <option value="FedNow">FedNow (Instant)</option>
                      <option value="ACH">ACH Same-Day</option>
                      <option value="SWIFT">SWIFT Wire</option>
                      <option value="SEPA">SEPA Instant</option>
                      <option value="Card">Commercial Card</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2">
                    <label className="block text-xs font-medium text-slate-700">Amount</label>
                    <input
                      type="number"
                      min="1"
                      step="0.01"
                      value={payForm.amount}
                      onChange={(e) => setPayForm({ ...payForm, amount: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-sm tabular-nums focus:border-brand-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700">Currency</label>
                    <select
                      value={payForm.currency}
                      onChange={(e) =>
                        setPayForm({ ...payForm, currency: e.target.value as 'USD' | 'EUR' | 'GBP' })
                      }
                      className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-brand-600 focus:outline-none"
                    >
                      <option value="USD">USD</option>
                      <option value="EUR">EUR</option>
                      <option value="GBP">GBP</option>
                    </select>
                  </div>
                </div>

                <Button type="submit" className="w-full" disabled={!canWrite}>
                  {canWrite ? 'Review & Submit Payment' : 'Read-only Role (Disabled)'}
                </Button>
              </form>
            </div>

            <div className="space-y-5 lg:col-span-7">
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h2 className="font-display text-base font-semibold text-slate-900">
                  Exceptions &amp; Failed Payment Queue
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Items requiring manual retry or compliance sign-off before clearing.
                </p>

                <div className="mt-4 space-y-3">
                  {transactions
                    .filter((t) => t.status === 'Failed' || t.status === 'Pending' || t.status === 'Reversed')
                    .map((tx) => (
                      <div
                        key={tx.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 p-4"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setSelectedTx(tx)}
                              className="font-mono text-xs font-semibold text-brand-700 hover:underline"
                            >
                              #{tx.id}
                            </button>
                            <StatusBadge label={tx.status} />
                          </div>
                          <p className="mt-1 text-xs font-medium text-slate-900">
                            {tx.customerName} · {formatCurrency(tx.amount, tx.currency)} ({tx.method})
                          </p>
                          <p className="mt-0.5 text-[11px] text-slate-500">
                            {tx.flaggedReason || tx.errorDetail || 'Returned by beneficiary institution'}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          {tx.status === 'Failed' && (
                            <Button
                              size="sm"
                              disabled={!canWrite}
                              onClick={() => retryTransaction(tx.id)}
                            >
                              Retry Payment
                            </Button>
                          )}
                          {tx.status === 'Pending' && (
                            <Button
                              size="sm"
                              disabled={!canWrite}
                              onClick={() => approveTransaction(tx.id)}
                            >
                              Approve
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: TRANSFERS & BENEFICIARIES */}
        {activeTab === 'transfers' && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Initiate Treasury Transfer
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Move liquidity between internal accounts or dispatch verified beneficiary wires.
              </p>

              <div className="mt-4 inline-flex rounded-lg bg-slate-100 p-1">
                {(['Internal', 'Beneficiary Wire'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTransferForm({ ...transferForm, type: t })}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                      transferForm.type === t
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div className="mt-4 space-y-3.5">
                <div>
                  <label className="block text-xs font-medium text-slate-700">Source Account</label>
                  <select
                    value={transferForm.fromAccount}
                    onChange={(e) => setTransferForm({ ...transferForm, fromAccount: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs focus:border-brand-600 focus:outline-none"
                  >
                    {accounts.map((a) => (
                      <option key={a.id} value={`${a.name} (${a.accountNumber})`}>
                        {a.name} ({a.accountNumber}) — {formatCurrency(a.availableBalance, a.currency, 0)}
                      </option>
                    ))}
                  </select>
                </div>

                {transferForm.type === 'Internal' ? (
                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Destination Account
                    </label>
                    <select
                      value={transferForm.toAccount}
                      onChange={(e) => setTransferForm({ ...transferForm, toAccount: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs focus:border-brand-600 focus:outline-none"
                    >
                      {accounts.map((a) => (
                        <option key={a.id} value={`${a.name} (${a.accountNumber})`}>
                          {a.name} ({a.accountNumber})
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Verified Beneficiary
                    </label>
                    <select
                      value={transferForm.beneficiaryId}
                      onChange={(e) =>
                        setTransferForm({ ...transferForm, beneficiaryId: e.target.value })
                      }
                      className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs focus:border-brand-600 focus:outline-none"
                    >
                      {beneficiaries.map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.name} · {b.bankName} ({b.accountMask})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700">Amount</label>
                    <input
                      type="number"
                      min="1"
                      value={transferForm.amount}
                      onChange={(e) => setTransferForm({ ...transferForm, amount: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-sm tabular-nums focus:border-brand-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700">Rail</label>
                    <select
                      value={transferForm.rail}
                      onChange={(e) =>
                        setTransferForm({ ...transferForm, rail: e.target.value as PaymentMethod })
                      }
                      className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs focus:border-brand-600 focus:outline-none"
                    >
                      <option value="FedNow">FedNow</option>
                      <option value="ACH">ACH</option>
                      <option value="SWIFT">SWIFT</option>
                      <option value="SEPA">SEPA</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700">Memo / Reference</label>
                  <input
                    type="text"
                    value={transferForm.memo}
                    onChange={(e) => setTransferForm({ ...transferForm, memo: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-brand-600 focus:outline-none"
                  />
                </div>

                <Button
                  className="w-full"
                  disabled={!canWrite || Number(transferForm.amount) <= 0}
                  onClick={() => setTransferConfirmOpen(true)}
                >
                  Confirm &amp; Dispatch Transfer
                </Button>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-7">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-base font-semibold text-slate-900">
                    Verified Beneficiaries
                  </h2>
                  <Button
                    variant="secondary"
                    size="sm"
                    disabled={!canWrite}
                    onClick={() => setBeneficiaryModalOpen(true)}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Beneficiary</span>
                  </Button>
                </div>
                <div className="mt-4 divide-y divide-slate-100">
                  {beneficiaries.map((b) => (
                    <div key={b.id} className="flex items-center justify-between py-2.5 text-xs">
                      <div>
                        <p className="font-semibold text-slate-900">{b.name}</p>
                        <p className="text-slate-500">
                          {b.bankName} · <span className="font-mono">{b.routingCode}</span> ·{' '}
                          {b.accountMask}
                        </p>
                      </div>
                      <StatusBadge label="Active" tone="success" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <div className="border-b border-slate-200 px-5 py-3.5">
                  <h2 className="font-display text-base font-semibold text-slate-900">
                    Transfer History
                  </h2>
                </div>
                <div className="divide-y divide-slate-100">
                  {transfers.map((trf) => (
                    <div key={trf.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-xs">
                      <div>
                        <p className="font-semibold text-slate-900">
                          {trf.fromAccount} → {trf.toLabel}
                        </p>
                        <p className="mt-0.5 text-slate-500">
                          <span className="font-mono">{trf.id}</span> · {trf.rail} · {trf.date} ·{' '}
                          {trf.memo}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono font-semibold tabular-nums text-slate-900">
                          {formatCurrency(trf.amount, trf.currency)}
                        </span>
                        <StatusBadge label={trf.status} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <TransactionDrawer transaction={selectedTx} onClose={() => setSelectedTx(null)} />

      {/* Confirm Payment Modal */}
      <Modal
        open={payConfirmOpen}
        onClose={() => setPayConfirmOpen(false)}
        title="Confirm Payment Instruction"
        subtitle="Verify settlement parameters prior to simulated dispatch."
      >
        <div className="space-y-4 text-xs">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-1.5">
            <p className="text-slate-500">Amount &amp; Rail</p>
            <p className="font-display text-xl font-bold tabular-nums text-slate-900">
              {formatCurrency(Number(payForm.amount) || 0, payForm.currency)} · {payForm.method}
            </p>
            <p className="text-slate-600">Direction: {payForm.direction}</p>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" size="sm" onClick={() => setPayConfirmOpen(false)}>
              Cancel
            </Button>
            <Button size="sm" onClick={handleConfirmPayment}>
              Submit Payment
            </Button>
          </div>
        </div>
      </Modal>

      {/* Confirm Transfer Modal */}
      <Modal
        open={transferConfirmOpen}
        onClose={() => setTransferConfirmOpen(false)}
        title="Authorize Treasury Transfer"
        subtitle="Dual-control confirmation for liquidity movement."
      >
        <div className="space-y-4 text-xs">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-1.5">
            <p className="text-slate-500">{transferForm.type}</p>
            <p className="font-display text-xl font-bold tabular-nums text-slate-900">
              {formatCurrency(Number(transferForm.amount) || 0, transferForm.currency)}
            </p>
            <p className="text-slate-600">From: {transferForm.fromAccount}</p>
            <p className="text-slate-600">Memo: {transferForm.memo}</p>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" size="sm" onClick={() => setTransferConfirmOpen(false)}>
              Cancel
            </Button>
            <Button size="sm" onClick={handleConfirmTransfer}>
              Confirm Transfer
            </Button>
          </div>
        </div>
      </Modal>

      {/* Add Beneficiary Modal */}
      <Modal
        open={beneficiaryModalOpen}
        onClose={() => setBeneficiaryModalOpen(false)}
        title="Register Verified Beneficiary"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!newBen.name.trim() || !newBen.bankName.trim()) return;
            addBeneficiary(newBen);
            setBeneficiaryModalOpen(false);
            setNewBen({
              name: '',
              bankName: '',
              routingCode: '',
              accountMask: '**** 1029',
              rail: 'ACH',
              currency: 'USD',
            });
          }}
          className="space-y-3 text-xs"
        >
          <div>
            <label className="block font-medium text-slate-700">Beneficiary Name</label>
            <input
              type="text"
              required
              value={newBen.name}
              onChange={(e) => setNewBen({ ...newBen, name: e.target.value })}
              placeholder="Nordic Clearing Partners"
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block font-medium text-slate-700">Bank Institution</label>
            <input
              type="text"
              required
              value={newBen.bankName}
              onChange={(e) => setNewBen({ ...newBen, bankName: e.target.value })}
              placeholder="Citibank N.A."
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-medium text-slate-700">Routing / BIC</label>
              <input
                type="text"
                required
                value={newBen.routingCode}
                onChange={(e) => setNewBen({ ...newBen, routingCode: e.target.value })}
                placeholder="CITIUS33"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-sm"
              />
            </div>
            <div>
              <label className="block font-medium text-slate-700">Account Mask</label>
              <input
                type="text"
                required
                value={newBen.accountMask}
                onChange={(e) => setNewBen({ ...newBen, accountMask: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-sm"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" size="sm" type="button" onClick={() => setBeneficiaryModalOpen(false)}>
              Cancel
            </Button>
            <Button size="sm" type="submit">
              Save Beneficiary
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
