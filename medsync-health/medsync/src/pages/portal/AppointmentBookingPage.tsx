import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, CreditCard, AlertTriangle, Calendar, ArrowRight } from 'lucide-react';
import { PatientShell } from '@/pages/portal/PatientShell';
import { DOCTORS, SPECIALTIES } from '@/data/doctors';
import { useApp } from '@/context/AppContext';
import type { SpecialtyId, VisitType } from '@/types/healthcare';

export function AppointmentBookingPage() {
  const navigate = useNavigate();
  const { bookingDraft, patientProfile, createAppointment } = useApp();

  const initialDoctor = DOCTORS.find((d) => d.id === bookingDraft.doctorId) ?? DOCTORS[0];

  const [visitType, setVisitType] = useState<VisitType>(bookingDraft.visitType);
  const [specialty, setSpecialty] = useState<SpecialtyId>(initialDoctor.specialty);
  const [doctorId, setDoctorId] = useState<string>(initialDoctor.id);
  const [date, setDate] = useState<string>(bookingDraft.date);
  const [timeSlot, setTimeSlot] = useState<string>(bookingDraft.timeSlot);
  const [fullName, setFullName] = useState<string>(patientProfile.fullName);
  const [email, setEmail] = useState<string>(patientProfile.email);
  const [phone, setPhone] = useState<string>(patientProfile.phone);
  const [reason, setReason] = useState<string>(bookingDraft.reason);
  const [consentChecked, setConsentChecked] = useState<boolean>(true);
  const [simulateSyncFailure, setSimulateSyncFailure] = useState<boolean>(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const doctorsForSpecialty = DOCTORS.filter((d) => d.specialty === specialty);
  const activeDoctor = DOCTORS.find((d) => d.id === doctorId) ?? doctorsForSpecialty[0] ?? DOCTORS[0];

  const handleSpecialtyChange = (nextSpec: SpecialtyId) => {
    setSpecialty(nextSpec);
    const first = DOCTORS.find((d) => d.specialty === nextSpec) ?? DOCTORS[0];
    setDoctorId(first.id);
    setTimeSlot(first.timeSlots[0]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim()) nextErrors.fullName = 'Patient name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = 'Enter a valid email address.';
    if (!phone.trim()) nextErrors.phone = 'Contact phone is required.';
    if (!reason.trim()) nextErrors.reason = 'Please summarize your symptoms or reason for visit.';
    if (!consentChecked) nextErrors.consent = 'Consent acknowledgment is required to submit.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    createAppointment({
      doctorId: activeDoctor.id,
      visitType,
      date,
      timeSlot,
      reason,
      simulateSyncFailure,
    });
    navigate('/portal/confirmation');
  };

  return (
    <PatientShell>
      <div className="space-y-6">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#0B1F3A]">Appointment Booking</h2>
          <p className="mt-1 text-sm text-slate-600">
            Complete the scheduling workflow below. Simulated requests can also test EHR sync
            failure logging.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-3" noValidate>
          <div className="space-y-5 lg:col-span-2">
            {/* Step 1–4: Visit, Specialty, Doctor, Slot */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
              <h3 className="text-base font-bold text-[#0B1F3A]">
                1. Visit Type, Specialty &amp; Provider
              </h3>

              <div className="grid grid-cols-3 gap-2">
                {(['Video Visit', 'In-Clinic', 'Lab Sync'] as VisitType[]).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setVisitType(type)}
                    className={`rounded-xl border py-2.5 px-3 text-xs font-semibold transition-colors sm:text-sm ${
                      visitType === type
                        ? 'border-[#0D9488] bg-[#EDF9F7] text-[#0B6B61]'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Specialty</label>
                  <select
                    value={specialty}
                    onChange={(e) => handleSpecialtyChange(e.target.value as SpecialtyId)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-[#0B1F3A] outline-none focus:border-[#0D9488]"
                  >
                    {SPECIALTIES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.id}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">Doctor</label>
                  <select
                    value={activeDoctor.id}
                    onChange={(e) => {
                      const doc = DOCTORS.find((d) => d.id === e.target.value) ?? DOCTORS[0];
                      setDoctorId(doc.id);
                      setTimeSlot(doc.timeSlots[0]);
                    }}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-[#0B1F3A] outline-none focus:border-[#0D9488]"
                  >
                    {(doctorsForSpecialty.length ? doctorsForSpecialty : DOCTORS).map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name} ({d.ehrSystem} Demo)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-[#0B1F3A] outline-none focus:border-[#0D9488]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Available Time Slot
                  </label>
                  <div className="mt-1.5 flex flex-wrap gap-2">
                    {activeDoctor.timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTimeSlot(slot)}
                        className={`rounded-lg border px-3 py-2 text-xs font-semibold tabular-nums ${
                          timeSlot === slot
                            ? 'border-[#0D9488] bg-[#EDF9F7] text-[#0B6B61]'
                            : 'border-slate-200 bg-white text-slate-700'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Step 5: Patient Details & Consent */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
              <h3 className="text-base font-bold text-[#0B1F3A]">
                2. Patient Contact &amp; Visit Reason (Sample Form)
              </h3>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Full Name *</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#0D9488]"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Email *</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#0D9488]"
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Phone *</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#0D9488]"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Symptoms / Reason for Visit *
                </label>
                <textarea
                  rows={3}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#0D9488]"
                />
                {errors.reason && <p className="mt-1 text-xs text-red-600">{errors.reason}</p>}
              </div>

              <div className="space-y-2.5 border-t border-slate-100 pt-3">
                <label className="flex items-start gap-2.5 text-xs text-slate-700">
                  <input
                    type="checkbox"
                    checked={consentChecked}
                    onChange={(e) => setConsentChecked(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#0D9488]"
                  />
                  <span>
                    I acknowledge this is a fictional prototype demonstration and do not enter real
                    Protected Health Information (PHI).
                  </span>
                </label>
                {errors.consent && <p className="text-xs text-red-600">{errors.consent}</p>}

                <label className="flex items-start gap-2.5 rounded-xl bg-amber-50/70 p-3 text-xs text-amber-900">
                  <input
                    type="checkbox"
                    checked={simulateSyncFailure}
                    onChange={(e) => setSimulateSyncFailure(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-amber-600"
                  />
                  <span>
                    <strong>QA Demo Option:</strong> Simulate upstream EHR scheduling sync failure
                    (logs HTTP 504 error and triggers admin retry alert).
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Booking Summary Sidebar */}
          <div className="h-fit rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <h3 className="text-base font-bold text-[#0B1F3A]">Visit Summary</h3>

            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <img
                src={activeDoctor.avatar}
                alt={activeDoctor.name}
                className="h-12 w-12 rounded-full border border-slate-200 object-cover"
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="text-sm font-bold text-[#0B1F3A]">{activeDoctor.name}</p>
                <p className="text-xs text-slate-600">{activeDoctor.specialty}</p>
              </div>
            </div>

            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500">Type</dt>
                <dd className="font-semibold text-[#0B1F3A]">{visitType}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Date &amp; Time</dt>
                <dd className="font-semibold text-[#0B1F3A] tabular-nums">
                  {date} · {timeSlot}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Sync Adapter</dt>
                <dd className="font-semibold text-[#0B1F3A]">{activeDoctor.ehrSystem} (Demo)</dd>
              </div>
              <div className="flex justify-between border-t border-slate-100 pt-2.5">
                <dt className="text-slate-500">Estimated Copay</dt>
                <dd className="font-bold text-[#0D9488] tabular-nums">
                  ${activeDoctor.copayEstimate}.00
                </dd>
              </div>
            </dl>

            <button
              type="submit"
              className="w-full inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-4 text-sm font-semibold text-white hover:bg-[#0B7C72] transition-colors"
            >
              Submit Appointment Request
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </PatientShell>
  );
}

export function AppointmentConfirmationPage() {
  const { appointments, lastConfirmationId, payAppointmentCopay } = useApp();
  const navigate = useNavigate();

  const appointment =
    appointments.find((a) => a.id === lastConfirmationId) ?? appointments[0];

  if (!appointment) {
    return (
      <PatientShell>
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-sm text-slate-600">No appointment selected.</p>
          <Link
            to="/portal/book"
            className="mt-4 inline-flex rounded-xl bg-[#0D9488] px-4 py-2 text-sm font-semibold text-white"
          >
            Book Appointment
          </Link>
        </div>
      </PatientShell>
    );
  }

  return (
    <PatientShell>
      <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
              appointment.syncState === 'Failed'
                ? 'bg-amber-50 text-amber-600'
                : 'bg-[#EDF9F7] text-[#0D9488]'
            }`}
          >
            {appointment.syncState === 'Failed' ? (
              <AlertTriangle className="h-6 w-6" />
            ) : (
              <CheckCircle2 className="h-6 w-6" />
            )}
          </div>
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#0B1F3A]">
              {appointment.syncState === 'Failed'
                ? 'Appointment Queued — Sync Retry Needed'
                : 'Appointment Confirmed'}
            </h2>
            <p className="mt-1 text-sm text-slate-600 tabular-nums">
              Confirmation Code: <strong>{appointment.confirmationCode}</strong> · Sync Status:{' '}
              <strong>{appointment.syncState}</strong>
            </p>
          </div>
        </div>

        <dl className="mt-6 grid gap-3 rounded-xl border border-slate-200 bg-[#F7FBFE] p-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-slate-500">Provider</dt>
            <dd className="font-semibold text-[#0B1F3A]">{appointment.doctorName}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Visit Type</dt>
            <dd className="font-semibold text-[#0B1F3A]">{appointment.visitType}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Date &amp; Time</dt>
            <dd className="font-semibold text-[#0B1F3A] tabular-nums">
              {appointment.date} at {appointment.timeSlot}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Payment Status</dt>
            <dd className="font-semibold text-[#0B1F3A] tabular-nums">
              {appointment.paymentStatus} (${appointment.copayAmount}.00)
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          {appointment.paymentStatus !== 'Paid' && (
            <button
              type="button"
              onClick={() => {
                payAppointmentCopay(appointment.id, false);
                navigate('/portal/payments');
              }}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#454D9E] px-5 text-sm font-semibold text-white hover:bg-[#343C85]"
            >
              <CreditCard className="h-4 w-4" />
              Pay ${appointment.copayAmount} Copay (Stripe Demo)
            </button>
          )}
          <Link
            to="/portal/appointments"
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-200 px-5 text-sm font-semibold text-[#0B1F3A] hover:bg-slate-50"
          >
            <Calendar className="h-4 w-4 text-[#0D9488]" />
            View My Appointments
          </Link>
          {appointment.syncState === 'Failed' && (
            <Link
              to="/admin/errors"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-5 text-sm font-semibold text-amber-900"
            >
              Inspect Error Log in Admin
            </Link>
          )}
        </div>
      </div>
    </PatientShell>
  );
}
