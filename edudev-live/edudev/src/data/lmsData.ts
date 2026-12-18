import {
  AttendanceRecord,
  BillingInvoice,
  HomeworkSubmission,
  LiveChatMessage,
  LivePoll,
  LiveSession,
  QuizItem,
  StudentProfile,
  WorkbookResource,
} from '@/types/lms';

export const INITIAL_LIVE_SESSIONS: LiveSession[] = [
  {
    id: 'sess-live-1',
    courseSlug: 'react-nextjs-frontend',
    courseTitle: 'React & Next.js Frontend',
    topic: 'React State & APIs',
    tutorName: 'Tutor Maya',
    tutorAvatar: '/images/tutor-maya.svg',
    dateLabel: 'Today',
    timeLabel: '6:00 PM',
    duration: '60 min',
    lessonProgress: 'Lesson 5 of 12',
    viewers: 1540,
    status: 'live',
    workbookName: 'React_Hooks_Guide.pdf',
  },
  {
    id: 'sess-up-2',
    courseSlug: 'nodejs-backend',
    courseTitle: 'Node.js & Backend',
    topic: 'Middleware & JWT Auth',
    tutorName: 'Tutor Marcus',
    tutorAvatar: '/images/avatar-student-3.svg',
    dateLabel: 'Tomorrow',
    timeLabel: '5:30 PM',
    duration: '55 min',
    lessonProgress: 'Lesson 7 of 12',
    viewers: 0,
    status: 'upcoming',
    workbookName: 'Node_Express_REST_Handbook.pdf',
  },
  {
    id: 'sess-up-3',
    courseSlug: 'database-apis-postgresql',
    courseTitle: 'Database & APIs (PostgreSQL)',
    topic: 'Joins & Query Optimization',
    tutorName: 'Tutor Marcus',
    tutorAvatar: '/images/avatar-student-3.svg',
    dateLabel: 'Wed, Dec 23',
    timeLabel: '6:00 PM',
    duration: '50 min',
    lessonProgress: 'Lesson 4 of 6',
    viewers: 0,
    status: 'upcoming',
    workbookName: 'PostgreSQL_Query_Workbook.pdf',
  },
  {
    id: 'sess-rep-1',
    courseSlug: 'react-nextjs-frontend',
    courseTitle: 'React & Next.js Frontend',
    topic: 'Custom Hooks & Local Persistence',
    tutorName: 'Tutor Maya',
    tutorAvatar: '/images/tutor-maya.svg',
    dateLabel: 'Dec 15, 2026',
    timeLabel: 'Recorded Replay',
    duration: '50 min',
    lessonProgress: 'Lesson 4 of 12',
    viewers: 890,
    status: 'replay',
    workbookName: 'React_Hooks_Guide.pdf',
  },
  {
    id: 'sess-rep-2',
    courseSlug: 'laravel-php-essentials',
    courseTitle: 'Laravel & PHP Essentials',
    topic: 'Eloquent Models & Seeders',
    tutorName: 'Tutor Clara',
    tutorAvatar: '/images/avatar-student-2.svg',
    dateLabel: 'Dec 12, 2026',
    timeLabel: 'Recorded Replay',
    duration: '48 min',
    lessonProgress: 'Lesson 6 of 10',
    viewers: 640,
    status: 'replay',
    workbookName: 'Laravel_Eloquent_CheatSheet.pdf',
  },
];

export const INITIAL_CHAT_MESSAGES: LiveChatMessage[] = [
  {
    id: 'chat-1',
    sender: 'Tutor: Maya',
    role: 'tutor',
    text: "Let's test the React component now!",
    time: '18:14',
  },
  {
    id: 'chat-2',
    sender: 'Alex K.',
    role: 'student',
    text: 'It works on localhost!',
    time: '18:15',
  },
  {
    id: 'chat-3',
    sender: 'Sarah M.',
    role: 'student',
    text: 'State updated successfully!',
    time: '18:15',
  },
];

export const INITIAL_POLL: LivePoll = {
  question: 'Did your code render?',
  options: [
    { id: 'yes', label: 'Yes', votes: 72 },
    { id: 'debug', label: 'Needs Debugging', votes: 14 },
  ],
  votedOptionId: null,
};

export const INITIAL_WORKBOOKS: WorkbookResource[] = [
  {
    id: 'wb-1',
    title: 'React Hooks & Async State Guide',
    fileName: 'React_Hooks_Guide.pdf',
    courseTitle: 'React & Next.js Frontend',
    pages: 24,
    size: '2.4 MB',
    updatedAt: 'Dec 18, 2026',
    summary:
      'Step-by-step reference covering useState, useEffect cleanup, custom hooks, and live API error boundaries.',
  },
  {
    id: 'wb-2',
    title: 'Node.js & Express REST Handbook',
    fileName: 'Node_Express_REST_Handbook.pdf',
    courseTitle: 'Node.js & Backend',
    pages: 18,
    size: '1.9 MB',
    updatedAt: 'Dec 14, 2026',
    summary:
      'Controller structure, Zod validation patterns, middleware ordering, and status code conventions.',
  },
  {
    id: 'wb-3',
    title: 'PostgreSQL Query & Index Workbook',
    fileName: 'PostgreSQL_Query_Workbook.pdf',
    courseTitle: 'Database & APIs (PostgreSQL)',
    pages: 16,
    size: '1.5 MB',
    updatedAt: 'Dec 10, 2026',
    summary:
      'Practice exercises for INNER/LEFT joins, CTEs, foreign keys, and query plan tuning.',
  },
  {
    id: 'wb-4',
    title: 'Laravel Eloquent Cheat Sheet',
    fileName: 'Laravel_Eloquent_CheatSheet.pdf',
    courseTitle: 'Laravel & PHP Essentials',
    pages: 12,
    size: '1.1 MB',
    updatedAt: 'Dec 08, 2026',
    summary:
      'Quick syntax guide for migrations, model relationships, scopes, and feature tests.',
  },
];

export const INITIAL_HOMEWORK: HomeworkSubmission[] = [
  {
    id: 'hw-1',
    studentId: 'stu-alex',
    studentName: 'Alex Kim',
    courseTitle: 'React & Next.js Frontend',
    assignmentTitle: 'Build a Live API Filterable Dashboard Card',
    dueDate: 'Dec 21, 2026',
    submittedAt: null,
    status: 'pending',
  },
  {
    id: 'hw-2',
    studentId: 'stu-alex',
    studentName: 'Alex Kim',
    courseTitle: 'Node.js & Backend',
    assignmentTitle: 'Express CRUD Endpoint with Input Validation',
    dueDate: 'Dec 16, 2026',
    submittedAt: 'Dec 15, 2026',
    status: 'graded',
    submissionText: 'Implemented POST /api/tasks and GET /api/tasks with typed payload checks and 400 error responses.',
    attachmentName: 'express-tasks-api.zip',
    grade: 'A+',
    tutorFeedback: 'Clean router separation and thorough edge-case validation. Ready for production.',
  },
  {
    id: 'hw-3',
    studentId: 'stu-sarah',
    studentName: 'Sarah Martinez',
    courseTitle: 'React & Next.js Frontend',
    assignmentTitle: 'Build a Live API Filterable Dashboard Card',
    dueDate: 'Dec 21, 2026',
    submittedAt: 'Dec 17, 2026',
    status: 'submitted',
    submissionText: 'Added debounced search, loading skeleton states, and keyboard-accessible filter tabs.',
    attachmentName: 'sarah-dashboard-card.tsx',
  },
  {
    id: 'hw-4',
    studentId: 'stu-liam',
    studentName: 'Liam Patel',
    courseTitle: 'Database & APIs (PostgreSQL)',
    assignmentTitle: 'Student Enrollment Schema & Join Queries',
    dueDate: 'Dec 20, 2026',
    submittedAt: 'Dec 17, 2026',
    status: 'submitted',
    submissionText: 'Normalized enrollments join table with composite unique index on (student_id, course_id).',
    attachmentName: 'enrollment-schema.sql',
  },
];

export const INITIAL_QUIZZES: QuizItem[] = [
  {
    id: 'quiz-react-hooks',
    title: 'React State, Effects & Rendering',
    courseTitle: 'React & Next.js Frontend',
    durationMinutes: 8,
    attempts: 1,
    bestScore: 100,
    questions: [
      {
        id: 'q1',
        prompt: 'When updating React state based on the previous state value, which pattern avoids stale closures?',
        options: [
          'setCount(count + 1)',
          'setCount(prev => prev + 1)',
          'state.count += 1',
          'useMemo(() => count + 1)',
        ],
        correctIndex: 1,
        explanation:
          'Passing a functional updater (prev => prev + 1) guarantees React uses the latest queued state snapshot.',
      },
      {
        id: 'q2',
        prompt: 'Why should an effect return a cleanup function when registering a timer or event listener?',
        options: [
          'To automatically convert the component into a server component',
          'To prevent memory leaks and duplicate listeners on unmount or re-run',
          'To trigger a full browser page reload',
          'To bypass TypeScript type checking',
        ],
        correctIndex: 1,
        explanation:
          'React invokes the cleanup function before re-running the effect or unmounting the component, preventing leaks.',
      },
      {
        id: 'q3',
        prompt: 'Which prop helps React match list items reliably across insertions and reorders?',
        options: ['data-index', 'tabIndex', 'key', 'aria-label'],
        correctIndex: 2,
        explanation:
          'A stable, unique key prop lets React reconcile list items cleanly without losing local component state.',
      },
    ],
  },
  {
    id: 'quiz-node-rest',
    title: 'Node.js & REST API Design',
    courseTitle: 'Node.js & Backend',
    durationMinutes: 6,
    attempts: 0,
    questions: [
      {
        id: 'nq1',
        prompt: 'Which HTTP status code best represents a newly created resource after a POST request?',
        options: ['200 OK', '201 Created', '204 No Content', '409 Conflict'],
        correctIndex: 1,
        explanation:
          '201 Created signals that the request succeeded and resulted in a new resource being created.',
      },
      {
        id: 'nq2',
        prompt: 'In Express middleware, what does calling next(err) do?',
        options: [
          'Skips standard routes and invokes the error-handling middleware',
          'Restarts the Node.js process immediately',
          'Serializes the error into localStorage',
          'Closes the client WebSocket silently',
        ],
        correctIndex: 0,
        explanation:
          'Passing an argument to next() routes execution directly to Express error-handling middleware (err, req, res, next).',
      },
    ],
  },
  {
    id: 'quiz-postgres-joins',
    title: 'PostgreSQL Modeling & Joins',
    courseTitle: 'Database & APIs (PostgreSQL)',
    durationMinutes: 5,
    attempts: 0,
    questions: [
      {
        id: 'pq1',
        prompt: 'Which join returns all rows from the left table even when there is no matching row in the right table?',
        options: ['INNER JOIN', 'CROSS JOIN', 'LEFT JOIN', 'SELF JOIN'],
        correctIndex: 2,
        explanation:
          'LEFT JOIN preserves every row from the left table and fills unmatched right-side columns with NULL.',
      },
      {
        id: 'pq2',
        prompt: 'Why should SQL queries always use parameterized placeholders ($1, $2) instead of string interpolation?',
        options: [
          'It prevents SQL injection attacks and lets the DB reuse query plans',
          'It automatically encrypts CSS stylesheets',
          'It disables foreign key constraints',
          'It converts JSON responses into CSV',
        ],
        correctIndex: 0,
        explanation:
          'Parameterized queries separate SQL structure from user-supplied values, blocking SQL injection.',
      },
    ],
  },
];

export const INITIAL_STUDENTS: StudentProfile[] = [
  {
    id: 'stu-alex',
    name: 'Alex Kim',
    email: 'alex.kim@edudev.demo',
    avatar: '/images/avatar-student-1.svg',
    yearGroup: 'Year 12 · Full-Stack Cohort',
    track: 'React & Next.js Frontend',
    progressPercent: 84,
    weeklyStreakDays: 5,
    currentGrade: 'A+',
    attendanceRate: 96,
    parentName: 'Elena Kim',
    parentEmail: 'elena.kim@parent.demo',
  },
  {
    id: 'stu-sarah',
    name: 'Sarah Martinez',
    email: 'sarah.m@edudev.demo',
    avatar: '/images/avatar-student-2.svg',
    yearGroup: 'Year 11 · Frontend Cohort',
    track: 'React & Next.js Frontend',
    progressPercent: 79,
    weeklyStreakDays: 7,
    currentGrade: 'A',
    attendanceRate: 94,
    parentName: 'Carlos Martinez',
    parentEmail: 'carlos.m@parent.demo',
  },
  {
    id: 'stu-liam',
    name: 'Liam Patel',
    email: 'liam.p@edudev.demo',
    avatar: '/images/avatar-student-3.svg',
    yearGroup: 'Year 13 · Backend & Data',
    track: 'Database & APIs (PostgreSQL)',
    progressPercent: 72,
    weeklyStreakDays: 4,
    currentGrade: 'A-',
    attendanceRate: 91,
    parentName: 'Priya Patel',
    parentEmail: 'priya.p@parent.demo',
  },
];

export const INITIAL_ATTENDANCE: AttendanceRecord[] = [
  {
    id: 'att-1',
    date: 'Dec 18, 2026',
    sessionTitle: 'React State & APIs',
    courseTitle: 'React & Next.js Frontend',
    studentName: 'Alex Kim',
    status: 'Present',
    durationAttended: '58 min',
  },
  {
    id: 'att-2',
    date: 'Dec 16, 2026',
    sessionTitle: 'Express Routers & Validation',
    courseTitle: 'Node.js & Backend',
    studentName: 'Alex Kim',
    status: 'Present',
    durationAttended: '50 min',
  },
  {
    id: 'att-3',
    date: 'Dec 14, 2026',
    sessionTitle: 'Custom Hooks & Persistence',
    courseTitle: 'React & Next.js Frontend',
    studentName: 'Alex Kim',
    status: 'Replay Watched',
    durationAttended: '47 min',
  },
  {
    id: 'att-4',
    date: 'Dec 11, 2026',
    sessionTitle: 'Normalized Tables & Keys',
    courseTitle: 'Database & APIs (PostgreSQL)',
    studentName: 'Alex Kim',
    status: 'Present',
    durationAttended: '40 min',
  },
];

export const INITIAL_INVOICES: BillingInvoice[] = [
  {
    id: 'INV-2026-1201',
    date: 'Dec 01, 2026',
    description: 'Monthly Live Pass · Full-Stack Cohort',
    amount: '€/$49.00',
    status: 'Paid',
    cardLast4: '4242',
  },
  {
    id: 'INV-2026-1101',
    date: 'Nov 01, 2026',
    description: 'Monthly Live Pass · Full-Stack Cohort',
    amount: '€/$49.00',
    status: 'Paid',
    cardLast4: '4242',
  },
];

export const LIVE_CODE_SNIPPET = `import { useState, useEffect } from 'react';

export default function LiveDashboard() {
  const [status, setStatus] = useState('active');

  // Fetching real-time lesson data
  useEffect(() => {
    fetch('/api/lessons/live')
      .then((res) => res.json())
      .then((data) => setStatus(data.state));
  }, []);

  return (
    <div className="p-4 rounded-xl bg-slate-900">
      <span className="text-sky-400">
        Lesson Status: {status}
      </span>
    </div>
  );
}`;
