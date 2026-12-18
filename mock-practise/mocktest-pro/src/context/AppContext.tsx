import React, { createContext, useContext, useEffect, useState } from 'react';
import { APP_CONFIG } from '@/config';
import { INITIAL_CHAPTERS, INITIAL_SUBJECTS, INITIAL_TOPICS } from '@/data/curriculum';
import { INITIAL_QUESTIONS } from '@/data/questions';
import { INITIAL_ATTEMPTS, INITIAL_TESTS } from '@/data/tests';
import {
  INITIAL_AUDIT_LOGS,
  INITIAL_PLANS,
  INITIAL_PURCHASES,
  INITIAL_USERS,
  INITIAL_WEBHOOK_LOGS,
} from '@/data/usersAndBilling';
import type {
  AuditLogEntry,
  Chapter,
  CsvValidatedRow,
  DemoUser,
  DifficultyLevel,
  LiveExamSession,
  MockTest,
  PurchaseRecord,
  Question,
  Subject,
  SubscriptionPlan,
  TestAttempt,
  Topic,
  UserRole,
  WebhookEventLog,
} from '@/types';
import { buildDeliveryOrder, scoreAttempt } from '@/utils/exam';

interface PersistedState {
  activeRole: UserRole;
  subjects: Subject[];
  chapters: Chapter[];
  topics: Topic[];
  questions: Question[];
  tests: MockTest[];
  attempts: TestAttempt[];
  users: DemoUser[];
  plans: SubscriptionPlan[];
  purchases: PurchaseRecord[];
  webhookLogs: WebhookEventLog[];
  auditLogs: AuditLogEntry[];
  liveSession: LiveExamSession | null;
}

const getInitialState = (): PersistedState => ({
  activeRole: 'student',
  subjects: INITIAL_SUBJECTS,
  chapters: INITIAL_CHAPTERS,
  topics: INITIAL_TOPICS,
  questions: INITIAL_QUESTIONS,
  tests: INITIAL_TESTS,
  attempts: INITIAL_ATTEMPTS,
  users: INITIAL_USERS,
  plans: INITIAL_PLANS,
  purchases: INITIAL_PURCHASES,
  webhookLogs: INITIAL_WEBHOOK_LOGS,
  auditLogs: INITIAL_AUDIT_LOGS,
  liveSession: null,
});

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(APP_CONFIG.storageKey);
    if (!raw) return getInitialState();
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const defaults = getInitialState();
    return {
      ...defaults,
      ...parsed,
    };
  } catch {
    return getInitialState();
  }
}

interface AppContextValue extends PersistedState {
  currentUser: DemoUser;
  switchRole: (role: UserRole) => void;
  startLiveSession: (testId: string) => void;
  startTopicPractice: (topicId: string) => string | null;
  selectAnswer: (questionId: string, selectedOriginalIndex: number) => void;
  toggleMarkForReview: (questionId: string) => void;
  clearAnswer: (questionId: string) => void;
  setCurrentQuestionIndex: (index: number) => void;
  tickTimer: () => void;
  submitLiveSession: (autoSubmitted?: boolean) => TestAttempt | null;
  abandonLiveSession: () => void;
  addQuestion: (input: Omit<Question, 'id' | 'createdAt' | 'createdBy'>) => void;
  updateQuestion: (id: string, updates: Partial<Question>) => void;
  toggleQuestionActive: (id: string) => void;
  importValidQuestions: (rows: CsvValidatedRow[]) => number;
  addSubject: (input: { name: string; code: string; description: string }) => void;
  toggleSubjectActive: (id: string) => void;
  addChapter: (input: { subjectId: string; name: string; description: string }) => void;
  addTopic: (input: { chapterId: string; name: string }) => void;
  createTest: (input: {
    title: string;
    subjectId: string;
    description: string;
    durationMinutes: number;
    difficulty: DifficultyLevel;
    randomizeQuestions: boolean;
    randomizeOptions: boolean;
    isPremium: boolean;
    questionIds: string[];
  }) => void;
  toggleTestPublished: (id: string) => void;
  toggleUserStatus: (userId: string) => void;
  updateTeacherSubjects: (teacherId: string, subjectIds: string[]) => void;
  updatePlanPrice: (planId: SubscriptionPlan['id'], priceMonthlyDisplay: string, priceCents: number) => void;
  cancelDemoSubscription: () => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(APP_CONFIG.storageKey, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  }, [state]);

  const currentUser =
    state.users.find((u) => u.role === state.activeRole) ?? state.users[0];

  const appendAudit = (
    prev: PersistedState,
    action: string,
    target: string,
    roleOverride?: UserRole
  ): AuditLogEntry[] => {
    const actor = prev.users.find((u) => u.role === (roleOverride ?? prev.activeRole)) ?? prev.users[0];
    const entry: AuditLogEntry = {
      id: `aud-${Date.now()}`,
      actorName: actor.name,
      actorRole: actor.role,
      action,
      target,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 16) + ' UTC',
    };
    return [entry, ...prev.auditLogs].slice(0, 30);
  };

  const switchRole = (role: UserRole) => {
    setState((prev) => ({ ...prev, activeRole: role }));
  };

  const startLiveSession = (testId: string) => {
    setState((prev) => {
      const test = prev.tests.find((t) => t.id === testId);
      if (!test) return prev;
      const testQuestions = test.questionIds
        .map((qid) => prev.questions.find((q) => q.id === qid && q.isActive))
        .filter((q): q is Question => Boolean(q));

      if (testQuestions.length === 0) return prev;

      const deliveryOrder = buildDeliveryOrder(
        testQuestions,
        test.randomizeQuestions,
        test.randomizeOptions
      );

      const session: LiveExamSession = {
        testId: test.id,
        startedAtIso: new Date().toISOString(),
        remainingSeconds: test.durationMinutes * 60,
        currentIndex: 0,
        deliveryOrder,
        answers: {},
      };

      return { ...prev, liveSession: session };
    });
  };

  const startTopicPractice = (topicId: string): string | null => {
    const topic = state.topics.find((t) => t.id === topicId);
    if (!topic) return null;
    const chapter = state.chapters.find((c) => c.id === topic.chapterId);
    if (!chapter) return null;
    const topicQuestions = state.questions.filter(
      (q) => q.topicId === topicId && q.isActive
    );
    if (topicQuestions.length === 0) return null;

    const existing = state.tests.find((t) => t.topicId === topicId);
    if (existing) {
      return existing.id;
    }

    const newTestId = `test-topic-${topicId}`;
    const newTest: MockTest = {
      id: newTestId,
      title: `${topic.name} Practice Drill`,
      subjectId: chapter.subjectId,
      chapterId: chapter.id,
      topicId: topic.id,
      description: `Targeted topic session for ${chapter.name} — ${topic.name}.`,
      durationMinutes: Math.max(4, topicQuestions.length * 2),
      questionIds: topicQuestions.map((q) => q.id),
      randomizeQuestions: true,
      randomizeOptions: true,
      difficulty: 'Intermediate',
      isPremium: false,
      isPublished: true,
    };

    setState((prev) => ({
      ...prev,
      tests: [newTest, ...prev.tests],
    }));

    return newTestId;
  };

  const selectAnswer = (questionId: string, selectedOriginalIndex: number) => {
    setState((prev) => {
      if (!prev.liveSession) return prev;
      const existing = prev.liveSession.answers[questionId] ?? {
        questionId,
        selectedOriginalIndex: null,
        markedForReview: false,
      };
      return {
        ...prev,
        liveSession: {
          ...prev.liveSession,
          answers: {
            ...prev.liveSession.answers,
            [questionId]: {
              ...existing,
              selectedOriginalIndex,
            },
          },
        },
      };
    });
  };

  const toggleMarkForReview = (questionId: string) => {
    setState((prev) => {
      if (!prev.liveSession) return prev;
      const existing = prev.liveSession.answers[questionId] ?? {
        questionId,
        selectedOriginalIndex: null,
        markedForReview: false,
      };
      return {
        ...prev,
        liveSession: {
          ...prev.liveSession,
          answers: {
            ...prev.liveSession.answers,
            [questionId]: {
              ...existing,
              markedForReview: !existing.markedForReview,
            },
          },
        },
      };
    });
  };

  const clearAnswer = (questionId: string) => {
    setState((prev) => {
      if (!prev.liveSession) return prev;
      const existing = prev.liveSession.answers[questionId] ?? {
        questionId,
        selectedOriginalIndex: null,
        markedForReview: false,
      };
      return {
        ...prev,
        liveSession: {
          ...prev.liveSession,
          answers: {
            ...prev.liveSession.answers,
            [questionId]: {
              ...existing,
              selectedOriginalIndex: null,
            },
          },
        },
      };
    });
  };

  const setCurrentQuestionIndex = (index: number) => {
    setState((prev) => {
      if (!prev.liveSession) return prev;
      const clamped = Math.max(0, Math.min(index, prev.liveSession.deliveryOrder.length - 1));
      return {
        ...prev,
        liveSession: {
          ...prev.liveSession,
          currentIndex: clamped,
        },
      };
    });
  };

  const tickTimer = () => {
    setState((prev) => {
      if (!prev.liveSession) return prev;
      if (prev.liveSession.remainingSeconds <= 0) return prev;
      return {
        ...prev,
        liveSession: {
          ...prev.liveSession,
          remainingSeconds: prev.liveSession.remainingSeconds - 1,
        },
      };
    });
  };

  const submitLiveSession = (autoSubmitted = false): TestAttempt | null => {
    if (!state.liveSession) return null;
    const session = state.liveSession;
    const test = state.tests.find((t) => t.id === session.testId);
    if (!test) return null;

    const student = state.users.find((u) => u.role === 'student') ?? state.users[0];
    const questionsById = Object.fromEntries(state.questions.map((q) => [q.id, q]));

    const attempt = scoreAttempt({
      test,
      questionsById,
      deliveryOrder: session.deliveryOrder,
      answers: session.answers,
      studentId: student.id,
      studentName: student.name,
      startedAtIso: session.startedAtIso,
      remainingSeconds: session.remainingSeconds,
      autoSubmitted,
    });

    setState((prev) => ({
      ...prev,
      attempts: [attempt, ...prev.attempts],
      liveSession: null,
    }));

    return attempt;
  };

  const abandonLiveSession = () => {
    setState((prev) => ({ ...prev, liveSession: null }));
  };

  const addQuestion = (input: Omit<Question, 'id' | 'createdAt' | 'createdBy'>) => {
    setState((prev) => {
      const teacher = prev.users.find((u) => u.role === 'teacher') ?? currentUser;
      const newQ: Question = {
        ...input,
        id: `q-${Date.now()}`,
        createdBy: teacher.name,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      return {
        ...prev,
        questions: [newQ, ...prev.questions],
        auditLogs: appendAudit(prev, 'Created question', newQ.prompt.slice(0, 56)),
      };
    });
  };

  const updateQuestion = (id: string, updates: Partial<Question>) => {
    setState((prev) => ({
      ...prev,
      questions: prev.questions.map((q) => (q.id === id ? { ...q, ...updates } : q)),
      auditLogs: appendAudit(prev, 'Updated question', id),
    }));
  };

  const toggleQuestionActive = (id: string) => {
    setState((prev) => {
      const target = prev.questions.find((q) => q.id === id);
      const nextStatus = target ? !target.isActive : true;
      return {
        ...prev,
        questions: prev.questions.map((q) =>
          q.id === id ? { ...q, isActive: !q.isActive } : q
        ),
        auditLogs: appendAudit(
          prev,
          nextStatus ? 'Activated question' : 'Deactivated question',
          id
        ),
      };
    });
  };

  const importValidQuestions = (rows: CsvValidatedRow[]): number => {
    const valid = rows.filter(
      (r) =>
        r.isValid &&
        r.resolvedSubjectId &&
        r.resolvedChapterId &&
        r.resolvedTopicId &&
        r.correctIndex !== null
    );
    if (valid.length === 0) return 0;

    setState((prev) => {
      const teacher = prev.users.find((u) => u.role === 'teacher') ?? currentUser;
      const now = new Date().toISOString().slice(0, 10);
      const imported: Question[] = valid.map((r, idx) => ({
        id: `q-csv-${Date.now()}-${idx}`,
        subjectId: r.resolvedSubjectId!,
        chapterId: r.resolvedChapterId!,
        topicId: r.resolvedTopicId!,
        prompt: r.prompt,
        options: [r.options[0], r.options[1], r.options[2], r.options[3]],
        correctIndex: r.correctIndex!,
        explanation: r.explanation,
        difficulty: r.difficulty,
        isActive: true,
        createdBy: teacher.name,
        createdAt: now,
      }));

      return {
        ...prev,
        questions: [...imported, ...prev.questions],
        auditLogs: appendAudit(
          prev,
          `Imported ${imported.length} questions via CSV`,
          imported.map((q) => q.id).join(', ').slice(0, 48)
        ),
      };
    });

    return valid.length;
  };

  const addSubject = (input: { name: string; code: string; description: string }) => {
    setState((prev) => {
      const newSub: Subject = {
        id: `sub-${Date.now()}`,
        name: input.name.trim(),
        code: input.code.trim().toUpperCase(),
        description: input.description.trim(),
        accentColor: '#4F46E5',
        isActive: true,
      };
      return {
        ...prev,
        subjects: [...prev.subjects, newSub],
        auditLogs: appendAudit(prev, 'Created subject', newSub.name, 'admin'),
      };
    });
  };

  const toggleSubjectActive = (id: string) => {
    setState((prev) => ({
      ...prev,
      subjects: prev.subjects.map((s) =>
        s.id === id ? { ...s, isActive: !s.isActive } : s
      ),
      auditLogs: appendAudit(prev, 'Toggled subject status', id, 'admin'),
    }));
  };

  const addChapter = (input: { subjectId: string; name: string; description: string }) => {
    setState((prev) => {
      const newCh: Chapter = {
        id: `ch-${Date.now()}`,
        subjectId: input.subjectId,
        name: input.name.trim(),
        description: input.description.trim(),
      };
      return {
        ...prev,
        chapters: [...prev.chapters, newCh],
        auditLogs: appendAudit(prev, 'Created chapter', newCh.name, 'admin'),
      };
    });
  };

  const addTopic = (input: { chapterId: string; name: string }) => {
    setState((prev) => {
      const newTop: Topic = {
        id: `top-${Date.now()}`,
        chapterId: input.chapterId,
        name: input.name.trim(),
      };
      return {
        ...prev,
        topics: [...prev.topics, newTop],
        auditLogs: appendAudit(prev, 'Created topic', newTop.name, 'admin'),
      };
    });
  };

  const createTest = (input: {
    title: string;
    subjectId: string;
    description: string;
    durationMinutes: number;
    difficulty: DifficultyLevel;
    randomizeQuestions: boolean;
    randomizeOptions: boolean;
    isPremium: boolean;
    questionIds: string[];
  }) => {
    setState((prev) => {
      const newTest: MockTest = {
        id: `test-${Date.now()}`,
        ...input,
        isPublished: true,
      };
      return {
        ...prev,
        tests: [newTest, ...prev.tests],
        auditLogs: appendAudit(prev, 'Published mock test', newTest.title, 'admin'),
      };
    });
  };

  const toggleTestPublished = (id: string) => {
    setState((prev) => ({
      ...prev,
      tests: prev.tests.map((t) =>
        t.id === id ? { ...t, isPublished: !t.isPublished } : t
      ),
    }));
  };

  const toggleUserStatus = (userId: string) => {
    setState((prev) => {
      const target = prev.users.find((u) => u.id === userId);
      const nextStatus = target?.status === 'Active' ? 'Suspended' : 'Active';
      return {
        ...prev,
        users: prev.users.map((u) =>
          u.id === userId ? { ...u, status: nextStatus } : u
        ),
        auditLogs: appendAudit(
          prev,
          `Set user status to ${nextStatus}`,
          target?.email ?? userId,
          'admin'
        ),
      };
    });
  };

  const updateTeacherSubjects = (teacherId: string, subjectIds: string[]) => {
    setState((prev) => {
      const teacher = prev.users.find((u) => u.id === teacherId);
      return {
        ...prev,
        users: prev.users.map((u) =>
          u.id === teacherId ? { ...u, assignedSubjectIds: subjectIds } : u
        ),
        auditLogs: appendAudit(
          prev,
          'Updated teacher subject permissions',
          `${teacher?.name ?? teacherId} (${subjectIds.length} subjects)`,
          'admin'
        ),
      };
    });
  };

  const updatePlanPrice = (
    planId: SubscriptionPlan['id'],
    priceMonthlyDisplay: string,
    priceCents: number
  ) => {
    setState((prev) => ({
      ...prev,
      plans: prev.plans.map((p) =>
        p.id === planId ? { ...p, priceMonthlyDisplay, priceCents } : p
      ),
      auditLogs: appendAudit(prev, 'Updated subscription plan pricing', planId, 'admin'),
    }));
  };

  const cancelDemoSubscription = () => {
    setState((prev) => {
      const student = prev.users.find((u) => u.role === 'student');
      if (!student) return prev;
      return {
        ...prev,
        users: prev.users.map((u) =>
          u.id === student.id ? { ...u, planId: 'free' } : u
        ),
        purchases: prev.purchases.map((p, idx) =>
          idx === 0 && p.userId === student.id ? { ...p, status: 'Canceled' } : p
        ),
        auditLogs: appendAudit(
          prev,
          'Canceled demo subscription renewal',
          student.email,
          'student'
        ),
      };
    });
  };

  const resetDemoData = () => {
    const fresh = getInitialState();
    setState(fresh);
    localStorage.setItem(APP_CONFIG.storageKey, JSON.stringify(fresh));
  };

  return (
    <AppContext.Provider
      value={{
        ...state,
        currentUser,
        switchRole,
        startLiveSession,
        startTopicPractice,
        selectAnswer,
        toggleMarkForReview,
        clearAnswer,
        setCurrentQuestionIndex,
        tickTimer,
        submitLiveSession,
        abandonLiveSession,
        addQuestion,
        updateQuestion,
        toggleQuestionActive,
        importValidQuestions,
        addSubject,
        toggleSubjectActive,
        addChapter,
        addTopic,
        createTest,
        toggleTestPublished,
        toggleUserStatus,
        updateTeacherSubjects,
        updatePlanPrice,
        cancelDemoSubscription,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
