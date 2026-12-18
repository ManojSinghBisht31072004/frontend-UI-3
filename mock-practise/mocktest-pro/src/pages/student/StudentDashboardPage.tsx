import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Clock,
  CreditCard,
  Play,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { WorkspaceLayout } from '@/components/WorkspaceLayout';
import { KpiCard } from '@/components/KpiCard';
import { PerformanceAreaChart, SubjectBarChart } from '@/components/Charts';
import { formatMinutesLabel } from '@/utils/exam';

export const StudentDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    currentUser,
    subjects,
    tests,
    attempts,
    plans,
    liveSession,
  } = useApp();

  const studentAttempts = attempts.filter((a) => a.studentId === 'usr-stu-1');
  const totalAttempts = studentAttempts.length;
  const averageScore =
    totalAttempts > 0
      ? Math.round(
          studentAttempts.reduce((acc, a) => acc + a.percentage, 0) / totalAttempts
        )
      : 0;
  const totalStudySeconds = studentAttempts.reduce(
    (acc, a) => acc + a.timeTakenSeconds,
    0
  );
  const studyHours = Math.floor(totalStudySeconds / 3600);
  const studyMins = Math.round((totalStudySeconds % 3600) / 60);
  const studyTimeLabel =
    studyHours > 0 ? `${studyHours}h ${studyMins}m` : `${studyMins}m`;

  const currentPlan = plans.find((p) => p.id === currentUser.planId) ?? plans[0];

  const subjectChartItems = subjects
    .filter((s) => s.isActive)
    .map((sub) => {
      const subAttempts = studentAttempts.filter((a) => a.subjectId === sub.id);
      const avg =
        subAttempts.length > 0
          ? Math.round(
              subAttempts.reduce((acc, a) => acc + a.percentage, 0) /
                subAttempts.length
            )
          : 0;
      return {
        label: sub.name,
        value: avg,
        color: sub.accentColor,
        meta: `${subAttempts.length} ${subAttempts.length === 1 ? 'attempt' : 'attempts'}`,
      };
    });

  const trendData = [...studentAttempts]
    .slice(0, 8)
    .reverse()
    .map((att, idx) => ({
      label: att.completedAt.slice(5, 10) || `Test ${idx + 1}`,
      value: att.percentage,
    }));

  const recommendedTests = tests.filter((t) => t.isPublished).slice(0, 3);
  const recentAttempts = studentAttempts.slice(0, 3);

  return (
    <WorkspaceLayout
      title={`Welcome back, ${currentUser.name.split(' ')[0]}`}
      subtitle="Track your subject mastery, resume timed sessions, and review past scores."
      actions={
        <button
          type="button"
          onClick={() => navigate('/student/practice')}
          className="inline-flex items-center gap-2 rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors whitespace-nowrap cursor-pointer"
        >
          Start New Test
          <ArrowRight className="h-4 w-4" />
        </button>
      }
    >
      <div className="space-y-6">
        {liveSession && (
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#4F46E5]">
                In-Progress Timed Attempt Saved
              </p>
              <p className="mt-0.5 text-sm font-medium text-[#172033]">
                {tests.find((t) => t.id === liveSession.testId)?.title ?? 'Mock Test'} · Question{' '}
                {liveSession.currentIndex + 1} of {liveSession.deliveryOrder.length}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate(`/test/${liveSession.testId}/live`)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Play className="h-4 w-4" />
              Continue Practising
            </button>
          </div>
        )}

        {/* 4 Primary KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard
            label="Tests Attempted"
            value={totalAttempts}
            detail="Completed mock exams"
            icon={BookOpen}
            tone="indigo"
          />
          <KpiCard
            label="Average Score"
            value={`${averageScore}%`}
            detail="Across all attempted subjects"
            icon={Award}
            tone="green"
          />
          <KpiCard
            label="Study Time"
            value={studyTimeLabel}
            detail="Active timed exam practice"
            icon={Clock}
            tone="blue"
          />
          <KpiCard
            label="Current Plan"
            value={currentPlan.name}
            detail={currentPlan.testLimitLabel}
            icon={CreditCard}
            tone="slate"
          />
        </div>

        {/* 2 Core Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-xl border border-[#E5E7EB] bg-white p-6">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h2 className="font-display text-base font-semibold text-[#172033]">
                  Score Progression Trend
                </h2>
                <p className="text-xs text-slate-500">
                  Chronological accuracy across recent mock tests
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/student/history')}
                className="text-xs font-medium text-[#4F46E5] hover:underline whitespace-nowrap cursor-pointer"
              >
                Full History →
              </button>
            </div>
            <PerformanceAreaChart data={trendData} />
          </div>

          <div className="lg:col-span-5 rounded-xl border border-[#E5E7EB] bg-white p-6">
            <div className="flex items-center justify-between gap-4 mb-5">
              <div>
                <h2 className="font-display text-base font-semibold text-[#172033]">
                  Subject-Wise Performance
                </h2>
                <p className="text-xs text-slate-500">
                  Average accuracy per curriculum subject
                </p>
              </div>
            </div>
            <SubjectBarChart items={subjectChartItems} />
          </div>
        </div>

        {/* Recommended Practice & Recent Results */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-xl border border-[#E5E7EB] bg-white p-6">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h2 className="font-display text-base font-semibold text-[#172033]">
                Recommended Practice Tests
              </h2>
              <button
                type="button"
                onClick={() => navigate('/student/practice')}
                className="text-xs font-medium text-[#4F46E5] hover:underline whitespace-nowrap cursor-pointer"
              >
                Explore All Subjects →
              </button>
            </div>

            <div className="divide-y divide-[#E5E7EB]">
              {recommendedTests.map((test) => {
                const sub = subjects.find((s) => s.id === test.subjectId);
                return (
                  <div
                    key={test.id}
                    className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#172033] truncate">
                        {test.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {sub?.name ?? 'General'} · {test.questionIds.length} questions ·{' '}
                        {test.durationMinutes} min · {test.difficulty}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate(`/test/${test.id}/instructions`)}
                      className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] px-3.5 py-2 text-xs font-medium text-[#172033] hover:border-[#4F46E5] hover:text-[#4F46E5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Start Test
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-[#E5E7EB] bg-white p-6">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h2 className="font-display text-base font-semibold text-[#172033]">
                Recent Test Results
              </h2>
              <button
                type="button"
                onClick={() => navigate('/student/history')}
                className="text-xs font-medium text-[#4F46E5] hover:underline whitespace-nowrap cursor-pointer"
              >
                View All →
              </button>
            </div>

            {recentAttempts.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-500">
                No completed attempts yet. Launch a practice test to see your breakdown.
              </p>
            ) : (
              <div className="divide-y divide-[#E5E7EB]">
                {recentAttempts.map((att) => (
                  <div
                    key={att.id}
                    className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#172033] truncate">
                        {att.testTitle}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                        {att.correctCount}/{att.totalQuestions} correct ·{' '}
                        {formatMinutesLabel(att.timeTakenSeconds)}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        className={`font-mono text-sm font-semibold tabular-nums ${
                          att.percentage >= 70
                            ? 'text-[#16A34A]'
                            : att.percentage >= 50
                            ? 'text-[#4F46E5]'
                            : 'text-amber-600'
                        }`}
                      >
                        {att.percentage}%
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          navigate(`/test/${att.testId}/results/${att.id}`)
                        }
                        className="text-xs font-medium text-[#4F46E5] hover:underline cursor-pointer"
                      >
                        Review
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </WorkspaceLayout>
  );
};
