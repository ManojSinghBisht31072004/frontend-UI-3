import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Baby,
  Brain,
  Calendar,
  CheckCircle2,
  CreditCard,
  Download,
  FlaskConical,
  HeartPulse,
  Microscope,
  Pill,
  ShieldCheck,
  Star,
  Stethoscope,
  Video,
  Building2,
  ShieldPlus,
} from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { DOCTORS, SAMPLE_TESTIMONIALS, SPECIALTIES } from '@/data/doctors';
import { useApp } from '@/context/AppContext';
import type { SpecialtyId, VisitType } from '@/types/healthcare';
import { downloadTextFile } from '@/utils/download';

const SPECIALTY_ICON_MAP = {
  Stethoscope,
  Baby,
  Brain,
  HeartPulse,
  ShieldPlus,
  FlaskConical,
};

export function HomePage() {
  const navigate = useNavigate();
  const { setBookingDraft, appointments, labResults, prescriptions, patientProfile, showToast } =
    useApp();

  const [visitType, setVisitType] = useState<VisitType>('Video Visit');
  const [selectedSpecialty, setSelectedSpecialty] = useState<SpecialtyId>('Primary Care');
  const [selectedDate, setSelectedDate] = useState<string>('2026-12-18');

  const activeDoctor = useMemo(() => {
    return DOCTORS.find((d) => d.specialty === selectedSpecialty) ?? DOCTORS[0];
  }, [selectedSpecialty]);

  const [selectedSlot, setSelectedSlot] = useState<string>(activeDoctor.timeSlots[1]);

  const handleSpecialtyChange = (spec: SpecialtyId) => {
    setSelectedSpecialty(spec);
    const matched = DOCTORS.find((d) => d.specialty === spec) ?? DOCTORS[0];
    setSelectedSlot(matched.timeSlots[0]);
  };

  const handleConfirmQuickBooking = () => {
    setBookingDraft({
      doctorId: activeDoctor.id,
      visitType,
      date: selectedDate,
      timeSlot: selectedSlot,
      reason: `${selectedSpecialty} consultation`,
    });
    navigate('/portal/book');
  };

  const handleDownloadSampleSummary = () => {
    const content = [
      'MEDSYNC HEALTH — SAMPLE CLINICAL SUMMARY (PROTOTYPE)',
      '======================================================',
      'Patient: Jordan Taylor (Fictional Sample Record)',
      'Attending Physician: Dr. Sarah Lin, MD (Internal Medicine)',
      'Visit Date: Dec 18, 2026 · Live Video Consult Preview',
      '',
      'Recorded Vitals (Sample):',
      '- Heart Rate: 72 bpm',
      '- Blood Pressure: 118/75 mmHg',
      '- Oxygen Saturation: 98%',
      '',
      'Synchronization Status: Simulated HL7 FHIR R4 Bundle Delivered',
      'Note: Prototype sample output for demonstration purposes only.',
    ].join('\n');
    downloadTextFile('Clinical_Summary_Dec2026.txt', content);
    showToast('Downloaded sample clinical summary preview.');
  };

  const nextApt = appointments[0];
  const latestLab = labResults[0];
  const latestRx = prescriptions[0];

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-12 pb-10 sm:pt-16 sm:pb-12">
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
            <p className="text-xs font-semibold tracking-wider text-[#0B6B61]">
              Clinical &amp; Telehealth API Platform · Interactive Prototype
            </p>

            <h1 className="mx-auto mt-4 max-w-3xl font-serif text-4xl font-bold tracking-tight text-[#0B1F3A] text-balance sm:text-5xl lg:text-[54px] lg:leading-[1.1]">
              Healthcare Connected.
              <br />
              Care Simplified.
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Book same-day doctor visits, consult top specialists via live video, and sync medical
              records on our secure, API-driven platform.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="#booking-widget"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#0D9488] px-6 text-sm font-semibold text-white shadow-sm hover:bg-[#0B7C72] transition-colors whitespace-nowrap"
              >
                Schedule Visit
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/architecture"
                className="inline-flex h-12 items-center rounded-xl border border-slate-200 bg-white px-6 text-sm font-semibold text-[#0B1F3A] hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                How It Works
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#0D9488]" />
                Secure healthcare workflows
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>24/7 virtual urgent care</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>Secure payment processing</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>OAuth 2.0 integration architecture</span>
            </div>
          </div>
        </section>

        {/* Instant Booking & API Insurance Verification */}
        <section id="booking-widget" className="mx-auto max-w-5xl px-4 pb-12 sm:px-6">
          <div className="rounded-2xl border border-[#DCEAF5] bg-white p-5 shadow-[0_14px_40px_-16px_rgba(11,31,58,0.12)] sm:p-7">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <h2 className="font-sans text-lg font-bold text-[#0B1F3A] sm:text-xl">
                Appointment Booking &amp; API Insurance Verification
              </h2>
              <span className="text-xs font-medium text-slate-500">
                Interactive Prototype Scheduling
              </span>
            </div>

            {/* Visit Type Segmented Control */}
            <div className="mt-4 grid grid-cols-3 rounded-xl border border-slate-200 bg-[#F7FBFE] p-1">
              {(
                [
                  { id: 'Video Visit', icon: Video },
                  { id: 'In-Clinic', icon: Building2 },
                  { id: 'Lab Sync', icon: Microscope },
                ] as const
              ).map(({ id, icon: Icon }) => {
                const active = visitType === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setVisitType(id)}
                    className={`flex items-center justify-center gap-2 rounded-lg py-2.5 px-2 text-xs font-semibold transition-colors sm:text-sm ${
                      active
                        ? 'bg-white text-[#0B1F3A] shadow-sm border border-slate-200/80'
                        : 'text-slate-600 hover:text-[#0B1F3A]'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${active ? 'text-[#0D9488]' : 'text-slate-400'}`}
                    />
                    <span className="truncate">{id}</span>
                  </button>
                );
              })}
            </div>

            {/* Specialty & Date Selectors */}
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="sr-only">Medical Specialty</span>
                <select
                  aria-label="Medical Specialty"
                  value={selectedSpecialty}
                  onChange={(e) => handleSpecialtyChange(e.target.value as SpecialtyId)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-[#0B1F3A] outline-none focus:border-[#0D9488]"
                >
                  {SPECIALTIES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.id}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="sr-only">Appointment Date</span>
                <select
                  aria-label="Appointment Date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-[#0B1F3A] outline-none focus:border-[#0D9488]"
                >
                  <option value="2026-12-18">Today, Dec 18, 2026</option>
                  <option value="2026-12-19">Tomorrow, Dec 19, 2026</option>
                  <option value="2026-12-21">Mon, Dec 21, 2026</option>
                </select>
              </label>
            </div>

            {/* Doctor Profile & Available Slots */}
            <div className="mt-5 grid gap-5 border-t border-slate-100 pt-5 md:grid-cols-2 md:items-center">
              <div className="flex items-center gap-4">
                <img
                  src={activeDoctor.avatar}
                  alt={activeDoctor.name}
                  className="h-14 w-14 rounded-full border border-slate-200 object-cover shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0">
                  <Link
                    to={`/portal/doctors/${activeDoctor.id}`}
                    className="text-base font-bold text-[#0B1F3A] hover:text-[#0D9488]"
                  >
                    {activeDoctor.name}, {activeDoctor.credentials.split(',')[0]}
                  </Link>
                  <p className="text-xs text-slate-600">{activeDoctor.subspecialty}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-slate-700 tabular-nums">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    <span>{activeDoctor.rating}</span>
                    <span className="text-slate-300">·</span>
                    <span>{activeDoctor.experienceYears} yrs experience</span>
                    <span className="text-slate-300">·</span>
                    <span>${activeDoctor.copayEstimate} est. copay</span>
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#0B1F3A]">
                  Next Available: {activeDoctor.nextAvailableLabel}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {activeDoctor.timeSlots.map((slot) => {
                    const active = selectedSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold tabular-nums transition-colors ${
                          active
                            ? 'border-[#0D9488] bg-[#EDF9F7] text-[#0B6B61]'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Insurance Verification + Confirm Action */}
            <div className="mt-5 flex flex-col justify-between gap-4 border-t border-slate-100 pt-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D9488]" />
                <span>
                  Insurance eligibility verified with Blue Cross, Aetna &amp; Cigna via Demo Insurance
                  API
                </span>
              </div>
              <button
                type="button"
                onClick={handleConfirmQuickBooking}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-5 text-sm font-semibold text-white hover:bg-[#0B7C72] transition-colors whitespace-nowrap shrink-0"
              >
                Confirm Appointment
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        {/* Live Video Consultation Preview */}
        <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
          <div className="relative overflow-hidden rounded-2xl border border-[#DCEAF5] bg-white shadow-[0_18px_46px_-20px_rgba(11,31,58,0.18)]">
            <div className="relative aspect-16/10 w-full sm:aspect-16/9">
              <img
                src="/src/assets/images/video_consult_scene_1797587578814.jpg"
                alt="Dr. Sarah Lin in a bright modern clinic office during a live video consultation preview"
                className="h-full w-full object-cover object-top"
                referrerPolicy="no-referrer"
              />

              {/* Top-left Live Preview Label */}
              <div className="absolute left-4 top-4 flex flex-col gap-2 sm:left-6 sm:top-6">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-md bg-rose-600 px-2.5 py-1 text-[11px] font-bold tracking-wide text-white shadow-sm">
                  LIVE VIDEO CONSULT · DEMO PREVIEW
                </span>
                <span className="inline-flex w-fit rounded-lg bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] shadow-sm">
                  Dr. Sarah Lin · Internal Medicine
                </span>
              </div>

              {/* Bottom-left Live Vitals Card */}
              <div className="hidden sm:block absolute bottom-5 left-6 rounded-xl border border-slate-200/90 bg-white/95 p-3.5 shadow-md backdrop-blur-xs">
                <p className="text-xs font-bold text-[#0B1F3A]">Sample Patient Vitals</p>
                <div className="mt-2 grid grid-cols-3 gap-5 tabular-nums">
                  <div>
                    <p className="text-[11px] text-slate-500">Heart Rate</p>
                    <p className="text-base font-bold text-[#0B1F3A]">72 bpm</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-500">BP</p>
                    <p className="text-base font-bold text-[#0B1F3A]">118/75</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-500">O₂ Sat</p>
                    <p className="text-base font-bold text-[#0B1F3A]">98%</p>
                  </div>
                </div>
              </div>

              {/* Right-side Clinical Sync & Document Download Card */}
              <div className="hidden md:flex absolute bottom-5 right-6 w-80 flex-col gap-2.5">
                <div className="rounded-xl border border-slate-200/90 bg-white/95 p-4 text-xs shadow-md backdrop-blur-xs">
                  <p className="font-bold text-[#0B1F3A]">Dr. Lin:</p>
                  <p className="mt-0.5 text-slate-600">
                    Your lab results are synced to your prototype portal.
                  </p>
                  <p className="mt-2 text-slate-700">
                    <span className="font-semibold">Patient:</span> Sent updated vitals via app.
                  </p>
                  <p className="mt-2 flex items-center gap-1.5 font-semibold text-[#0B6B61]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Connected via HL7 &amp; FHIR API (Simulated)
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleDownloadSampleSummary}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/95 px-3.5 py-2.5 text-xs font-semibold text-[#0B1F3A] shadow-sm hover:bg-white transition-colors"
                >
                  <Download className="h-3.5 w-3.5 text-[#0D9488]" />
                  Clinical_Summary_Dec2026.pdf (Download)
                </button>
              </div>
            </div>

            {/* Mobile compact vitals & download strip */}
            <div className="flex flex-col gap-3 border-t border-slate-100 bg-white p-4 md:hidden">
              <div className="flex items-center justify-between text-xs tabular-nums">
                <span className="font-semibold text-[#0B1F3A]">Vitals: 72 bpm · 118/75 · 98% O₂</span>
                <span className="text-[#0B6B61] font-medium">FHIR Sync (Demo)</span>
              </div>
              <button
                type="button"
                onClick={handleDownloadSampleSummary}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-[#0B1F3A]"
              >
                <Download className="h-3.5 w-3.5 text-[#0D9488]" />
                Download Sample Clinical Summary
              </button>
            </div>
          </div>
        </section>

        {/* API-Driven Capabilities */}
        <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h2 className="font-sans text-2xl font-bold tracking-tight text-[#0B1F3A]">
              API-Driven Capabilities
            </h2>
            <Link
              to="/architecture"
              className="text-sm font-semibold text-[#0D9488] hover:text-[#0B6B61]"
            >
              Inspect Technical Architecture →
            </Link>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <Link
              to="/admin/scheduling"
              className="group rounded-2xl bg-gradient-to-br from-[#0F94A6] to-[#0B778F] p-6 text-white shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                <Calendar className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-bold">Unified Scheduling API</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/90">
                Bi-directional appointment synchronization architecture for Epic, Cerner, and Zocdoc
                scheduling feeds.
              </p>
            </Link>

            <Link
              to="/portal/intake"
              className="group rounded-2xl bg-gradient-to-br from-[#52B290] to-[#3B9778] p-6 text-white shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-bold">Secure Healthcare Forms &amp; Video</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/90">
                Validated patient intake forms, protected document uploads, consent tracking, and
                consultation previews.
              </p>
            </Link>

            <Link
              to="/portal/payments"
              className="group rounded-2xl bg-gradient-to-br from-[#454D9E] to-[#343C85] p-6 text-white shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                <CreditCard className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-bold">Stripe Billing &amp; Payments</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/90">
                Simulated copay checkout, webhook status monitoring, downloadable invoices, and
                transaction history.
              </p>
            </Link>
          </div>
        </section>

        {/* Explore Care Specialties */}
        <section id="specialties" className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h2 className="font-sans text-2xl font-bold tracking-tight text-[#0B1F3A]">
              Explore Care Specialties
            </h2>
            <Link
              to="/portal/doctors"
              className="text-sm font-semibold text-[#0D9488] hover:text-[#0B6B61]"
            >
              Explore All Doctors →
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SPECIALTIES.map((spec) => {
              const Icon = SPECIALTY_ICON_MAP[spec.iconName];
              return (
                <Link
                  key={spec.id}
                  to={`/portal/doctors?specialty=${encodeURIComponent(spec.id)}`}
                  className="group flex items-start gap-4 rounded-2xl border border-[#DCEAF5] bg-white p-5 transition-colors hover:border-[#0D9488]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EDF6FC] text-[#0D9488] group-hover:bg-[#EDF9F7]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-[#0B1F3A]">{spec.title}</h3>
                    <p className="mt-0.5 text-xs font-medium text-slate-500">
                      {spec.providerLabel}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {spec.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Real-Time Patient Portal & Sync Preview */}
        <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h2 className="font-sans text-2xl font-bold tracking-tight text-[#0B1F3A]">
              Patient Portal &amp; Synchronization Preview
            </h2>
            <Link
              to="/portal"
              className="text-sm font-semibold text-[#0D9488] hover:text-[#0B6B61]"
            >
              Open Patient Portal →
            </Link>
          </div>

          <div className="mt-6 rounded-2xl border border-[#DCEAF5] bg-white p-6 shadow-sm">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF6FC] text-[#1E40AF]">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#0B1F3A]">Next Appointment</p>
                  <p className="mt-0.5 text-sm text-slate-600">
                    {nextApt
                      ? `${nextApt.date} at ${nextApt.timeSlot} with ${nextApt.doctorName}`
                      : 'No upcoming appointment'}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {nextApt?.syncProvider ?? 'Epic FHIR (Demo)'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDF9F7] text-[#0D9488]">
                  <FlaskConical className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#0B1F3A]">Lab Results</p>
                  <p className="mt-0.5 text-sm text-slate-600">
                    Synced {latestLab?.syncedAt ?? '1 hour ago'} · {latestLab?.status ?? 'Normal'}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{latestLab?.testName}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDF9F7] text-[#0D9488]">
                  <Pill className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#0B1F3A]">Prescriptions</p>
                  <p className="mt-0.5 text-sm text-slate-600">
                    {latestRx?.medication} · {latestRx?.status}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{latestRx?.pharmacy}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDF9F7] text-[#0D9488]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#0B1F3A]">Insurance &amp; Billing Status</p>
                  <p className="mt-0.5 text-sm text-slate-600">
                    {patientProfile.coverageStatus} · Co-pay ${patientProfile.copay} (Demo)
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{patientProfile.insuranceProvider}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sample Patient Outcomes & Testimonials */}
        <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-sans text-2xl font-bold tracking-tight text-[#0B1F3A]">
                Patient Outcomes &amp; Sample Testimonials
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Sample stories illustrating the intended multi-clinic care experience (fictional
                prototype feedback).
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="flex -space-x-2">
                {SAMPLE_TESTIMONIALS.map((t) => (
                  <img
                    key={t.id}
                    src={t.avatar}
                    alt={t.patientName}
                    className="h-9 w-9 rounded-full border-2 border-white object-cover"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-0.5 text-amber-400">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} className="h-3.5 w-3.5 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs font-bold text-[#0B1F3A] tabular-nums">4.9/5 (Sample)</p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {SAMPLE_TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[#DCEAF5] bg-white p-5"
              >
                <p className="text-sm leading-relaxed text-slate-700">“{item.quote}”</p>
                <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <img
                    src={item.avatar}
                    alt={item.patientName}
                    className="h-9 w-9 rounded-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#0B1F3A]">{item.patientName}</p>
                    <p className="text-xs text-slate-500">{item.context}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Final CTA Banner */}
        <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
          <div className="rounded-2xl bg-gradient-to-r from-[#0B1F3A] via-[#0E3F5B] to-[#0D7872] px-6 py-12 text-center text-white shadow-lg sm:px-10">
            <h2 className="mx-auto max-w-2xl font-serif text-2xl font-bold text-balance sm:text-3xl">
              Ready for better care?
              <br />
              Book your appointment in under 2 minutes.
            </h2>

            <div className="mt-6 flex justify-center">
              <Link
                to="/portal/book"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#0EA5E9] px-6 text-sm font-semibold text-white hover:bg-[#0284C7] transition-colors whitespace-nowrap"
              >
                Book Your Appointment
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <p className="mt-4 text-xs text-slate-200/90">
              Major insurance workflows supported · Transparent pricing (Prototype demo)
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
