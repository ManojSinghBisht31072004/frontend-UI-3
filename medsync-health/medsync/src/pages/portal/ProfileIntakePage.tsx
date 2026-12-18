import { useEffect, useState, type FormEvent } from 'react';
import { Clock, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';
import { PatientShell } from '@/pages/portal/PatientShell';
import { useApp } from '@/context/AppContext';

export function PatientSettingsPage() {
  const { patientProfile, updatePatientProfile } = useApp();
  const [fullName, setFullName] = useState(patientProfile.fullName);
  const [email, setEmail] = useState(patientProfile.email);
  const [phone, setPhone] = useState(patientProfile.phone);
  const [address, setAddress] = useState(patientProfile.address);
  const [emergencyContact, setEmergencyContact] = useState(patientProfile.emergencyContact);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) {
      setError('Full name and email are required.');
      return;
    }
    setError('');
    updatePatientProfile({ fullName, email, phone, address, emergencyContact });
  };

  return (
    <PatientShell>
      <div className="space-y-6">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#0B1F3A]">
            Patient Profile &amp; Settings
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Sample demographic and emergency contact configuration for prototype workflows.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#0D9488]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#0D9488]"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700">Phone</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#0D9488]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Emergency Contact
              </label>
              <input
                type="text"
                value={emergencyContact}
                onChange={(e) => setEmergencyContact(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#0D9488]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">Address</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#0D9488]"
            />
          </div>

          {error && <p className="text-xs font-medium text-red-600">{error}</p>}

          <button
            type="submit"
            className="rounded-xl bg-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B7C72]"
          >
            Save Profile Changes
          </button>
        </form>
      </div>
    </PatientShell>
  );
}

export function PatientIntakeFormPage() {
  const { patientProfile, showToast } = useApp();
  const [secondsLeft, setSecondsLeft] = useState(890);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    fullName: patientProfile.fullName,
    dob: patientProfile.dob,
    email: patientProfile.email,
    phone: patientProfile.phone,
    symptoms: '',
    medicalHistory: 'Mild Essential Hypertension; no recent hospitalizations.',
    medications: 'Lisinopril 10mg daily',
    insuranceId: patientProfile.memberId,
    consentPrivacy: false,
    consentTelehealth: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const mins = Math.floor(secondsLeft / 60);
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Patient full name is required.';
    if (!form.dob) nextErrors.dob = 'Date of birth is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = 'Valid email required.';
    if (!form.phone.trim()) nextErrors.phone = 'Phone number is required.';
    if (form.symptoms.trim().length < 5)
      nextErrors.symptoms = 'Please enter at least 5 characters describing your visit reason.';
    if (!form.consentPrivacy)
      nextErrors.consentPrivacy = 'Privacy notice acknowledgment is required.';
    if (!form.consentTelehealth)
      nextErrors.consentTelehealth = 'Prototype consent checkbox is required.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      showToast('Please resolve the highlighted validation errors.', 'error');
      return;
    }

    setSubmitted(true);
    showToast('Sample patient intake & consent form validated and submitted.');
  };

  return (
    <PatientShell>
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#0B1F3A]">
              Secure Patient Intake &amp; Consent Form
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Client-side validated medical intake demonstration designed for server-side audit
              logging and encrypted storage in production.
            </p>
          </div>

          {/* Session Timeout UI */}
          <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs shrink-0">
            <Clock className="h-4 w-4 text-[#0D9488]" />
            <span className="font-medium text-slate-700 tabular-nums">
              Session timeout: {mins}:{secs}
            </span>
            <button
              type="button"
              onClick={() => {
                setSecondsLeft(900);
                showToast('Demo form session timer extended to 15:00.', 'info');
              }}
              className="font-semibold text-[#0D9488] hover:underline"
            >
              Extend
            </button>
          </div>
        </div>

        {/* Privacy Notice */}
        <div className="flex items-start gap-3 rounded-2xl border border-[#DCEAF5] bg-[#F0F7FC] p-4 text-xs leading-relaxed text-[#0B1F3A]">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" />
          <p>
            <strong>Prototype Privacy Notice:</strong> Use fictional sample data only. Do not enter
            real patient health information. Production deployment will enforce TLS encryption,
            server-side schema validation, RBAC access checks, and immutable audit logging.
          </p>
        </div>

        {submitted ? (
          <div className="rounded-2xl border border-teal-200 bg-white p-8 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-[#0D9488]" />
            <h3 className="mt-3 font-serif text-xl font-bold text-[#0B1F3A]">
              Intake Form Validated &amp; Submitted
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Confirmation ID: <span className="font-mono">INT-2026-8841</span> · Consent
              timestamps recorded in demo state.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-5 rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50"
            >
              Edit / Resubmit Sample Form
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Patient Full Name *
                </label>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#0D9488]"
                />
                {errors.fullName && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Date of Birth *
                </label>
                <input
                  type="date"
                  value={form.dob}
                  onChange={(e) => setForm({ ...form, dob: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#0D9488]"
                />
                {errors.dob && <p className="mt-1 text-xs text-red-600">{errors.dob}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Email *</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#0D9488]"
                />
                {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Phone *</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#0D9488]"
                />
                {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Current Symptoms &amp; Reason for Visit *
              </label>
              <textarea
                rows={3}
                placeholder="Describe sample symptoms, duration, and visit goals..."
                value={form.symptoms}
                onChange={(e) => setForm({ ...form, symptoms: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#0D9488]"
              />
              {errors.symptoms && (
                <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.symptoms}
                </p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Medical History Summary
                </label>
                <textarea
                  rows={2}
                  value={form.medicalHistory}
                  onChange={(e) => setForm({ ...form, medicalHistory: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#0D9488]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Insurance Member ID (Sample)
                </label>
                <input
                  type="text"
                  value={form.insuranceId}
                  onChange={(e) => setForm({ ...form, insuranceId: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono outline-none focus:border-[#0D9488]"
                />
              </div>
            </div>

            <div className="space-y-2.5 border-t border-slate-100 pt-4 text-xs text-slate-700">
              <label className="flex items-start gap-2.5">
                <input
                  type="checkbox"
                  checked={form.consentPrivacy}
                  onChange={(e) => setForm({ ...form, consentPrivacy: e.target.checked })}
                  className="mt-0.5 h-4 w-4 accent-[#0D9488]"
                />
                <span>
                  I have reviewed the prototype Privacy Notice and confirm only fictional sample data
                  is entered. *
                </span>
              </label>
              {errors.consentPrivacy && (
                <p className="text-xs text-red-600">{errors.consentPrivacy}</p>
              )}

              <label className="flex items-start gap-2.5">
                <input
                  type="checkbox"
                  checked={form.consentTelehealth}
                  onChange={(e) => setForm({ ...form, consentTelehealth: e.target.checked })}
                  className="mt-0.5 h-4 w-4 accent-[#0D9488]"
                />
                <span>
                  I authorize simulated clinical intake synchronization for this prototype
                  demonstration. *
                </span>
              </label>
              {errors.consentTelehealth && (
                <p className="text-xs text-red-600">{errors.consentTelehealth}</p>
              )}
            </div>

            <button
              type="submit"
              className="rounded-xl bg-[#0D9488] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0B7C72]"
            >
              Validate &amp; Submit Intake Form
            </button>
          </form>
        )}
      </div>
    </PatientShell>
  );
}
