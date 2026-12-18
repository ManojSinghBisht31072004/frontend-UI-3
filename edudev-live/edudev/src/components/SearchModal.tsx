import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, BookOpen, FileText, Video, ArrowRight } from 'lucide-react';
import { useAppState } from '@/hooks/useAppState';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { courses, sessions, workbooks } = useAppState();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const matchedCourses = courses.filter(
    (c) => c.title.toLowerCase().includes(q) || c.category.toLowerCase().includes(q)
  );
  const matchedSessions = sessions.filter(
    (s) => s.topic.toLowerCase().includes(q) || s.courseTitle.toLowerCase().includes(q)
  );
  const matchedWorkbooks = workbooks.filter(
    (w) => w.title.toLowerCase().includes(q) || w.fileName.toLowerCase().includes(q)
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/40 px-4 pt-20 backdrop-blur-xs">
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3.5">
          <Search className="h-5 w-5 text-slate-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search React, Node.js, PostgreSQL, workbooks..."
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-96 space-y-4 overflow-y-auto p-4">
          {matchedCourses.length === 0 &&
          matchedSessions.length === 0 &&
          matchedWorkbooks.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">
              No courses, live classes, or workbooks matched "{query}".
            </p>
          ) : null}

          {matchedCourses.length > 0 && (
            <div>
              <p className="mb-2 px-2 text-xs font-semibold text-slate-400">Curriculum & Tracks</p>
              <div className="space-y-1">
                {matchedCourses.slice(0, 4).map((course) => (
                  <button
                    key={course.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate(`/courses/${course.slug}`);
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left hover:bg-slate-50 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <BookOpen className="h-4 w-4 text-indigo-500" />
                      <div>
                        <p className="text-sm font-semibold text-slate-800">{course.title}</p>
                        <p className="text-xs text-slate-500">
                          {course.lessonsCount} lessons · {course.tutorName}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchedSessions.length > 0 && (
            <div>
              <p className="mb-2 px-2 text-xs font-semibold text-slate-400">Live & Replay Sessions</p>
              <div className="space-y-1">
                {matchedSessions.slice(0, 3).map((sess) => (
                  <button
                    key={sess.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate('/student?section=classroom&tab=live');
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left hover:bg-slate-50 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <Video className="h-4 w-4 text-rose-500" />
                      <div>
                        <p className="text-sm font-semibold text-slate-800">{sess.topic}</p>
                        <p className="text-xs text-slate-500">
                          {sess.courseTitle} · {sess.dateLabel} {sess.timeLabel}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchedWorkbooks.length > 0 && (
            <div>
              <p className="mb-2 px-2 text-xs font-semibold text-slate-400">Workbooks & PDFs</p>
              <div className="space-y-1">
                {matchedWorkbooks.slice(0, 3).map((wb) => (
                  <button
                    key={wb.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate('/student?section=courses&tab=workbooks');
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left hover:bg-slate-50 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="h-4 w-4 text-emerald-500" />
                      <div>
                        <p className="text-sm font-semibold text-slate-800">{wb.fileName}</p>
                        <p className="text-xs text-slate-500">
                          {wb.courseTitle} · {wb.pages} pages
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
