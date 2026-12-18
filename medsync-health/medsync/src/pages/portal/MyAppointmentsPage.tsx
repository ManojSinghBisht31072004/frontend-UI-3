import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Video,
  Mic,
  MicOff,
  VideoOff,
  Download,
  CheckCircle2,
  CreditCard,
  Send,
} from 'lucide-react';
import { PatientShell } from '@/pages/portal/PatientShell';
import { useApp } from '@/context/AppContext';
import { downloadTextFile } from '@/utils/download';

export function MyAppointmentsPage() {
  const { appointments, cancelAppointment, payAppointmentCopay } = useApp();
  const [filter, setFilter] = useState<'All' | 'Confirmed' | 'Completed' | 'Cancelled'>('All');

  const filtered = appointments.filter((a) =>
    filter === 'All' ? true : a.status === filter || (filter === 'Confirmed' && a.status === 'Pending Sync')
  );

  return (
    <PatientShell>
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#0B1F3A]">My Appointments</h2>
            <p className="mt-1 text-sm text-slate-600">
              Manage scheduled video visits, in-clinic bookings, and lab sync appointments.
            </p>
          </div>
          <Link
            to="/portal/book"
            className="inline-flex h-10 items-center rounded-xl bg-[#0D9488] px-4 text-sm font-semibold text-white hover:bg-[#0B7C72] shrink-0"
          >
            + New Appointment
          </Link>
        </div>

        <div className="flex flex-wrap gap-2">
          {(['All', 'Confirmed', 'Completed', 'Cancelled'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                filter === tab
                  ? 'bg-[#0B1F3A] text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filtered.map((apt) => (
            <div
              key={apt.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-4">
                <img
                  src={apt.doctorAvatar}
                  alt={apt.doctorName}
                  className="h-12 w-12 rounded-full border border-slate-200 object-cover shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
                    <span className="font-semibold text-[#0B6B61]">{apt.status}</span>
                    <span>·</span>
                    <span>{apt.confirmationCode}</span>
                    <span>·</span>
                    <span>Sync: {apt.syncState}</span>
                  </div>
                  <h3 className="mt-1 text-base font-bold text-[#0B1F3A]">
                    {apt.doctorName} · {apt.visitType}
                  </h3>
                  <p className="text-xs text-slate-600 tabular-nums">
                    {apt.date} at {apt.timeSlot} — {apt.reason}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {apt.visitType === 'Video Visit' && apt.status !== 'Cancelled' && (
                  <Link
                    to="/portal/video-consult"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D9488] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0B7C72]"
                  >
                    <Video className="h-3.5 w-3.5" />
                    Video Preview
                  </Link>
                )}

                {apt.paymentStatus === 'Pending' && apt.status !== 'Cancelled' && (
                  <button
                    type="button"
                    onClick={() => payAppointmentCopay(apt.id, false)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#454D9E] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#343C85] tabular-nums"
                  >
                    <CreditCard className="h-3.5 w-3.5" />
                    Pay ${apt.copayAmount}
                  </button>
                )}

                {apt.status === 'Confirmed' && (
                  <button
                    type="button"
                    onClick={() => cancelAppointment(apt.id)}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </PatientShell>
  );
}

export function VideoConsultPreviewPage() {
  const { showToast } = useApp();
  const [micMuted, setMicMuted] = useState(false);
  const [camOff, setCamOff] = useState(false);
  const [noteInput, setNoteInput] = useState('');
  const [messages, setMessages] = useState([
    { sender: 'Dr. Sarah Lin', text: 'Your lab results are synced to your portal.' },
    { sender: 'Jordan Taylor', text: 'Sent updated morning blood pressure reading.' },
  ]);

  const handleSendNote = () => {
    if (!noteInput.trim()) return;
    setMessages((prev) => [...prev, { sender: 'Jordan Taylor', text: noteInput.trim() }]);
    setNoteInput('');
  };

  const handleDownloadSummary = () => {
    downloadTextFile(
      'Clinical_Summary_Dec2026.txt',
      'MedSync Health — Visual Video Consultation Preview Summary\nProvider: Dr. Sarah Lin, MD\nVitals: 72 bpm | 118/75 mmHg | 98% O2 Sat\nStatus: Prototype demonstration only.'
    );
    showToast('Sample clinical summary downloaded.');
  };

  return (
    <PatientShell>
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#0B1F3A]">
              Video Consultation Preview
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Visual telehealth room demonstration — not a live clinical video connection.
            </p>
          </div>
          <button
            type="button"
            onClick={handleDownloadSummary}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50 shrink-0"
          >
            <Download className="h-4 w-4 text-[#0D9488]" />
            Clinical_Summary_Dec2026.pdf
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="relative aspect-16/10 w-full bg-slate-100">
              {camOff ? (
                <div className="flex h-full flex-col items-center justify-center bg-[#0B1F3A] text-white">
                  <VideoOff className="h-10 w-10 text-slate-400" />
                  <p className="mt-2 text-sm font-semibold">Camera Preview Paused</p>
                </div>
              ) : (
                <img
                  src="/src/assets/images/video_consult_scene_1797587578814.jpg"
                  alt="Dr. Sarah Lin consultation preview"
                  className="h-full w-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              )}

              <div className="absolute left-4 top-4 flex items-center gap-2">
                <span className="rounded-md bg-rose-600 px-2.5 py-1 text-[11px] font-bold text-white">
                  PREVIEW MODE
                </span>
                <span className="rounded-md bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#0B1F3A]">
                  Dr. Sarah Lin · Internal Medicine
                </span>
              </div>

              <div className="absolute bottom-4 left-4 rounded-xl border border-slate-200 bg-white/95 p-3 text-xs shadow-sm tabular-nums">
                <p className="font-bold text-[#0B1F3A]">Sample Vitals</p>
                <p className="mt-1 text-slate-700">HR 72 bpm · BP 118/75 · O₂ 98%</p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-slate-200 bg-white px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setMicMuted((m) => !m)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold ${
                    micMuted
                      ? 'border-red-200 bg-red-50 text-red-700'
                      : 'border-slate-200 text-[#0B1F3A]'
                  }`}
                >
                  {micMuted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                  {micMuted ? 'Unmute' : 'Mute'}
                </button>
                <button
                  type="button"
                  onClick={() => setCamOff((c) => !c)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold ${
                    camOff
                      ? 'border-red-200 bg-red-50 text-red-700'
                      : 'border-slate-200 text-[#0B1F3A]'
                  }`}
                >
                  {camOff ? <VideoOff className="h-4 w-4" /> : <Video className="h-4 w-4" />}
                  {camOff ? 'Start Camera' : 'Pause Camera'}
                </button>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0B6B61]">
                <CheckCircle2 className="h-4 w-4" />
                HL7 &amp; FHIR Sync Ready (Demo)
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5">
            <div>
              <h3 className="text-sm font-bold text-[#0B1F3A]">Consultation Notes (Demo)</h3>
              <div className="mt-4 space-y-3 max-h-72 overflow-y-auto">
                {messages.map((m, idx) => (
                  <div key={idx} className="rounded-xl bg-[#F7FBFE] p-3 text-xs">
                    <p className="font-bold text-[#0B1F3A]">{m.sender}</p>
                    <p className="mt-1 text-slate-600">{m.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 flex gap-2 border-t border-slate-100 pt-3">
              <input
                type="text"
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendNote()}
                placeholder="Add sample chat note..."
                className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs outline-none focus:border-[#0D9488]"
              />
              <button
                type="button"
                onClick={handleSendNote}
                aria-label="Send note"
                className="inline-flex items-center justify-center rounded-lg bg-[#0D9488] px-3 text-white hover:bg-[#0B7C72]"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </PatientShell>
  );
}
