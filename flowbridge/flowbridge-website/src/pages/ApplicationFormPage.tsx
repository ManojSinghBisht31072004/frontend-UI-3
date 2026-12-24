import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  FileText,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import { PublicHeader } from '../components/PublicHeader';
import { PublicFooter } from '../components/PublicFooter';
import { useAppContext } from '../context/AppContext';
import { APPLICATION_TYPES, EUROPEAN_COUNTRIES } from '../data/mockData';
import type { ApplicationPriority, PaymentMethod } from '../types';
import { formatEur, isValidEmail, isValidPhone } from '../utils/formatters';

const STEPS = [
  { id: 1, title: 'Personal Details' },
  { id: 2, title: 'Contact Info' },
  { id: 3, title: 'Application & Files' },
  { id: 4, title: 'Review & Submit' },
];

export function ApplicationFormPage() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const { draft, lastSavedAt, updateDraft, submitDraftApplication, showToast } = useAppContext();

  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const selectedService =
    APPLICATION_TYPES.find((item) => item.label === draft.applicationType) ?? APPLICATION_TYPES[0];
  const priorityAddon =
    draft.priority === 'Priority' ? 40 : draft.priority === 'Express' ? 60 : 0;
  const totalFee = selectedService.feeEur + priorityAddon;

  const validateStep = (targetStep: number): boolean => {
    const nextErrors: Record<string, string> = {};

    if (targetStep === 1) {
      if (draft.fullName.trim().length < 2) {
        nextErrors.fullName = 'Enter the applicant full name.';
      }
      if (!draft.dateOfBirth) {
        nextErrors.dateOfBirth = 'Select a date of birth.';
      }
    }

    if (targetStep === 2) {
      if (!isValidEmail(draft.email)) {
        nextErrors.email = 'Enter a valid email address.';
      }
      if (!isValidPhone(draft.phone)) {
        nextErrors.phone = 'Enter a valid phone number (7–16 digits).';
      }
      if (!draft.country) {
        nextErrors.country = 'Select a country.';
      }
    }

    if (targetStep === 3) {
      if (!draft.applicationType) {
        nextErrors.applicationType = 'Choose an application type.';
      }
      if (!draft.preferredDate) {
        nextErrors.preferredDate = 'Select a preferred processing date.';
      }
    }

    if (targetStep === 4) {
      if (!draft.consentAccuracy) {
        nextErrors.consentAccuracy = 'Confirm that the submitted information is accurate.';
      }
      if (!draft.consentTransfer) {
        nextErrors.consentTransfer =
          'Acknowledge the simulated authorized integration transfer consent.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateStep(step)) return;
    setStep((prev) => Math.min(4, prev + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrev = () => {
    setErrors({});
    setStep((prev) => Math.max(1, prev - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    const added = Array.from(fileList).map((file, idx) => ({
      id: `file-${Date.now()}-${idx}`,
      name: file.name,
      sizeLabel:
        file.size > 1024 * 1024
          ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
          : `${Math.max(1, Math.round(file.size / 1024))} KB`,
      category: 'Supporting',
      uploadedAt: '2026-12-24',
    }));

    updateDraft({ files: [...draft.files, ...added] });
    showToast(`${added.length} document(s) attached.`);
    e.target.value = '';
  };

  const removeFile = (id: string) => {
    updateDraft({ files: draft.files.filter((item) => item.id !== id) });
  };

  const fillSampleApplicant = () => {
    updateDraft({
      fullName: 'Claire Vermeulen',
      dateOfBirth: '1988-05-19',
      nationality: 'Netherlands',
      companyName: 'Vermeulen Logistics B.V.',
      email: 'claire@vermeulen-logistics.eu',
      phone: '+31 20 890 4412',
      country: 'Netherlands',
      applicationType: 'European Business Permit',
      preferredDate: '2026-01-29',
      priority: 'Priority',
      paymentMethod: 'Wise',
      notes: 'Renewal package for cross-border regional operations.',
      files:
        draft.files.length > 0
          ? draft.files
          : [
              {
                id: 'file-sample-1',
                name: 'business-registration-2026.pdf',
                sizeLabel: '1.2 MB',
                category: 'Supporting',
                uploadedAt: '2026-12-24',
              },
            ],
    });
    setErrors({});
    showToast('Sample applicant details populated.');
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(4)) return;
    const record = submitDraftApplication();
    navigate(`/status/${record.referenceNumber}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FCF8F4]">
      <PublicHeader />

      <main className="flex-1 mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1F1A17]">
              Submit Your Application
            </h1>
            <p className="mt-1.5 text-sm text-[#66584F]">
              Complete all four sections to generate a reference number and tracking timeline.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {lastSavedAt && (
              <span className="inline-flex items-center gap-1.5 text-xs text-[#66584F] font-mono tabular-nums">
                <Save className="h-3.5 w-3.5 text-[#C4683F]" aria-hidden="true" />
                Saved {lastSavedAt}
              </span>
            )}
            <button
              type="button"
              onClick={fillSampleApplicant}
              className="rounded-md border border-[#DFCABB] bg-white px-3 py-1.5 text-xs font-medium text-[#1F1A17] hover:bg-[#F6ECE4] transition-colors whitespace-nowrap cursor-pointer"
            >
              Fill sample data
            </button>
          </div>
        </div>

        {/* Progress indicator */}
        <nav aria-label="Application progress" className="mt-8">
          <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {STEPS.map((item) => {
              const completed = step > item.id;
              const current = step === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      if (item.id < step || validateStep(step)) {
                        setStep(item.id);
                      }
                    }}
                    className={`w-full rounded-md border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                      current
                        ? 'border-[#C4683F] bg-white text-[#1F1A17]'
                        : completed
                          ? 'border-[#EBC8B1] bg-[#F6ECE4]/70 text-[#1F1A17]'
                          : 'border-[#E7DBD1] bg-white/60 text-[#66584F]'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-mono">
                      {completed ? (
                        <Check className="h-3.5 w-3.5 text-[#C4683F]" aria-hidden="true" />
                      ) : (
                        <span>0{item.id}.</span>
                      )}
                      <span className="font-sans font-semibold truncate">{item.title}</span>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        <form
          onSubmit={handleFinalSubmit}
          className="mt-6 rounded-xl border border-[#E7DBD1] bg-white p-6 sm:p-8 shadow-xs"
        >
          {/* Step 1: Personal Info */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-[#1F1A17]">Personal Information</h2>
                <p className="mt-1 text-sm text-[#66584F]">
                  Enter details matching your official identification document.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="fullName" className="block text-sm font-medium text-[#26201D]">
                    Full name <span className="text-[#B42318]">*</span>
                  </label>
                  <input
                    id="fullName"
                    value={draft.fullName}
                    onChange={(e) => updateDraft({ fullName: e.target.value })}
                    placeholder="e.g. Elena Rostova"
                    className={`mt-1.5 w-full rounded-md border px-3.5 py-2.5 text-sm focus:outline-none ${
                      errors.fullName
                        ? 'border-[#B42318] focus:border-[#B42318]'
                        : 'border-[#DFCABB] focus:border-[#C4683F]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs font-medium text-[#B42318]">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="dateOfBirth" className="block text-sm font-medium text-[#26201D]">
                    Date of birth <span className="text-[#B42318]">*</span>
                  </label>
                  <input
                    id="dateOfBirth"
                    type="date"
                    value={draft.dateOfBirth}
                    onChange={(e) => updateDraft({ dateOfBirth: e.target.value })}
                    className={`mt-1.5 w-full rounded-md border px-3.5 py-2.5 text-sm focus:outline-none ${
                      errors.dateOfBirth
                        ? 'border-[#B42318]'
                        : 'border-[#DFCABB] focus:border-[#C4683F]'
                    }`}
                  />
                  {errors.dateOfBirth && (
                    <p className="mt-1 text-xs font-medium text-[#B42318]">{errors.dateOfBirth}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="nationality" className="block text-sm font-medium text-[#26201D]">
                    Nationality
                  </label>
                  <select
                    id="nationality"
                    value={draft.nationality}
                    onChange={(e) => updateDraft({ nationality: e.target.value })}
                    className="mt-1.5 w-full rounded-md border border-[#DFCABB] bg-white px-3.5 py-2.5 text-sm focus:border-[#C4683F] focus:outline-none"
                  >
                    {EUROPEAN_COUNTRIES.map((country) => (
                      <option key={country} value={country}>
                        {country}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="companyName" className="block text-sm font-medium text-[#26201D]">
                    Company / Organization <span className="text-[#66584F] font-normal">(optional)</span>
                  </label>
                  <input
                    id="companyName"
                    value={draft.companyName}
                    onChange={(e) => updateDraft({ companyName: e.target.value })}
                    placeholder="e.g. Rostova Advisory B.V."
                    className="mt-1.5 w-full rounded-md border border-[#DFCABB] px-3.5 py-2.5 text-sm focus:border-[#C4683F] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Contact Info */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-[#1F1A17]">Contact Information</h2>
                <p className="mt-1 text-sm text-[#66584F]">
                  Used for status updates, receipt delivery, and follow-up requests.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="email" className="block text-sm font-medium text-[#26201D]">
                    Email address <span className="text-[#B42318]">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={draft.email}
                    onChange={(e) => updateDraft({ email: e.target.value })}
                    placeholder="name@company.eu"
                    className={`mt-1.5 w-full rounded-md border px-3.5 py-2.5 text-sm focus:outline-none ${
                      errors.email ? 'border-[#B42318]' : 'border-[#DFCABB] focus:border-[#C4683F]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-medium text-[#B42318]">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-[#26201D]">
                    Phone number <span className="text-[#B42318]">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={draft.phone}
                    onChange={(e) => updateDraft({ phone: e.target.value })}
                    placeholder="+31 20 794 0821"
                    className={`mt-1.5 w-full rounded-md border px-3.5 py-2.5 text-sm focus:outline-none ${
                      errors.phone ? 'border-[#B42318]' : 'border-[#DFCABB] focus:border-[#C4683F]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-[#B42318]">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="country" className="block text-sm font-medium text-[#26201D]">
                    Country of residence <span className="text-[#B42318]">*</span>
                  </label>
                  <select
                    id="country"
                    value={draft.country}
                    onChange={(e) => updateDraft({ country: e.target.value })}
                    className="mt-1.5 w-full rounded-md border border-[#DFCABB] bg-white px-3.5 py-2.5 text-sm focus:border-[#C4683F] focus:outline-none"
                  >
                    {EUROPEAN_COUNTRIES.map((country) => (
                      <option key={country} value={country}>
                        {country}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Application Details & Files */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-[#1F1A17]">
                  Application Details &amp; Supporting Files
                </h2>
                <p className="mt-1 text-sm text-[#66584F]">
                  Choose your filing type, processing preference, and attach required PDFs.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="applicationType"
                    className="block text-sm font-medium text-[#26201D]"
                  >
                    Application type <span className="text-[#B42318]">*</span>
                  </label>
                  <select
                    id="applicationType"
                    value={draft.applicationType}
                    onChange={(e) => updateDraft({ applicationType: e.target.value })}
                    className="mt-1.5 w-full rounded-md border border-[#DFCABB] bg-white px-3.5 py-2.5 text-sm focus:border-[#C4683F] focus:outline-none"
                  >
                    {APPLICATION_TYPES.map((item) => (
                      <option key={item.label} value={item.label}>
                        {item.label} ({formatEur(item.feeEur)})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="preferredDate"
                    className="block text-sm font-medium text-[#26201D]"
                  >
                    Preferred processing date <span className="text-[#B42318]">*</span>
                  </label>
                  <input
                    id="preferredDate"
                    type="date"
                    value={draft.preferredDate}
                    onChange={(e) => updateDraft({ preferredDate: e.target.value })}
                    className={`mt-1.5 w-full rounded-md border px-3.5 py-2.5 text-sm focus:outline-none ${
                      errors.preferredDate
                        ? 'border-[#B42318]'
                        : 'border-[#DFCABB] focus:border-[#C4683F]'
                    }`}
                  />
                  {errors.preferredDate && (
                    <p className="mt-1 text-xs font-medium text-[#B42318]">{errors.preferredDate}</p>
                  )}
                </div>
              </div>

              {/* Priority radio buttons */}
              <div>
                <p className="text-sm font-medium text-[#26201D] mb-2">Processing tier</p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {(
                    [
                      { value: 'Standard', desc: 'Standard queue', addon: 'Included' },
                      { value: 'Priority', desc: 'Faster review', addon: '+€40.00' },
                      { value: 'Express', desc: 'Expedited desk', addon: '+€60.00' },
                    ] as Array<{ value: ApplicationPriority; desc: string; addon: string }>
                  ).map((option) => (
                    <label
                      key={option.value}
                      className={`flex items-start justify-between gap-2 rounded-md border p-3.5 cursor-pointer transition-colors ${
                        draft.priority === option.value
                          ? 'border-[#C4683F] bg-[#F6ECE4]/50'
                          : 'border-[#E7DBD1] hover:bg-[#FCF8F4]'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <input
                          type="radio"
                          name="priority"
                          checked={draft.priority === option.value}
                          onChange={() => updateDraft({ priority: option.value })}
                          className="mt-0.5 accent-[#C4683F]"
                        />
                        <div>
                          <p className="text-sm font-semibold text-[#1F1A17]">{option.value}</p>
                          <p className="text-xs text-[#66584F]">{option.desc}</p>
                        </div>
                      </div>
                      <span className="text-xs font-mono tabular-nums text-[#26201D]">
                        {option.addon}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Payment method radio buttons */}
              <div>
                <p className="text-sm font-medium text-[#26201D] mb-2">
                  Preferred payment method (Demo preview)
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {(['Wise', 'PayPal'] as PaymentMethod[]).map((method) => (
                    <label
                      key={method}
                      className={`flex items-center justify-between gap-3 rounded-md border p-3.5 cursor-pointer transition-colors ${
                        draft.paymentMethod === method
                          ? 'border-[#C4683F] bg-[#F6ECE4]/50'
                          : 'border-[#E7DBD1] hover:bg-[#FCF8F4]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 text-sm font-semibold text-[#1F1A17]">
                        <input
                          type="radio"
                          name="paymentMethod"
                          checked={draft.paymentMethod === method}
                          onChange={() => updateDraft({ paymentMethod: method })}
                          className="accent-[#C4683F]"
                        />
                        {method}
                      </span>
                      <span className="text-xs text-[#66584F]">
                        {method === 'Wise' ? 'Est. fee €1.55' : 'Est. fee 2.9%'}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* File upload */}
              <div>
                <p className="text-sm font-medium text-[#26201D] mb-2">
                  Supporting documents (optional in prototype)
                </p>
                <div className="rounded-md border border-dashed border-[#DFCABB] bg-[#FCF8F4] p-5 text-center">
                  <Upload className="mx-auto h-6 w-6 text-[#C4683F]" aria-hidden="true" />
                  <p className="mt-2 text-sm text-[#26201D]">
                    Select PDF, PNG, or JPG files to attach locally
                  </p>
                  <p className="mt-0.5 text-xs text-[#66584F]">
                    Files stay in your browser session and are not uploaded externally.
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept=".pdf,.png,.jpg,.jpeg"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="mt-3 rounded-md border border-[#DFCABB] bg-white px-4 py-2 text-xs font-semibold text-[#1F1A17] hover:bg-[#F6ECE4] cursor-pointer"
                  >
                    Browse files
                  </button>
                </div>

                {draft.files.length > 0 && (
                  <ul className="mt-3 divide-y divide-[#EFE3D8] rounded-md border border-[#E7DBD1] bg-white">
                    {draft.files.map((file) => (
                      <li key={file.id} className="flex items-center justify-between px-3.5 py-2.5 text-sm">
                        <span className="flex items-center gap-2 min-w-0">
                          <FileText className="h-4 w-4 text-[#C4683F] shrink-0" aria-hidden="true" />
                          <span className="truncate text-[#26201D]">{file.name}</span>
                          <span className="text-xs font-mono text-[#66584F] shrink-0">
                            {file.sizeLabel}
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFile(file.id)}
                          className="p-1 text-[#66584F] hover:text-[#B42318] cursor-pointer"
                          aria-label={`Remove ${file.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div>
                <label htmlFor="notes" className="block text-sm font-medium text-[#26201D]">
                  Additional notes <span className="text-[#66584F] font-normal">(optional)</span>
                </label>
                <textarea
                  id="notes"
                  rows={3}
                  value={draft.notes}
                  onChange={(e) => updateDraft({ notes: e.target.value })}
                  placeholder="Include any context relevant for the reviewing desk."
                  className="mt-1.5 w-full rounded-md border border-[#DFCABB] px-3.5 py-2.5 text-sm focus:border-[#C4683F] focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* Step 4: Review & Confirmation */}
          {step === 4 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-[#1F1A17]">Review &amp; Confirm</h2>
                <p className="mt-1 text-sm text-[#66584F]">
                  Double-check every detail before creating your submission reference.
                </p>
              </div>

              <div className="divide-y divide-[#EFE3D8] rounded-lg border border-[#E7DBD1] bg-[#FCF8F4]/60">
                <div className="p-4 flex items-start justify-between gap-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 flex-1 text-sm">
                    <div>
                      <p className="text-xs text-[#66584F]">Applicant</p>
                      <p className="font-medium text-[#1F1A17]">{draft.fullName || '—'}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#66584F]">Date of Birth</p>
                      <p className="font-mono tabular-nums text-[#26201D]">
                        {draft.dateOfBirth || '—'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#66584F]">Organization</p>
                      <p className="text-[#26201D]">{draft.companyName || 'Independent'}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs font-semibold text-[#C4683F] hover:underline shrink-0 cursor-pointer"
                  >
                    Edit
                  </button>
                </div>

                <div className="p-4 flex items-start justify-between gap-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 flex-1 text-sm">
                    <div>
                      <p className="text-xs text-[#66584F]">Email</p>
                      <p className="text-[#26201D] break-all">{draft.email || '—'}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#66584F]">Phone</p>
                      <p className="font-mono tabular-nums text-[#26201D]">{draft.phone || '—'}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#66584F]">Country</p>
                      <p className="text-[#26201D]">{draft.country}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="text-xs font-semibold text-[#C4683F] hover:underline shrink-0 cursor-pointer"
                  >
                    Edit
                  </button>
                </div>

                <div className="p-4 flex items-start justify-between gap-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 flex-1 text-sm">
                    <div>
                      <p className="text-xs text-[#66584F]">Service</p>
                      <p className="font-medium text-[#1F1A17]">{draft.applicationType}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#66584F]">Preferred Date</p>
                      <p className="font-mono tabular-nums text-[#26201D]">{draft.preferredDate}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#66584F]">Fee Estimate ({draft.paymentMethod})</p>
                      <p className="font-mono font-semibold tabular-nums text-[#1F1A17]">
                        {formatEur(totalFee)}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="text-xs font-semibold text-[#C4683F] hover:underline shrink-0 cursor-pointer"
                  >
                    Edit
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <label className="flex items-start gap-2.5 text-sm text-[#26201D] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.consentAccuracy}
                    onChange={(e) => updateDraft({ consentAccuracy: e.target.checked })}
                    className="mt-1 h-4 w-4 accent-[#C4683F] cursor-pointer"
                  />
                  <span>I confirm the information provided above is accurate and complete.</span>
                </label>
                {errors.consentAccuracy && (
                  <p className="text-xs font-medium text-[#B42318]">{errors.consentAccuracy}</p>
                )}

                <label className="flex items-start gap-2.5 text-sm text-[#26201D] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.consentTransfer}
                    onChange={(e) => updateDraft({ consentTransfer: e.target.checked })}
                    className="mt-1 h-4 w-4 accent-[#C4683F] cursor-pointer"
                  />
                  <span>
                    I understand this prototype simulates data transfer to an external platform
                    without sending data to any live third-party website.
                  </span>
                </label>
                {errors.consentTransfer && (
                  <p className="text-xs font-medium text-[#B42318]">{errors.consentTransfer}</p>
                )}
              </div>
            </div>
          )}

          {/* Footer actions */}
          <div className="mt-8 pt-6 border-t border-[#EFE3D8] flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handlePrev}
              disabled={step === 1}
              className="inline-flex items-center gap-2 rounded-md border border-[#DFCABB] bg-white px-4 py-2.5 text-sm font-medium text-[#26201D] hover:bg-[#FCF8F4] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Previous
            </button>

            {step < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 rounded-md bg-[#C4683F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#A95430] transition-colors cursor-pointer"
              >
                Continue
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-md bg-[#1F1A17] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#C4683F] transition-colors cursor-pointer"
              >
                Submit Application
                <Check className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </form>
      </main>

      <PublicFooter />
    </div>
  );
}
