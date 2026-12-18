import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, CreditCard, FileQuestion, Users } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { WorkspaceLayout } from '@/components/WorkspaceLayout';
import { KpiCard } from '@/components/KpiCard';
import { PerformanceAreaChart, SubjectBarChart } from '@/components/Charts';

export const AdminDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { users, questions, attempts, subjects, purchases } = useApp();
  const [activityTab, setActivityTab] = useState<'registrations' | 'payments'>(
    'registrations'
  );

  const studentCount = users.filter((u) => u.role === 'student').length;
  const teacherCount = users.filter((u) => u.role === 'teacher').length;
  const activeSubs = users.filter(
    (u) => u.role === 'student' && u.planId !== 'free'
  ).length;

  const subjectCoverage = subjects.map((sub) => {
    const qCount = questions.filter(
      (q) => q.subjectId === sub.id && q.isActive
    ).length;
    const pct = Math.min(100, Math.round((qCount / 10) * 100));
    return {
      label: sub.name,
      value: pct,
      color: sub.accentColor,
      meta: `${qCount} active questions`,
    };
  });

  const activityTrend = [
    { label: 'Mon', value: 58 },
    { label: 'Tue', value: 64 },
    { label: 'Wed', value: 72 },
    { label: 'Thu', value: 68 },
    { label: 'Fri', value: 81 },
    { label: 'Sat', value: 86 },
    { label: 'Sun', value: 90 },
  ];

  return (
    <WorkspaceLayout
      title="Administrator Overview"
      subtitle="Platform health, curriculum scale, recent registrations, and payment activity."
      actions={
        <button
          type="button"
          onClick={() => navigate('/admin/curriculum')}
          className="rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors whitespace-nowrap cursor-pointer"
        >
          Manage Curriculum
        </button>
      }
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard
            label="Platform Users"
            value={studentCount + teacherCount}
            detail={`${studentCount} students · ${teacherCount} teachers`}
            icon={Users}
            tone="indigo"
          />
          <KpiCard
            label="Question Bank"
            value={questions.length}
            detail={`${questions.filter((q) => q.isActive).length} active items`}
            icon={FileQuestion}
            tone="blue"
          />
          <KpiCard
            label="Tests Attempted"
            value={attempts.length}
            detail="Completed mock exam sessions"
            icon={BookOpen}
            tone="slate"
          />
          <KpiCard
            label="Active Subscriptions"
            value={activeSubs}
            detail="Demo paid student plans"
            icon={CreditCard}
            tone="green"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-xl border border-[#E5E7EB] bg-white p-6">
            <h2 className="font-display text-base font-semibold text-[#172033]">
              Weekly Exam Engagement Index
            </h2>
            <p className="text-xs text-slate-500 mb-4">
              Sample 7-day completion trend across active cohorts
            </p>
            <PerformanceAreaChart data={activityTrend} />
          </div>

          <div className="lg:col-span-5 rounded-xl border border-[#E5E7EB] bg-white p-6">
            <h2 className="font-display text-base font-semibold text-[#172033]">
              Question Coverage by Subject
            </h2>
            <p className="text-xs text-slate-500 mb-5">
              Target readiness benchmark: 10+ active items per subject
            </p>
            <SubjectBarChart items={subjectCoverage} />
          </div>
        </div>

        {/* Tabbed Secondary Activity Table */}
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E5E7EB]">
            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setActivityTab('registrations')}
                className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  activityTab === 'registrations'
                    ? 'bg-white text-[#172033] shadow-xs'
                    : 'text-slate-600 hover:text-[#172033]'
                }`}
              >
                Recent Registrations
              </button>
              <button
                type="button"
                onClick={() => setActivityTab('payments')}
                className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  activityTab === 'payments'
                    ? 'bg-white text-[#172033] shadow-xs'
                    : 'text-slate-600 hover:text-[#172033]'
                }`}
              >
                Payment Activity
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                navigate(
                  activityTab === 'registrations' ? '/admin/users' : '/admin/billing'
                )
              }
              className="text-xs font-medium text-[#4F46E5] hover:underline cursor-pointer"
            >
              View All →
            </button>
          </div>

          {activityTab === 'registrations' ? (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E5E7EB] text-xs font-semibold text-slate-500">
                    <th className="pb-2.5 pr-4">User</th>
                    <th className="pb-2.5 pr-4">Role</th>
                    <th className="pb-2.5 pr-4">Plan</th>
                    <th className="pb-2.5 pr-4">Joined</th>
                    <th className="pb-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB] text-sm">
                  {users.slice(0, 5).map((u) => (
                    <tr key={u.id}>
                      <td className="py-3 pr-4">
                        <p className="font-medium text-[#172033]">{u.name}</p>
                        <p className="text-xs text-slate-500">{u.email}</p>
                      </td>
                      <td className="py-3 pr-4 capitalize text-slate-600">{u.role}</td>
                      <td className="py-3 pr-4 capitalize text-slate-600">{u.planId}</td>
                      <td className="py-3 pr-4 text-xs text-slate-500 tabular-nums">
                        {u.joinedAt}
                      </td>
                      <td className="py-3 text-xs font-semibold">
                        <span
                          className={
                            u.status === 'Active' ? 'text-[#16A34A]' : 'text-amber-600'
                          }
                        >
                          {u.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E5E7EB] text-xs font-semibold text-slate-500">
                    <th className="pb-2.5 pr-4">Customer</th>
                    <th className="pb-2.5 pr-4">Plan</th>
                    <th className="pb-2.5 pr-4 text-right">Amount</th>
                    <th className="pb-2.5 pr-4">Date</th>
                    <th className="pb-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB] text-sm">
                  {purchases.map((pur) => (
                    <tr key={pur.id}>
                      <td className="py-3 pr-4 font-medium text-[#172033]">
                        {pur.userName}
                      </td>
                      <td className="py-3 pr-4 text-slate-600">{pur.planName}</td>
                      <td className="py-3 pr-4 text-right font-mono tabular-nums text-[#172033]">
                        ${(pur.amountCents / 100).toFixed(2)}
                      </td>
                      <td className="py-3 pr-4 text-xs text-slate-500 tabular-nums">
                        {pur.createdAt}
                      </td>
                      <td className="py-3 text-xs font-semibold">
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
          )}
        </div>
      </div>
    </WorkspaceLayout>
  );
};
