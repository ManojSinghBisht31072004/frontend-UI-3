import { useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  LayoutDashboard,
  Video,
  BookOpen,
  ClipboardCheck,
  Calendar,
  Download,
  FileUp,
  CheckCircle2,
  Clock,
  Flame,
  TrendingUp,
  Award,
  Play,
} from 'lucide-react';
import { PortalLayout, PortalSection } from '@/components/PortalLayout';
import { LiveClassroomPlayer } from '@/components/LiveClassroomPlayer';
import { QuizRunner } from '@/components/QuizRunner';
import { useAppState } from '@/hooks/useAppState';
import { QuizItem } from '@/types/lms';
import { downloadTextAsFile } from '@/utils/downloadHelper';

const STUDENT_SECTIONS: PortalSection[] = [
  {
    id: 'overview',
    label: 'Overview',
    icon: LayoutDashboard,
    tabs: [
      { id: 'dashboard', label: 'Dashboard' },
      { id: 'progress', label: 'Progress Tracker' },
    ],
  },
  {
    id: 'classroom',
    label: 'Classroom',
    icon: Video,
    tabs: [
      { id: 'live', label: 'Live Player' },
      { id: 'replays', label: 'Recorded Replays' },
    ],
  },
  {
    id: 'courses',
    label: 'Courses & Work',
    icon: BookOpen,
    tabs: [
      { id: 'enrolled', label: 'Enrolled Courses' },
      { id: 'workbooks', label: 'Workbooks & PDFs' },
      { id: 'homework', label: 'Homework' },
    ],
  },
  {
    id: 'assessments',
    label: 'Assessments',
    icon: ClipboardCheck,
    tabs: [
      { id: 'quizzes', label: 'Interactive Quizzes' },
      { id: 'grades', label: 'Grades & Feedback' },
    ],
  },
];

export function StudentPortalPage({ onOpenSearch }: { onOpenSearch: () => void }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    students,
    courses,
    sessions,
    workbooks,
    homework,
    quizzes,
    enrolledSlugs,
    submitHomework,
    toggleEnrollCourse,
  } = useAppState();

  const initialSection = searchParams.get('section') || 'overview';
  const initialTab = searchParams.get('tab') || 'dashboard';

  const [sectionId, setSectionId] = useState(initialSection);
  const [tabId, setTabId] = useState(initialTab);
  const [activeQuiz, setActiveQuiz] = useState<QuizItem | null>(null);
  const [selectedReplayId, setSelectedReplayId] = useState<string>('');
  const [hwDrafts, setHwDrafts] = useState<Record<string, { text: string; file: string }>>({});

  useEffect(() => {
    const s = searchParams.get('section');
    const t = searchParams.get('tab');
    if (s) setSectionId(s);
    if (t) setTabId(t);
  }, [searchParams]);

  const selectSection = (nextSection: string, defaultTab: string) => {
    setSectionId(nextSection);
    setTabId(defaultTab);
    setActiveQuiz(null);
    setSearchParams({ section: nextSection, tab: defaultTab });
  };

  const selectTab = (nextTab: string) => {
    setTabId(nextTab);
    setActiveQuiz(null);
    setSearchParams({ section: sectionId, tab: nextTab });
  };

  const student = students[0];
  const liveSession = sessions.find((s) => s.status === 'live') ?? sessions[0];
  const upcomingSessions = sessions.filter((s) => s.status === 'upcoming' || s.status === 'live');
  const replaySessions = sessions.filter((s) => s.status === 'replay');
  const currentReplay =
    replaySessions.find((r) => r.id === selectedReplayId) ?? replaySessions[0] ?? sessions[0];

  const myHomework = homework.filter((h) => h.studentId === student.id);
  const enrolledCourses = courses.filter((c) => enrolledSlugs.includes(c.slug));

  const handleHomeworkSubmit = (e: FormEvent, hwId: string) => {
    e.preventDefault();
    const draft = hwDrafts[hwId];
    if (!draft?.text?.trim()) return;
    submitHomework(hwId, draft.text.trim(), draft.file?.trim() || 'assignment-solution.zip');
  };

  return (
    <PortalLayout
      role="student"
      portalTitle="Student Portal"
      userName={student.name}
      userSubtitle={student.yearGroup}
      userAvatar={student.avatar}
      sections={STUDENT_SECTIONS}
      activeSectionId={sectionId}
      activeTabId={tabId}
      onSelectSection={selectSection}
      onSelectTab={selectTab}
      onOpenSearch={onOpenSearch}
    >
      {/* OVERVIEW -> DASHBOARD */}
      {sectionId === 'overview' && tabId === 'dashboard' && (
        <div className="space-y-6">
          {/* 4 Primary KPI Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Learning Progress</span>
                <TrendingUp className="h-4 w-4 text-indigo-600" />
              </div>
              <p className="mt-2 text-2xl font-extrabold text-slate-900 tabular-nums">
                {student.progressPercent}%
              </p>
              <p className="mt-1 text-xs text-slate-500">{enrolledCourses.length} active tracks</p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Weekly Streak</span>
                <Flame className="h-4 w-4 text-orange-500" />
              </div>
              <p className="mt-2 text-2xl font-extrabold text-slate-900 tabular-nums">
                {student.weeklyStreakDays} Days
              </p>
              <p className="mt-1 text-xs text-slate-500">Keep attending live labs</p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Homework Grade</span>
                <Award className="h-4 w-4 text-emerald-600" />
              </div>
              <p className="mt-2 text-2xl font-extrabold text-slate-900">{student.currentGrade}</p>
              <p className="mt-1 text-xs text-slate-500">
                {myHomework.filter((h) => h.status === 'pending').length} pending due
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Next Live Class</span>
                <Clock className="h-4 w-4 text-rose-500" />
              </div>
              <p className="mt-2 text-2xl font-extrabold text-slate-900 tabular-nums">
                {liveSession.timeLabel}
              </p>
              <p className="mt-1 truncate text-xs text-slate-500">{liveSession.topic}</p>
            </div>
          </div>

          {/* Upcoming Live Classes */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">Upcoming Live Classes</h2>
                <p className="text-xs text-slate-500">
                  Join live group workshops directly in your browser.
                </p>
              </div>
              <button
                type="button"
                onClick={() => selectSection('classroom', 'live')}
                className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-xs font-bold text-white hover:opacity-95 cursor-pointer"
              >
                Enter Live Classroom
              </button>
            </div>

            <div className="mt-4 divide-y divide-slate-100">
              {upcomingSessions.map((sess) => (
                <div
                  key={sess.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-3.5 first:pt-0 last:pb-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                      <Calendar className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-bold text-slate-900">{sess.topic}</p>
                        {sess.status === 'live' && (
                          <span className="rounded-full bg-rose-600 px-2 py-0.5 text-[10px] font-bold text-white">
                            LIVE
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500">
                        {sess.courseTitle} · {sess.tutorName} · {sess.dateLabel} {sess.timeLabel}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => selectSection('classroom', 'live')}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer shrink-0"
                  >
                    <Play className="h-3.5 w-3.5 text-indigo-600" />
                    {sess.status === 'live' ? 'Join Now' : 'Preview Room'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* OVERVIEW -> PROGRESS TRACKER */}
      {sectionId === 'overview' && tabId === 'progress' && (
        <div className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6">
          <h2 className="text-base font-extrabold text-slate-900">Track Completion Breakdown</h2>
          <div className="space-y-4">
            {courses.map((course) => {
              const done = course.lessons.filter((l) => l.completed).length;
              const pct = Math.round((done / Math.max(1, course.lessons.length)) * 100);
              return (
                <div key={course.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <Link to={`/courses/${course.slug}`} className="text-slate-800 hover:text-indigo-600">
                      {course.title}
                    </Link>
                    <span className="text-slate-500 tabular-nums">
                      {done}/{course.lessons.length} modules ({pct}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${course.gradientClass}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* CLASSROOM -> LIVE PLAYER */}
      {sectionId === 'classroom' && tabId === 'live' && (
        <LiveClassroomPlayer session={liveSession} roleLabel="student" />
      )}

      {/* CLASSROOM -> RECORDED REPLAYS */}
      {sectionId === 'classroom' && tabId === 'replays' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            {replaySessions.map((rep) => (
              <button
                key={rep.id}
                type="button"
                onClick={() => setSelectedReplayId(rep.id)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  currentReplay.id === rep.id
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {rep.topic} · {rep.dateLabel}
              </button>
            ))}
          </div>
          <LiveClassroomPlayer session={currentReplay} roleLabel="student" />
        </div>
      )}

      {/* COURSES & WORK -> ENROLLED COURSES */}
      {sectionId === 'courses' && tabId === 'enrolled' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => {
            const enrolled = enrolledSlugs.includes(course.slug);
            return (
              <div
                key={course.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-500">
                    <span>{course.category}</span>
                    <span className="tabular-nums">{course.lessonsCount} lessons</span>
                  </div>
                  <h3 className="mt-2 text-base font-extrabold text-slate-900">{course.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{course.description}</p>
                </div>

                <div className="mt-5 flex items-center gap-2">
                  <Link
                    to={`/courses/${course.slug}`}
                    className="flex-1 rounded-xl bg-slate-900 px-3 py-2 text-center text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    Open Curriculum
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleEnrollCourse(course.slug)}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer ${
                      enrolled
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {enrolled ? 'Enrolled' : 'Enroll'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* COURSES & WORK -> WORKBOOKS & PDFS */}
      {sectionId === 'courses' && tabId === 'workbooks' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {workbooks.map((wb) => (
            <div
              key={wb.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-semibold text-indigo-600">{wb.courseTitle}</span>
                  <span className="tabular-nums">
                    {wb.pages} pages · {wb.size}
                  </span>
                </div>
                <h3 className="mt-1.5 text-sm font-extrabold text-slate-900">{wb.title}</h3>
                <p className="mt-1 text-xs text-slate-600">{wb.summary}</p>
              </div>

              <button
                type="button"
                onClick={() =>
                  downloadTextAsFile(wb.fileName, wb.title, [
                    `Course: ${wb.courseTitle}`,
                    `Updated: ${wb.updatedAt}`,
                    '',
                    wb.summary,
                  ])
                }
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-700 hover:bg-indigo-100 cursor-pointer"
              >
                <Download className="h-4 w-4" />
                Download {wb.fileName}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* COURSES & WORK -> HOMEWORK SUBMISSION */}
      {sectionId === 'courses' && tabId === 'homework' && (
        <div className="space-y-4">
          {myHomework.map((hw) => {
            const draft = hwDrafts[hw.id] ?? { text: '', file: '' };
            return (
              <div
                key={hw.id}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-indigo-600">{hw.courseTitle}</p>
                    <h3 className="text-base font-extrabold text-slate-900">{hw.assignmentTitle}</h3>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-slate-500">Due {hw.dueDate}</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-bold capitalize ${
                        hw.status === 'graded'
                          ? 'bg-emerald-100 text-emerald-800'
                          : hw.status === 'submitted'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {hw.status}
                    </span>
                  </div>
                </div>

                {hw.status === 'pending' ? (
                  <form onSubmit={(e) => handleHomeworkSubmit(e, hw.id)} className="space-y-3">
                    <textarea
                      required
                      rows={3}
                      value={draft.text}
                      onChange={(e) =>
                        setHwDrafts((prev) => ({
                          ...prev,
                          [hw.id]: { ...draft, text: e.target.value },
                        }))
                      }
                      placeholder="Paste your repository URL, notes, or implementation summary for Tutor review..."
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none"
                    />
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <input
                        type="text"
                        value={draft.file}
                        onChange={(e) =>
                          setHwDrafts((prev) => ({
                            ...prev,
                            [hw.id]: { ...draft, file: e.target.value },
                          }))
                        }
                        placeholder="Optional attachment filename (e.g. dashboard-card.zip)"
                        className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-xs font-bold text-white hover:opacity-95 cursor-pointer"
                      >
                        <FileUp className="h-4 w-4" />
                        Submit to Tutor Queue
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="rounded-xl bg-slate-50 p-4 text-xs space-y-1.5">
                    <p className="font-semibold text-slate-800 flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      Submitted on {hw.submittedAt} ({hw.attachmentName})
                    </p>
                    <p className="text-slate-600">{hw.submissionText}</p>
                    {hw.grade && (
                      <p className="pt-1 font-bold text-emerald-700">
                        Grade: {hw.grade} — {hw.tutorFeedback}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ASSESSMENTS -> INTERACTIVE QUIZZES */}
      {sectionId === 'assessments' && tabId === 'quizzes' && (
        activeQuiz ? (
          <QuizRunner quiz={activeQuiz} onBack={() => setActiveQuiz(null)} />
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {quizzes.map((quiz) => (
              <div
                key={quiz.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5"
              >
                <div>
                  <p className="text-xs font-semibold text-indigo-600">{quiz.courseTitle}</p>
                  <h3 className="mt-1 text-base font-extrabold text-slate-900">{quiz.title}</h3>
                  <p className="mt-2 text-xs text-slate-500 tabular-nums">
                    {quiz.questions.length} questions · {quiz.durationMinutes} min
                  </p>
                  {quiz.bestScore !== undefined && (
                    <p className="mt-2 text-xs font-bold text-emerald-700 tabular-nums">
                      Best Score: {quiz.bestScore}% ({quiz.attempts} attempts)
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveQuiz(quiz)}
                  className="mt-5 w-full rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
                >
                  {quiz.bestScore !== undefined ? 'Retake Quiz' : 'Start Quiz'}
                </button>
              </div>
            ))}
          </div>
        )
      )}

      {/* ASSESSMENTS -> GRADES & FEEDBACK */}
      {sectionId === 'assessments' && tabId === 'grades' && (
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-100 bg-slate-50/70 text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-semibold">Assignment</th>
                  <th className="px-4 py-3 font-semibold">Course</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Grade</th>
                  <th className="px-4 py-3 font-semibold">Tutor Feedback</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {myHomework.map((hw) => (
                  <tr key={hw.id} className="hover:bg-slate-50/60">
                    <td className="px-4 py-3 font-semibold text-slate-900">{hw.assignmentTitle}</td>
                    <td className="px-4 py-3 text-slate-600">{hw.courseTitle}</td>
                    <td className="px-4 py-3 capitalize text-slate-700">{hw.status}</td>
                    <td className="px-4 py-3 font-bold text-emerald-700">{hw.grade || '—'}</td>
                    <td className="px-4 py-3 text-slate-600">
                      {hw.tutorFeedback || 'Awaiting submission/review'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </PortalLayout>
  );
}
