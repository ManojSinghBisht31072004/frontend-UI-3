export type UserRole = 'student' | 'parent' | 'tutor';

export interface LessonItem {
  id: string;
  number: number;
  title: string;
  duration: string;
  type: 'live' | 'replay' | 'workshop';
  completed: boolean;
  summary: string;
}

export interface CourseTrack {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  lessonsCount: number;
  isLiveNow?: boolean;
  gradientClass: string;
  badgeText?: string;
  category: 'Frontend' | 'Backend' | 'Full-Stack' | 'Database' | 'Design';
  yearGroup: string;
  tutorName: string;
  nextSession: string;
  description: string;
  workbookFile: string;
  lessons: LessonItem[];
}

export interface LiveSession {
  id: string;
  courseSlug: string;
  courseTitle: string;
  topic: string;
  tutorName: string;
  tutorAvatar: string;
  dateLabel: string;
  timeLabel: string;
  duration: string;
  lessonProgress: string;
  viewers: number;
  status: 'live' | 'upcoming' | 'replay';
  workbookName: string;
}

export interface LiveChatMessage {
  id: string;
  sender: string;
  role: 'tutor' | 'student';
  text: string;
  time: string;
}

export interface PollOption {
  id: string;
  label: string;
  votes: number;
}

export interface LivePoll {
  question: string;
  options: PollOption[];
  votedOptionId: string | null;
}

export interface WorkbookResource {
  id: string;
  title: string;
  fileName: string;
  courseTitle: string;
  pages: number;
  size: string;
  updatedAt: string;
  summary: string;
}

export interface HomeworkSubmission {
  id: string;
  studentId: string;
  studentName: string;
  courseTitle: string;
  assignmentTitle: string;
  dueDate: string;
  submittedAt: string | null;
  status: 'pending' | 'submitted' | 'graded';
  submissionText?: string;
  attachmentName?: string;
  grade?: string;
  tutorFeedback?: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizItem {
  id: string;
  title: string;
  courseTitle: string;
  durationMinutes: number;
  questions: QuizQuestion[];
  bestScore?: number;
  attempts: number;
}

export interface AttendanceRecord {
  id: string;
  date: string;
  sessionTitle: string;
  courseTitle: string;
  studentName: string;
  status: 'Present' | 'Replay Watched' | 'Absent';
  durationAttended: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  yearGroup: string;
  track: string;
  progressPercent: number;
  weeklyStreakDays: number;
  currentGrade: string;
  attendanceRate: number;
  parentName: string;
  parentEmail: string;
}

export interface BillingInvoice {
  id: string;
  date: string;
  description: string;
  amount: string;
  status: 'Paid' | 'Pending';
  cardLast4: string;
}
