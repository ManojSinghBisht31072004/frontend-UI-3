export type UserRole = 'student' | 'teacher' | 'admin';

export type DifficultyLevel = 'Foundation' | 'Intermediate' | 'Exam-Ready';

export interface Topic {
  id: string;
  chapterId: string;
  name: string;
}

export interface Chapter {
  id: string;
  subjectId: string;
  name: string;
  description: string;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  description: string;
  accentColor: string;
  isActive: boolean;
}

export interface Question {
  id: string;
  subjectId: string;
  chapterId: string;
  topicId: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  difficulty: DifficultyLevel;
  imageUrl?: string;
  isActive: boolean;
  createdBy: string;
  createdAt: string;
}

export interface MockTest {
  id: string;
  title: string;
  subjectId: string;
  chapterId?: string;
  topicId?: string;
  description: string;
  durationMinutes: number;
  questionIds: string[];
  randomizeQuestions: boolean;
  randomizeOptions: boolean;
  difficulty: DifficultyLevel;
  isPremium: boolean;
  isPublished: boolean;
}

export interface QuestionDeliveryOrder {
  questionId: string;
  optionOrder: [number, number, number, number];
}

export interface AttemptAnswerRecord {
  questionId: string;
  selectedOriginalIndex: number | null;
  markedForReview: boolean;
}

export interface TestAttempt {
  id: string;
  testId: string;
  testTitle: string;
  subjectId: string;
  studentId: string;
  studentName: string;
  startedAt: string;
  completedAt: string;
  durationAllowedSeconds: number;
  timeTakenSeconds: number;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  percentage: number;
  autoSubmitted: boolean;
  deliveryOrder: QuestionDeliveryOrder[];
  answers: Record<string, AttemptAnswerRecord>;
}

export interface LiveExamSession {
  testId: string;
  startedAtIso: string;
  remainingSeconds: number;
  currentIndex: number;
  deliveryOrder: QuestionDeliveryOrder[];
  answers: Record<string, AttemptAnswerRecord>;
}

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: 'Active' | 'Suspended';
  planId: 'free' | 'monthly' | 'annual';
  assignedSubjectIds: string[];
  joinedAt: string;
  avatarUrl: string;
}

export interface SubscriptionPlan {
  id: 'free' | 'monthly' | 'annual';
  name: string;
  audience: string;
  priceMonthlyDisplay: string;
  billingCycle: string;
  priceCents: number;
  features: string[];
  testLimitLabel: string;
  isActive: boolean;
  isPopular?: boolean;
}

export interface PurchaseRecord {
  id: string;
  userId: string;
  userName: string;
  planId: 'free' | 'monthly' | 'annual';
  planName: string;
  amountCents: number;
  status: 'Succeeded' | 'Pending Webhook' | 'Canceled' | 'Refunded';
  stripeSessionId: string;
  createdAt: string;
  renewsAt?: string;
}

export interface WebhookEventLog {
  id: string;
  eventType:
    | 'checkout.session.completed'
    | 'invoice.payment_succeeded'
    | 'customer.subscription.deleted'
    | 'invoice.payment_failed';
  stripeEventId: string;
  status: 'Processed' | 'Idempotent Skip';
  receivedAt: string;
  summary: string;
}

export interface AuditLogEntry {
  id: string;
  actorName: string;
  actorRole: UserRole;
  action: string;
  target: string;
  timestamp: string;
}

export interface CsvValidatedRow {
  rowNumber: number;
  subjectName: string;
  chapterName: string;
  topicName: string;
  prompt: string;
  options: string[];
  correctOptionLetter: string;
  correctIndex: 0 | 1 | 2 | 3 | null;
  explanation: string;
  difficulty: DifficultyLevel;
  errors: string[];
  isValid: boolean;
  resolvedSubjectId?: string;
  resolvedChapterId?: string;
  resolvedTopicId?: string;
}
