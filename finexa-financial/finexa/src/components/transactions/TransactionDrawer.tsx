import { CheckCircle2, Clock, X, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useFinexaStore } from '@/hooks/useFinexaStore';
import { Transaction } from '@/types/finance';
import { formatCurrency } from '@/utils/formatters';

interface TransactionDrawerProps {
  transaction: Transaction | null;
  onClose: () => void;
}

export function TransactionDrawer({ transaction, onClose }: TransactionDrawerProps) {
  const { approveTransaction, flagTransaction, retryTransaction, role } = useFinexaStore();

  if (!transaction) return null;

  const canWrite = role !== 'Read-only Viewer';

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/40" role="dialog" aria-modal="true">
      <div className="flex h-full w-full max-w-xl flex-col border-l border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="font-mono text-base font-semibold text-slate-900">
                #{transaction.id}
              </h2>
              <StatusBadge label={transaction.status} />
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              {transaction.reference} · {transaction.date} {transaction.time}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close transaction details"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">
              {transaction.direction} Amount ({transaction.method})
            </p>
            <p className="mt-1 font-display text-2xl font-bold tabular-nums text-slate-900">
              {formatCurrency(transaction.amount, transaction.currency)}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Counterparty: <span className="font-medium text-slate-800">{transaction.counterparty}</span>
            </p>
          </div>

          {transaction.flaggedReason && (
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
              <p className="font-semibold">Compliance Review Required</p>
              <p className="mt-1">{transaction.flaggedReason}</p>
            </div>
          )}

          {transaction.errorDetail && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3.5 text-xs text-red-900">
              <p className="font-semibold">Failure / Return Diagnostic</p>
              <p className="mt-1 font-mono text-[11px]">{transaction.errorDetail}</p>
            </div>
          )}

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Customer & Payment Details
            </h3>
            <dl className="mt-3 grid grid-cols-2 gap-3 rounded-xl border border-slate-200 p-4 text-xs">
              <div>
                <dt className="text-slate-500">Customer</dt>
                <dd className="mt-0.5 font-medium text-slate-900">{transaction.customerName}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Customer ID</dt>
                <dd className="mt-0.5 font-mono text-slate-900">{transaction.customerId}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Rail & Currency</dt>
                <dd className="mt-0.5 font-medium text-slate-900">
                  {transaction.method} · {transaction.currency}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Processing Fee</dt>
                <dd className="mt-0.5 font-mono tabular-nums text-slate-900">
                  {formatCurrency(transaction.fee, transaction.currency)}
                </dd>
              </div>
            </dl>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Processing Timeline
            </h3>
            <div className="mt-3 space-y-3">
              {transaction.timeline.map((step, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  {step.state === 'done' && (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  )}
                  {step.state === 'current' && (
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  )}
                  {step.state === 'error' && (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  )}
                  <div className="min-w-0 flex-1 border-b border-slate-100 pb-2.5 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-slate-900">{step.label}</span>
                      <span className="font-mono text-slate-400 tabular-nums">{step.timestamp}</span>
                    </div>
                    <p className="mt-0.5 text-slate-500">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              API Response & Related Events
            </h3>
            <div className="mt-3 rounded-xl border border-slate-200 bg-slate-900 p-4 text-xs text-slate-100">
              <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
                <span>HTTP {transaction.apiResponseCode}</span>
                <span>{transaction.apiLatencyMs} ms</span>
              </div>
              <p className="mt-2 font-mono text-[11px] leading-relaxed text-slate-200">
                {transaction.apiSummary}
              </p>
            </div>
            <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
              {transaction.relatedEvents.map((ev) => (
                <li key={ev} className="font-mono text-[11px] text-slate-600">
                  • {ev}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
          <Button variant="secondary" size="sm" onClick={onClose}>
            Close
          </Button>
          <div className="flex items-center gap-2">
            {transaction.status === 'Pending' && (
              <>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={!canWrite}
                  onClick={() => flagTransaction(transaction.id)}
                >
                  Hold & Flag
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  disabled={!canWrite}
                  onClick={() => approveTransaction(transaction.id)}
                >
                  Approve Transaction
                </Button>
              </>
            )}
            {transaction.status === 'Failed' && (
              <Button
                variant="primary"
                size="sm"
                disabled={!canWrite}
                onClick={() => retryTransaction(transaction.id)}
              >
                Retry Payment
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
