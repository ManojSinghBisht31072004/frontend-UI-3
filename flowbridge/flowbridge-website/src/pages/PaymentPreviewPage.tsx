import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Clock, ShieldCheck, XCircle } from 'lucide-react';
import { PublicHeader } from '../components/PublicHeader';
import { PublicFooter } from '../components/PublicFooter';
import { PaymentStatusLabel } from '../components/StatusLabels';
import { useAppContext } from '../context/AppContext';
import type { PaymentMethod, PaymentStatus } from '../types';
import { formatEur } from '../utils/formatters';

export function PaymentPreviewPage() {
  const [searchParams] = useSearchParams();
  const initialRef = searchParams.get('ref');
  const { applications, payments, updatePaymentSimulation } = useAppContext();

  const [selectedRef, setSelectedRef] = useState(
    initialRef && applications.some((a) => a.referenceNumber === initialRef)
      ? initialRef
      : applications[0].referenceNumber,
  );

  const application =
    applications.find((item) => item.referenceNumber === selectedRef) ?? applications[0];

  const [method, setMethod] = useState<PaymentMethod>(application.paymentMethod);

  const estimatedFee =
    method === 'Wise' ? 1.55 : Number((application.serviceFeeEur * 0.029).toFixed(2));
  const grandTotal = application.serviceFeeEur + estimatedFee;

  const setDemoPaymentState = (status: PaymentStatus) => {
    updatePaymentSimulation(application.referenceNumber, method, status);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FCF8F4]">
      <PublicHeader />

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="rounded-md border border-[#EBC8B1] bg-[#FBF0E8] px-4 py-3 text-sm text-[#A85426] mb-8">
          Frontend payment-flow demonstration only. No real PayPal or Wise charges are processed.
          Buttons below toggle simulated payment states for interface preview.
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1F1A17]">
              Payment Checkout Preview
            </h1>
            <p className="mt-1 text-sm text-[#66584F]">
              Inspect Wise and PayPal summary screens structured for future official API integration.
            </p>
          </div>
          <select
            aria-label="Select application reference"
            value={selectedRef}
            onChange={(e) => setSelectedRef(e.target.value)}
            className="rounded-md border border-[#DFCABB] bg-white px-3.5 py-2 text-sm text-[#26201D] focus:border-[#C4683F] focus:outline-none"
          >
            {applications.map((item) => (
              <option key={item.id} value={item.referenceNumber}>
                {item.referenceNumber} — {item.fullName}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Payment method selector & state simulation */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-xl border border-[#E7DBD1] bg-white p-6">
              <h2 className="text-base font-semibold text-[#1F1A17]">Choose Payment Method</h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {(['Wise', 'PayPal'] as PaymentMethod[]).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setMethod(option)}
                    className={`rounded-lg border p-4 text-left transition-colors cursor-pointer ${
                      method === option
                        ? 'border-[#C4683F] bg-[#F6ECE4]/50'
                        : 'border-[#E7DBD1] hover:bg-[#FCF8F4]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-base font-semibold text-[#1F1A17]">{option}</span>
                      <span className="text-xs font-mono text-[#66584F]">EUR</span>
                    </div>
                    <p className="mt-1.5 text-xs text-[#66584F]">
                      {option === 'Wise'
                        ? 'SEPA / European bank transfer demonstration flow.'
                        : 'Express digital wallet checkout demonstration flow.'}
                    </p>
                  </button>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-[#EFE3D8]">
                <p className="text-xs font-medium text-[#66584F] mb-3">
                  Simulate payment state for {application.referenceNumber}:
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setDemoPaymentState('pending')}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#EBC8B1] bg-[#FBF0E8] px-3.5 py-2 text-xs font-semibold text-[#A85426] hover:opacity-90 cursor-pointer"
                  >
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    Preview Pending
                  </button>
                  <button
                    type="button"
                    onClick={() => setDemoPaymentState('successful')}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#E6C3AA] bg-[#F6ECE4] px-3.5 py-2 text-xs font-semibold text-[#1F1A17] hover:opacity-90 cursor-pointer"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#C4683F]" aria-hidden="true" />
                    Preview Paid (Demo)
                  </button>
                  <button
                    type="button"
                    onClick={() => setDemoPaymentState('failed')}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#F6CDC9] bg-[#FEF3F2] px-3.5 py-2 text-xs font-semibold text-[#B42318] hover:opacity-90 cursor-pointer"
                  >
                    <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Preview Failed
                  </button>
                </div>
              </div>
            </div>

            {/* Transaction history */}
            <div className="rounded-xl border border-[#E7DBD1] bg-white overflow-hidden">
              <div className="px-6 py-4 border-b border-[#EFE3D8]">
                <h2 className="text-base font-semibold text-[#1F1A17]">Transaction History</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-[#FCF8F4] text-xs text-[#66584F]">
                    <tr>
                      <th className="px-5 py-3 text-left font-medium">Reference</th>
                      <th className="px-5 py-3 text-left font-medium">Method</th>
                      <th className="px-5 py-3 text-right font-medium">Amount</th>
                      <th className="px-5 py-3 text-left font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F2E8DF]">
                    {payments.slice(0, 6).map((tx) => (
                      <tr key={tx.id} className="hover:bg-[#FCF8F4]/70">
                        <td className="px-5 py-3 font-mono text-xs text-[#1F1A17]">
                          {tx.transactionRef}
                        </td>
                        <td className="px-5 py-3 text-[#26201D]">{tx.method}</td>
                        <td className="px-5 py-3 text-right font-mono tabular-nums text-[#26201D]">
                          {formatEur(tx.amountEur)}
                        </td>
                        <td className="px-5 py-3">
                          <PaymentStatusLabel status={tx.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Summary Card */}
          <aside className="lg:col-span-5">
            <div className="rounded-xl border border-[#E7DBD1] bg-white p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-[#1F1A17]">Payment Summary</h2>
                <PaymentStatusLabel status={application.paymentStatus} />
              </div>

              <dl className="divide-y divide-[#F2E8DF] text-sm">
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#66584F]">Application</dt>
                  <dd className="font-mono text-[#1F1A17]">{application.referenceNumber}</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#66584F]">Transaction Ref</dt>
                  <dd className="font-mono text-xs text-[#26201D]">{application.transactionRef}</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#66584F]">Service Fee</dt>
                  <dd className="font-mono tabular-nums text-[#26201D]">
                    {formatEur(application.serviceFeeEur)}
                  </dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#66584F]">{method} Handling Estimate</dt>
                  <dd className="font-mono tabular-nums text-[#26201D]">
                    {formatEur(estimatedFee)}
                  </dd>
                </div>
                <div className="flex justify-between py-3 text-base font-semibold">
                  <dt className="text-[#1F1A17]">Total (Demo)</dt>
                  <dd className="font-mono tabular-nums text-[#1F1A17]">{formatEur(grandTotal)}</dd>
                </div>
              </dl>

              <p className="flex items-start gap-2 rounded-md bg-[#FAF1E8] p-3 text-xs text-[#5F534A]">
                <ShieldCheck className="h-4 w-4 text-[#C4683F] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Structured with a provider adapter boundary so official PayPal Orders API and
                  Wise Transfers API credentials can be wired server-side later.
                </span>
              </p>

              <Link
                to={`/status/${application.referenceNumber}`}
                className="block w-full rounded-md border border-[#DFCABB] py-2.5 text-center text-sm font-semibold text-[#1F1A17] hover:bg-[#FCF8F4]"
              >
                Return to Submission Status
              </Link>
            </div>
          </aside>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
