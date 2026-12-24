import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminLayout } from '../components/AdminLayout';
import { PaymentStatusLabel } from '../components/StatusLabels';
import { useAppContext } from '../context/AppContext';
import type { PaymentMethod, PaymentStatus } from '../types';
import { formatEur } from '../utils/formatters';

export function AdminPaymentsPage() {
  const { payments } = useAppContext();
  const [methodFilter, setMethodFilter] = useState<'all' | PaymentMethod>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | PaymentStatus>('all');

  const filtered = payments.filter((tx) => {
    const matchMethod = methodFilter === 'all' || tx.method === methodFilter;
    const matchStatus = statusFilter === 'all' || tx.status === statusFilter;
    return matchMethod && matchStatus;
  });

  const totalSuccessful = payments
    .filter((p) => p.status === 'successful')
    .reduce((sum, p) => sum + p.amountEur, 0);

  return (
    <AdminLayout
      title="Payments"
      subtitle="Demonstration PayPal and Wise ledger across customer applications."
      headerAction={
        <Link
          to="/payments/preview"
          className="rounded-md border border-[#1F1A17] px-3.5 py-2 text-xs font-semibold text-[#1F1A17] hover:bg-[#1F1A17] hover:text-white transition-colors whitespace-nowrap"
        >
          Open Checkout Preview
        </Link>
      }
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-[#E7DBD1] bg-white p-5">
            <p className="text-xs text-[#66584F]">Recorded Volume (Demo)</p>
            <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-[#1F1A17]">
              {formatEur(totalSuccessful)}
            </p>
          </div>
          <div className="rounded-xl border border-[#E7DBD1] bg-white p-5">
            <p className="text-xs text-[#66584F]">Pending Orders</p>
            <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-[#A85426]">
              {payments.filter((p) => p.status === 'pending').length}
            </p>
          </div>
          <div className="rounded-xl border border-[#E7DBD1] bg-white p-5">
            <p className="text-xs text-[#66584F]">Failed Transactions</p>
            <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-[#B42318]">
              {payments.filter((p) => p.status === 'failed').length}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Filter by method"
            value={methodFilter}
            onChange={(e) => setMethodFilter(e.target.value as 'all' | PaymentMethod)}
            className="rounded-md border border-[#DFCABB] bg-white px-3.5 py-2 text-sm focus:border-[#C4683F] focus:outline-none"
          >
            <option value="all">All methods</option>
            <option value="Wise">Wise</option>
            <option value="PayPal">PayPal</option>
          </select>

          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | PaymentStatus)}
            className="rounded-md border border-[#DFCABB] bg-white px-3.5 py-2 text-sm focus:border-[#C4683F] focus:outline-none"
          >
            <option value="all">All payment states</option>
            <option value="successful">Paid (Demo)</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
          </select>
        </div>

        <div className="rounded-xl border border-[#E7DBD1] bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-[#FCF8F4] text-xs text-[#66584F]">
                <tr>
                  <th className="px-5 py-3 text-left font-medium">Transaction Ref</th>
                  <th className="px-5 py-3 text-left font-medium">Customer</th>
                  <th className="px-5 py-3 text-left font-medium">Method</th>
                  <th className="px-5 py-3 text-right font-medium">Amount</th>
                  <th className="px-5 py-3 text-left font-medium">Status</th>
                  <th className="px-5 py-3 text-right font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2E8DF]">
                {filtered.map((tx) => (
                  <tr key={tx.id} className="hover:bg-[#FCF8F4]/70">
                    <td className="px-5 py-3.5 font-mono text-xs text-[#1F1A17]">
                      {tx.transactionRef}
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-[#26201D]">{tx.customerName}</p>
                      <p className="text-xs font-mono text-[#66584F]">{tx.referenceNumber}</p>
                    </td>
                    <td className="px-5 py-3.5 text-[#26201D]">{tx.method}</td>
                    <td className="px-5 py-3.5 text-right font-mono tabular-nums text-[#26201D]">
                      {formatEur(tx.amountEur)}
                    </td>
                    <td className="px-5 py-3.5">
                      <PaymentStatusLabel status={tx.status} />
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <Link
                        to={`/payments/preview?ref=${encodeURIComponent(tx.referenceNumber)}`}
                        className="text-xs font-semibold text-[#C4683F] hover:text-[#1F1A17]"
                      >
                        Simulate
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
