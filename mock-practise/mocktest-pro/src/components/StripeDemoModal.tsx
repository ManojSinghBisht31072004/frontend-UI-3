import React from 'react';
import { ShieldCheck, X } from 'lucide-react';
import type { SubscriptionPlan } from '@/types';

interface StripeDemoModalProps {
  plan: SubscriptionPlan | null;
  onClose: () => void;
}

export const StripeDemoModal: React.FC<StripeDemoModalProps> = ({ plan, onClose }) => {
  if (!plan) return null;

  const hasStripeKey = Boolean(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <div
        className="w-full max-w-lg rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-lg"
        role="dialog"
        aria-modal="true"
        aria-labelledby="stripe-modal-title"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#4F46E5]">Stripe Checkout Structure</p>
            <h3 id="stripe-modal-title" className="mt-1 font-display text-lg font-semibold text-[#172033]">
              Upgrade to {plan.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-4">
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-medium text-[#172033]">{plan.name}</span>
            <span className="font-mono text-base font-semibold text-[#172033] tabular-nums">
              {plan.priceMonthlyDisplay}/mo · {plan.billingCycle}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">{plan.audience}</p>
        </div>

        <div className="mt-4 space-y-3 text-sm text-slate-600">
          <div className="flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50/70 p-3.5 text-amber-900">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <div className="text-xs leading-relaxed">
              <p className="font-semibold">Backend Webhook Verification Required</p>
              <p className="mt-1">
                {hasStripeKey
                  ? 'Stripe publishable key detected, but this static frontend demo does not run the Flask webhook endpoint. Paid entitlements are never granted from a frontend button click.'
                  : 'Stripe test mode credentials and backend webhook endpoints are not configured in this standalone frontend preview. No payment was processed and your plan was not upgraded client-side.'}
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-[#E5E7EB] p-3.5 text-xs text-slate-600 space-y-1.5">
            <p className="font-semibold text-[#172033]">Production Checkout Flow</p>
            <p>1. Client posts selected plan ID to Flask <span className="font-mono">POST /payments/create-checkout-session</span>.</p>
            <p>2. User completes payment on Stripe-hosted Checkout in Test Mode (no card data stored locally).</p>
            <p>3. Backend verifies <span className="font-mono">Stripe-Signature</span> on <span className="font-mono">checkout.session.completed</span> idempotently before granting access.</p>
          </div>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors cursor-pointer"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};
