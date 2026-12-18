import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Clock,
  Download,
  PlayCircle,
  BookOpen,
  Calendar,
} from 'lucide-react';
import { useAppState } from '@/hooks/useAppState';
import { Header } from '@/components/Header';
import { CourseCardIcon } from '@/components/CourseCardIcon';
import { downloadTextAsFile } from '@/utils/downloadHelper';

interface CourseDetailPageProps {
  onOpenSearch: () => void;
  onOpenCheckout: (mode: 'trial' | 'pass') => void;
}

export function CourseDetailPage({ onOpenSearch, onOpenCheckout }: CourseDetailPageProps) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { courses, enrolledSlugs, toggleEnrollCourse, markLessonCompleted } = useAppState();

  const course = courses.find((c) => c.slug === slug) ?? courses[0];
  const isEnrolled = enrolledSlugs.includes(course.slug);
  const completedCount = course.lessons.filter((l) => l.completed).length;

  const handleDownloadWorkbook = () => {
    downloadTextAsFile(course.workbookFile, course.title, [
      `Instructor: ${course.tutorName}`,
      `Next Live Session: ${course.nextSession}`,
      '',
      course.description,
      '',
      'Syllabus Outline:',
      ...course.lessons.map((l) => `${l.number}. ${l.title} (${l.duration}) — ${l.summary}`),
    ]);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        onOpenSearch={onOpenSearch}
        onOpenJoin={() => onOpenCheckout('trial')}
      />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to All Curriculum &amp; Tracks
        </Link>

        {/* Course Hero Banner */}
        <section
          className={`mt-4 rounded-[22px] bg-gradient-to-br ${course.gradientClass} p-6 sm:p-8 text-white shadow-lg`}
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-3">
                <CourseCardIcon slug={course.slug} />
                <div className="text-xs font-semibold text-white/90">
                  {course.category} · {course.yearGroup}
                </div>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {course.title}
              </h1>
              <p className="text-sm leading-relaxed text-white/90">{course.description}</p>
              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold text-white/95">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4" />
                  {course.lessonsCount} Lessons
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  Next Live: {course.nextSession}
                </span>
                <span>{course.tutorName}</span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => navigate('/student?section=classroom&tab=live')}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-900 shadow-sm hover:bg-slate-50 cursor-pointer"
              >
                <PlayCircle className="h-4 w-4 text-indigo-600" />
                Join Live Classroom
              </button>
              <button
                type="button"
                onClick={() => toggleEnrollCourse(course.slug)}
                className="inline-flex items-center justify-center rounded-xl border border-white/50 bg-white/15 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/25 cursor-pointer"
              >
                {isEnrolled ? '✓ Enrolled in Track' : 'Enroll in Track'}
              </button>
            </div>
          </div>
        </section>

        {/* Syllabus & Workbook */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-slate-900">Course Syllabus</h2>
              <span className="text-xs font-semibold text-slate-500 tabular-nums">
                {completedCount}/{course.lessons.length} modules completed
              </span>
            </div>

            <div className="space-y-3">
              {course.lessons.map((lesson) => (
                <div
                  key={lesson.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs"
                >
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => markLessonCompleted(course.slug, lesson.id)}
                      aria-label={lesson.completed ? 'Mark lesson incomplete' : 'Mark lesson complete'}
                      className="mt-0.5 text-indigo-600 cursor-pointer"
                    >
                      {lesson.completed ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                      ) : (
                        <Circle className="h-5 w-5 text-slate-300" />
                      )}
                    </button>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold text-indigo-600 tabular-nums">
                          Lesson {lesson.number}
                        </span>
                        <span className="text-xs text-slate-400">·</span>
                        <span className="text-xs font-medium text-slate-500 capitalize">
                          {lesson.type}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-900">{lesson.title}</h3>
                      <p className="mt-0.5 text-xs text-slate-600">{lesson.summary}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500 tabular-nums">
                      <Clock className="h-3.5 w-3.5" />
                      {lesson.duration}
                    </span>
                    <button
                      type="button"
                      onClick={() => navigate('/student?section=classroom&tab=live')}
                      className="rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-indigo-50 hover:text-indigo-700 cursor-pointer"
                    >
                      Open
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="space-y-4 lg:col-span-4">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs space-y-3">
              <h3 className="text-sm font-extrabold text-slate-900">Course Workbook</h3>
              <p className="text-xs text-slate-600">
                Download the printable guide and practice exercises for {course.title}.
              </p>
              <button
                type="button"
                onClick={handleDownloadWorkbook}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-50 px-4 py-2.5 text-xs font-bold text-indigo-700 hover:bg-indigo-100 cursor-pointer"
              >
                <Download className="h-4 w-4" />
                {course.workbookFile}
              </button>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs space-y-3">
              <h3 className="text-sm font-extrabold text-slate-900">Full Access Pass</h3>
              <p className="text-xs text-slate-600">
                Includes weekly live sessions, recorded replays, quizzes, and tutor homework grading.
              </p>
              <button
                type="button"
                onClick={() => onOpenCheckout('pass')}
                className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2.5 text-xs font-bold text-white hover:opacity-95 cursor-pointer"
              >
                Get Monthly Live Pass (€/$49/mo)
              </button>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
