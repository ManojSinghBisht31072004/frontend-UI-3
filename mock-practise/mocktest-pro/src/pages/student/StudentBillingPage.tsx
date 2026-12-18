import React, { useState } from 'react';
import { Check, ShieldCheck } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { WorkspaceLayout } from '@/components/WorkspaceLayout';
import { WorkspaceTabs } from '@/components/WorkspaceTabs';
import { StripeDemoModal } from '@/components/StripeDemoModal';
import type { SubscriptionPlan } from '@/types';

export const StudentBillingPage: React.FC = () => {
  const { currentUser, plans, purchases, cancelDemoSubscription } = useApp();
  const [activeTab, setActiveTab] = useState<'plans' | 'history'>('plans');
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan | null>(null);
  const [confirmCancel, setConfirmCancel] = useState(false);

  const currentPlan = plans.find((p) => p.id === currentUser.planId) ?? plans[0];
  const studentPurchases = purchases.filter((p) => p.userId === currentUser.id);
  const latestActivePurchase = studentPurchases.find((p) => p.status === 'Succeeded');

  return (
    <WorkspaceLayout
      title="Plans & Billing"
      subtitle="Manage your subscription plan, renewal schedule, and Stripe Checkout settings."
    >
      <div className="space-y-6">
        <WorkspaceTabs
          tabs={[
            { id: 'plans', label: 'Subscription Plans' },
            { id: 'history', label: 'Status & Purchase History', count: studentPurchases.length },
          ]}
          activeTab={activeTab}
          onChange={(id) => setActiveTab(id as 'plans' | 'history')}
        />

        {activeTab === 'plans' ? (
          <div className="space-y-6">
            <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-slate-500">Current Demo Subscription</p>
                <p className="mt-1 font-display text-lg font-semibold text-[#172033]">
                  {currentPlan.name} · {currentPlan.testLimitLabel}
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <ShieldCheck className="h-4 w-4 text-[#16A34A]" />
                <span>Paid access is verified server-side via Stripe webhooks</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {plans.map((plan) => {
                const isCurrent = plan.id === currentPlan.id;
                return (
                  <div
                    key={plan.id}
                    className={`rounded-xl border bg-white p-6 flex flex-col justify-between ${
                      isCurrent
                        ? 'border-[#4F46E5] ring-1 ring-[#4F46E5]'
                        : 'border-[#E5E7EB]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-base font-semibold text-[#172033]">
                          {plan.name}
                        </h3>
                        {isCurrent && (
                          <span className="text-xs font-semibold text-[#4F46E5]">
                            Current Plan
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-slate-500">{plan.audience}</p>
                      <div className="mt-4 flex items-baseline gap-1">
                        <span className="font-display text-3xl font-bold text-[#172033] tabular-nums">
                          {plan.priceMonthlyDisplay}
                        </span>
                        <span className="text-xs text-slate-500">/ mo</span>
                      </div>
                      <p className="mt-1 text-xs text-slate-500">{plan.billingCycle}</p>

                      <ul className="mt-5 space-y-2 border-t border-[#E5E7EB] pt-4">
                        {plan.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2 text-xs text-slate-600">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#16A34A]" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      disabled={isCurrent}
                      onClick={() => setSelectedPlan(plan)}
                      className={`mt-6 w-full rounded-lg px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-slate-100 text-slate-400 cursor-default'
                          : 'bg-[#4F46E5] text-white hover:bg-indigo-700'
                      }`}
                    >
                      {isCurrent ? 'Active Demo Plan' : `Select ${plan.name}`}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-slate-500">Subscription Status</p>
                <p className="mt-1 font-display text-lg font-semibold text-[#172033]">
                  {currentPlan.name} —{' '}
                  <span className="text-[#16A34A]">
                    {currentPlan.id === 'free' ? 'Free Tier' : 'Active (Demo)'}
                  </span>
                </p>
                <p className="mt-1 text-xs text-slate-500 tabular-nums">
                  {latestActivePurchase?.renewsAt && currentPlan.id !== 'free'
                    ? `Next scheduled renewal: ${latestActivePurchase.renewsAt}`
                    : 'No active paid renewal scheduled'}
                </p>
              </div>

              {currentPlan.id !== 'free' && (
                <div>
                  {!confirmCancel ? (
                    <button
                      type="button"
                      onClick={() => setConfirmCancel(true)}
                      className="rounded-lg border border-red-200 bg-white px-4 py-2 text-xs font-medium text-red-700 hover:bg-red-50 cursor-pointer"
                    >
                      Cancel Subscription
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          cancelDemoSubscription();
                          setConfirmCancel(false);
                        }}
                        className="rounded-lg bg-red-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-red-700 cursor-pointer"
                      >
                        Confirm Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmCancel(false)}
                        className="rounded-lg border border-[#E5E7EB] px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
                      >
                        Keep Plan
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="rounded-xl border border-[#E5E7EB] bg-white overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E5E7EB] bg-[#F8FAFC] text-xs font-semibold text-slate-500">
                    <th className="px-5 py-3.5">Date</th>
                    <th className="px-5 py-3.5">Plan</th>
                    <th className="px-5 py-3.5">Stripe Session (Demo)</th>
                    <th className="px-5 py-3.5 text-right">Amount</th>
                    <th className="px-5 py-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB] text-sm">
                  {studentPurchases.map((pur) => (
                    <tr key={pur.id}>
                      <td className="px-5 py-3.5 text-xs text-slate-500 tabular-nums">
                        {pur.createdAt}
                      </td>
                      <td className="px-5 py-3.5 font-medium text-[#172033]">
                        {pur.planName}
                      </td>
                      <td className="px-5 py-3.5 font-mono text-xs text-slate-500">
                        {pur.stripeSessionId}
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono tabular-nums text-[#172033]">
                        ${(pur.amountCents / 100).toFixed(2)}
                      </td>
                      <td className="px-5 py-3.5 text-xs font-medium">
                        <span
                          className={
                            pur.status === 'Succeeded'
                              ? 'text-[#16A34A]'
                              : pur.status === 'Canceled'
                              ? 'text-slate-500'
                              : 'text-amber-600'
                          }
                        >
                          {pur.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <StripeDemoModal plan={selectedPlan} onClose={() => setSelectedPlan(null)} />
    </WorkspaceLayout>
  );
};
