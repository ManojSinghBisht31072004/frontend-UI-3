import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { WorkspaceLayout } from '@/components/WorkspaceLayout';
import { SubjectBarChart } from '@/components/Charts';
import { formatMinutesLabel } from '@/utils/exam';

export const TeacherPerformancePage: React.FC = () => {
  const { currentUser, subjects, attempts } = useApp();
  const [subjectFilter, setSubjectFilter] = useState('all');

  const assignedSubjects = subjects.filter((s) =>
    currentUser.assignedSubjectIds.includes(s.id)
  );
  const assignedIds = new Set(assignedSubjects.map((s) => s.id));

  const scopedAttempts = attempts.filter((a) => {
    if (!assignedIds.has(a.subjectId)) return false;
    if (subjectFilter !== 'all' && a.subjectId !== subjectFilter) return false;
    return true;
  });

  const barItems = assignedSubjects.map((sub) => {
    const list = attempts.filter((a) => a.subjectId === sub.id);
    const avg =
      list.length > 0
        ? Math.round(list.reduce((acc, a) => acc + a.percentage, 0) / list.length)
        : 0;
    return {
      label: sub.name,
      value: avg,
      color: sub.accentColor,
      meta: `${list.length} attempts`,
    };
  });

  return (
    <WorkspaceLayout
      title="Student Performance Analytics"
      subtitle="Monitor candidate accuracy and pacing across your assigned subjects."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-6">
          <h2 className="font-display text-base font-semibold text-[#172033] mb-4">
            Subject Mastery Summary
          </h2>
          <SubjectBarChart items={barItems} />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-base font-semibold text-[#172033]">
              Attempt Log ({scopedAttempts.length})
            </h2>
            <select
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value)}
              className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#172033]"
            >
              <option value="all">All Assigned Subjects</option>
              {assignedSubjects.map((s) => (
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
                  <th className="px-5 py-3.5">Student</th>
                  <th className="px-5 py-3.5">Subject</th>
                  <th className="px-5 py-3.5">Mock Test</th>
                  <th className="px-5 py-3.5 text-right">Score</th>
                  <th className="px-5 py-3.5 text-right">Time</th>
                  <th className="px-5 py-3.5">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] text-sm">
                {scopedAttempts.map((att) => {
                  const sub = subjects.find((s) => s.id === att.subjectId);
                  return (
                    <tr key={att.id}>
                      <td className="px-5 py-3.5 font-medium text-[#172033]">
                        {att.studentName}
                      </td>
                      <td className="px-5 py-3.5 text-slate-600">{sub?.name}</td>
                      <td className="px-5 py-3.5 text-slate-600">{att.testTitle}</td>
                      <td className="px-5 py-3.5 text-right font-mono font-semibold text-[#172033] tabular-nums">
                        {att.percentage}%
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono text-xs text-slate-500 tabular-nums">
                        {formatMinutesLabel(att.timeTakenSeconds)}
                      </td>
                      <td className="px-5 py-3.5 text-xs text-slate-500 tabular-nums">
                        {att.completedAt.slice(0, 10)}
                      </td>
                    </tr>
                  );
                })}
                {scopedAttempts.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-5 py-10 text-center text-slate-500">
                      No attempts found for the selected filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </WorkspaceLayout>
  );
};
