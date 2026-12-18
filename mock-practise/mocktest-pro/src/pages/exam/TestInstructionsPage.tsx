import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, CheckCircle2, Clock, Shuffle } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export const TestInstructionsPage: React.FC = () => {
  const { testId } = useParams<{ testId: string }>();
  const navigate = useNavigate();
  const { tests, subjects, questions, startLiveSession } = useApp();

  const test = tests.find((t) => t.id === testId);
  if (!test) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6">
        <div className="max-w-md rounded-xl border border-[#E5E7EB] bg-white p-8 text-center">
          <h1 className="font-display text-xl font-bold text-[#172033]">
            Mock Test Not Found
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            The requested test does not exist or has been unpublished.
          </p>
          <button
            type="button"
            onClick={() => navigate('/student/practice')}
            className="mt-5 rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 cursor-pointer"
          >
            Back to Practice Tests
          </button>
        </div>
      </div>
    );
  }

  const subject = subjects.find((s) => s.id === test.subjectId);
  const activeCount = test.questionIds.filter((qid) =>
    questions.some((q) => q.id === qid && q.isActive)
  ).length;

  const handleBegin = () => {
    startLiveSession(test.id);
    navigate(`/test/${test.id}/live`);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#172033]">
      <header className="border-b border-[#E5E7EB] bg-white">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
          <button
            type="button"
            onClick={() => navigate('/student/practice')}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#172033] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Practice Tests
          </button>
          <span className="font-display text-sm font-bold text-[#172033]">
            MockTest Pro
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 sm:p-8">
          <p className="text-xs font-semibold text-[#4F46E5]">
            Test Instructions · {subject?.name ?? 'General'} · {test.difficulty}
          </p>
          <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#172033]">
            {test.title}
          </h1>
          <p className="mt-3 text-sm text-slate-600 leading-relaxed">
            {test.description}
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-[#E5E7EB] py-5">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-[#4F46E5]">
                <BookOpen className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Questions</p>
                <p className="font-mono text-sm font-semibold text-[#172033] tabular-nums">
                  {activeCount} Multiple Choice
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-[#3B82F6]">
                <Clock className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Time Limit</p>
                <p className="font-mono text-sm font-semibold text-[#172033] tabular-nums">
                  {test.durationMinutes} Minutes
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-[#16A34A]">
                <Shuffle className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Delivery Order</p>
                <p className="text-sm font-semibold text-[#172033]">
                  {test.randomizeQuestions ? 'Randomized Qs' : 'Fixed Order'}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <h2 className="font-display text-sm font-semibold text-[#172033]">
              Examination Rules
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                <span>
                  Each question has four answer options with one single correct selection.
                  {test.randomizeOptions
                    ? ' Answer options are shuffled for this attempt.'
                    : ''}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                <span>
                  Your selected answers and review flags are saved automatically throughout the session.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                <span>
                  The countdown timer starts when you click Begin Timed Test and automatically submits your attempt when time expires.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                <span>
                  Detailed explanations and score analytics appear immediately after submission.
                </span>
              </li>
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate('/student/practice')}
              className="rounded-lg border border-[#E5E7EB] px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={activeCount === 0}
              onClick={handleBegin}
              className="rounded-lg bg-[#4F46E5] px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:bg-slate-300 transition-colors cursor-pointer"
            >
              Begin Timed Test
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};
