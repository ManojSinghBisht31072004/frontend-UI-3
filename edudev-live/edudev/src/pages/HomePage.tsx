import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  Star,
  Users,
  UserCheck,
  Calendar,
  Video,
  ClipboardCheck,
  CreditCard,
  Flame,
  TrendingUp,
  FileCheck2,
  Clock,
  Rocket,
  Check,
} from 'lucide-react';
import { APP_CONFIG } from '@/config';
import { useAppState } from '@/hooks/useAppState';
import { Header } from '@/components/Header';
import { LivePreviewCard } from '@/components/LivePreviewCard';
import { CourseCardIcon } from '@/components/CourseCardIcon';
import { InfoModal, InfoModalTopic } from '@/components/InfoModal';
import { UserRole } from '@/types/lms';

interface HomePageProps {
  onOpenSearch: () => void;
  onOpenCheckout: (mode: 'trial' | 'pass') => void;
}

export function HomePage({ onOpenSearch, onOpenCheckout }: HomePageProps) {
  const navigate = useNavigate();
  const { activeRole, setActiveRole, courses, students } = useAppState();
  const [infoTopic, setInfoTopic] = useState<InfoModalTopic>(null);

  const primaryStudent = students[0];

  const handleRoleSwitch = (role: UserRole) => {
    setActiveRole(role);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        onOpenSearch={onOpenSearch}
        onOpenJoin={() => onOpenCheckout('trial')}
      />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden px-4 pt-8 pb-10 sm:px-6 sm:pt-12 sm:pb-12">
          {/* Decorative Doodles matching reference */}
          <div className="pointer-events-none mx-auto max-w-6xl relative">
            <span
              aria-hidden="true"
              className="hidden sm:block absolute left-4 top-2 text-2xl font-bold text-indigo-400/80 -rotate-12 font-mono-code"
            >
              {'</>'}
            </span>
            <span
              aria-hidden="true"
              className="hidden sm:block absolute right-6 top-16 text-2xl font-bold text-amber-500/80 rotate-12 font-mono-code"
            >
              {'{ }'}
            </span>
            <svg
              aria-hidden="true"
              className="hidden md:block absolute left-10 top-24 h-10 w-10 text-sky-400/80"
              viewBox="0 0 48 48"
              fill="none"
            >
              <path
                d="M6 14C14 8 18 28 28 22C36 17 38 30 44 26"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
            <svg
              aria-hidden="true"
              className="hidden md:block absolute right-14 top-4 h-10 w-10 text-purple-400/80"
              viewBox="0 0 48 48"
              fill="none"
            >
              <path
                d="M8 28C14 14 24 32 30 16C34 7 40 20 44 14"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
            <svg
              aria-hidden="true"
              className="hidden lg:block absolute left-16 bottom-6 h-8 w-8 text-rose-400/80"
              viewBox="0 0 36 36"
              fill="none"
            >
              <path
                d="M4 20C10 26 16 10 24 18C28 22 32 14 34 10"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
            <svg
              aria-hidden="true"
              className="hidden lg:block absolute right-16 bottom-8 h-8 w-8 text-emerald-500/75"
              viewBox="0 0 36 36"
              fill="none"
            >
              <path
                d="M6 20L14 28L30 10"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="relative mx-auto max-w-4xl text-center">
            {/* Top pill badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white bg-white/85 px-4 py-1.5 text-xs sm:text-sm font-semibold text-slate-700 shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              <span>{APP_CONFIG.tagline}</span>
            </div>

            {/* Hero Headline */}
            <h1 className="mx-auto mt-5 max-w-3xl text-balance text-[clamp(2.25rem,4.8vw,3.75rem)] font-extrabold leading-[1.1] tracking-tight text-slate-900">
              {APP_CONFIG.heroHeadlinePrefix}{' '}
              <span className="bg-gradient-to-r from-sky-500 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
                {APP_CONFIG.heroHeadlineAccent}
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed text-slate-600">
              {APP_CONFIG.heroSubtitle}
            </p>

            {/* Dual CTAs */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenCheckout('trial')}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-orange-400 px-6 py-3 text-sm font-bold text-white shadow-md shadow-indigo-500/20 hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Get Started Free</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#curriculum"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white/95 px-6 py-3 text-sm font-bold text-slate-800 shadow-xs hover:bg-white hover:border-slate-300 transition-colors whitespace-nowrap shrink-0"
              >
                Explore Live Courses
              </a>
            </div>

            <p className="mt-3 text-xs font-medium text-slate-500">{APP_CONFIG.heroMicroCopy}</p>

            {/* Interactive Role Switcher Tabs */}
            <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-white/90 bg-white/85 p-1.5 shadow-sm">
              <button
                type="button"
                onClick={() => handleRoleSwitch('student')}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeRole === 'student'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Star className="h-3.5 w-3.5" />
                <span>Student Portal</span>
              </button>
              <button
                type="button"
                onClick={() => handleRoleSwitch('parent')}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeRole === 'parent'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Users className="h-3.5 w-3.5" />
                <span>Parent Tracker</span>
              </button>
              <button
                type="button"
                onClick={() => handleRoleSwitch('tutor')}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeRole === 'tutor'
                    ? 'bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <UserCheck className="h-3.5 w-3.5" />
                <span>Tutor / Admin</span>
              </button>
            </div>
          </div>

          {/* LIVE LEARNING PREVIEW CARD */}
          <div className="mt-7">
            <LivePreviewCard activeRole={activeRole} />
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
          <h2 className="text-center text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Engineered for Career Success
          </h2>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {/* Card 1: Live Group Classes */}
            <button
              type="button"
              onClick={() => navigate('/student?section=classroom&tab=live')}
              className="group relative overflow-hidden rounded-[20px] bg-gradient-to-br from-violet-500 via-purple-600 to-indigo-600 p-6 text-left text-white shadow-md hover:-translate-y-0.5 transition-transform cursor-pointer"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 border border-white/30">
                <div className="relative">
                  <Calendar className="h-6 w-6" />
                  <Video className="h-3.5 w-3.5 absolute -bottom-1 -right-1 text-amber-300" />
                </div>
              </div>
              <h3 className="mt-6 text-lg font-bold leading-snug">Live Group Classes</h3>
              <p className="mt-1.5 text-xs text-white/85">
                Interactive coding rooms, live polls, and instant Q&amp;A with senior mentors.
              </p>
            </button>

            {/* Card 2: Interactive LMS & Quizzes */}
            <button
              type="button"
              onClick={() => navigate('/student?section=assessments&tab=quizzes')}
              className="group relative overflow-hidden rounded-[20px] bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 p-6 text-left text-white shadow-md hover:-translate-y-0.5 transition-transform cursor-pointer"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 border border-white/30">
                <ClipboardCheck className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-lg font-bold leading-snug">Interactive LMS &amp; Quizzes</h3>
              <p className="mt-1.5 text-xs text-white/90">
                Instant quiz grading, PDF workbooks, and tutor-reviewed homework queues.
              </p>
            </button>

            {/* Card 3: Stripe Parent & Billing Portal */}
            <button
              type="button"
              onClick={() => navigate('/parent?section=billing&tab=plan')}
              className="group relative overflow-hidden rounded-[20px] bg-gradient-to-br from-emerald-400 via-teal-500 to-emerald-600 p-6 text-left text-white shadow-md hover:-translate-y-0.5 transition-transform cursor-pointer"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 border border-white/30">
                <CreditCard className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-lg font-bold leading-snug">
                Stripe Parent &amp; Billing Portal
              </h3>
              <p className="mt-1.5 text-xs text-white/90">
                Real-time progress reports, attendance logs, and transparent billing control.
              </p>
            </button>
          </div>
        </section>

        {/* CURRICULUM & TRACKS SECTION */}
        <section id="curriculum" className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
          <h2 className="text-center text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Explore Curriculum &amp; Tracks
          </h2>

          <div className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-3">
            {courses.map((course) => (
              <Link
                key={course.id}
                to={`/courses/${course.slug}`}
                className={`group relative flex min-h-[164px] flex-col justify-between overflow-hidden rounded-[20px] bg-gradient-to-br ${course.gradientClass} p-5 text-white shadow-md hover:-translate-y-0.5 transition-transform`}
              >
                <div className="flex items-start justify-between gap-2">
                  <CourseCardIcon slug={course.slug} />
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-slate-800 shadow-xs tabular-nums">
                      {course.lessonsCount} lessons
                    </span>
                    {course.isLiveNow && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-rose-600 px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                        LIVE
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="text-sm sm:text-base font-extrabold leading-snug">
                    {course.title}
                  </h3>
                  <p className="mt-1 text-[11px] text-white/85">
                    {course.tutorName} · {course.nextSession}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* DASHBOARD PREVIEW & TRUST PANEL */}
        <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-stretch">
            {/* Left Card: Student / Parent Dashboard Preview */}
            <div className="rounded-[20px] border border-white/90 bg-white/95 p-6 shadow-sm lg:col-span-7 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                  Student / Parent Dashboard Preview
                </h3>
                <Link
                  to="/parent"
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-700 whitespace-nowrap"
                >
                  Open Tracker →
                </Link>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 rounded-xl bg-slate-50/90 p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-medium text-slate-500">Student Learning Progress</p>
                    <p className="text-sm font-extrabold text-slate-900 tabular-nums">
                      {primaryStudent.progressPercent}% Completed
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-slate-50/90 p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                    <Flame className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-medium text-slate-500">Weekly Streak</p>
                    <p className="text-sm font-extrabold text-slate-900 tabular-nums">
                      🔥 {primaryStudent.weeklyStreakDays} Days
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-slate-50/90 p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
                    <FileCheck2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-medium text-slate-500">Homework Grade</p>
                    <p className="text-sm font-extrabold text-slate-900">
                      {primaryStudent.currentGrade}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-slate-50/90 p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-medium text-slate-500">Upcoming Live Session</p>
                    <p className="text-sm font-extrabold text-slate-900 tabular-nums">
                      Today 6:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Card: Trust & Rating */}
            <div className="rounded-[20px] border border-white/90 bg-white/95 p-6 shadow-sm lg:col-span-5 flex flex-col items-center justify-center text-center">
              <div className="flex -space-x-3">
                <img
                  src="/images/avatar-student-1.svg"
                  alt="Student Alex"
                  className="h-11 w-11 rounded-full border-2 border-white shadow-xs"
                  referrerPolicy="no-referrer"
                />
                <img
                  src="/images/avatar-student-2.svg"
                  alt="Student Sarah"
                  className="h-11 w-11 rounded-full border-2 border-white shadow-xs"
                  referrerPolicy="no-referrer"
                />
                <img
                  src="/images/avatar-student-3.svg"
                  alt="Student Liam"
                  className="h-11 w-11 rounded-full border-2 border-white shadow-xs"
                  referrerPolicy="no-referrer"
                />
                <img
                  src="/images/avatar-parent-1.svg"
                  alt="Parent Elena"
                  className="h-11 w-11 rounded-full border-2 border-white shadow-xs"
                  referrerPolicy="no-referrer"
                />
              </div>

              <h3 className="mt-4 text-base sm:text-lg font-extrabold text-slate-900 text-balance">
                Trusted by 15,000+ students and parents
              </h3>

              <div className="mt-3 flex items-center gap-1.5">
                <div className="flex items-center gap-0.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-4.5 w-4.5 fill-amber-400" />
                  ))}
                </div>
                <span className="text-xs font-bold text-slate-700 tabular-nums">4.9/5 rating</span>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING & CTA BANNER */}
        <section id="pricing" className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
          <h2 className="text-center text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            {APP_CONFIG.pricingTitle}
          </h2>

          {/* Wide Gradient Subscription Card */}
          <button
            type="button"
            onClick={() => onOpenCheckout('pass')}
            className="mt-6 flex w-full flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[20px] bg-gradient-to-r from-sky-500 via-indigo-500 to-orange-400 p-6 text-left text-white shadow-md hover:opacity-95 transition-opacity cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/20 border border-white/30">
                <Calendar className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold">{APP_CONFIG.monthlyPassTitle}</h3>
                <p className="mt-0.5 text-xs sm:text-sm text-white/95">
                  {APP_CONFIG.monthlyPassDescription}
                </p>
              </div>
            </div>
            <div className="inline-flex items-center gap-2 self-start sm:self-center rounded-xl bg-white px-4 py-2 text-xs sm:text-sm font-bold text-slate-900 shadow-xs whitespace-nowrap shrink-0">
              <span>Subscribe {APP_CONFIG.monthlyPassPrice}</span>
              <ArrowRight className="h-4 w-4" />
            </div>
          </button>

          {/* Bottom CTA Banner */}
          <div className="relative mt-5 overflow-hidden rounded-[22px] bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500 px-6 py-8 text-center text-white shadow-lg">
            <Sparkles
              aria-hidden="true"
              className="absolute right-8 top-1/2 h-16 w-16 -translate-y-1/2 text-white/15"
            />
            <p className="text-sm font-medium text-white/90">{APP_CONFIG.bottomCtaSubtitle}</p>
            <h3 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight flex items-center justify-center gap-2">
              <span>{APP_CONFIG.bottomCtaTitle}</span>
              <Rocket className="h-6 w-6 text-amber-300" />
            </h3>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onOpenCheckout('trial')}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-indigo-700 shadow-sm hover:bg-slate-50 cursor-pointer"
              >
                <Check className="h-4 w-4 text-emerald-600" />
                Start Practicing for Free
              </button>
              <Link
                to="/student"
                className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/20"
              >
                Try Student Demo
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-200/70 bg-white/75 backdrop-blur-xs">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-6 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500">
            <span className="font-semibold text-slate-700">{APP_CONFIG.copyright}</span>
            <button
              type="button"
              onClick={() => setInfoTopic('about')}
              className="hover:text-slate-900 cursor-pointer"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => setInfoTopic('support')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Support
            </button>
            <button
              type="button"
              onClick={() => setInfoTopic('privacy')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => setInfoTopic('terms')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Terms of Use
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setInfoTopic('mobile')}
              className="cursor-pointer hover:opacity-90"
              aria-label="Download on the App Store"
            >
              <img
                src="/images/app-store-badge.svg"
                alt="Download on the App Store"
                className="h-9 w-auto"
                referrerPolicy="no-referrer"
              />
            </button>
            <button
              type="button"
              onClick={() => setInfoTopic('mobile')}
              className="cursor-pointer hover:opacity-90"
              aria-label="Get it on Google Play"
            >
              <img
                src="/images/google-play-badge.svg"
                alt="Get it on Google Play"
                className="h-9 w-auto"
                referrerPolicy="no-referrer"
              />
            </button>
          </div>
        </div>
        <div className="border-t border-slate-100 bg-slate-50/70 px-4 py-2 text-center text-[11px] text-slate-500">
          {APP_CONFIG.prototypeNotice}
        </div>
      </footer>

      <InfoModal topic={infoTopic} onClose={() => setInfoTopic(null)} />
    </div>
  );
}
