import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Eraser,
  Flag,
  Grid,
  Send,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatCountdown } from '@/utils/exam';

export const LiveTestPage: React.FC = () => {
  const { testId } = useParams<{ testId: string }>();
  const navigate = useNavigate();
  const {
    tests,
    questions,
    subjects,
    liveSession,
    startLiveSession,
    selectAnswer,
    toggleMarkForReview,
    clearAnswer,
    setCurrentQuestionIndex,
    tickTimer,
    submitLiveSession,
  } = useApp();

  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showMobilePalette, setShowMobilePalette] = useState(false);

  // Initialize session if user navigated directly
  useEffect(() => {
    if (testId && (!liveSession || liveSession.testId !== testId)) {
      startLiveSession(testId);
    }
  }, [testId, liveSession, startLiveSession]);

  // 1-second timer interval
  useEffect(() => {
    if (!liveSession) return;
    const interval = setInterval(() => {
      tickTimer();
    }, 1000);
    return () => clearInterval(interval);
  }, [liveSession?.testId, tickTimer]);

  // Automatic submission when countdown reaches 0
  useEffect(() => {
    if (liveSession && liveSession.remainingSeconds <= 0) {
      const attempt = submitLiveSession(true);
      if (attempt) {
        navigate(`/test/${attempt.testId}/results/${attempt.id}`, { replace: true });
      }
    }
  }, [liveSession?.remainingSeconds]);

  if (!liveSession) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6">
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-8 text-center">
          <p className="text-sm text-slate-600">Preparing timed exam environment...</p>
        </div>
      </div>
    );
  }

  const test = tests.find((t) => t.id === liveSession.testId);
  const subject = subjects.find((s) => s.id === test?.subjectId);
  const totalQuestions = liveSession.deliveryOrder.length;
  const currentDelivery = liveSession.deliveryOrder[liveSession.currentIndex];
  const currentQuestion = questions.find((q) => q.id === currentDelivery?.questionId);

  if (!test || !currentQuestion) {
    return null;
  }

  const currentAnswer = liveSession.answers[currentQuestion.id];
  const selectedOriginalIdx = currentAnswer?.selectedOriginalIndex ?? null;
  const isMarked = currentAnswer?.markedForReview ?? false;

  let answeredCount = 0;
  let reviewCount = 0;
  for (const item of liveSession.deliveryOrder) {
    const rec = liveSession.answers[item.questionId];
    if (rec?.selectedOriginalIndex !== null && rec?.selectedOriginalIndex !== undefined) {
      answeredCount += 1;
    }
    if (rec?.markedForReview) {
      reviewCount += 1;
    }
  }
  const unansweredCount = totalQuestions - answeredCount;
  const isLowTime = liveSession.remainingSeconds <= 120;

  const handleConfirmSubmit = () => {
    const attempt = submitLiveSession(false);
    setShowSubmitModal(false);
    if (attempt) {
      navigate(`/test/${attempt.testId}/results/${attempt.id}`, { replace: true });
    }
  };

  const paletteGrid = (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-sm font-semibold text-[#172033]">
          Question Navigator
        </h2>
        <span className="font-mono text-xs text-slate-500 tabular-nums">
          {answeredCount}/{totalQuestions} answered
        </span>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {liveSession.deliveryOrder.map((item, idx) => {
          const rec = liveSession.answers[item.questionId];
          const isCurrent = idx === liveSession.currentIndex;
          const isAns =
            rec?.selectedOriginalIndex !== null && rec?.selectedOriginalIndex !== undefined;
          const isFlagged = Boolean(rec?.markedForReview);

          let style = 'border-[#E5E7EB] bg-white text-slate-700 hover:bg-slate-50';
          if (isCurrent) {
            style = 'border-[#4F46E5] bg-[#4F46E5] text-white font-semibold';
          } else if (isFlagged) {
            style = 'border-amber-400 bg-amber-50 text-amber-900 font-semibold';
          } else if (isAns) {
            style = 'border-emerald-300 bg-emerald-50 text-[#16A34A] font-semibold';
          }

          return (
            <button
              key={item.questionId}
              type="button"
              onClick={() => {
                setCurrentQuestionIndex(idx);
                setShowMobilePalette(false);
              }}
              className={`relative flex h-10 items-center justify-center rounded-lg border font-mono text-xs tabular-nums transition-colors cursor-pointer ${style}`}
              aria-label={`Jump to question ${idx + 1}`}
            >
              {idx + 1}
              {isFlagged && !isCurrent && (
                <span className="sr-only">Marked for review</span>
              )}
            </button>
          );
        })}
      </div>

      <div className="pt-3 border-t border-[#E5E7EB] grid grid-cols-2 gap-2 text-[11px] text-slate-600">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded border border-[#4F46E5] bg-[#4F46E5]" />
          <span>Current</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded border border-emerald-400 bg-emerald-50" />
          <span>Answered</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded border border-amber-400 bg-amber-50" />
          <span>Review Flag</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded border border-[#E5E7EB] bg-white" />
          <span>Unanswered</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#172033] flex flex-col">
      {/* Live Exam Header */}
      <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-slate-500 truncate">
              Live Exam Session · {subject?.name ?? 'Assessment'}
            </p>
            <h1 className="font-display text-sm sm:text-base font-semibold text-[#172033] truncate">
              {test.title}
            </h1>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div
              className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-sm font-semibold tabular-nums ${
                isLowTime
                  ? 'border-amber-300 bg-amber-50 text-amber-800'
                  : 'border-[#E5E7EB] bg-[#F8FAFC] text-[#172033]'
              }`}
              aria-live="polite"
            >
              <Clock className="h-4 w-4" />
              <span>{formatCountdown(liveSession.remainingSeconds)}</span>
            </div>

            <button
              type="button"
              onClick={() => setShowMobilePalette((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs font-medium text-[#172033] lg:hidden cursor-pointer"
            >
              <Grid className="h-4 w-4" />
              <span>{liveSession.currentIndex + 1}/{totalQuestions}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowSubmitModal(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#4F46E5] px-4 py-2 text-xs sm:text-sm font-medium text-white hover:bg-indigo-700 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              Submit Test
            </button>
          </div>
        </div>
      </header>

      {/* Main Live Exam Stage */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 py-6 sm:py-8">
        {showMobilePalette && (
          <div className="mb-6 rounded-xl border border-[#E5E7EB] bg-white p-4 lg:hidden">
            {paletteGrid}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Question Workspace */}
          <div className="lg:col-span-8 rounded-xl border border-[#E5E7EB] bg-white p-5 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E5E7EB]">
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-semibold text-[#4F46E5] tabular-nums">
                  Question {liveSession.currentIndex + 1} of {totalQuestions}
                </span>
                <span className="text-xs text-slate-400">·</span>
                <span className="text-xs text-slate-500">
                  {currentQuestion.difficulty}
                </span>
              </div>
              {isMarked && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700">
                  <Flag className="h-3.5 w-3.5" />
                  Marked for Review
                </span>
              )}
            </div>

            {currentQuestion.imageUrl && (
              <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-3">
                <img
                  src={currentQuestion.imageUrl}
                  alt="Question reference diagram"
                  className="mx-auto max-h-60 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}

            <p className="text-base sm:text-lg font-medium text-[#172033] leading-relaxed">
              {currentQuestion.prompt}
            </p>

            {/* 4 Answer Options */}
            <div className="space-y-3">
              {currentDelivery.optionOrder.map((originalIdx, displayIdx) => {
                const optionText = currentQuestion.options[originalIdx];
                const isSelected = selectedOriginalIdx === originalIdx;
                const letter = ['A', 'B', 'C', 'D'][displayIdx];

                return (
                  <button
                    key={`${currentQuestion.id}-${originalIdx}`}
                    type="button"
                    onClick={() => selectAnswer(currentQuestion.id, originalIdx)}
                    className={`w-full flex items-center gap-3.5 rounded-xl border px-4 py-3.5 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#4F46E5] bg-indigo-50/70 text-[#172033]'
                        : 'border-[#E5E7EB] bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md font-mono text-xs font-semibold ${
                        isSelected
                          ? 'bg-[#4F46E5] text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {letter}
                    </span>
                    <span className="text-sm sm:text-base">{optionText}</span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Controls */}
            <div className="pt-5 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleMarkForReview(currentQuestion.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    isMarked
                      ? 'border-amber-400 bg-amber-50 text-amber-800'
                      : 'border-[#E5E7EB] bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Flag className="h-3.5 w-3.5" />
                  {isMarked ? 'Unmark Review' : 'Mark for Review'}
                </button>

                <button
                  type="button"
                  disabled={selectedOriginalIdx === null}
                  onClick={() => clearAnswer(currentQuestion.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                >
                  <Eraser className="h-3.5 w-3.5" />
                  Clear Answer
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={liveSession.currentIndex === 0}
                  onClick={() => setCurrentQuestionIndex(liveSession.currentIndex - 1)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2 text-sm font-medium text-[#172033] hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </button>

                {liveSession.currentIndex < totalQuestions - 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentQuestionIndex(liveSession.currentIndex + 1)}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors cursor-pointer"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowSubmitModal(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#16A34A] px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 transition-colors cursor-pointer"
                  >
                    Review & Submit
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Desktop Navigation Panel */}
          <aside className="hidden lg:block lg:col-span-4 rounded-xl border border-[#E5E7EB] bg-white p-5 sticky top-24">
            {paletteGrid}
          </aside>
        </div>
      </main>

      {/* Manual Submit Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4">
          <div
            className="w-full max-w-md rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-lg"
            role="dialog"
            aria-modal="true"
            aria-labelledby="submit-modal-title"
          >
            <h2 id="submit-modal-title" className="font-display text-lg font-bold text-[#172033]">
              Submit Mock Test?
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Once submitted, answers are locked and your score report will be generated.
            </p>

            <div className="mt-4 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-4 grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="font-mono text-lg font-bold text-[#16A34A] tabular-nums">
                  {answeredCount}
                </p>
                <p className="text-[11px] text-slate-500">Answered</p>
              </div>
              <div>
                <p className="font-mono text-lg font-bold text-amber-600 tabular-nums">
                  {reviewCount}
                </p>
                <p className="text-[11px] text-slate-500">Marked Review</p>
              </div>
              <div>
                <p className="font-mono text-lg font-bold text-slate-700 tabular-nums">
                  {unansweredCount}
                </p>
                <p className="text-[11px] text-slate-500">Unanswered</p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                className="rounded-lg border border-[#E5E7EB] px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Return to Exam
              </button>
              <button
                type="button"
                onClick={handleConfirmSubmit}
                className="rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 cursor-pointer"
              >
                Confirm & Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
