import { useState, type FormEvent } from 'react';
import { CreditCard, Download, ShieldCheck, CheckCircle2, AlertTriangle } from 'lucide-react';
import { PatientShell } from '@/pages/portal/PatientShell';
import { useApp } from '@/context/AppContext';
import { downloadTextFile } from '@/utils/download';

export function PaymentHistoryPage() {
  const { appointments, transactions, payAppointmentCopay, showToast } = useApp();
  const pendingApt = appointments.find(
    (a) => a.paymentStatus === 'Pending' && a.status !== 'Cancelled'
  );
  const [simulateDecline, setSimulateDecline] = useState(false);

  const handleDownloadInvoice = (invoiceNumber: string, description: string, amount: number, status: string) => {
    const content = [
      'MEDSYNC HEALTH — SAMPLE PAYMENT RECEIPT (PROTOTYPE)',
      '======================================================',
      `Invoice Number: ${invoiceNumber}`,
      `Description: ${description}`,
      `Amount: $${amount}.00 USD`,
      `Payment Status: ${status}`,
      'Processor: Stripe Checkout Sandbox Simulation (No real charge occurred)',
    ].join('\n');
    downloadTextFile(`${invoiceNumber}.txt`, content);
    showToast(`Downloaded sample invoice ${invoiceNumber}.`);
  };

  return (
    <PatientShell>
      <div className="space-y-6">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#0B1F3A]">
            Billing &amp; Stripe Payment Simulation
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Simulated Stripe Checkout flow and downloadable invoice history. No real card numbers are
            collected or processed.
          </p>
        </div>

        {/* Simulated Stripe Checkout Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#454D9E] text-white">
                <CreditCard className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#0B1F3A]">
                  {pendingApt
                    ? `Pending Copay: ${pendingApt.doctorName} (${pendingApt.date})`
                    : 'All Scheduled Visit Copays Paid'}
                </h3>
                <p className="mt-0.5 text-xs text-slate-600">
                  {pendingApt
                    ? `Simulated Stripe Checkout Session · Amount due: $${pendingApt.copayAmount}.00`
                    : 'You can still simulate a test card transaction or book a new visit.'}
                </p>
              </div>
            </div>

            {pendingApt && (
              <div className="flex flex-col items-end gap-2">
                <button
                  type="button"
                  onClick={() => payAppointmentCopay(pendingApt.id, simulateDecline)}
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#454D9E] px-5 text-xs font-semibold text-white hover:bg-[#343C85] tabular-nums"
                >
                  <CreditCard className="h-4 w-4" />
                  Simulate Checkout (${pendingApt.copayAmount}.00)
                </button>
                <label className="flex items-center gap-1.5 text-xs text-slate-600">
                  <input
                    type="checkbox"
                    checked={simulateDecline}
                    onChange={(e) => setSimulateDecline(e.target.checked)}
                    className="h-3.5 w-3.5 accent-amber-600"
                  />
                  Test declined payment webhook
                </label>
              </div>
            )}
          </div>
        </div>

        {/* Transaction History Table */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="text-base font-bold text-[#0B1F3A]">Transaction History</h3>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-2.5 pr-4 font-semibold">Invoice</th>
                  <th className="py-2.5 pr-4 font-semibold">Description</th>
                  <th className="py-2.5 pr-4 font-semibold">Date</th>
                  <th className="py-2.5 pr-4 font-semibold">Amount</th>
                  <th className="py-2.5 pr-4 font-semibold">Status</th>
                  <th className="py-2.5 font-semibold text-right">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50/70">
                    <td className="py-3 pr-4 font-mono text-xs text-slate-700">
                      {tx.invoiceNumber}
                    </td>
                    <td className="py-3 pr-4">
                      <p className="font-medium text-[#0B1F3A]">{tx.description}</p>
                      <p className="text-xs text-slate-500">{tx.method}</p>
                    </td>
                    <td className="py-3 pr-4 text-xs text-slate-600">{tx.date}</td>
                    <td className="py-3 pr-4 font-semibold text-[#0B1F3A]">${tx.amount}.00</td>
                    <td className="py-3 pr-4">
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold ${
                          tx.status === 'Succeeded'
                            ? 'text-[#0B6B61]'
                            : tx.status === 'Failed'
                              ? 'text-red-600'
                              : 'text-amber-700'
                        }`}
                      >
                        {tx.status === 'Succeeded' ? (
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        ) : tx.status === 'Failed' ? (
                          <AlertTriangle className="h-3.5 w-3.5" />
                        ) : null}
                        {tx.status}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          handleDownloadInvoice(
                            tx.invoiceNumber,
                            tx.description,
                            tx.amount,
                            tx.status
                          )
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Invoice
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </PatientShell>
  );
}

export function InsuranceInfoPage() {
  const { patientProfile, updatePatientProfile } = useApp();
  const [provider, setProvider] = useState(patientProfile.insuranceProvider);
  const [memberId, setMemberId] = useState(patientProfile.memberId);
  const [groupNumber, setGroupNumber] = useState(patientProfile.groupNumber);

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    updatePatientProfile({
      insuranceProvider: provider,
      memberId,
      groupNumber,
      coverageStatus: 'Verified via Demo API',
    });
  };

  return (
    <PatientShell>
      <div className="space-y-6">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#0B1F3A]">Insurance Information</h2>
          <p className="mt-1 text-sm text-slate-600">
            Fictional sample coverage details used to demonstrate real-time eligibility verification.
          </p>
        </div>

        <form
          onSubmit={handleSave}
          className="max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
        >
          <div className="flex items-center justify-between rounded-xl bg-[#EDF9F7] px-4 py-3 text-xs font-semibold text-[#0B6B61]">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4" />
              {patientProfile.coverageStatus}
            </span>
            <span className="tabular-nums">Primary Care Copay: ${patientProfile.copay}</span>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Insurance Carrier (Sample)
            </label>
            <input
              type="text"
              value={provider}
              onChange={(e) => setProvider(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#0D9488]"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700">Member ID</label>
              <input
                type="text"
                value={memberId}
                onChange={(e) => setMemberId(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-mono outline-none focus:border-[#0D9488]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Group Number</label>
              <input
                type="text"
                value={groupNumber}
                onChange={(e) => setGroupNumber(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-mono outline-none focus:border-[#0D9488]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="rounded-xl bg-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B7C72]"
          >
            Re-verify Sample Eligibility
          </button>
        </form>
      </div>
    </PatientShell>
  );
}
