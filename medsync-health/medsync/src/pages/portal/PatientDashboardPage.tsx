import { Link } from 'react-router-dom';
import {
  Calendar,
  FlaskConical,
  Pill,
  ShieldCheck,
  CreditCard,
  FileText,
  ArrowRight,
  Video,
} from 'lucide-react';
import { PatientShell } from '@/pages/portal/PatientShell';
import { useApp } from '@/context/AppContext';

export function PatientDashboardPage() {
  const { appointments, labResults, prescriptions, patientProfile, transactions, documents } =
    useApp();

  const nextAppointment =
    appointments.find((a) => a.status === 'Confirmed' || a.status === 'Pending Sync') ??
    appointments[0];
  const latestLab = labResults[0];
  const activeRxCount = prescriptions.length;
  const recentPayment = transactions[0];

  return (
    <PatientShell>
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#0B1F3A]">
              Welcome back, Jordan Taylor
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Sample patient portal summary with synchronized appointment, lab, and billing views.
            </p>
          </div>
          <Link
            to="/portal/book"
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#0D9488] px-4 text-sm font-semibold text-white hover:bg-[#0B7C72] whitespace-nowrap shrink-0"
          >
            Book New Visit
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 4 Primary KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Next Appointment</span>
              <Calendar className="h-4 w-4 text-[#0D9488]" />
            </div>
            <p className="mt-2.5 text-lg font-bold text-[#0B1F3A] tabular-nums">
              {nextAppointment ? `${nextAppointment.date} · ${nextAppointment.timeSlot}` : 'None'}
            </p>
            <p className="mt-1 text-xs text-slate-600">
              {nextAppointment?.doctorName} · {nextAppointment?.visitType}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Lab Results</span>
              <FlaskConical className="h-4 w-4 text-[#0D9488]" />
            </div>
            <p className="mt-2.5 text-lg font-bold text-[#0B1F3A]">{latestLab.status}</p>
            <p className="mt-1 text-xs text-slate-600">
              {latestLab.panelCode} · Synced {latestLab.syncedAt}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Active Prescriptions</span>
              <Pill className="h-4 w-4 text-[#0D9488]" />
            </div>
            <p className="mt-2.5 text-lg font-bold text-[#0B1F3A] tabular-nums">
              {activeRxCount} Medications
            </p>
            <p className="mt-1 text-xs text-slate-600">{prescriptions[0]?.status}</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Insurance Verification</span>
              <ShieldCheck className="h-4 w-4 text-[#0D9488]" />
            </div>
            <p className="mt-2.5 text-lg font-bold text-[#0B1F3A]">Verified</p>
            <p className="mt-1 text-xs text-slate-600 tabular-nums">
              {patientProfile.insuranceProvider} · ${patientProfile.copay} copay
            </p>
          </div>
        </div>

        {/* Focused Two-Column Portal Summary */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Next Visit Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#0B1F3A]">Upcoming Care Session</h3>
              <Link
                to="/portal/appointments"
                className="text-xs font-semibold text-[#0D9488] hover:underline"
              >
                All Appointments →
              </Link>
            </div>

            {nextAppointment ? (
              <div className="mt-4 flex flex-col gap-4 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3.5">
                  <img
                    src={nextAppointment.doctorAvatar}
                    alt={nextAppointment.doctorName}
                    className="h-12 w-12 rounded-full object-cover border border-slate-200"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#0B1F3A]">
                      {nextAppointment.doctorName}
                    </p>
                    <p className="text-xs text-slate-600">
                      {nextAppointment.doctorSpecialty} · {nextAppointment.visitType}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 tabular-nums">
                      Code: {nextAppointment.confirmationCode} · Sync: {nextAppointment.syncState}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    to="/portal/video-consult"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D9488] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0B7C72]"
                  >
                    <Video className="h-3.5 w-3.5" />
                    Video Preview
                  </Link>
                </div>
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-600">No upcoming visits scheduled.</p>
            )}
          </div>

          {/* Medical Record Updates & Recent Payment */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#0B1F3A]">
                Recent Record Sync &amp; Billing
              </h3>
              <Link
                to="/portal/records"
                className="text-xs font-semibold text-[#0D9488] hover:underline"
              >
                View Records →
              </Link>
            </div>

            <div className="mt-4 space-y-3 border-t border-slate-100 pt-4 text-sm">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <FileText className="h-4 w-4 shrink-0 text-[#0D9488]" />
                  <span className="truncate font-medium text-[#0B1F3A]">
                    {documents[0]?.title}
                  </span>
                </div>
                <span className="text-xs text-slate-500 shrink-0">{documents[0]?.status}</span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <CreditCard className="h-4 w-4 shrink-0 text-indigo-600" />
                  <span className="truncate font-medium text-[#0B1F3A]">
                    {recentPayment?.description}
                  </span>
                </div>
                <span className="text-xs font-semibold text-slate-700 tabular-nums shrink-0">
                  ${recentPayment?.amount} · {recentPayment?.status}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PatientShell>
  );
}
