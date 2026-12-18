import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_COURSES } from '@/data/courses';
import {
  INITIAL_ATTENDANCE,
  INITIAL_CHAT_MESSAGES,
  INITIAL_HOMEWORK,
  INITIAL_INVOICES,
  INITIAL_LIVE_SESSIONS,
  INITIAL_POLL,
  INITIAL_QUIZZES,
  INITIAL_STUDENTS,
  INITIAL_WORKBOOKS,
} from '@/data/lmsData';
import {
  AttendanceRecord,
  BillingInvoice,
  CourseTrack,
  HomeworkSubmission,
  LiveChatMessage,
  LivePoll,
  LiveSession,
  QuizItem,
  StudentProfile,
  UserRole,
  WorkbookResource,
} from '@/types/lms';

interface PersistedState {
  activeRole: UserRole;
  courses: CourseTrack[];
  sessions: LiveSession[];
  chatMessages: LiveChatMessage[];
  poll: LivePoll;
  workbooks: WorkbookResource[];
  homework: HomeworkSubmission[];
  quizzes: QuizItem[];
  students: StudentProfile[];
  attendance: AttendanceRecord[];
  invoices: BillingInvoice[];
  subscriptionActive: boolean;
  planName: string;
  enrolledSlugs: string[];
}

const STORAGE_KEY = 'edudev_live_state_v1';

const DEFAULT_STATE: PersistedState = {
  activeRole: 'student',
  courses: INITIAL_COURSES,
  sessions: INITIAL_LIVE_SESSIONS,
  chatMessages: INITIAL_CHAT_MESSAGES,
  poll: INITIAL_POLL,
  workbooks: INITIAL_WORKBOOKS,
  homework: INITIAL_HOMEWORK,
  quizzes: INITIAL_QUIZZES,
  students: INITIAL_STUDENTS,
  attendance: INITIAL_ATTENDANCE,
  invoices: INITIAL_INVOICES,
  subscriptionActive: true,
  planName: 'Monthly Live Pass',
  enrolledSlugs: ['react-nextjs-frontend', 'nodejs-backend', 'database-apis-postgresql'],
};

interface AppContextValue extends PersistedState {
  setActiveRole: (role: UserRole) => void;
  sendChatMessage: (sender: string, role: 'tutor' | 'student', text: string) => void;
  votePoll: (optionId: string) => void;
  submitHomework: (id: string, submissionText: string, attachmentName: string) => void;
  gradeHomework: (id: string, grade: string, feedback: string) => void;
  recordQuizScore: (quizId: string, scorePercent: number) => void;
  addQuiz: (quiz: Omit<QuizItem, 'id' | 'attempts'>) => void;
  scheduleSession: (session: Omit<LiveSession, 'id' | 'viewers'>) => void;
  addWorkbook: (wb: Omit<WorkbookResource, 'id' | 'updatedAt'>) => void;
  addCourse: (course: Omit<CourseTrack, 'id' | 'slug' | 'lessons'>) => void;
  toggleEnrollCourse: (slug: string) => void;
  updateStudentProfile: (updates: Partial<StudentProfile>) => void;
  completeStripeCheckout: (planName: string, amount: string, cardLast4: string) => void;
  cancelSubscription: () => void;
  markLessonCompleted: (courseSlug: string, lessonId: string) => void;
  updateAttendance: (id: string, status: AttendanceRecord['status']) => void;
  resetDemoData: () => void;
}

const AppStateContext = createContext<AppContextValue | null>(null);

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return DEFAULT_STATE;
  }
}

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted frames
    }
  }, [state]);

  const setActiveRole = (activeRole: UserRole) =>
    setState((prev) => ({ ...prev, activeRole }));

  const sendChatMessage = (sender: string, role: 'tutor' | 'student', text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const nextMsg: LiveChatMessage = {
      id: `chat-${Date.now()}`,
      sender,
      role,
      text: trimmed,
      time,
    };
    setState((prev) => ({
      ...prev,
      chatMessages: [...prev.chatMessages, nextMsg],
    }));
  };

  const votePoll = (optionId: string) => {
    setState((prev) => {
      if (prev.poll.votedOptionId === optionId) return prev;
      const previousVote = prev.poll.votedOptionId;
      const nextOptions = prev.poll.options.map((opt) => {
        if (opt.id === optionId) return { ...opt, votes: opt.votes + 1 };
        if (opt.id === previousVote) return { ...opt, votes: Math.max(0, opt.votes - 1) };
        return opt;
      });
      return {
        ...prev,
        poll: {
          ...prev.poll,
          options: nextOptions,
          votedOptionId: optionId,
        },
      };
    });
  };

  const submitHomework = (id: string, submissionText: string, attachmentName: string) => {
    setState((prev) => ({
      ...prev,
      homework: prev.homework.map((hw) =>
        hw.id === id
          ? {
              ...hw,
              status: 'submitted',
              submittedAt: new Date().toLocaleDateString('en-US', {
                month: 'short',
                day: '2-digit',
                year: 'numeric',
              }),
              submissionText,
              attachmentName: attachmentName || 'solution-files.zip',
            }
          : hw
      ),
    }));
  };

  const gradeHomework = (id: string, grade: string, tutorFeedback: string) => {
    setState((prev) => ({
      ...prev,
      homework: prev.homework.map((hw) =>
        hw.id === id
          ? {
              ...hw,
              status: 'graded',
              grade,
              tutorFeedback,
            }
          : hw
      ),
    }));
  };

  const recordQuizScore = (quizId: string, scorePercent: number) => {
    setState((prev) => ({
      ...prev,
      quizzes: prev.quizzes.map((q) =>
        q.id === quizId
          ? {
              ...q,
              attempts: q.attempts + 1,
              bestScore: q.bestScore !== undefined ? Math.max(q.bestScore, scorePercent) : scorePercent,
            }
          : q
      ),
    }));
  };

  const addQuiz = (quiz: Omit<QuizItem, 'id' | 'attempts'>) => {
    const newQuiz: QuizItem = {
      ...quiz,
      id: `quiz-${Date.now()}`,
      attempts: 0,
    };
    setState((prev) => ({ ...prev, quizzes: [newQuiz, ...prev.quizzes] }));
  };

  const scheduleSession = (session: Omit<LiveSession, 'id' | 'viewers'>) => {
    const newSession: LiveSession = {
      ...session,
      id: `sess-${Date.now()}`,
      viewers: session.status === 'live' ? 120 : 0,
    };
    setState((prev) => ({ ...prev, sessions: [newSession, ...prev.sessions] }));
  };

  const addWorkbook = (wb: Omit<WorkbookResource, 'id' | 'updatedAt'>) => {
    const newWb: WorkbookResource = {
      ...wb,
      id: `wb-${Date.now()}`,
      updatedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
      }),
    };
    setState((prev) => ({ ...prev, workbooks: [newWb, ...prev.workbooks] }));
  };

  const addCourse = (course: Omit<CourseTrack, 'id' | 'slug' | 'lessons'>) => {
    const slug = course.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const newCourse: CourseTrack = {
      ...course,
      id: `course-${Date.now()}`,
      slug,
      lessons: [
        {
          id: `lesson-${Date.now()}`,
          number: 1,
          title: 'Kickoff & Foundations',
          duration: '45 min',
          type: 'live',
          completed: false,
          summary: course.description,
        },
      ],
    };
    setState((prev) => ({ ...prev, courses: [...prev.courses, newCourse] }));
  };

  const toggleEnrollCourse = (slug: string) => {
    setState((prev) => {
      const exists = prev.enrolledSlugs.includes(slug);
      return {
        ...prev,
        enrolledSlugs: exists
          ? prev.enrolledSlugs.filter((s) => s !== slug)
          : [...prev.enrolledSlugs, slug],
      };
    });
  };

  const updateStudentProfile = (updates: Partial<StudentProfile>) => {
    setState((prev) => ({
      ...prev,
      students: prev.students.map((s, idx) => (idx === 0 ? { ...s, ...updates } : s)),
    }));
  };

  const completeStripeCheckout = (planName: string, amount: string, cardLast4: string) => {
    const invoice: BillingInvoice = {
      id: `INV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
      }),
      description: `${planName} · Full-Stack Cohort`,
      amount,
      status: 'Paid',
      cardLast4: cardLast4 || '4242',
    };
    setState((prev) => ({
      ...prev,
      subscriptionActive: true,
      planName,
      invoices: [invoice, ...prev.invoices],
    }));
  };

  const cancelSubscription = () => {
    setState((prev) => ({ ...prev, subscriptionActive: false }));
  };

  const markLessonCompleted = (courseSlug: string, lessonId: string) => {
    setState((prev) => ({
      ...prev,
      courses: prev.courses.map((course) =>
        course.slug !== courseSlug
          ? course
          : {
              ...course,
              lessons: course.lessons.map((lesson) =>
                lesson.id === lessonId ? { ...lesson, completed: !lesson.completed } : lesson
              ),
            }
      ),
    }));
  };

  const updateAttendance = (id: string, status: AttendanceRecord['status']) => {
    setState((prev) => ({
      ...prev,
      attendance: prev.attendance.map((rec) => (rec.id === id ? { ...rec, status } : rec)),
    }));
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(DEFAULT_STATE);
  };

  return (
    <AppStateContext.Provider
      value={{
        ...state,
        setActiveRole,
        sendChatMessage,
        votePoll,
        submitHomework,
        gradeHomework,
        recordQuizScore,
        addQuiz,
        scheduleSession,
        addWorkbook,
        addCourse,
        toggleEnrollCourse,
        updateStudentProfile,
        completeStripeCheckout,
        cancelSubscription,
        markLessonCompleted,
        updateAttendance,
        resetDemoData,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState(): AppContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider');
  return ctx;
}
