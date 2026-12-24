import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Bell,
  Briefcase,
  Check,
  ChevronDown,
  FileCheck2,
  FileText,
  Play,
  ShieldCheck,
  Star,
  Upload,
  X,
  Zap,
} from 'lucide-react';
import { PublicHeader } from '../components/PublicHeader';
import { PublicFooter } from '../components/PublicFooter';
import { HowItWorks } from '../components/HowItWorks';
import { useAppContext } from '../context/AppContext';
import { FAQ_ITEMS } from '../data/siteContent';

const SERVICE_CATEGORIES = [
  {
    title: 'Business & Expansion Permits',
    description: 'Comprehensive documentation & guided cross-border processing.',
    serviceName: 'European Business Permit',
    icon: Briefcase,
  },
  {
    title: 'Professional Certifications',
    description: 'Verified credentials, renewals, and structured regulatory checks.',
    serviceName: 'Regulatory Compliance Filing',
    icon: Award,
  },
  {
    title: 'Tax & Entity Registrations',
    description: 'Cross-border entity setup, filings, and payment reconciliation.',
    serviceName: 'Cross-Border Vendor Registration',
    icon: FileText,
  },
  {
    title: 'Custom Document Workflows',
    description: 'Tailored intake forms and authorized partner field mapping.',
    serviceName: 'Commercial Transit Clearance',
    icon: FileCheck2,
  },
] as const;

const MAPPING_PREVIEW = [
  { source: 'Full Name', target: 'Applicant Name' },
  { source: 'Email', target: 'Contact Email' },
  { source: 'Application Type', target: 'Service Code' },
];

const TEASER_ACTIVITY = [
  { initials: 'ER', name: 'Elena Rostova', label: 'Document check', time: '2m ago' },
  { initials: 'LM', name: 'Lukas Meier', label: 'Payload verified', time: '18m ago' },
  { initials: 'SL', name: 'Sofia Lindholm', label: 'Payment logged', time: '1h ago' },
  { initials: 'CL', name: 'Camille Laurent', label: 'Follow-up sent', time: '3h ago' },
];

export function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const { updateDraft } = useAppContext();

  return (
    <div className="min-h-screen flex flex-col bg-[#FCF8F4] text-[#26201D]">
      <PublicHeader />

      <main className="flex-1">
        {/* 1. Hero Section */}
        <section className="relative overflow-hidden border-b border-[#EFE3D8] -mt-[78px] pt-[78px] bg-[#FBF8F3]">
          <img
            src="/src/assets/images/hero_copper_ribbon_1798109466341.jpg"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none select-none absolute inset-0 h-full w-full object-cover object-right-bottom opacity-95"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FBF8F3]/85 via-[#FBF8F3]/25 to-transparent lg:from-[#FBF8F3]/50 lg:via-transparent"
          />

          <div className="relative z-10 mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8 lg:pt-20 lg:pb-24">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8 lg:items-center">
              <div className="lg:col-span-5 relative z-10">
                <p className="inline-flex items-center gap-1.5 rounded-full bg-[#FCF5EE]/95 border border-[#F0DCCB] px-3.5 py-1.5 text-[10px] sm:text-[11px] font-semibold tracking-[0.06em] text-[#4E3E33] shadow-xs backdrop-blur-xs">
                  <Zap className="h-3.5 w-3.5 text-[#D17B45] fill-[#D17B45]/20 shrink-0" aria-hidden="true" />
                  NEXT-GEN DIGITAL WORKFLOWS · SIMPLE. SECURE. CONNECTED.
                </p>

                <h1 className="mt-6 text-[clamp(2.65rem,5.2vw,4.15rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#1F1A17]">
                  Your workflow.
                  <br />
                  <span className="bg-gradient-to-r from-[#C16238] via-[#CE7247] to-[#DC865B] bg-clip-text text-transparent">
                    Redefined.
                  </span>
                </h1>

                <p className="mt-5 max-w-md text-base leading-[1.6] text-[#4F443C]">
                  A simpler, faster way to manage complex submissions. Complete your application
                  through an intelligent, secure digital pipeline.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    to="/apply"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C46339] to-[#D47A4E] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_22px_-10px_rgba(196,99,57,0.75)] hover:opacity-95 transition-opacity whitespace-nowrap"
                  >
                    Start Application
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setDemoModalOpen(true)}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#CBBBAE] bg-white/75 px-6 py-3 text-sm font-semibold text-[#1F1A17] hover:bg-white transition-colors whitespace-nowrap cursor-pointer backdrop-blur-xs"
                  >
                    Watch Demo
                    <Play className="h-3.5 w-3.5 text-[#1F1A17]" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-6 space-y-2">
                  <p className="flex flex-wrap items-center gap-1.5 text-xs text-[#26201D]">
                    <Star className="h-3.5 w-3.5 text-[#C96B40] fill-[#C96B40]" aria-hidden="true" />
                    <span className="font-bold">4.9/5</span>
                    <span className="text-[#5F534A]">Trustpilot</span>
                    <span aria-hidden="true" className="text-[#BFAEA0]">
                      ·
                    </span>
                    <span className="font-semibold">14,000+</span>
                    <span className="text-[#5F534A]">Verified European Applications</span>
                  </p>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#6E6056]">
                    <Link
                      to="/status/FB-2026-8941"
                      className="underline underline-offset-4 decoration-[#C4B1A2] hover:text-[#1F1A17] transition-colors"
                    >
                      View sample submission
                    </Link>
                    <span aria-hidden="true" className="text-[#C7B3A4]">
                      ·
                    </span>
                    <Link
                      to="/admin"
                      className="underline underline-offset-4 decoration-[#C4B1A2] hover:text-[#1F1A17] transition-colors"
                    >
                      Explore admin console
                    </Link>
                  </div>
                </div>
              </div>

              {/* Hero Right: Step line + frosted status card floating over generated ribbon art */}
              <div className="lg:col-span-7 relative">
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs sm:text-[13px] font-medium text-[#2A221E] mb-8 relative z-10">
                  <span>[01. Application]</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#C09E86]" aria-hidden="true" />
                  <span>[02. Verification]</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#C09E86]" aria-hidden="true" />
                  <span>[03. Approval &amp; Dispatch]</span>
                </div>

                <div className="relative mx-auto max-w-[495px]">
                  <div className="relative z-10 rounded-2xl border border-white/85 bg-white/78 p-5 sm:p-6 shadow-[0_24px_60px_-20px_rgba(92,50,28,0.22)] backdrop-blur-md">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#EFE3D8]">
                      <p className="text-xs sm:text-sm font-semibold text-[#1F1A17] font-mono tabular-nums">
                        Application Status · FB-2027-1420
                      </p>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C96B40] px-3 py-1 text-[11px] font-semibold text-white">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FFE3CF]" aria-hidden="true" />
                        In Progress
                      </span>
                    </div>

                    <div className="mt-4">
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="font-medium text-[#26201D]">
                          Step 2 of 4: Document Verification
                        </span>
                        <span className="font-mono font-semibold tabular-nums text-[#C4683F]">
                          65%
                        </span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EAE0D7]">
                        <div className="h-full w-[65%] rounded-full bg-gradient-to-r from-[#C46339] via-[#DC8252] to-[#F3B082]" />
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3 pt-4 border-t border-[#EFE3D8]">
                      <div>
                        <p className="text-[11px] text-[#78695F]">Applicant</p>
                        <div className="mt-1 flex items-center gap-2">
                          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#2E2520] text-[9px] font-bold text-[#FCEFE5] shrink-0">
                            MV
                          </span>
                          <span className="text-xs font-semibold text-[#1F1A17] truncate">
                            Marcus Vance
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="text-[11px] text-[#78695F]">Service</p>
                        <p className="mt-1 text-xs font-semibold text-[#1F1A17]">
                          Global Expansion Permit
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] text-[#78695F]">Payment</p>
                        <p className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#1F1A17]">
                          Confirmed via Wise
                          <Check className="h-3.5 w-3.5 text-[#276749]" aria-hidden="true" />
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#F0E2D6] bg-[#FCF6F0]/90 px-3.5 py-2.5">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#26201D]">
                        <Check className="h-3.5 w-3.5 text-[#C4683F]" aria-hidden="true" />
                        Verification Active: Sandbox Preview
                      </span>
                      <Link
                        to="/admin/integrations"
                        className="text-xs font-semibold text-[#C4683F] hover:text-[#1F1A17] transition-colors whitespace-nowrap"
                      >
                        View audit log →
                      </Link>
                    </div>
                  </div>
                </div>

                <p className="text-center text-xs text-[#6E6056]">
                  GDPR-oriented design · AES-256 encryption model
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. The Process — Three Simple Steps to Completion */}
        <HowItWorks />

        {/* 3. Service Categories & Solutions — 2x2 Grid */}
        <section id="services" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
          <div className="text-center">
            <p className="text-[11px] font-semibold tracking-[0.12em] text-[#C4683F]">
              SERVICE CATEGORIES &amp; SOLUTIONS
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#1F1A17]">
              Solutions Designed for Seamless Compliance
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {SERVICE_CATEGORIES.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  to="/apply"
                  onClick={() => updateDraft({ applicationType: item.serviceName })}
                  className="group flex items-center gap-4 rounded-xl border border-[#EAD9CC] bg-[#FFFBF7] p-5 sm:p-6 hover:border-[#C4683F] hover:shadow-sm transition-all"
                >
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F6E6D9] text-[#B85C35] group-hover:bg-[#C4683F] group-hover:text-white transition-colors">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold text-[#1F1A17] group-hover:text-[#A85426] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#5F534A]">{item.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 4. Application Preview & Live Dashboard Teaser */}
        <section
          className="border-y border-[#EFE3D8]"
          style={{
            background:
              'linear-gradient(135deg, #FCF8F4 0%, #F7E5D7 55%, #F2D7C4 100%)',
          }}
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-[#C4683F]">
                  APPLICATION PREVIEW &amp; LIVE DASHBOARD
                </p>
                <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold tracking-tight text-[#1F1A17]">
                  Track Every Milestone in Real Time
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5F534A]">
                  Give applicants and operations staff a calm workspace with clear milestones,
                  activity history, notification alerts, and document uploads.
                </p>
                <Link
                  to="/dashboard"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1F1A17] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#C4683F] transition-colors"
                >
                  Open Customer Portal
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              {/* Clean interactive dashboard preview mockup */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-[#EAD9CC] bg-[#FFFBF7] p-5 sm:p-6 shadow-lg">
                  <div className="flex items-center justify-between pb-4 border-b border-[#F1E5DA]">
                    <p className="text-sm font-bold text-[#1F1A17]">Customer Dashboard</p>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FBF0E8] px-2.5 py-0.5 text-[11px] font-semibold text-[#A85426] border border-[#EBC8B1]">
                      In Progress
                    </span>
                  </div>

                  {/* Stepper row */}
                  <div className="mt-4 grid grid-cols-4 gap-2 text-center">
                    {['Submitted', 'Verified', 'Processing', 'Transfer'].map((stage, idx) => (
                      <div key={stage} className="space-y-1.5">
                        <div className="mx-auto flex h-6 w-6 items-center justify-center rounded-full border text-[10px] font-bold border-[#C4683F] bg-[#C4683F] text-white">
                          {idx < 2 ? <Check className="h-3 w-3" aria-hidden="true" /> : idx + 1}
                        </div>
                        <p className="text-[10px] sm:text-[11px] font-medium text-[#5F534A] truncate">
                          {stage}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Activity + right preview tiles */}
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-12">
                    <div className="sm:col-span-7 rounded-xl border border-[#EFE2D6] bg-white p-3.5">
                      <p className="text-xs font-semibold text-[#1F1A17] mb-2.5">Recent Activity</p>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {TEASER_ACTIVITY.map((row) => (
                          <div
                            key={row.name}
                            className="flex items-center gap-2 rounded-lg bg-[#FCF8F4] px-2.5 py-2"
                          >
                            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F0D7C5] text-[10px] font-bold text-[#8E4322]">
                              {row.initials}
                            </span>
                            <div className="min-w-0">
                              <p className="text-[11px] font-semibold text-[#1F1A17] truncate">
                                {row.name}
                              </p>
                              <p className="text-[10px] text-[#78695F] truncate">
                                {row.label} · {row.time}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="sm:col-span-5 space-y-3">
                      <div className="rounded-xl border border-[#EFE2D6] bg-white p-3.5">
                        <p className="flex items-center gap-1.5 text-xs font-semibold text-[#1F1A17]">
                          <Bell className="h-3.5 w-3.5 text-[#C4683F]" aria-hidden="true" />
                          Notifications
                        </p>
                        <p className="mt-1.5 text-[11px] text-[#5F534A]">
                          Wise reference logged for FB-2026-8941.
                        </p>
                      </div>
                      <div className="rounded-xl border border-dashed border-[#DFCABB] bg-[#FCF6F0] p-3.5 text-center">
                        <Upload className="mx-auto h-4 w-4 text-[#C4683F]" aria-hidden="true" />
                        <p className="mt-1 text-[11px] font-medium text-[#5F534A]">
                          Secure File Upload
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Payment & Integration Capabilities */}
        <section id="payments" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 space-y-5">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.12em] text-[#C4683F]">
                  PAYMENT &amp; INTEGRATION CAPABILITIES
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#1F1A17]">
                  Trusted Global Payments &amp; Authorized Integrations
                </h2>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#26201D] mb-2.5">Payment options:</p>
                <div className="flex flex-wrap gap-2.5">
                  {[
                    { name: 'PayPal', style: 'text-[#003087]' },
                    { name: 'Wise', style: 'text-[#2D6A4F]' },
                    { name: 'Stripe', style: 'text-[#4F46E5]' },
                    { name: 'SEPA', style: 'text-[#1F3A8A]' },
                  ].map((provider) => (
                    <Link
                      key={provider.name}
                      to="/payments/preview"
                      className={`inline-flex items-center justify-center rounded-md border border-[#E7DBD1] bg-white px-4 py-2 text-xs font-bold tracking-wide hover:border-[#C4683F] transition-colors ${provider.style}`}
                    >
                      {provider.name}
                    </Link>
                  ))}
                </div>
              </div>

              <p className="text-xs text-[#66584F]">
                Checkout flows in this prototype are frontend demonstrations only — no real
                payments are processed.
              </p>
            </div>

            {/* Clean field mapping card */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#EAD9CC] bg-[#FFFBF7] p-6 shadow-sm">
                <div className="grid grid-cols-3 gap-2 pb-4 border-b border-[#EFE2D6] text-xs font-semibold text-[#1F1A17] items-center">
                  <span>Your Data</span>
                  <span className="text-center text-[#A85426] font-medium">
                    → Encrypted Mapping →
                  </span>
                  <span className="text-right">External Authorized Platform</span>
                </div>

                <div className="mt-2 divide-y divide-[#F3E9E0]">
                  {MAPPING_PREVIEW.map((row) => (
                    <div
                      key={row.source}
                      className="flex items-center justify-between gap-4 py-3.5 text-sm"
                    >
                      <span className="font-medium text-[#26201D] whitespace-nowrap">
                        {row.source}
                      </span>
                      <span className="flex-1 border-b border-dashed border-[#DFCABB]" aria-hidden="true" />
                      <span className="font-medium text-[#5F534A] whitespace-nowrap">
                        {row.target}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-3 border-t border-[#EFE2D6] flex justify-end">
                  <Link
                    to="/admin/integrations"
                    className="text-xs font-semibold text-[#C4683F] hover:text-[#1F1A17]"
                  >
                    Open full field mapper →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. FAQ & Trust */}
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-[#C4683F]">
                FAQ &amp; TRUST
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#1F1A17]">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="lg:col-span-8">
              <div className="divide-y divide-[#E7DBD1] border-y border-[#E7DBD1]">
                {FAQ_ITEMS.slice(0, 3).map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.question}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm sm:text-base font-semibold text-[#1F1A17] hover:text-[#C4683F] transition-colors cursor-pointer"
                        aria-expanded={isOpen}
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#78695F] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <p className="pb-5 text-sm leading-relaxed text-[#5F534A] max-w-2xl">
                          {item.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
              <p className="mt-5 text-xs text-[#66584F]">
                Still have questions?{' '}
                <Link to="/contact" className="font-semibold text-[#C4683F] hover:underline">
                  Chat with our team
                </Link>
              </p>
            </div>
          </div>
        </section>

        {/* 7. Dark Copper CTA Banner */}
        <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
          <div
            className="relative overflow-hidden rounded-2xl px-6 py-14 text-center sm:px-12 sm:py-16 shadow-md"
            style={{
              backgroundImage: 'url(/images/cta-arcs.svg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <p className="text-[11px] font-semibold tracking-[0.12em] text-[#E6A47E]">
              GET STARTED
            </p>
            <h2 className="mt-2.5 text-2xl sm:text-4xl font-bold tracking-tight text-white">
              Ready to start your application?
            </h2>
            <div className="mt-7 flex justify-center">
              <Link
                to="/apply"
                className="inline-flex items-center justify-center rounded-full bg-[#C4683F] px-7 py-3 text-sm font-semibold text-white hover:bg-[#A95430] transition-colors"
              >
                Start Your Application Now
              </Link>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />

      {/* Interactive Watch Demo modal */}
      {demoModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1A17]/50 px-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
        >
          <div className="w-full max-w-xl rounded-2xl border border-[#E7DBD1] bg-[#FCF8F4] p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#EFE3D8]">
              <div>
                <h2 id="demo-modal-title" className="text-lg font-bold text-[#1F1A17]">
                  Interactive Workflow Walkthrough
                </h2>
                <p className="mt-0.5 text-xs text-[#66584F]">
                  Jump directly into any stage of the FLOWBRIDGE prototype.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDemoModalOpen(false)}
                className="rounded-md p-1.5 text-[#66584F] hover:bg-[#F6ECE4] cursor-pointer"
                aria-label="Close demo walkthrough"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                {
                  title: '01. Multi-Step Form',
                  desc: 'Fill fields, upload files, auto-save drafts.',
                  to: '/apply',
                },
                {
                  title: '02. Submission Status',
                  desc: 'Test all 6 states and simulated retries.',
                  to: '/status/FB-2026-8941',
                },
                {
                  title: '03. Payment Checkout',
                  desc: 'Preview Wise and PayPal demo flows.',
                  to: '/payments/preview',
                },
                {
                  title: '04. Admin & Mapping',
                  desc: 'Inspect filings, logs, and field mapping.',
                  to: '/admin/integrations',
                },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setDemoModalOpen(false)}
                  className="rounded-xl border border-[#EAD9CC] bg-white p-4 hover:border-[#C4683F] transition-colors"
                >
                  <p className="text-sm font-semibold text-[#1F1A17]">{item.title}</p>
                  <p className="mt-1 text-xs text-[#66584F]">{item.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
