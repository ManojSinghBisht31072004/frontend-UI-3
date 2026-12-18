import type {
  AttemptAnswerRecord,
  MockTest,
  Question,
  QuestionDeliveryOrder,
  TestAttempt,
} from '@/types';

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildDeliveryOrder(
  questions: Question[],
  randomizeQuestions: boolean,
  randomizeOptions: boolean
): QuestionDeliveryOrder[] {
  const orderedQuestions = randomizeQuestions ? shuffleArray(questions) : [...questions];
  return orderedQuestions.map((question) => {
    const baseOrder: [number, number, number, number] = [0, 1, 2, 3];
    const optionOrder = randomizeOptions
      ? (shuffleArray(baseOrder) as [number, number, number, number])
      : baseOrder;
    return {
      questionId: question.id,
      optionOrder,
    };
  });
}

export function formatCountdown(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(clamped / 60);
  const seconds = clamped % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function formatMinutesLabel(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  if (mins === 0) return `${secs}s`;
  if (secs === 0) return `${mins}m`;
  return `${mins}m ${secs}s`;
}

export function scoreAttempt(params: {
  test: MockTest;
  questionsById: Record<string, Question>;
  deliveryOrder: QuestionDeliveryOrder[];
  answers: Record<string, AttemptAnswerRecord>;
  studentId: string;
  studentName: string;
  startedAtIso: string;
  remainingSeconds: number;
  autoSubmitted: boolean;
}): TestAttempt {
  const {
    test,
    questionsById,
    deliveryOrder,
    answers,
    studentId,
    studentName,
    startedAtIso,
    remainingSeconds,
    autoSubmitted,
  } = params;

  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;

  for (const item of deliveryOrder) {
    const question = questionsById[item.questionId];
    const record = answers[item.questionId];
    if (!question) continue;
    if (!record || record.selectedOriginalIndex === null) {
      unansweredCount += 1;
    } else if (record.selectedOriginalIndex === question.correctIndex) {
      correctCount += 1;
    } else {
      incorrectCount += 1;
    }
  }

  const totalQuestions = deliveryOrder.length;
  const percentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const durationAllowedSeconds = test.durationMinutes * 60;
  const timeTakenSeconds = Math.max(1, durationAllowedSeconds - Math.max(0, remainingSeconds));

  return {
    id: `att-${Date.now()}`,
    testId: test.id,
    testTitle: test.title,
    subjectId: test.subjectId,
    studentId,
    studentName,
    startedAt: startedAtIso,
    completedAt: new Date().toISOString(),
    durationAllowedSeconds,
    timeTakenSeconds,
    totalQuestions,
    correctCount,
    incorrectCount,
    unansweredCount,
    percentage,
    autoSubmitted,
    deliveryOrder,
    answers,
  };
}
