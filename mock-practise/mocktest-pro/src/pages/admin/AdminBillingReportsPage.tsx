import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { WorkspaceLayout } from '@/components/WorkspaceLayout';
import { WorkspaceTabs } from '@/components/WorkspaceTabs';
import { downloadCsvFile } from '@/utils/csv';

export const AdminBillingReportsPage: React.FC = () => {
  const {
    plans,
    purchases,
    webhookLogs,
    attempts,
    questions,
    subjects,
    updatePlanPrice,
  } = useApp();
  const [activeTab, setActiveTab] = useState<'plans' | 'payments' | 'reports'>(
    'plans'
  );
  const [editingPlanId, setEditingPlanId] = useState<string | null>(null);
  const [draftDisplayPrice, setDraftDisplayPrice] = useState('');

  const handleSavePrice = (planId: 'free' | 'monthly' | 'annual') => {
    const num = parseFloat(draftDisplayPrice.replace(/[^0-9.]/g, ''));
    if (Number.isNaN(num)) return;
    updatePlanPrice(planId, `$${num}`, Math.round(num * 100));
    setEditingPlanId(null);
  };

  const exportAttemptsReport = () => {
    const header =
      'attempt_id,student_name,test_title,subject,correct,total_questions,percentage,time_taken_sec,completed_at';
    const rows = attempts.map((a) => {
      const sub = subjects.find((s) => s.id === a.subjectId)?.name ?? a.subjectId;
      return [
        a.id,
        `"${a.studentName}"`,
        `"${a.testTitle}"`,
        `"${sub}"`,
        a.correctCount,
        a.totalQuestions,
        a.percentage,
        a.timeTakenSeconds,
        a.completedAt,
      ].join(',');
    });
    downloadCsvFile('mocktest-pro-student-performance.csv', [header, ...rows].join('\n'));
  };

  const exportQuestionsReport = () => {
    const header = 'question_id,subject,difficulty,status,created_by,prompt';
    const rows = questions.map((q) => {
      const sub = subjects.find((s) => s.id === q.subjectId)?.name ?? q.subjectId;
      return [
        q.id,
        `"${sub}"`,
        q.difficulty,
        q.isActive ? 'Active' : 'Inactive',
        `"${q.createdBy}"`,
        `"${q.prompt.replace(/"/g, '""')}"`,
      ].join(',');
    });
    downloadCsvFile('mocktest-pro-question-bank.csv', [header, ...rows].join('\n'));
  };

  const exportPaymentsReport = () => {
    const header = 'purchase_id,user_name,plan_name,amount_usd,status,stripe_session_id,created_at';
    const rows = purchases.map((p) =>
      [
        p.id,
        `"${p.userName}"`,
        `"${p.planName}"`,
        (p.amountCents / 100).toFixed(2),
        p.status,
        p.stripeSessionId,
        p.createdAt,
      ].join(',')
    );
    downloadCsvFile('mocktest-pro-payments.csv', [header, ...rows].join('\n'));
  };

  return (
    <WorkspaceLayout
      title="Plans, Payments & Reports"
      subtitle="Configure subscription plans, audit Stripe webhook events, and export CSV reports."
    >
      <div className="space-y-6">
        <WorkspaceTabs
          tabs={[
            { id: 'plans', label: 'Subscription Plans', count: plans.length },
            { id: 'payments', label: 'Payments & Webhooks', count: purchases.length },
            { id: 'reports', label: 'Export Reports' },
          ]}
          activeTab={activeTab}
          onChange={(id) => setActiveTab(id as 'plans' | 'payments' | 'reports')}
        />

        {activeTab === 'plans' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className="rounded-xl border border-[#E5E7EB] bg-white p-6 flex flex-col justify-between space-y-4"
              >
                <div>
                  <h2 className="font-display text-base font-semibold text-[#172033]">
                    {plan.name}
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">{plan.audience}</p>
                  <p className="mt-4 font-display text-2xl font-bold text-[#172033] tabular-nums">
                    {plan.priceMonthlyDisplay}
                    <span className="text-xs font-normal text-slate-500"> / mo</span>
                  </p>
                  <p className="text-xs text-slate-500">{plan.billingCycle}</p>
                </div>

                {editingPlanId === plan.id ? (
                  <div className="flex items-center gap-2 pt-3 border-t border-[#E5E7EB]">
                    <input
                      type="text"
                      value={draftDisplayPrice}
                      onChange={(e) => setDraftDisplayPrice(e.target.value)}
                      placeholder="e.g. 24"
                      className="w-24 rounded-lg border border-[#E5E7EB] px-2.5 py-1.5 text-xs font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => handleSavePrice(plan.id)}
                      className="rounded-lg bg-[#4F46E5] px-3 py-1.5 text-xs font-medium text-white cursor-pointer"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingPlanId(null)}
                      className="text-xs text-slate-500 cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingPlanId(plan.id);
                      setDraftDisplayPrice(plan.priceMonthlyDisplay.replace('$', ''));
                    }}
                    className="w-full rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#172033] hover:bg-slate-100 cursor-pointer"
                  >
                    Edit Plan Price
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'payments' && (
          <div className="space-y-6">
            <div className="rounded-xl border border-[#E5E7EB] bg-white overflow-x-auto">
              <div className="px-5 py-4 border-b border-[#E5E7EB]">
                <h2 className="font-display text-sm font-semibold text-[#172033]">
                  Demo Payment Ledger
                </h2>
              </div>
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E5E7EB] bg-[#F8FAFC] text-xs font-semibold text-slate-500">
                    <th className="px-5 py-3">Customer</th>
                    <th className="px-5 py-3">Plan</th>
                    <th className="px-5 py-3">Stripe Session</th>
                    <th className="px-5 py-3 text-right">Amount</th>
                    <th className="px-5 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB] text-sm">
                  {purchases.map((pur) => (
                    <tr key={pur.id}>
                      <td className="px-5 py-3 font-medium text-[#172033]">
                        {pur.userName}
                      </td>
                      <td className="px-5 py-3 text-slate-600">{pur.planName}</td>
                      <td className="px-5 py-3 font-mono text-xs text-slate-500">
                        {pur.stripeSessionId}
                      </td>
                      <td className="px-5 py-3 text-right font-mono tabular-nums">
                        ${(pur.amountCents / 100).toFixed(2)}
                      </td>
                      <td className="px-5 py-3 text-xs font-semibold">
                        <span
                          className={
                            pur.status === 'Succeeded'
                              ? 'text-[#16A34A]'
                              : 'text-slate-500'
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

            <div className="rounded-xl border border-[#E5E7EB] bg-white overflow-x-auto">
              <div className="px-5 py-4 border-b border-[#E5E7EB]">
                <h2 className="font-display text-sm font-semibold text-[#172033]">
                  Verified Stripe Webhook Events (Sample Log)
                </h2>
              </div>
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E5E7EB] bg-[#F8FAFC] text-xs font-semibold text-slate-500">
                    <th className="px-5 py-3">Event Type</th>
                    <th className="px-5 py-3">Stripe Event ID</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Summary</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB] text-xs">
                  {webhookLogs.map((wh) => (
                    <tr key={wh.id}>
                      <td className="px-5 py-3 font-mono text-[#172033]">
                        {wh.eventType}
                      </td>
                      <td className="px-5 py-3 font-mono text-slate-500">
                        {wh.stripeEventId}
                      </td>
                      <td className="px-5 py-3 font-semibold text-[#16A34A]">
                        {wh.status}
                      </td>
                      <td className="px-5 py-3 text-slate-600">{wh.summary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Student Performance Report',
                desc: 'Export all completed exam attempts, scores, percentages, and completion timestamps.',
                onExport: exportAttemptsReport,
              },
              {
                title: 'Question Bank Inventory',
                desc: 'Export every active and deactivated question across subjects with author attribution.',
                onExport: exportQuestionsReport,
              },
              {
                title: 'Subscription & Payment Ledger',
                desc: 'Export Stripe Checkout session records, plan tiers, and billing statuses.',
                onExport: exportPaymentsReport,
              },
            ].map((rep) => (
              <div
                key={rep.title}
                className="rounded-xl border border-[#E5E7EB] bg-white p-6 flex flex-col justify-between space-y-4"
              >
                <div>
                  <h3 className="font-display text-base font-semibold text-[#172033]">
                    {rep.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    {rep.desc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={rep.onExport}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#4F46E5] px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export CSV
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </WorkspaceLayout>
  );
};
