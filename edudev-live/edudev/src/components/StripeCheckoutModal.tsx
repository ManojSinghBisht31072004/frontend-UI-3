import { useState, type FormEvent } from 'react';
import { X, CreditCard, Lock, CheckCircle2, Sparkles } from 'lucide-react';
import { useAppState } from '@/hooks/useAppState';

interface StripeCheckoutModalProps {
  open: boolean;
  onClose: () => void;
  defaultMode?: 'trial' | 'pass';
}

export function StripeCheckoutModal({
  open,
  onClose,
  defaultMode = 'pass',
}: StripeCheckoutModalProps) {
  const { completeStripeCheckout } = useAppState();
  const [selectedPlan, setSelectedPlan] = useState<'trial' | 'pass'>(defaultMode);
  const [parentEmail, setParentEmail] = useState('elena.kim@parent.demo');
  const [studentName, setStudentName] = useState('Alex Kim');
  const [cardNumber, setCardNumber] = useState('4242 4242 4242 4242');
  const [expiry, setExpiry] = useState('09/28');
  const [cvc, setCvc] = useState('424');
  const [promo, setPromo] = useState('');
  const [completed, setCompleted] = useState(false);

  if (!open) return null;

  const hasDiscount = promo.trim().toUpperCase() === 'EDUDEV10';
  const amountLabel =
    selectedPlan === 'trial'
      ? '€/$0.00 today (7-Day Free Trial)'
      : hasDiscount
        ? '€/$44.10/mo'
        : '€/$49.00/mo';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const digits = cardNumber.replace(/\D/g, '');
    const last4 = digits.slice(-4) || '4242';
    completeStripeCheckout(
      selectedPlan === 'trial' ? 'Free Starter Trial' : 'Monthly Live Pass',
      selectedPlan === 'trial' ? '€/$0.00' : hasDiscount ? '€/$44.10' : '€/$49.00',
      last4
    );
    setCompleted(true);
  };

  const resetAndClose = () => {
    setCompleted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs">
      <div className="fixed inset-0" onClick={resetAndClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <CreditCard className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Stripe-Secured Checkout (Simulated)</h3>
              <p className="text-xs text-slate-500">Instant access to live classes, replays & grading</p>
            </div>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close checkout"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-200/60 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {completed ? (
          <div className="space-y-4 p-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h4 className="text-lg font-bold text-slate-900">Enrollment Confirmed!</h4>
            <p className="text-sm text-slate-600">
              {studentName} is enrolled in{' '}
              <span className="font-semibold text-slate-900">
                {selectedPlan === 'trial' ? 'Free Starter Trial' : 'Monthly Live Pass'}
              </span>
              . Your invoice has been added to the Parent Billing Portal.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 cursor-pointer"
            >
              Return to EduDev Live
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-6">
            <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setSelectedPlan('pass')}
                className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  selectedPlan === 'pass'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Monthly Live Pass (€/$49/mo)
              </button>
              <button
                type="button"
                onClick={() => setSelectedPlan('trial')}
                className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  selectedPlan === 'trial'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Free 7-Day Trial (€/$0)
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="block text-xs font-medium text-slate-700">
                Student Name
                <input
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
                />
              </label>
              <label className="block text-xs font-medium text-slate-700">
                Parent / Billing Email
                <input
                  required
                  type="email"
                  value={parentEmail}
                  onChange={(e) => setParentEmail(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
                />
              </label>
            </div>

            {selectedPlan === 'pass' && (
              <>
                <label className="block text-xs font-medium text-slate-700">
                  Card Number (Demo)
                  <input
                    required
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 font-mono-code text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
                  />
                </label>

                <div className="grid grid-cols-3 gap-3">
                  <label className="block text-xs font-medium text-slate-700">
                    Expiry
                    <input
                      required
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 font-mono-code text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
                    />
                  </label>
                  <label className="block text-xs font-medium text-slate-700">
                    CVC
                    <input
                      required
                      value={cvc}
                      onChange={(e) => setCvc(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 font-mono-code text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
                    />
                  </label>
                  <label className="block text-xs font-medium text-slate-700">
                    Promo (EDUDEV10)
                    <input
                      value={promo}
                      onChange={(e) => setPromo(e.target.value)}
                      placeholder="Optional"
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
                    />
                  </label>
                </div>
              </>
            )}

            <div className="flex items-center justify-between rounded-xl bg-indigo-50/70 px-4 py-3 text-xs">
              <span className="font-medium text-indigo-900 flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
                Total due today
              </span>
              <span className="font-bold text-indigo-950 tabular-nums">{amountLabel}</span>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 cursor-pointer"
            >
              <Lock className="h-4 w-4" />
              {selectedPlan === 'trial' ? 'Activate Free Trial' : `Pay ${amountLabel}`}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
