import { ArrowRight, Camera, CheckCircle2, Cloud, FileText, Headphones, Lock, MonitorSmartphone, Play, ShieldCheck, Smartphone, UserCheck, Users } from 'lucide-react';
import { useState } from 'react';
import { BrandMark } from '../components/BrandMark';
import { DemoWalkthroughModal } from '../components/DemoWalkthroughModal';
import { SafeImage } from '../components/SafeImage';
import { APP_CONFIG } from '../config';

interface LandingPageProps {
  onOpenDashboard: () => void;
}

const TESTIMONIALS = [
  {
    quote:
      'Shift handoffs used to take twenty minutes of paper binders and phone tags. Now incoming nurses open CareTrack and see every mobility note, meal, and flagged vital in seconds.',
    name: 'Dr. Catherine Mercer',
    role: 'Medical Director',
    org: 'Alder Creek Rehabilitation',
  },
  {
    quote:
      'Families feel genuinely included instead of anxious between calls. Sharing calm weekly digests and courtyard walk photos transformed trust across our entire residence.',
    name: 'Thomas Albright',
    role: 'Executive Director',
    org: 'Meadowbrook Senior Living',
  },
];

export function LandingPage({ onOpenDashboard }: LandingPageProps) {
  const [walkthroughOpen, setWalkthroughOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAFBFB] text-[#102621] flex flex-col">
      {/* Floating Rounded Top Header (styled after user reference) */}
      <header className="sticky top-0 z-30 pt-3 px-4 sm:px-6 pointer-events-none">
        <div className="pointer-events-auto max-w-6xl mx-auto px-4 sm:px-6 h-16 rounded-2xl bg-white/95 backdrop-blur-md border border-[#E2EAE6] shadow-[0_8px_30px_rgba(16,50,43,0.06)] flex items-center justify-between gap-6">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-lg font-display font-bold tracking-tight text-[#10322B] whitespace-nowrap shrink-0"
          >
            <span className="w-9 h-9 rounded-xl bg-[#EAF4F0] flex items-center justify-center shrink-0">
              <BrandMark className="w-6 h-6" />
            </span>
            <span>{APP_CONFIG.name}</span>
          </a>

          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B605A]"
          >
            <a
              href="#platform"
              className="hover:text-[#10322B] transition-colors whitespace-nowrap shrink-0"
            >
              Platform
            </a>
            <a
              href="#outcomes"
              className="hover:text-[#10322B] transition-colors whitespace-nowrap shrink-0"
            >
              Outcomes
            </a>
            <a
              href="#security"
              className="hover:text-[#10322B] transition-colors whitespace-nowrap shrink-0"
            >
              Security
            </a>
            <a
              href="#stories"
              className="hover:text-[#10322B] transition-colors whitespace-nowrap shrink-0"
            >
              Stories
            </a>
          </nav>

          <button
            type="button"
            onClick={onOpenDashboard}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#10322B] text-white text-sm font-semibold hover:bg-[#184E43] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
          >
            <span>Open Workspace</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      <main id="top" className="flex-1 -mt-[76px]">
        {/* Full-Bleed Panoramic Blended Hero */}
        <section className="relative overflow-hidden bg-[#F7FAF8] pt-[88px] pb-10">
          {/* Background panoramic photograph */}
          <div className="absolute inset-0 pointer-events-none">
            <SafeImage
              src={APP_CONFIG.imageAssets.heroPanoramic}
              alt="Smiling senior woman laughing warmly with an attentive caregiver in deep teal scrubs inside a bright sunlit residence"
              className="w-full h-full object-cover object-[72%_28%] sm:object-[78%_28%]"
              fallbackLabel="CareTrack joyful care"
            />
            {/* Smooth white-to-transparent scrim keeping left headline razor crisp */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#FAFBFB] via-[#FAFBFB]/92 sm:via-[#FAFBFB]/85 lg:via-[#FAFBFB]/60 to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#FAFBFB] via-[#FAFBFB]/75 to-transparent"
            />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-12 sm:pt-16 lg:pt-20 pb-8">
            <div className="grid lg:grid-cols-12 gap-8 items-center min-h-[430px] lg:min-h-[470px]">
              {/* Left Copy */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#1F7A63] mb-4">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Simple. Secure. Connected.</span>
                </p>

                <h1 className="font-display text-[clamp(2.45rem,4.5vw,4rem)] font-bold leading-[1.06] tracking-tight text-[#102621]">
                  Every update matters.
                  <br />
                  Every{' '}
                  <span className="relative inline-block text-[#1F7A63]">
                    connection
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 220 14"
                      fill="none"
                      className="absolute -bottom-1.5 left-0 w-full h-3 pointer-events-none"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M3 10.5C62 2.5 148 2 217 8.5"
                        stroke="#E9AE43"
                        strokeWidth="4.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>{' '}
                  counts.
                </h1>

                <p className="text-base sm:text-lg text-[#3D524C] leading-relaxed mt-6 max-w-[46ch]">
                  A secure, simple way for care teams to share daily activity
                  updates, photographs, and meaningful progress with the people
                  who matter.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 mt-8">
                  <button
                    type="button"
                    onClick={onOpenDashboard}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#10322B] text-white text-sm font-semibold hover:bg-[#184E43] transition-colors cursor-pointer whitespace-nowrap shadow-[0_10px_24px_rgba(16,50,43,0.18)]"
                  >
                    Explore Platform
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setWalkthroughOpen(true)}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#C6D2CC] bg-white/95 backdrop-blur-xs text-[#102621] text-sm font-semibold hover:bg-[#F3F6F4] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Play className="w-3.5 h-3.5 text-[#10322B] fill-[#10322B]" />
                    See How It Works
                  </button>
                </div>
              </div>

              {/* Right Floating UI Previews positioned around the photo subjects */}
              <div className="lg:col-span-6 relative h-[280px] sm:h-[340px] lg:h-[440px] pointer-events-none">
                {/* Top floating notification */}
                <button
                  type="button"
                  onClick={onOpenDashboard}
                  className="pointer-events-auto absolute top-0 left-0 sm:left-6 bg-white/95 backdrop-blur-md border border-[#E1E7E4] rounded-2xl px-4 py-2.5 shadow-[0_12px_32px_rgba(16,50,43,0.1)] flex items-center gap-3 hover:translate-y-[-1px] transition-transform cursor-pointer"
                >
                  <span className="w-7 h-7 rounded-full bg-[#1F7A63] text-white flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </span>
                  <div className="text-left">
                    <p className="text-xs font-semibold text-[#102621] whitespace-nowrap">
                      New activity update
                    </p>
                    <p className="text-[11px] text-[#6C7F79]">2 min ago</p>
                  </div>
                </button>

                {/* Bottom-right floating summary card */}
                <div className="pointer-events-auto absolute bottom-2 right-0 w-[275px] sm:w-[300px] bg-white/96 backdrop-blur-md border border-[#E1E7E4] rounded-2xl p-3.5 shadow-[0_18px_46px_rgba(16,50,43,0.14)]">
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#F0F4F2]">
                    <p className="text-xs font-semibold text-[#102621]">
                      Daily Activity Summary
                    </p>
                    <button
                      type="button"
                      onClick={onOpenDashboard}
                      className="text-[11px] font-semibold text-[#1F7A63] hover:text-[#10322B] cursor-pointer whitespace-nowrap"
                    >
                      View All →
                    </button>
                  </div>
                  <div className="flex items-center gap-3 pt-3">
                    <div className="w-16 h-12 rounded-lg overflow-hidden shrink-0 border border-[#E1E7E4]">
                      <SafeImage
                        src={APP_CONFIG.imageAssets.courtyardWalk}
                        alt="Morning walk in the garden"
                        className="w-full h-full object-cover"
                        fallbackLabel="Walk"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#102621] truncate">
                        Morning walk in the garden
                      </p>
                      <p className="text-[11px] font-medium text-[#166534] mt-0.5">
                        Completed · Steady gait
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-3 pt-2.5 border-t border-[#F0F4F2]">
                    <div className="w-5 h-5 rounded-full overflow-hidden shrink-0">
                      <SafeImage
                        src={APP_CONFIG.imageAssets.avatarSarah}
                        alt="Dr. Sarah Jenkins"
                        className="w-full h-full object-cover"
                        fallbackLabel="SJ"
                      />
                    </div>
                    <p className="text-[11px] text-[#596D67] truncate">
                      By Dr. Sarah Jenkins · Today, 9:24 AM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Docked 3-Step Strip: How CareTrack Works? */}
            <div className="mt-8 bg-white/95 backdrop-blur-md border border-[#E1E7E4] rounded-2xl shadow-[0_14px_40px_rgba(16,50,43,0.06)] px-6 py-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              <div className="md:col-span-2">
                <h2 className="font-display text-base font-bold text-[#102621] leading-snug">
                  How CareTrack Works?
                </h2>
              </div>

              <div className="md:col-span-10 grid grid-cols-1 sm:grid-cols-3 gap-5 md:divide-x md:divide-[#E8EEEC]">
                <div className="flex items-start gap-3 sm:pl-1">
                  <span className="w-9 h-9 rounded-xl bg-[#EAF4F0] text-[#1F7A63] flex items-center justify-center shrink-0">
                    <UserCheck className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#102621]">
                      1. Stay Connected
                    </p>
                    <p className="text-xs text-[#6C7F79] leading-relaxed mt-0.5">
                      Secure access for families, staff, and administrators.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 md:pl-5">
                  <span className="w-9 h-9 rounded-xl bg-[#EAF4F0] text-[#1F7A63] flex items-center justify-center shrink-0">
                    <Camera className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#102621]">
                      2. Share Updates
                    </p>
                    <p className="text-xs text-[#6C7F79] leading-relaxed mt-0.5">
                      Add activities, photos, and important shift notes.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 md:pl-5">
                  <span className="w-9 h-9 rounded-xl bg-[#EAF4F0] text-[#1F7A63] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#102621]">
                      3. Track Progress
                    </p>
                    <p className="text-xs text-[#6C7F79] leading-relaxed mt-0.5">
                      Get real-time vitals trends and detailed reports.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Clean 5-Column Trust Bar */}
            <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 px-2">
              <div className="flex items-center gap-2.5 text-xs font-medium text-[#2E453F]">
                <ShieldCheck className="w-4 h-4 text-[#1F7A63] shrink-0" />
                <span>Enterprise-Grade Security</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-medium text-[#2E453F]">
                <Lock className="w-4 h-4 text-[#1F7A63] shrink-0" />
                <span>HIPAA & GDPR Ready</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-medium text-[#2E453F]">
                <Cloud className="w-4 h-4 text-[#1F7A63] shrink-0" />
                <span>Secure Cloud Infrastructure</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-medium text-[#2E453F]">
                <MonitorSmartphone className="w-4 h-4 text-[#1F7A63] shrink-0" />
                <span>Responsive on All Devices</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-medium text-[#2E453F]">
                <Headphones className="w-4 h-4 text-[#1F7A63] shrink-0" />
                <span>Dedicated Care Support</span>
              </div>
            </div>
          </div>
        </section>

        {/* Platform Capabilities — Asymmetric Bento */}
        <section id="platform" className="max-w-7xl mx-auto px-5 sm:px-8 py-18 lg:py-24">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-[#1F7A63] mb-2">Platform</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102621]">
              One calm workspace for every role on the care team
            </h2>
            <p className="text-base text-[#4B605A] mt-3 leading-relaxed">
              Replace fragmented paper charts, hallway updates, and scattered
              photos with structured timelines built for daily clarity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Marquee Card 1 */}
            <article className="md:col-span-7 bg-white border border-[#E1E7E4] rounded-2xl overflow-hidden flex flex-col">
              <div className="aspect-[16/9] overflow-hidden bg-[#E8EFEA]">
                <SafeImage
                  src={APP_CONFIG.imageAssets.courtyardWalk}
                  alt="Nurse assisting senior resident on sunlit courtyard mobility walk"
                  className="w-full h-full object-cover"
                  fallbackLabel="Mobility walk"
                />
              </div>
              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-4">
                <div>
                  <p className="font-mono text-xs font-medium text-[#1F7A63] mb-1.5">
                    01. Unified Activity Timeline
                  </p>
                  <h3 className="text-xl font-semibold text-[#102621]">
                    Follow physical therapy, meals, and check-ins in chronological order
                  </h3>
                  <p className="text-sm text-[#4B605A] leading-relaxed mt-2">
                    Filter quickly by completed routines or observations flagged for
                    attention so incoming shifts never miss subtle mobility changes.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenDashboard}
                  className="self-start inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F7A63] hover:text-[#10322B] cursor-pointer"
                >
                  View live timeline
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>

            {/* Card 2: Mobile Bedside Logging */}
            <article className="md:col-span-5 bg-[#10322B] text-white rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <p className="font-mono text-xs font-medium text-[#7ADAB7] mb-1.5">
                  02. Bedside Daily Workspace
                </p>
                <h3 className="text-xl font-semibold text-white">
                  Log updates from the hallway in under 30 seconds
                </h3>
                <p className="text-sm text-[#C3D8D1] leading-relaxed mt-2">
                  Pick the resident, tap a category, add vitals or a quick photo,
                  and save directly as a published note or shift draft.
                </p>
              </div>

              <div className="bg-white/10 border border-white/15 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between text-xs text-[#D5E6DF]">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Smartphone className="w-4 h-4 text-[#7ADAB7]" />
                    Arthur Pendelton · Room 402B
                  </span>
                  <span className="font-mono tabular-nums">10:45 AM</span>
                </div>
                <p className="text-xs text-[#E8F3EE] leading-relaxed">
                  Completed 15 minutes of assisted courtyard walking. Steady gait,
                  calm breathing, post-session vitals normal.
                </p>
                <div className="flex items-center gap-2 text-[11px] text-[#B7D2C8]">
                  <span>Exercise</span>
                  <span aria-hidden="true">·</span>
                  <span>Completed</span>
                  <span aria-hidden="true">·</span>
                  <span>2 photos attached</span>
                </div>
              </div>
            </article>

            {/* Card 3: Nutrition & Wellness */}
            <article className="md:col-span-5 bg-white border border-[#E1E7E4] rounded-2xl overflow-hidden flex flex-col">
              <div className="aspect-[16/10] overflow-hidden bg-[#E8EFEA]">
                <SafeImage
                  src={APP_CONFIG.imageAssets.healthyBreakfast}
                  alt="Healthy breakfast tray with oatmeal, fresh berries, toast, water, and tea"
                  className="w-full h-full object-cover"
                  fallbackLabel="Daily nutrition"
                />
              </div>
              <div className="p-6">
                <p className="font-mono text-xs font-medium text-[#1F7A63] mb-1.5">
                  03. Nutrition & Hydration
                </p>
                <h3 className="text-lg font-semibold text-[#102621]">
                  Track daily meal intake and fluid goals alongside medication rounds
                </h3>
              </div>
            </article>

            {/* Card 4: Recreation & Family Moments */}
            <article className="md:col-span-7 bg-white border border-[#E1E7E4] rounded-2xl overflow-hidden flex flex-col sm:flex-row">
              <div className="sm:w-1/2 aspect-[4/3] sm:aspect-auto overflow-hidden bg-[#E8EFEA]">
                <SafeImage
                  src={APP_CONFIG.imageAssets.paintingStudio}
                  alt="Senior residents enjoying watercolor painting in a bright art studio"
                  className="w-full h-full object-cover"
                  fallbackLabel="Art studio recreation"
                />
              </div>
              <div className="sm:w-1/2 p-6 sm:p-7 flex flex-col justify-center">
                <p className="font-mono text-xs font-medium text-[#1F7A63] mb-1.5">
                  04. Reports & Curated Media
                </p>
                <h3 className="text-xl font-semibold text-[#102621]">
                  Keep clinical summaries and everyday moments organized together
                </h3>
                <p className="text-sm text-[#4B605A] leading-relaxed mt-2">
                  Downloadable PT assessments, medication audits, and family care
                  digests stay one click away for every clinician and loved one.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* Measurable Outcomes + Security */}
        <section
          id="outcomes"
          className="bg-white border-y border-[#E4EAE7]"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pb-14 border-b border-[#E8EEEC]">
              <div>
                <p className="font-mono text-3xl sm:text-4xl font-semibold text-[#10322B] tabular-nums">
                  38%
                </p>
                <p className="text-sm font-semibold text-[#102621] mt-2">
                  Faster shift handoffs
                </p>
                <p className="text-xs text-[#6C7F79] mt-1">
                  Average reduction measured across 42 assisted living residences in Q3
                </p>
              </div>
              <div>
                <p className="font-mono text-3xl sm:text-4xl font-semibold text-[#10322B] tabular-nums">
                  99.4%
                </p>
                <p className="text-sm font-semibold text-[#102621] mt-2">
                  On-schedule log completion
                </p>
                <p className="text-xs text-[#6C7F79] mt-1">
                  Verified medication, meal, and mobility records over 90 days
                </p>
              </div>
              <div>
                <p className="font-mono text-3xl sm:text-4xl font-semibold text-[#10322B] tabular-nums">
                  28 sec
                </p>
                <p className="text-sm font-semibold text-[#102621] mt-2">
                  Median bedside entry time
                </p>
                <p className="text-xs text-[#6C7F79] mt-1">
                  From selecting a resident to publishing notes with photo attachment
                </p>
              </div>
            </div>

            <div id="security" className="pt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-2">
                <Lock className="w-5 h-5 text-[#1F7A63]" />
                <h3 className="text-base font-semibold text-[#102621]">
                  Encryption at every layer
                </h3>
                <p className="text-sm text-[#4B605A] leading-relaxed">
                  Resident records, clinical notes, and photographs are structured
                  for encrypted transport and secure role-based storage.
                </p>
              </div>
              <div className="space-y-2">
                <Users className="w-5 h-5 text-[#1F7A63]" />
                <h3 className="text-base font-semibold text-[#102621]">
                  Scoped team permissions
                </h3>
                <p className="text-sm text-[#4B605A] leading-relaxed">
                  Separate clinical views for physicians, nursing staff, and family
                  members so everyone sees exactly what they need.
                </p>
              </div>
              <div className="space-y-2">
                <FileText className="w-5 h-5 text-[#1F7A63]" />
                <h3 className="text-base font-semibold text-[#102621]">
                  Clear audit readiness
                </h3>
                <p className="text-sm text-[#4B605A] leading-relaxed">
                  Timestamped observations, vitals snapshots, and CSV exports make
                  weekly care audits fast and dependable.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Stories */}
        <section id="stories" className="max-w-7xl mx-auto px-5 sm:px-8 py-18 lg:py-22">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.name}
                className="bg-white border border-[#E1E7E4] rounded-2xl p-7 flex flex-col justify-between gap-6"
              >
                <p className="text-base text-[#102621] leading-relaxed">
                  “{item.quote}”
                </p>
                <footer>
                  <p className="text-sm font-semibold text-[#102621]">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#6C7F79]">
                    {item.role} · {item.org}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>

          <div className="mt-14 bg-[#10322B] text-white rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                Ready to explore the live CareTrack workspace?
              </h2>
              <p className="text-sm text-[#C3D8D1] mt-2 leading-relaxed">
                Browse resident timelines, inspect clinical trend charts, and log
                new updates — all preloaded with sample data saved right in your
                browser.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenDashboard}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white text-[#10322B] text-sm font-semibold hover:bg-[#EAF3F0] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Launch Dashboard
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E4EAE7] bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6C7F79]">
          <div className="flex items-center gap-2.5 text-[#10322B] font-semibold">
            <BrandMark className="w-5 h-5" />
            <span>{APP_CONFIG.name}</span>
            <span className="font-normal text-[#6C7F79]">
              · {APP_CONFIG.tagline}
            </span>
          </div>
          <p>© {new Date().getFullYear()} CareTrack Health Systems. Sample demonstration data.</p>
        </div>
      </footer>

      <DemoWalkthroughModal
        open={walkthroughOpen}
        onClose={() => setWalkthroughOpen(false)}
        onEnterApp={onOpenDashboard}
      />
    </div>
  );
}
