import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Video,
  CheckCircle2,
  Plus,
  RotateCcw,
  FileText,
  Calendar,
  ClipboardList,
} from 'lucide-react';
import { PortalLayout, PortalSection } from '@/components/PortalLayout';
import { LiveClassroomPlayer } from '@/components/LiveClassroomPlayer';
import { useAppState } from '@/hooks/useAppState';
import { AttendanceRecord, CourseTrack } from '@/types/lms';

const TUTOR_SECTIONS: PortalSection[] = [
  {
    id: 'overview',
    label: 'Overview',
    icon: LayoutDashboard,
    tabs: [
      { id: 'summary', label: 'Teaching Summary' },
      { id: 'attendance', label: 'Attendance Tracker' },
    ],
  },
  {
    id: 'students',
    label: 'Students & Grading',
    icon: Users,
    tabs: [
      { id: 'directory', label: 'Student Directory' },
      { id: 'grading', label: 'Homework Review' },
    ],
  },
  {
    id: 'curriculum',
    label: 'Curriculum',
    icon: BookOpen,
    tabs: [
      { id: 'courses', label: 'Courses & Tracks' },
      { id: 'resources', label: 'PDF Resources' },
      { id: 'quizzes', label: 'Quiz Builder' },
    ],
  },
  {
    id: 'schedule',
    label: 'Live Schedule',
    icon: Video,
    tabs: [
      { id: 'scheduler', label: 'Class Scheduler' },
      { id: 'host', label: 'Host Live Class' },
    ],
  },
];

export function TutorPortalPage({ onOpenSearch }: { onOpenSearch: () => void }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    students,
    courses,
    sessions,
    workbooks,
    homework,
    quizzes,
    attendance,
    gradeHomework,
    addCourse,
    addWorkbook,
    addQuiz,
    scheduleSession,
    updateAttendance,
    resetDemoData,
  } = useAppState();

  const [sectionId, setSectionId] = useState(searchParams.get('section') || 'overview');
  const [tabId, setTabId] = useState(searchParams.get('tab') || 'summary');
  const [studentQuery, setStudentQuery] = useState('');

  // Grading drafts
  const [gradeDrafts, setGradeDrafts] = useState<Record<string, { grade: string; feedback: string }>>({});

  // Course builder state
  const [courseForm, setCourseForm] = useState({
    title: '',
    category: 'Frontend' as CourseTrack['category'],
    yearGroup: 'Cohort 2026 · Ages 14–22',
    lessonsCount: 8,
    description: '',
  });

  // PDF Resource uploader state
  const [pdfForm, setPdfForm] = useState({
    title: '',
    fileName: '',
    courseTitle: 'React & Next.js Frontend',
    pages: 14,
    summary: '',
  });

  // Quiz builder state
  const [quizForm, setQuizForm] = useState({
    title: '',
    courseTitle: 'React & Next.js Frontend',
    prompt: '',
    opt0: '',
    opt1: '',
    opt2: '',
    opt3: '',
    correctIndex: 0,
    explanation: '',
  });

  // Live class scheduler state
  const [sessionForm, setSessionForm] = useState({
    topic: '',
    courseTitle: 'React & Next.js Frontend',
    dateLabel: 'Fri, Dec 25',
    timeLabel: '6:00 PM',
    duration: '60 min',
  });

  const [notice, setNotice] = useState('');

  useEffect(() => {
    const s = searchParams.get('section');
    const t = searchParams.get('tab');
    if (s) setSectionId(s);
    if (t) setTabId(t);
  }, [searchParams]);

  const selectSection = (nextSection: string, defaultTab: string) => {
    setSectionId(nextSection);
    setTabId(defaultTab);
    setSearchParams({ section: nextSection, tab: defaultTab });
  };

  const selectTab = (nextTab: string) => {
    setTabId(nextTab);
    setSearchParams({ section: sectionId, tab: nextTab });
  };

  const flashNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 2800);
  };

  const pendingReviewCount = homework.filter((h) => h.status === 'submitted').length;
  const liveSession = sessions.find((s) => s.status === 'live') ?? sessions[0];

  const handleGradeSubmit = (e: FormEvent, hwId: string) => {
    e.preventDefault();
    const draft = gradeDrafts[hwId] ?? { grade: 'A+', feedback: 'Well structured solution!' };
    gradeHomework(hwId, draft.grade || 'A+', draft.feedback || 'Great work!');
    flashNotice('Homework grade published to Student & Parent portals.');
  };

  const handleAddCourse = (e: FormEvent) => {
    e.preventDefault();
    if (!courseForm.title.trim()) return;
    addCourse({
      title: courseForm.title.trim(),
      shortTitle: courseForm.title.trim().slice(0, 18),
      lessonsCount: courseForm.lessonsCount,
      gradientClass: 'from-indigo-500 via-purple-500 to-pink-500',
      category: courseForm.category,
      yearGroup: courseForm.yearGroup,
      tutorName: 'Tutor Maya Lin',
      nextSession: 'Next Week · 6:00 PM',
      description: courseForm.description || 'Interactive live cohort module with real projects.',
      workbookFile: 'Course_Workbook.pdf',
    });
    setCourseForm({
      title: '',
      category: 'Frontend',
      yearGroup: 'Cohort 2026 · Ages 14–22',
      lessonsCount: 8,
      description: '',
    });
    flashNotice('Course track added to Curriculum.');
  };

  const handleAddPdf = (e: FormEvent) => {
    e.preventDefault();
    if (!pdfForm.title.trim()) return;
    addWorkbook({
      title: pdfForm.title.trim(),
      fileName: pdfForm.fileName.trim() || `${pdfForm.title.trim().replace(/\s+/g, '_')}.pdf`,
      courseTitle: pdfForm.courseTitle,
      pages: pdfForm.pages,
      size: '1.6 MB',
      summary: pdfForm.summary.trim() || 'Companion worksheet uploaded by Tutor Maya.',
    });
    setPdfForm({
      title: '',
      fileName: '',
      courseTitle: 'React & Next.js Frontend',
      pages: 14,
      summary: '',
    });
    flashNotice('PDF workbook published to Student Resources.');
  };

  const handleAddQuiz = (e: FormEvent) => {
    e.preventDefault();
    if (!quizForm.title.trim() || !quizForm.prompt.trim()) return;
    addQuiz({
      title: quizForm.title.trim(),
      courseTitle: quizForm.courseTitle,
      durationMinutes: 6,
      questions: [
        {
          id: `q-${Date.now()}`,
          prompt: quizForm.prompt.trim(),
          options: [
            quizForm.opt0 || 'Option A',
            quizForm.opt1 || 'Option B',
            quizForm.opt2 || 'Option C',
            quizForm.opt3 || 'Option D',
          ],
          correctIndex: quizForm.correctIndex,
          explanation: quizForm.explanation || 'Reviewed in live class.',
        },
      ],
    });
    setQuizForm({
      title: '',
      courseTitle: 'React & Next.js Frontend',
      prompt: '',
      opt0: '',
      opt1: '',
      opt2: '',
      opt3: '',
      correctIndex: 0,
      explanation: '',
    });
    flashNotice('Quiz created and available in Student Assessments.');
  };

  const handleScheduleSession = (e: FormEvent) => {
    e.preventDefault();
    if (!sessionForm.topic.trim()) return;
    scheduleSession({
      courseSlug: 'react-nextjs-frontend',
      courseTitle: sessionForm.courseTitle,
      topic: sessionForm.topic.trim(),
      tutorName: 'Tutor Maya',
      tutorAvatar: '/images/tutor-maya.svg',
      dateLabel: sessionForm.dateLabel,
      timeLabel: sessionForm.timeLabel,
      duration: sessionForm.duration,
      lessonProgress: 'Upcoming Session',
      status: 'upcoming',
      workbookName: 'React_Hooks_Guide.pdf',
    });
    setSessionForm({
      topic: '',
      courseTitle: 'React & Next.js Frontend',
      dateLabel: 'Fri, Dec 25',
      timeLabel: '6:00 PM',
      duration: '60 min',
    });
    flashNotice('Live class scheduled and synced to Student Dashboard.');
  };

  return (
    <PortalLayout
      role="tutor"
      portalTitle="Tutor / Admin"
      userName="Tutor Maya Lin"
      userSubtitle="Lead Full-Stack Instructor"
      userAvatar="/images/tutor-maya.svg"
      sections={TUTOR_SECTIONS}
      activeSectionId={sectionId}
      activeTabId={tabId}
      onSelectSection={selectSection}
      onSelectTab={selectTab}
      onOpenSearch={onOpenSearch}
    >
      {notice && (
        <div className="mb-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          {notice}
        </div>
      )}

      {/* OVERVIEW -> TEACHING SUMMARY */}
      {sectionId === 'overview' && tabId === 'summary' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
              <p className="text-xs font-semibold text-slate-500">Enrolled Students</p>
              <p className="mt-2 text-2xl font-extrabold text-slate-900 tabular-nums">
                {students.length}
              </p>
              <p className="mt-1 text-xs text-slate-500">Active cohort roster</p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
              <p className="text-xs font-semibold text-slate-500">Homework To Grade</p>
              <p className="mt-2 text-2xl font-extrabold text-orange-600 tabular-nums">
                {pendingReviewCount}
              </p>
              <p className="mt-1 text-xs text-slate-500">Waiting in review queue</p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
              <p className="text-xs font-semibold text-slate-500">Curriculum Tracks</p>
              <p className="mt-2 text-2xl font-extrabold text-slate-900 tabular-nums">
                {courses.length}
              </p>
              <p className="mt-1 text-xs text-slate-500">{workbooks.length} PDF workbooks</p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
              <p className="text-xs font-semibold text-slate-500">Scheduled Classes</p>
              <p className="mt-2 text-2xl font-extrabold text-slate-900 tabular-nums">
                {sessions.filter((s) => s.status !== 'replay').length}
              </p>
              <p className="mt-1 text-xs text-slate-500">{quizzes.length} active quizzes</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-6">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Quick Teaching Actions</h2>
              <p className="text-xs text-slate-500">
                Grade student work, publish a workbook, or reset simulated prototype data.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => selectSection('students', 'grading')}
                className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
              >
                Open Grading Queue ({pendingReviewCount})
              </button>
              <button
                type="button"
                onClick={() => {
                  resetDemoData();
                  flashNotice('Demo LMS data restored to defaults.');
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Demo Data
              </button>
            </div>
          </div>
        </div>
      )}

      {/* OVERVIEW -> ATTENDANCE TRACKER */}
      {sectionId === 'overview' && tabId === 'attendance' && (
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-100 bg-slate-50/70 text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-semibold">Student</th>
                  <th className="px-4 py-3 font-semibold">Session</th>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold">Attendance Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {attendance.map((rec) => (
                  <tr key={rec.id} className="hover:bg-slate-50/60">
                    <td className="px-4 py-3 font-semibold text-slate-900">{rec.studentName}</td>
                    <td className="px-4 py-3 text-slate-700">{rec.sessionTitle}</td>
                    <td className="px-4 py-3 text-slate-500 tabular-nums">{rec.date}</td>
                    <td className="px-4 py-3">
                      <select
                        value={rec.status}
                        onChange={(e) =>
                          updateAttendance(rec.id, e.target.value as AttendanceRecord['status'])
                        }
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800"
                      >
                        <option value="Present">Present</option>
                        <option value="Replay Watched">Replay Watched</option>
                        <option value="Absent">Absent</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* STUDENTS & GRADING -> STUDENT DIRECTORY */}
      {sectionId === 'students' && tabId === 'directory' && (
        <div className="space-y-4">
          <input
            type="text"
            value={studentQuery}
            onChange={(e) => setStudentQuery(e.target.value)}
            placeholder="Filter students by name or track..."
            className="w-full max-w-sm rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none"
          />
          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-100 bg-slate-50/70 text-slate-500">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Student</th>
                    <th className="px-4 py-3 font-semibold">Year Group</th>
                    <th className="px-4 py-3 font-semibold">Primary Track</th>
                    <th className="px-4 py-3 font-semibold">Progress</th>
                    <th className="px-4 py-3 font-semibold">Grade</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {students
                    .filter(
                      (s) =>
                        s.name.toLowerCase().includes(studentQuery.toLowerCase()) ||
                        s.track.toLowerCase().includes(studentQuery.toLowerCase())
                    )
                    .map((s) => (
                      <tr key={s.id} className="hover:bg-slate-50/60">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2.5">
                            <img
                              src={s.avatar}
                              alt={s.name}
                              className="h-7 w-7 rounded-full"
                              referrerPolicy="no-referrer"
                            />
                            <div>
                              <p className="font-bold text-slate-900">{s.name}</p>
                              <p className="text-[11px] text-slate-500">{s.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-slate-600">{s.yearGroup}</td>
                        <td className="px-4 py-3 text-slate-700">{s.track}</td>
                        <td className="px-4 py-3 font-semibold text-indigo-700 tabular-nums">
                          {s.progressPercent}%
                        </td>
                        <td className="px-4 py-3 font-bold text-emerald-700">{s.currentGrade}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* STUDENTS & GRADING -> HOMEWORK REVIEW */}
      {sectionId === 'students' && tabId === 'grading' && (
        <div className="space-y-4">
          {homework.map((hw) => {
            const draft = gradeDrafts[hw.id] ?? { grade: hw.grade || 'A+', feedback: hw.tutorFeedback || '' };
            return (
              <div key={hw.id} className="rounded-2xl border border-slate-200/80 bg-white p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-indigo-600">
                      {hw.studentName} · {hw.courseTitle}
                    </p>
                    <h3 className="text-sm font-extrabold text-slate-900">{hw.assignmentTitle}</h3>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold capitalize ${
                      hw.status === 'graded'
                        ? 'bg-emerald-100 text-emerald-800'
                        : hw.status === 'submitted'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {hw.status}
                  </span>
                </div>

                {hw.submissionText ? (
                  <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-700">
                    <p className="font-semibold text-slate-900">
                      Submission ({hw.attachmentName || 'notes'}):
                    </p>
                    <p className="mt-0.5">{hw.submissionText}</p>
                  </div>
                ) : (
                  <p className="text-xs text-slate-400">Student has not submitted yet.</p>
                )}

                {hw.status !== 'pending' && (
                  <form
                    onSubmit={(e) => handleGradeSubmit(e, hw.id)}
                    className="grid grid-cols-1 gap-2.5 sm:grid-cols-12"
                  >
                    <select
                      value={draft.grade}
                      onChange={(e) =>
                        setGradeDrafts((prev) => ({
                          ...prev,
                          [hw.id]: { ...draft, grade: e.target.value },
                        }))
                      }
                      className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-900 sm:col-span-2"
                    >
                      <option value="A+">A+</option>
                      <option value="A">A</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B">B</option>
                    </select>
                    <input
                      type="text"
                      required
                      value={draft.feedback}
                      onChange={(e) =>
                        setGradeDrafts((prev) => ({
                          ...prev,
                          [hw.id]: { ...draft, feedback: e.target.value },
                        }))
                      }
                      placeholder="Write constructive tutor feedback..."
                      className="rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900 sm:col-span-7"
                    />
                    <button
                      type="submit"
                      className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 sm:col-span-3 cursor-pointer"
                    >
                      {hw.status === 'graded' ? 'Update Grade' : 'Publish Grade'}
                    </button>
                  </form>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* CURRICULUM -> COURSES & TRACKS */}
      {sectionId === 'curriculum' && tabId === 'courses' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            {courses.map((c) => (
              <div
                key={c.id}
                className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white p-4"
              >
                <div>
                  <p className="text-xs font-semibold text-indigo-600">
                    {c.category} · {c.yearGroup}
                  </p>
                  <h3 className="text-sm font-extrabold text-slate-900">{c.title}</h3>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 tabular-nums">
                  {c.lessonsCount} lessons
                </span>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleAddCourse}
            className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-5 lg:col-span-5 h-fit"
          >
            <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
              <Plus className="h-4 w-4 text-indigo-600" />
              Add Course / Year Group
            </h3>
            <input
              required
              value={courseForm.title}
              onChange={(e) => setCourseForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="Course title (e.g. TypeScript Testing)"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={courseForm.category}
                onChange={(e) =>
                  setCourseForm((f) => ({ ...f, category: e.target.value as CourseTrack['category'] }))
                }
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900"
              >
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Full-Stack">Full-Stack</option>
                <option value="Database">Database</option>
                <option value="Design">Design</option>
              </select>
              <input
                type="number"
                min={1}
                max={40}
                value={courseForm.lessonsCount}
                onChange={(e) =>
                  setCourseForm((f) => ({ ...f, lessonsCount: Number(e.target.value) }))
                }
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900"
              />
            </div>
            <input
              value={courseForm.yearGroup}
              onChange={(e) => setCourseForm((f) => ({ ...f, yearGroup: e.target.value }))}
              placeholder="Cohort / Year Group"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900"
            />
            <textarea
              rows={2}
              value={courseForm.description}
              onChange={(e) => setCourseForm((f) => ({ ...f, description: e.target.value }))}
              placeholder="Short syllabus overview..."
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
            >
              Create Course Track
            </button>
          </form>
        </div>
      )}

      {/* CURRICULUM -> PDF RESOURCES */}
      {sectionId === 'curriculum' && tabId === 'resources' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            {workbooks.map((wb) => (
              <div
                key={wb.id}
                className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white p-4"
              >
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-indigo-600 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-slate-900">{wb.fileName}</p>
                    <p className="text-xs text-slate-500">
                      {wb.courseTitle} · {wb.pages} pages
                    </p>
                  </div>
                </div>
                <span className="text-xs text-slate-400">{wb.updatedAt}</span>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleAddPdf}
            className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-5 lg:col-span-5 h-fit"
          >
            <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
              <Plus className="h-4 w-4 text-indigo-600" />
              Upload PDF Workbook (Simulated)
            </h3>
            <input
              required
              value={pdfForm.title}
              onChange={(e) => setPdfForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="Workbook title"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900"
            />
            <input
              value={pdfForm.fileName}
              onChange={(e) => setPdfForm((f) => ({ ...f, fileName: e.target.value }))}
              placeholder="File name (e.g. Next_AppRouter_Guide.pdf)"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900"
            />
            <select
              value={pdfForm.courseTitle}
              onChange={(e) => setPdfForm((f) => ({ ...f, courseTitle: e.target.value }))}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900"
            >
              {courses.map((c) => (
                <option key={c.id} value={c.title}>
                  {c.title}
                </option>
              ))}
            </select>
            <textarea
              rows={2}
              value={pdfForm.summary}
              onChange={(e) => setPdfForm((f) => ({ ...f, summary: e.target.value }))}
              placeholder="Short guide summary..."
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
            >
              Publish PDF Resource
            </button>
          </form>
        </div>
      )}

      {/* CURRICULUM -> QUIZ BUILDER */}
      {sectionId === 'curriculum' && tabId === 'quizzes' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-6">
            {quizzes.map((q) => (
              <div
                key={q.id}
                className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white p-4"
              >
                <div className="flex items-center gap-3">
                  <ClipboardList className="h-5 w-5 text-orange-500 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-slate-900">{q.title}</p>
                    <p className="text-xs text-slate-500">
                      {q.courseTitle} · {q.questions.length} questions
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-slate-500 tabular-nums">
                  {q.attempts} attempts
                </span>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleAddQuiz}
            className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-5 lg:col-span-6 h-fit"
          >
            <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
              <Plus className="h-4 w-4 text-orange-500" />
              Quiz Builder
            </h3>
            <input
              required
              value={quizForm.title}
              onChange={(e) => setQuizForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="Quiz title (e.g. Async/Await Deep Dive)"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900"
            />
            <select
              value={quizForm.courseTitle}
              onChange={(e) => setQuizForm((f) => ({ ...f, courseTitle: e.target.value }))}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900"
            >
              {courses.map((c) => (
                <option key={c.id} value={c.title}>
                  {c.title}
                </option>
              ))}
            </select>
            <input
              required
              value={quizForm.prompt}
              onChange={(e) => setQuizForm((f) => ({ ...f, prompt: e.target.value }))}
              placeholder="Question prompt"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                required
                value={quizForm.opt0}
                onChange={(e) => setQuizForm((f) => ({ ...f, opt0: e.target.value }))}
                placeholder="Choice A"
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900"
              />
              <input
                required
                value={quizForm.opt1}
                onChange={(e) => setQuizForm((f) => ({ ...f, opt1: e.target.value }))}
                placeholder="Choice B"
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900"
              />
              <input
                required
                value={quizForm.opt2}
                onChange={(e) => setQuizForm((f) => ({ ...f, opt2: e.target.value }))}
                placeholder="Choice C"
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900"
              />
              <input
                required
                value={quizForm.opt3}
                onChange={(e) => setQuizForm((f) => ({ ...f, opt3: e.target.value }))}
                placeholder="Choice D"
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <select
                value={quizForm.correctIndex}
                onChange={(e) =>
                  setQuizForm((f) => ({ ...f, correctIndex: Number(e.target.value) }))
                }
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900"
              >
                <option value={0}>Correct: Choice A</option>
                <option value={1}>Correct: Choice B</option>
                <option value={2}>Correct: Choice C</option>
                <option value={3}>Correct: Choice D</option>
              </select>
              <input
                value={quizForm.explanation}
                onChange={(e) => setQuizForm((f) => ({ ...f, explanation: e.target.value }))}
                placeholder="Answer explanation"
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
            >
              Publish Quiz
            </button>
          </form>
        </div>
      )}

      {/* LIVE SCHEDULE -> CLASS SCHEDULER */}
      {sectionId === 'schedule' && tabId === 'scheduler' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            {sessions.map((s) => (
              <div
                key={s.id}
                className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white p-4"
              >
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-indigo-600 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-slate-900">{s.topic}</p>
                    <p className="text-xs text-slate-500">
                      {s.courseTitle} · {s.dateLabel} {s.timeLabel}
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold uppercase text-slate-700">
                  {s.status}
                </span>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleScheduleSession}
            className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-5 lg:col-span-5 h-fit"
          >
            <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
              <Plus className="h-4 w-4 text-indigo-600" />
              Schedule Live Class
            </h3>
            <input
              required
              value={sessionForm.topic}
              onChange={(e) => setSessionForm((f) => ({ ...f, topic: e.target.value }))}
              placeholder="Topic (e.g. Server Actions & Forms)"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900"
            />
            <select
              value={sessionForm.courseTitle}
              onChange={(e) => setSessionForm((f) => ({ ...f, courseTitle: e.target.value }))}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900"
            >
              {courses.map((c) => (
                <option key={c.id} value={c.title}>
                  {c.title}
                </option>
              ))}
            </select>
            <div className="grid grid-cols-2 gap-2">
              <input
                value={sessionForm.dateLabel}
                onChange={(e) => setSessionForm((f) => ({ ...f, dateLabel: e.target.value }))}
                placeholder="Date"
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900"
              />
              <input
                value={sessionForm.timeLabel}
                onChange={(e) => setSessionForm((f) => ({ ...f, timeLabel: e.target.value }))}
                placeholder="Time"
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
            >
              Schedule Session
            </button>
          </form>
        </div>
      )}

      {/* LIVE SCHEDULE -> HOST LIVE CLASS */}
      {sectionId === 'schedule' && tabId === 'host' && (
        <LiveClassroomPlayer session={liveSession} roleLabel="tutor" />
      )}
    </PortalLayout>
  );
}
