import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, BookOpen, FileQuestion, Users } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { WorkspaceLayout } from '@/components/WorkspaceLayout';
import { KpiCard } from '@/components/KpiCard';
import { SubjectBarChart } from '@/components/Charts';
import { formatMinutesLabel } from '@/utils/exam';

export const TeacherDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, subjects, questions, attempts } = useApp();

  const assignedSubjects = subjects.filter((s) =>
    currentUser.assignedSubjectIds.includes(s.id)
  );
  const assignedIds = new Set(assignedSubjects.map((s) => s.id));

  const scopedQuestions = questions.filter((q) => assignedIds.has(q.subjectId));
  const activeQuestionsCount = scopedQuestions.filter((q) => q.isActive).length;

  const scopedAttempts = attempts.filter((a) => assignedIds.has(a.subjectId));
  const avgStudentScore =
    scopedAttempts.length > 0
      ? Math.round(
          scopedAttempts.reduce((acc, a) => acc + a.percentage, 0) /
            scopedAttempts.length
        )
      : 0;

  const subjectPerformance = assignedSubjects.map((sub) => {
    const list = scopedAttempts.filter((a) => a.subjectId === sub.id);
    const avg =
      list.length > 0
        ? Math.round(list.reduce((acc, a) => acc + a.percentage, 0) / list.length)
        : 0;
    const qCount = scopedQuestions.filter(
      (q) => q.subjectId === sub.id && q.isActive
    ).length;
    return {
      label: sub.name,
      value: avg,
      color: sub.accentColor,
      meta: `${qCount} active Qs · ${list.length} attempts`,
    };
  });

  return (
    <WorkspaceLayout
      title="Teacher Overview"
      subtitle={`Scoped to your assigned subjects: ${
        assignedSubjects.map((s) => s.name).join(', ') || 'None assigned'
      }`}
      actions={
        <button
          type="button"
          onClick={() => navigate('/teacher/questions')}
          className="rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors whitespace-nowrap cursor-pointer"
        >
          Manage Question Bank
        </button>
      }
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard
            label="Assigned Subjects"
            value={assignedSubjects.length}
            detail={assignedSubjects.map((s) => s.code).join(' · ') || 'No access'}
            icon={BookOpen}
            tone="indigo"
          />
          <KpiCard
            label="Active Questions"
            value={activeQuestionsCount}
            detail={`${scopedQuestions.length} total in your bank`}
            icon={FileQuestion}
            tone="blue"
          />
          <KpiCard
            label="Student Attempts"
            value={scopedAttempts.length}
            detail="In your assigned subjects"
            icon={Users}
            tone="slate"
          />
          <KpiCard
            label="Avg Student Accuracy"
            value={`${avgStudentScore}%`}
            detail="Across scoped exam attempts"
            icon={Award}
            tone="green"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 rounded-xl border border-[#E5E7EB] bg-white p-6">
            <h2 className="font-display text-base font-semibold text-[#172033]">
              Performance in Assigned Subjects
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 mb-5">
              Average candidate score per assigned curriculum area
            </p>
            <SubjectBarChart items={subjectPerformance} />
          </div>

          <div className="lg:col-span-7 rounded-xl border border-[#E5E7EB] bg-white p-6">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h2 className="font-display text-base font-semibold text-[#172033]">
                  Recent Student Attempts
                </h2>
                <p className="text-xs text-slate-500">
                  Filtered strictly to your assigned subjects
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/teacher/performance')}
                className="text-xs font-medium text-[#4F46E5] hover:underline cursor-pointer"
              >
                Full Report →
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E5E7EB] text-xs font-semibold text-slate-500">
                    <th className="pb-2.5 pr-3">Student</th>
                    <th className="pb-2.5 pr-3">Test</th>
                    <th className="pb-2.5 pr-3 text-right">Score</th>
                    <th className="pb-2.5 text-right">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB] text-sm">
                  {scopedAttempts.slice(0, 5).map((att) => (
                    <tr key={att.id}>
                      <td className="py-3 pr-3 font-medium text-[#172033]">
                        {att.studentName}
                      </td>
                      <td className="py-3 pr-3 text-slate-600 truncate max-w-[220px]">
                        {att.testTitle}
                      </td>
                      <td className="py-3 pr-3 text-right font-mono font-semibold text-[#172033] tabular-nums">
                        {att.percentage}%
                      </td>
                      <td className="py-3 text-right font-mono text-xs text-slate-500 tabular-nums">
                        {formatMinutesLabel(att.timeTakenSeconds)}
                      </td>
                    </tr>
                  ))}
                  {scopedAttempts.length === 0 && (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-slate-500">
                        No student attempts recorded in your assigned subjects yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </WorkspaceLayout>
  );
};
