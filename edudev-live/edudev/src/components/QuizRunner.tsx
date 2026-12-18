import { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Award, ArrowRight } from 'lucide-react';
import { QuizItem } from '@/types/lms';
import { useAppState } from '@/hooks/useAppState';

interface QuizRunnerProps {
  quiz: QuizItem;
  onBack: () => void;
}

export function QuizRunner({ quiz, onBack }: QuizRunnerProps) {
  const { recordQuizScore } = useAppState();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const correctCount = quiz.questions.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const scorePercent = Math.round((correctCount / Math.max(1, quiz.questions.length)) * 100);
  const allAnswered = quiz.questions.every((q) => answers[q.id] !== undefined);

  const handleSubmit = () => {
    if (!allAnswered) return;
    setSubmitted(true);
    recordQuizScore(quiz.id, scorePercent);
  };

  const handleRetake = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <p className="text-xs font-semibold text-indigo-600">{quiz.courseTitle}</p>
          <h3 className="text-lg font-bold text-slate-900">{quiz.title}</h3>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          All Quizzes
        </button>
      </div>

      {submitted && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 tabular-nums">
                Score: {scorePercent}% ({correctCount}/{quiz.questions.length} correct)
              </p>
              <p className="text-xs text-slate-600">
                Your result has been saved to your Student & Parent progress tracker.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleRetake}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 shadow-xs hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Retake Quiz
          </button>
        </div>
      )}

      <div className="space-y-5">
        {quiz.questions.map((question, qIndex) => {
          const picked = answers[question.id];
          return (
            <div key={question.id} className="space-y-2.5 rounded-xl border border-slate-200/80 p-4">
              <p className="text-sm font-bold text-slate-900">
                {qIndex + 1}. {question.prompt}
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {question.options.map((opt, optIndex) => {
                  const isSelected = picked === optIndex;
                  const isCorrect = question.correctIndex === optIndex;

                  let style =
                    'border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/30';
                  if (submitted) {
                    if (isCorrect) {
                      style = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                    } else if (isSelected && !isCorrect) {
                      style = 'border-rose-400 bg-rose-50 text-rose-900';
                    }
                  } else if (isSelected) {
                    style = 'border-indigo-500 bg-indigo-50 text-indigo-950';
                  }

                  return (
                    <button
                      key={optIndex}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((prev) => ({ ...prev, [question.id]: optIndex }))}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer disabled:cursor-default ${style}`}
                    >
                      <span>{opt}</span>
                      {submitted && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      )}
                      {submitted && isSelected && !isCorrect && (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                      )}
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600">
                  <span className="font-semibold text-slate-800">Explanation: </span>
                  {question.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {!submitted && (
        <div className="flex items-center justify-end">
          <button
            type="button"
            disabled={!allAnswered}
            onClick={handleSubmit}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-95 disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
          >
            Submit Answers
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
