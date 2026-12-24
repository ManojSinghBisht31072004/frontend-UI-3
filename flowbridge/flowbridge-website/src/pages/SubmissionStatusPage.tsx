import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  CreditCard,
  RefreshCw,
  XCircle,
} from 'lucide-react';
import { PublicHeader } from '../components/PublicHeader';
import { PublicFooter } from '../components/PublicFooter';
import { PaymentStatusLabel, SubmissionStatusLabel } from '../components/StatusLabels';
import { useAppContext } from '../context/AppContext';
import type { SubmissionStatus } from '../types';
import { formatEur, getSubmissionStatusMeta } from '../utils/formatters';

const STATUS_OPTIONS: Array<{ value: SubmissionStatus; label: string }> = [
  { value: 'draft', label: 'Draft' },
  { value: 'ready_to_submit', label: 'Ready to Submit' },
  { value: 'processing', label: 'Processing' },
  { value: 'submitted', label: 'Submitted' },
  { value: 'requires_attention', label: 'Requires Attention' },
  { value: 'failed', label: 'Failed' },
];

export function SubmissionStatusPage() {
  const { ref } = useParams();
  const { applications, updateApplicationStatus, retrySubmission } = useAppContext();

  const application =
    applications.find((item) => item.referenceNumber === ref) ?? applications[0];

  const meta = getSubmissionStatusMeta(application.status);

  return (
    <div className="min-h-screen flex flex-col bg-[#FCF8F4]">
      <PublicHeader />

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-mono text-[#66584F]">
              Reference · {application.referenceNumber}
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-[#1F1A17]">
              Submission Status
            </h1>
            <p className="mt-1 text-sm text-[#66584F]">{meta.description}</p>
          </div>
          <div className="flex items-center gap-2">
            <SubmissionStatusLabel status={application.status} />
          </div>
        </div>

        {/* Interactive demo state switcher so all 6 states can be inspected */}
        <div className="mt-6 rounded-lg border border-[#E7DBD1] bg-white p-4">
          <p className="text-xs font-medium text-[#66584F] mb-2.5">
            Preview status state (mock simulation):
          </p>
          <div className="flex flex-wrap gap-1.5">
            {STATUS_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => updateApplicationStatus(application.id, option.value)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  application.status === option.value
                    ? 'bg-[#1F1A17] text-white'
                    : 'bg-[#F6ECE4] text-[#5F534A] hover:bg-[#F6ECE4]'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Error / Action Banner when Failed or Requires Attention */}
        {(application.status === 'failed' || application.status === 'requires_attention') && (
          <div
            className={`mt-6 rounded-lg border p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between ${
              application.status === 'failed'
                ? 'border-[#F6CDC9] bg-[#FEF3F2]'
                : 'border-[#EBC8B1] bg-[#FBF0E8]'
            }`}
          >
            <div className="flex items-start gap-3">
              {application.status === 'failed' ? (
                <XCircle className="h-5 w-5 text-[#B42318] shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <AlertTriangle className="h-5 w-5 text-[#A85426] shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <div>
                <p
                  className={`text-sm font-semibold ${
                    application.status === 'failed' ? 'text-[#B42318]' : 'text-[#A85426]'
                  }`}
                >
                  {application.status === 'failed'
                    ? 'Mock submission delivery failed'
                    : 'Applicant follow-up required'}
                </p>
                <p className="mt-1 text-xs text-[#5F534A]">
                  {application.errorMessage ||
                    'Review supporting details or retry transfer against the mock sandbox endpoint.'}
                </p>
              </div>
            </div>
            {application.status === 'failed' && (
              <button
                type="button"
                onClick={() => retrySubmission(application.id)}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1F1A17] px-4 py-2 text-xs font-semibold text-white hover:bg-[#C4683F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Retry Submission (Demo)
              </button>
            )}
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Status timeline */}
          <section className="lg:col-span-7 rounded-xl border border-[#E7DBD1] bg-white p-6">
            <h2 className="text-base font-semibold text-[#1F1A17]">Status Timeline</h2>
            <ol className="mt-6 space-y-6">
              {application.timeline.map((event, idx) => {
                const isLast = idx === application.timeline.length - 1;
                const Icon =
                  event.state === 'completed'
                    ? CheckCircle2
                    : event.state === 'error'
                      ? XCircle
                      : event.state === 'warning'
                        ? AlertTriangle
                        : Clock;
                const iconColor =
                  event.state === 'completed'
                    ? 'text-[#C4683F]'
                    : event.state === 'error'
                      ? 'text-[#B42318]'
                      : event.state === 'warning'
                        ? 'text-[#A85426]'
                        : event.state === 'active'
                          ? 'text-[#1F1A17]'
                          : 'text-[#B3A499]';

                return (
                  <li key={event.id} className="relative flex gap-3.5">
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="absolute left-[9px] top-6 -bottom-5 w-px bg-[#E7DBD1]"
                      />
                    )}
                    <Icon className={`h-5 w-5 shrink-0 mt-0.5 ${iconColor}`} aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#1F1A17]">{event.title}</p>
                      <p className="mt-0.5 text-sm text-[#66584F]">{event.description}</p>
                      <p className="mt-1 text-xs font-mono tabular-nums text-[#66584F]">
                        {event.timestamp}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          {/* Filing & payment summary */}
          <aside className="lg:col-span-5 space-y-5">
            <div className="rounded-xl border border-[#E7DBD1] bg-white p-6 space-y-4">
              <h2 className="text-base font-semibold text-[#1F1A17]">Application Summary</h2>
              <dl className="divide-y divide-[#F2E8DF] text-sm">
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#66584F]">Applicant</dt>
                  <dd className="font-medium text-[#26201D]">{application.fullName}</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#66584F]">Service</dt>
                  <dd className="font-medium text-[#26201D] text-right">
                    {application.applicationType}
                  </dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#66584F]">Submitted</dt>
                  <dd className="font-mono tabular-nums text-[#26201D]">
                    {application.submittedAt}
                  </dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#66584F]">Preferred Date</dt>
                  <dd className="font-mono tabular-nums text-[#26201D]">
                    {application.preferredDate}
                  </dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#66584F]">Fee</dt>
                  <dd className="font-mono font-semibold tabular-nums text-[#1F1A17]">
                    {formatEur(application.serviceFeeEur)}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-xl border border-[#E7DBD1] bg-white p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-[#1F1A17] flex items-center gap-2">
                  <CreditCard className="h-4 w-4 text-[#C4683F]" aria-hidden="true" />
                  Payment Status
                </h2>
                <PaymentStatusLabel status={application.paymentStatus} />
              </div>
              <p className="text-xs font-mono text-[#66584F]">
                {application.paymentMethod} · {application.transactionRef}
              </p>
              <Link
                to={`/payments/preview?ref=${encodeURIComponent(application.referenceNumber)}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#1F1A17] px-4 py-2.5 text-sm font-semibold text-[#1F1A17] hover:bg-[#1F1A17] hover:text-white transition-colors"
              >
                Open Payment Preview
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="flex items-center justify-between text-xs text-[#66584F] px-1">
              <Link to="/dashboard" className="font-semibold text-[#C4683F] hover:underline">
                View in Customer Portal →
              </Link>
              <Link to="/apply" className="hover:text-[#1F1A17]">
                Start another filing
              </Link>
            </div>
          </aside>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
