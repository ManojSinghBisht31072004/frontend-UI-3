import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { WorkspaceLayout } from '@/components/WorkspaceLayout';
import { WorkspaceTabs } from '@/components/WorkspaceTabs';
import { AccuracyDonutChart, SubjectBarChart } from '@/components/Charts';
import { formatMinutesLabel } from '@/utils/exam';

export const AttemptHistoryPage: React.FC = () => {
  const navigate = useNavigate();
  const { attempts, subjects } = useApp();
  const [activeTab, setActiveTab] = useState<'history' | 'breakdown'>('history');
  const [subjectFilter, setSubjectFilter] = useState('all');

  const studentAttempts = attempts.filter((a) => {
    if (a.studentId !== 'usr-stu-1') return false;
    if (subjectFilter !== 'all' && a.subjectId !== subjectFilter) return false;
    return true;
  });

  const latest = studentAttempts[0];

  const subjectSummary = subjects
    .filter((s) => s.isActive)
    .map((sub) => {
      const list = attempts.filter(
        (a) => a.studentId === 'usr-stu-1' && a.subjectId === sub.id
      );
      const avg =
        list.length > 0
          ? Math.round(list.reduce((acc, a) => acc + a.percentage, 0) / list.length)
          : 0;
      return {
        label: sub.name,
        value: avg,
        color: sub.accentColor,
        meta: `${list.length} ${list.length === 1 ? 'test' : 'tests'}`,
      };
    });

  return (
    <WorkspaceLayout
      title="Results & Attempt History"
      subtitle="Inspect past exam attempts, time taken, and question-by-question explanations."
    >
      <div className="space-y-6">
        <WorkspaceTabs
          tabs={[
            { id: 'history', label: 'Attempt History', count: studentAttempts.length },
            { id: 'breakdown', label: 'Subject Breakdown' },
          ]}
          activeTab={activeTab}
          onChange={(id) => setActiveTab(id as 'history' | 'breakdown')}
        />

        {activeTab === 'history' ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm text-slate-600">
                Showing {studentAttempts.length} completed mock test{' '}
                {studentAttempts.length === 1 ? 'attempt' : 'attempts'}.
              </p>
              <select
                value={subjectFilter}
                onChange={(e) => setSubjectFilter(e.target.value)}
                className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#172033] focus:border-[#4F46E5] focus:outline-none"
              >
                <option value="all">All Subjects</option>
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="rounded-xl border border-[#E5E7EB] bg-white overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E5E7EB] bg-[#F8FAFC] text-xs font-semibold text-slate-500">
                    <th className="px-5 py-3.5">Test Name</th>
                    <th className="px-5 py-3.5">Subject</th>
                    <th className="px-5 py-3.5 text-right">Score</th>
                    <th className="px-5 py-3.5 text-right">Time Taken</th>
                    <th className="px-5 py-3.5">Date</th>
                    <th className="px-5 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB] text-sm">
                  {studentAttempts.map((att) => {
                    const sub = subjects.find((s) => s.id === att.subjectId);
                    return (
                      <tr key={att.id} className="hover:bg-slate-50/70">
                        <td className="px-5 py-3.5 font-medium text-[#172033]">
                          {att.testTitle}
                        </td>
                        <td className="px-5 py-3.5 text-slate-600">
                          {sub?.name ?? 'General'}
                        </td>
                        <td className="px-5 py-3.5 text-right font-mono tabular-nums">
                          <span className="font-semibold text-[#172033]">
                            {att.percentage}%
                          </span>{' '}
                          <span className="text-xs text-slate-500">
                            ({att.correctCount}/{att.totalQuestions})
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right font-mono text-xs text-slate-600 tabular-nums">
                          {formatMinutesLabel(att.timeTakenSeconds)}
                        </td>
                        <td className="px-5 py-3.5 text-xs text-slate-500 tabular-nums">
                          {att.completedAt.slice(0, 10)}
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              navigate(`/test/${att.testId}/results/${att.id}`)
                            }
                            className="text-xs font-medium text-[#4F46E5] hover:underline cursor-pointer"
                          >
                            View Results
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  {studentAttempts.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-5 py-10 text-center text-slate-500">
                        No attempts found for this subject.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 rounded-xl border border-[#E5E7EB] bg-white p-6 flex flex-col items-center justify-center text-center">
              <p className="text-xs font-semibold text-slate-500 mb-4">
                Latest Exam Accuracy
              </p>
              {latest ? (
                <>
                  <AccuracyDonutChart
                    percentage={latest.percentage}
                    label="Score"
                    size={148}
                  />
                  <h3 className="mt-4 font-display text-base font-semibold text-[#172033]">
                    {latest.testTitle}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 tabular-nums">
                    {latest.correctCount} correct · {latest.incorrectCount} incorrect ·{' '}
                    {latest.unansweredCount} unanswered
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      navigate(`/test/${latest.testId}/results/${latest.id}`)
                    }
                    className="mt-4 rounded-lg border border-[#E5E7EB] px-4 py-2 text-xs font-medium text-[#172033] hover:bg-slate-50 cursor-pointer"
                  >
                    Open Full Review
                  </button>
                </>
              ) : (
                <p className="text-sm text-slate-500">No attempts recorded yet.</p>
              )}
            </div>

            <div className="lg:col-span-7 rounded-xl border border-[#E5E7EB] bg-white p-6">
              <h3 className="font-display text-base font-semibold text-[#172033] mb-4">
                Accuracy Across Subjects
              </h3>
              <SubjectBarChart items={subjectSummary} />
            </div>
          </div>
        )}
      </div>
    </WorkspaceLayout>
  );
};
