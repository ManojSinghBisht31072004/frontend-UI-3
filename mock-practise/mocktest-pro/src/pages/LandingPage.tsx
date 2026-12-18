import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Atom,
  BarChart3,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Code2,
  Dna,
  FlaskConical,
  GraduationCap,
  Lightbulb,
  Rocket,
  Shield,
  Sparkles,
  Star,
  Trophy,
  UserCheck,
} from 'lucide-react';
import { APP_CONFIG } from '@/config';
import { useApp } from '@/context/AppContext';
import { LANDING_FAQS, SAMPLE_TESTIMONIALS } from '@/data/usersAndBilling';
import { StripeDemoModal } from '@/components/StripeDemoModal';
import type { SubscriptionPlan } from '@/types';

const PREVIEW_QUESTIONS = [
  {
    subjectLabel: 'Biology · Genetics & Cell Structure',
    image: '/assets/aistudio/bio_img_a507a616.webp',
    imageAlt: 'Cell and Organelle Architecture diagram',
    prompt:
      'Which cellular organelle is primarily responsible for generating chemical energy through ATP synthesis?',
    options: [
      'Mitochondria',
      'Ribosomes',
      'Endoplasmic Reticulum',
      'Golgi Apparatus',
    ],
    correctIndex: 0,
    explanation:
      'Mitochondria carry out oxidative phosphorylation across the inner cristae membrane to produce cellular ATP.',
  },
  {
    subjectLabel: 'Physics · Electricity & Circuits',
    image: '/images/question-circuit.svg',
    imageAlt: 'DC Circuit Schematic diagram',
    prompt:
      'In the DC circuit schematic shown, R1 = 2 Ω is in series with parallel resistors R2 = 6 Ω and R3 = 3 Ω across a 12 V battery. What is the total current I?',
    options: ['3.0 A', '1.5 A', '4.0 A', '6.0 A'],
    correctIndex: 0,
    explanation:
      'Parallel equivalent of 6 Ω and 3 Ω is 2 Ω. Total resistance is 2 Ω + 2 Ω = 4 Ω, so I = 12 V / 4 Ω = 3.0 A.',
  },
  {
    subjectLabel: 'Mathematics · Algebra & Quadratics',
    image: '/images/question-parabola.svg',
    imageAlt: 'Quadratic function graph diagram',
    prompt:
      'Based on the quadratic graph f(x) = x² - 4x + 3, what is the minimum value of f(x) across all real numbers?',
    options: ['-1', '0', '2', '3'],
    correctIndex: 0,
    explanation:
      'Completing the square gives f(x) = (x - 2)² - 1, so its global minimum at vertex (2, -1) is -1.',
  },
];

const SUBJECT_GRADIENTS: Record<
  string,
  { gradient: string; icon: React.ComponentType<{ className?: string }> }
> = {
  'sub-bio': {
    gradient: 'from-emerald-400 via-teal-400 to-cyan-500',
    icon: Dna,
  },
  'sub-phys': {
    gradient: 'from-sky-400 via-blue-500 to-indigo-500',
    icon: Atom,
  },
  'sub-chem': {
    gradient: 'from-fuchsia-400 via-pink-500 to-purple-500',
    icon: FlaskConical,
  },
  'sub-math': {
    gradient: 'from-amber-400 via-orange-400 to-amber-500',
    icon: Calculator,
  },
  'sub-eng': {
    gradient: 'from-rose-400 via-pink-500 to-red-400',
    icon: BookOpen,
  },
};

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { subjects, plans, switchRole } = useApp();

  const [previewIdx, setPreviewIdx] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<number, number>>({
    0: 0,
  });
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan | null>(null);

  const activePreview = PREVIEW_QUESTIONS[previewIdx];
  const selectedOption = selectedOptions[previewIdx] ?? null;

  const handleEnterRole = (role: 'student' | 'teacher' | 'admin', target: string) => {
    switchRole(role);
    navigate(target);
  };

  const handleSelectOption = (optIdx: number) => {
    setSelectedOptions((prev) => ({ ...prev, [previewIdx]: optIdx }));
  };

  const optionBadgeColors = [
    'bg-emerald-500 text-white',
    'bg-blue-500 text-white',
    'bg-amber-500 text-white',
    'bg-rose-500 text-white',
  ];

  const activeSubjects = subjects.filter((s) => s.isActive);

  return (
    <div
      className="min-h-screen text-[#172033]"
      style={{
        background:
          'radial-gradient(circle at 12% 10%, rgba(196, 181, 253, 0.36) 0%, transparent 38%), radial-gradient(circle at 88% 12%, rgba(251, 207, 232, 0.38) 0%, transparent 36%), radial-gradient(circle at 82% 55%, rgba(186, 230, 253, 0.38) 0%, transparent 40%), radial-gradient(circle at 18% 72%, rgba(253, 230, 138, 0.28) 0%, transparent 38%), #F8FAFC',
      }}
    >
      {/* Top Navigation Header */}
      <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-6 rounded-2xl border border-white/80 bg-white/90 px-4 sm:px-6 shadow-sm backdrop-blur-md">
          <a href="#top" className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#4F46E5] to-[#A855F7] text-white shadow-xs">
              <img
                src="/images/brand-mark.svg"
                alt="MockTest Pro"
                className="h-6 w-6"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="font-display text-base sm:text-lg font-bold tracking-tight text-[#172033]">
              {APP_CONFIG.brandName}
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#subjects" className="hover:text-[#172033] transition-colors whitespace-nowrap shrink-0">
              Subjects
            </a>
            <a href="#how-it-works" className="hover:text-[#172033] transition-colors whitespace-nowrap shrink-0">
              How It Works
            </a>
            <a href="#pricing" className="hover:text-[#172033] transition-colors whitespace-nowrap shrink-0">
              Pricing
            </a>
            <a href="#faq" className="hover:text-[#172033] transition-colors whitespace-nowrap shrink-0">
              FAQ
            </a>
          </nav>

          <button
            type="button"
            onClick={() => handleEnterRole('student', '/student')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#4F46E5] via-[#7C3AED] to-[#EC4899] px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            Start Practising
            <Sparkles className="h-3.5 w-3.5" />
          </button>
        </div>
      </header>

      {/* Centered Hero Section */}
      <section id="top" className="relative mx-auto max-w-5xl px-4 sm:px-6 pt-10 pb-12 text-center">
        {/* Subtle decorative confetti geometric accents (pure CSS, lightweight) */}
        <span aria-hidden="true" className="hidden sm:block absolute left-10 top-20 h-3 w-3 rotate-45 rounded-xs bg-amber-400/80" />
        <span aria-hidden="true" className="hidden sm:block absolute right-14 top-24 h-3 w-3 rounded-full bg-emerald-400/80" />
        <span aria-hidden="true" className="hidden sm:block absolute left-20 bottom-24 h-2.5 w-6 -rotate-12 rounded-full bg-rose-400/70" />
        <span aria-hidden="true" className="hidden sm:block absolute right-20 bottom-28 h-2.5 w-6 rotate-12 rounded-full bg-sky-400/70" />

        <div className="inline-flex items-center gap-2 rounded-full border border-purple-200/80 bg-white/80 px-4 py-1.5 text-xs font-medium text-purple-700 shadow-2xs">
          <Sparkles className="h-3.5 w-3.5 text-purple-500" />
          <span>Structured Mock Exams · Student, Teacher &amp; Admin Portals</span>
        </div>

        <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.12] text-balance">
          <span className="inline-flex items-center justify-center gap-2.5 text-[#172033]">
            <GraduationCap className="hidden sm:inline h-9 w-9 text-[#4F46E5]" />
            Prepare smarter.
          </span>
          <br />
          <span className="bg-gradient-to-r from-[#4F46E5] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
            Practice with confidence!
          </span>
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-slate-600 leading-relaxed">
          {APP_CONFIG.supportingCopy}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => handleEnterRole('student', '/student')}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#8B5CF6] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 hover:opacity-95 transition-opacity whitespace-nowrap cursor-pointer"
          >
            Start Practising
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => handleEnterRole('student', '/student/practice')}
            className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-white px-6 py-3 text-sm font-semibold text-rose-600 shadow-xs hover:bg-rose-50/60 transition-colors whitespace-nowrap cursor-pointer"
          >
            Explore Tests
          </button>
        </div>

        {/* Role Portal Pills */}
        <div className="mt-8">
          <p className="text-xs font-medium text-slate-500">Explore Demo Portals:</p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => handleEnterRole('student', '/student')}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#6366F1] to-[#A855F7] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
            >
              <GraduationCap className="h-3.5 w-3.5" />
              Student Dashboard
            </button>
            <button
              type="button"
              onClick={() => handleEnterRole('teacher', '/teacher')}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-300 to-amber-400 px-4 py-2 text-xs font-semibold text-amber-950 shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
            >
              <UserCheck className="h-3.5 w-3.5" />
              Teacher Portal
            </button>
            <button
              type="button"
              onClick={() => handleEnterRole('admin', '/admin')}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-300 to-cyan-400 px-4 py-2 text-xs font-semibold text-teal-950 shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
            >
              <Shield className="h-3.5 w-3.5" />
              Admin Console
            </button>
          </div>
        </div>
      </section>

      {/* Main Focal Card: Interactive Exam Preview */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 pb-14">
        <div className="rounded-2xl border border-purple-200/70 bg-white p-5 sm:p-7 shadow-xl shadow-indigo-950/5">
          {/* Card Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <p className="text-xs font-medium text-emerald-700">
                Interactive Exam Preview · {activePreview.subjectLabel}
              </p>
              <p className="mt-0.5 font-display text-sm sm:text-base font-bold text-[#172033] tabular-nums">
                Question {previewIdx + 1} of {PREVIEW_QUESTIONS.length}
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-1.5 font-mono text-sm font-bold text-amber-800 tabular-nums">
              <Clock className="h-4 w-4 text-amber-600" />
              11:42
            </div>
          </div>

          {/* Diagram Stage */}
          <div className="mt-4">
            <img
              src={activePreview.image}
              alt={activePreview.imageAlt}
              className="w-full h-52 sm:h-60 object-contain rounded-xl border border-slate-100 bg-slate-50/70"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Prompt */}
          <p className="mt-5 text-sm sm:text-base font-semibold text-[#172033] leading-relaxed">
            {activePreview.prompt}
          </p>

          {/* 2x2 Options Grid */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {activePreview.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === activePreview.correctIndex;
              const letter = ['A', 'B', 'C', 'D'][idx];

              let containerClass =
                'border-slate-200 bg-white hover:border-indigo-300 hover:bg-slate-50/70';
              if (isSelected && isCorrect) {
                containerClass = 'border-emerald-400 bg-emerald-50/70';
              } else if (isSelected && !isCorrect) {
                containerClass = 'border-rose-300 bg-rose-50/60';
              }

              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleSelectOption(idx)}
                  className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer ${containerClass}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold ${optionBadgeColors[idx]}`}
                    >
                      {letter}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#172033] truncate">
                        {option}
                      </p>
                      {isSelected && isCorrect && (
                        <p className="text-[11px] font-semibold text-[#16A34A]">
                          Correct &amp; Answered!
                        </p>
                      )}
                      {isSelected && !isCorrect && (
                        <p className="text-[11px] font-semibold text-rose-600">
                          Try reviewing explanation below
                        </p>
                      )}
                    </div>
                  </div>
                  {isSelected && isCorrect && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#16A34A]" />
                  )}
                </button>
              );
            })}
          </div>

          {selectedOption !== null && (
            <div className="mt-4 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-xs text-slate-600">
              <span className="font-semibold text-[#172033]">Explanation: </span>
              {activePreview.explanation}
            </div>
          )}

          {/* Footer Controls inside Preview */}
          <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={previewIdx === 0}
              onClick={() => setPreviewIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#172033] disabled:opacity-40 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Previous Question
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  setPreviewIdx((i) => (i + 1) % PREVIEW_QUESTIONS.length)
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#172033] hover:bg-slate-50 cursor-pointer"
              >
                Next Question
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleEnterRole('student', '/student/practice')}
                className="rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] px-4 py-2 text-xs font-semibold text-white shadow-xs hover:opacity-95 cursor-pointer"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Engineered for exam success (3 Vivid Feature Cards) */}
      <section id="how-it-works" className="mx-auto max-w-4xl px-4 sm:px-6 py-10">
        <h2 className="text-center font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#172033]">
          Engineered for exam success
        </h2>

        <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-5">
          <button
            type="button"
            onClick={() => handleEnterRole('student', '/student/history')}
            className="rounded-2xl bg-gradient-to-br from-[#6366F1] via-[#7C3AED] to-[#A855F7] p-6 text-center text-white shadow-md hover:-translate-y-0.5 transition-transform cursor-pointer"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-xs">
              <BarChart3 className="h-8 w-8 text-white" />
            </div>
            <h3 className="mt-4 font-display text-base font-bold">Real-time Analytics</h3>
            <p className="mt-1 text-xs text-white/85">
              Subject mastery &amp; score trends
            </p>
          </button>

          <button
            type="button"
            onClick={() => handleEnterRole('student', '/student/practice')}
            className="rounded-2xl bg-gradient-to-br from-amber-300 via-amber-400 to-orange-500 p-6 text-center text-white shadow-md hover:-translate-y-0.5 transition-transform cursor-pointer"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-xs">
              <Lightbulb className="h-8 w-8 text-white" />
            </div>
            <h3 className="mt-4 font-display text-base font-bold">Instant Explanations</h3>
            <p className="mt-1 text-xs text-white/90">
              Clear step-by-step rationales
            </p>
          </button>

          <button
            type="button"
            onClick={() => handleEnterRole('student', '/student/practice')}
            className="rounded-2xl bg-gradient-to-br from-emerald-400 via-teal-400 to-cyan-500 p-6 text-center text-white shadow-md hover:-translate-y-0.5 transition-transform cursor-pointer"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-xs">
              <Trophy className="h-8 w-8 text-white" />
            </div>
            <h3 className="mt-4 font-display text-base font-bold">Exam Simulations</h3>
            <p className="mt-1 text-xs text-white/90">
              Timed drills with review flags
            </p>
          </button>
        </div>
      </section>

      {/* Explore Subjects (6 Colorful Gradient Subject Cards) */}
      <section id="subjects" className="mx-auto max-w-4xl px-4 sm:px-6 py-10">
        <h2 className="text-center font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#172033]">
          Explore Subjects
        </h2>

        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {activeSubjects.map((sub) => {
            const theme = SUBJECT_GRADIENTS[sub.id] ?? {
              gradient: 'from-indigo-400 to-blue-500',
              icon: BookOpen,
            };
            const Icon = theme.icon;
            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => handleEnterRole('student', '/student/practice')}
                className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${theme.gradient} p-6 text-center text-white shadow-md hover:-translate-y-0.5 transition-transform cursor-pointer`}
              >
                <Icon
                  aria-hidden="true"
                  className="absolute -right-3 -bottom-3 h-20 w-20 text-white/15 rotate-12"
                />
                <div className="relative z-10 flex flex-col items-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <span className="mt-3 font-display text-base font-bold">
                    {sub.name}
                  </span>
                </div>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => handleEnterRole('student', '/student/practice')}
            className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 p-6 text-center text-white shadow-md hover:-translate-y-0.5 transition-transform cursor-pointer"
          >
            <Code2
              aria-hidden="true"
              className="absolute -right-3 -bottom-3 h-20 w-20 text-white/15 rotate-12"
            />
            <div className="relative z-10 flex flex-col items-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
                <Code2 className="h-7 w-7 text-white" />
              </div>
              <span className="mt-3 font-display text-base font-bold">
                Full STEM Diagnostics
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* Two-Column Proof Row: Dashboard Preview + Sample Outcomes */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <div className="md:col-span-7 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-sm">
            <p className="font-display text-sm font-bold text-[#172033]">
              Dashboard Preview · Sample Metrics
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src="/images/avatar-student.svg"
                  alt="Sample student profile"
                  className="h-11 w-11 rounded-full border border-slate-200"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <p className="text-xs text-slate-500">Score</p>
                  <p className="font-display text-lg font-bold text-[#172033] tabular-nums">
                    94%
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs text-slate-500">Rank</p>
                <p className="font-display text-base font-bold text-[#172033]">Top 3%</p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Practice Streak</p>
                <p className="font-display text-base font-bold text-[#4F46E5] tabular-nums">
                  7 Days
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-sm flex flex-col justify-center text-center">
            <p className="font-display text-sm font-bold text-[#172033]">
              Trusted by students, teachers &amp; teams
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Sample student outcomes · Demo edition
            </p>
            <div className="mt-3 flex items-center justify-center gap-1 text-amber-400">
              {[0, 1, 2, 3, 4].map((star) => (
                <Star key={star} className="h-4 w-4 fill-amber-400" />
              ))}
            </div>
            <div className="mt-3 flex items-center justify-center -space-x-2">
              <img
                src="/images/avatar-student.svg"
                alt="Student"
                className="h-8 w-8 rounded-full border-2 border-white"
                referrerPolicy="no-referrer"
              />
              <img
                src="/images/avatar-teacher.svg"
                alt="Teacher"
                className="h-8 w-8 rounded-full border-2 border-white"
                referrerPolicy="no-referrer"
              />
              <img
                src="/images/avatar-admin.svg"
                alt="Admin"
                className="h-8 w-8 rounded-full border-2 border-white"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Full-Width Gradient CTA Banner */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 pb-12">
        <div className="rounded-2xl bg-gradient-to-r from-[#4F46E5] via-[#A855F7] via-60% to-amber-400 p-8 sm:p-10 text-center text-white shadow-lg">
          <p className="text-xs sm:text-sm font-medium text-white/90">
            Ready to ace your next exam?
          </p>
          <button
            type="button"
            onClick={() => handleEnterRole('student', '/student')}
            className="mt-2 inline-flex items-center gap-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white hover:underline cursor-pointer"
          >
            Start Practising For Free
            <Rocket className="h-6 w-6" />
          </button>
          <p className="mt-2 text-xs text-white/85">
            No credit card required · Instant browser demo access
          </p>
        </div>
      </section>

      {/* Compact Subscription Plans Section (Anchored for Top Nav #pricing) */}
      <section id="pricing" className="mx-auto max-w-5xl px-4 sm:px-6 py-12">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold text-[#4F46E5]">Subscription Plans</p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#172033]">
            Transparent plans for every exam timeline
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-2xl border bg-white p-6 shadow-sm flex flex-col justify-between ${
                plan.isPopular ? 'border-[#4F46E5] ring-1 ring-[#4F46E5]' : 'border-slate-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-bold text-[#172033]">
                    {plan.name}
                  </h3>
                  {plan.isPopular && (
                    <span className="text-xs font-semibold text-[#4F46E5]">Popular</span>
                  )}
                </div>
                <p className="mt-1 text-xs text-slate-500">{plan.audience}</p>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-display text-3xl font-bold text-[#172033] tabular-nums">
                    {plan.priceMonthlyDisplay}
                  </span>
                  <span className="text-xs text-slate-500">/ mo</span>
                </div>
                <p className="mt-1 text-xs text-slate-500">{plan.billingCycle}</p>
                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-xs text-slate-600">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#16A34A]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() =>
                  plan.id === 'free'
                    ? handleEnterRole('student', '/student')
                    : setSelectedPlan(plan)
                }
                className={`mt-6 w-full rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                  plan.isPopular
                    ? 'bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white hover:opacity-95'
                    : 'border border-slate-200 bg-slate-50 text-[#172033] hover:bg-slate-100'
                }`}
              >
                {plan.id === 'free' ? 'Start Free Practice' : `Preview ${plan.name}`}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Sample Testimonials & FAQ */}
      <section id="faq" className="mx-auto max-w-5xl px-4 sm:px-6 pb-16 pt-6 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SAMPLE_TESTIMONIALS.map((t) => (
            <div key={t.name} className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
              <p className="text-xs text-slate-700 leading-relaxed">“{t.quote}”</p>
              <p className="mt-4 text-xs font-bold text-[#172033]">{t.name}</p>
              <p className="text-[11px] text-slate-500">{t.track}</p>
            </div>
          ))}
        </div>

        <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <h2 className="font-display text-xl font-bold text-[#172033]">
            Frequently asked questions
          </h2>
          <div className="mt-4 divide-y divide-slate-100">
            {LANDING_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-3.5 text-left cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-[#172033]">{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-3.5 text-xs text-slate-600 leading-relaxed">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200/70 bg-white/80 py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-display text-sm font-bold text-[#172033]">
              {APP_CONFIG.brandName}
            </p>
            <p className="text-xs text-slate-500">
              Demonstration EdTech Prototype · Sample data stored locally in browser
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600">
            <button
              type="button"
              onClick={() => handleEnterRole('student', '/student')}
              className="hover:text-[#172033] cursor-pointer"
            >
              Student Portal
            </button>
            <button
              type="button"
              onClick={() => handleEnterRole('teacher', '/teacher')}
              className="hover:text-[#172033] cursor-pointer"
            >
              Teacher Portal
            </button>
            <button
              type="button"
              onClick={() => handleEnterRole('admin', '/admin')}
              className="hover:text-[#172033] cursor-pointer"
            >
              Admin Portal
            </button>
          </div>
        </div>
      </footer>

      <StripeDemoModal plan={selectedPlan} onClose={() => setSelectedPlan(null)} />
    </div>
  );
};
