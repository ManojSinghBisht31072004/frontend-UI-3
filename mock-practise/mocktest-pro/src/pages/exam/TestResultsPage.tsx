import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  MinusCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { AccuracyDonutChart } from '@/components/Charts';
import { formatMinutesLabel } from '@/utils/exam';

type ReviewFilter = 'all' | 'incorrect' | 'correct' | 'unanswered';

export const TestResultsPage: React.FC = () => {
  const { attemptId } = useParams<{ testId: string; attemptId: string }>();
  const navigate = useNavigate();
  const { attempts, questions, subjects } = useApp();
  const [filter, setFilter] = useState<ReviewFilter>('all');

  const attempt = attempts.find((a) => a.id === attemptId);
  if (!attempt) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6">
        <div className="max-w-md rounded-xl border border-[#E5E7EB] bg-white p-8 text-center">
          <h1 className="font-display text-xl font-bold text-[#172033]">
            Result Record Not Found
          </h1>
          <button
            type="button"
            onClick={() => navigate('/student/history')}
            className="mt-5 rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 cursor-pointer"
          >
            Go to Attempt History
          </button>
        </div>
      </div>
    );
  }

  const subject = subjects.find((s) => s.id === attempt.subjectId);
  const questionsById = Object.fromEntries(questions.map((q) => [q.id, q]));

  const reviewItems = attempt.deliveryOrder
    .map((item, idx) => {
      const q = questionsById[item.questionId];
      if (!q) return null;
      const ans = attempt.answers[q.id];
      const selectedIdx = ans?.selectedOriginalIndex ?? null;
      const status: 'correct' | 'incorrect' | 'unanswered' =
        selectedIdx === null
          ? 'unanswered'
          : selectedIdx === q.correctIndex
          ? 'correct'
          : 'incorrect';
      return {
        index: idx + 1,
        question: q,
        optionOrder: item.optionOrder,
        selectedIdx,
        status,
      };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .filter((item) => (filter === 'all' ? true : item.status === filter));

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#172033]">
      {/* Clearly Distinct Results Header */}
      <header className="border-b border-[#E5E7EB] bg-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => navigate('/student/history')}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#172033] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Attempt History
          </button>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigate(`/test/${attempt.testId}/instructions`)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2 text-xs font-medium text-[#172033] hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Retake Test
            </button>
            <button
              type="button"
              onClick={() => navigate('/student')}
              className="rounded-lg bg-[#4F46E5] px-4 py-2 text-xs font-medium text-white hover:bg-indigo-700 cursor-pointer"
            >
              Dashboard
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 sm:px-6 py-8 space-y-6">
        {/* Top Score Summary Card */}
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold text-[#16A34A]">
                Exam Results & Explanations · {subject?.name ?? 'Assessment'}
                {attempt.autoSubmitted ? ' · Auto-Submitted at Time Expiry' : ''}
              </p>
              <h1 className="mt-1.5 font-display text-2xl font-bold text-[#172033]">
                {attempt.testTitle}
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                Completed on {attempt.completedAt.slice(0, 10)} · Candidate: {attempt.studentName}
              </p>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-3.5">
                  <p className="text-xs text-slate-500">Total Score</p>
                  <p className="mt-1 font-mono text-xl font-bold text-[#172033] tabular-nums">
                    {attempt.correctCount}/{attempt.totalQuestions}
                  </p>
                </div>
                <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-3.5">
                  <p className="text-xs text-slate-500">Correct</p>
                  <p className="mt-1 font-mono text-xl font-bold text-[#16A34A] tabular-nums">
                    {attempt.correctCount}
                  </p>
                </div>
                <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-3.5">
                  <p className="text-xs text-slate-500">Incorrect / Skipped</p>
                  <p className="mt-1 font-mono text-xl font-bold text-red-600 tabular-nums">
                    {attempt.incorrectCount}
                    <span className="text-slate-400 font-normal"> / {attempt.unansweredCount}</span>
                  </p>
                </div>
                <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-3.5">
                  <p className="text-xs text-slate-500">Time Taken</p>
                  <p className="mt-1 font-mono text-xl font-bold text-[#172033] tabular-nums inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-slate-400" />
                    {formatMinutesLabel(attempt.timeTakenSeconds)}
                  </p>
                </div>
              </div>
            </div>

            <div className="shrink-0 flex justify-center">
              <AccuracyDonutChart
                percentage={attempt.percentage}
                label="Final Score"
                size={140}
              />
            </div>
          </div>
        </div>

        {/* Review Filter */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-lg font-semibold text-[#172033]">
            Detailed Question Review
          </h2>
          <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'incorrect', label: 'Incorrect' },
                { id: 'correct', label: 'Correct' },
                { id: 'unanswered', label: 'Unanswered' },
              ] as { id: ReviewFilter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  filter === tab.id
                    ? 'bg-white text-[#172033] shadow-xs'
                    : 'text-slate-600 hover:text-[#172033]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Question Review List */}
        <div className="space-y-4">
          {reviewItems.length === 0 ? (
            <div className="rounded-xl border border-[#E5E7EB] bg-white p-8 text-center text-sm text-slate-500">
              No questions match this filter.
            </div>
          ) : (
            reviewItems.map(({ index, question, optionOrder, selectedIdx, status }) => (
              <div
                key={question.id}
                className="rounded-xl border border-[#E5E7EB] bg-white p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums">
                    Question {index} · {question.difficulty}
                  </span>
                  {status === 'correct' && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16A34A]">
                      <CheckCircle2 className="h-4 w-4" />
                      Correct
                    </span>
                  )}
                  {status === 'incorrect' && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600">
                      <XCircle className="h-4 w-4" />
                      Incorrect
                    </span>
                  )}
                  {status === 'unanswered' && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                      <MinusCircle className="h-4 w-4" />
                      Unanswered
                    </span>
                  )}
                </div>

                {question.imageUrl && (
                  <img
                    src={question.imageUrl}
                    alt="Question diagram"
                    className="max-h-48 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-2 object-contain"
                    referrerPolicy="no-referrer"
                  />
                )}

                <p className="text-sm sm:text-base font-medium text-[#172033]">
                  {question.prompt}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {optionOrder.map((origIdx, dispIdx) => {
                    const letter = ['A', 'B', 'C', 'D'][dispIdx];
                    const isCorrectOption = origIdx === question.correctIndex;
                    const isUserPick = origIdx === selectedIdx;

                    let optionStyle = 'border-[#E5E7EB] bg-white text-slate-700';
                    if (isCorrectOption) {
                      optionStyle = 'border-emerald-400 bg-emerald-50 text-[#172033] font-medium';
                    } else if (isUserPick && !isCorrectOption) {
                      optionStyle = 'border-red-300 bg-red-50 text-red-900';
                    }

                    return (
                      <div
                        key={origIdx}
                        className={`flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-sm ${optionStyle}`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="font-mono text-xs font-semibold shrink-0">
                            {letter}.
                          </span>
                          <span className="truncate">{question.options[origIdx]}</span>
                        </div>
                        {isCorrectOption && (
                          <span className="text-[11px] font-semibold text-[#16A34A] shrink-0">
                            Correct
                          </span>
                        )}
                        {isUserPick && !isCorrectOption && (
                          <span className="text-[11px] font-semibold text-red-600 shrink-0">
                            Your Pick
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-3.5 text-xs text-slate-700 leading-relaxed">
                  <span className="font-semibold text-[#172033]">Explanation: </span>
                  {question.explanation}
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
};
