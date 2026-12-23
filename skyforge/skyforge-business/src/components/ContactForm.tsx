import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { SERVICES } from '@/src/data/siteData';
import type { EnquiryFormState } from '@/src/types';

interface ContactFormProps {
  defaultService?: string;
  surface?: 'dark' | 'light';
}

type FieldErrors = Partial<Record<keyof EnquiryFormState, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm({ defaultService = '', surface = 'dark' }: ContactFormProps) {
  const [form, setForm] = useState<EnquiryFormState>({
    fullName: '',
    businessEmail: '',
    company: '',
    serviceRequired: defaultService || SERVICES[0].title,
    projectDetails: '',
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (defaultService) {
      setForm((prev) => ({ ...prev, serviceRequired: defaultService }));
    }
  }, [defaultService]);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!form.businessEmail.trim() || !EMAIL_PATTERN.test(form.businessEmail.trim())) {
      next.businessEmail = 'Please enter a valid business email address.';
    }
    if (!form.company.trim()) {
      next.company = 'Please enter your company or organization name.';
    }
    if (!form.projectDetails.trim() || form.projectDetails.trim().length < 15) {
      next.projectDetails = 'Please share at least 15 characters describing your project.';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    const code = `SF-ENQ-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setSubmittedRef(code);
  };

  const handleReset = () => {
    setForm({
      fullName: '',
      businessEmail: '',
      company: '',
      serviceRequired: defaultService || SERVICES[0].title,
      projectDetails: '',
    });
    setErrors({});
    setSubmittedRef(null);
  };

  const isDark = surface === 'dark';
  const labelClass = isDark
    ? 'block text-xs font-medium text-slate-300'
    : 'block text-xs font-medium text-[#334155]';
  const inputBase = isDark
    ? 'mt-1.5 w-full rounded-lg border bg-[#101827] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-[#397BFA]'
    : 'mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#101827] placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#397BFA]';
  const normalBorder = isDark ? 'border-white/15 focus:border-[#397BFA]' : 'border-slate-300 focus:border-[#397BFA]';
  const errorBorder = 'border-red-500 focus:ring-red-500';

  if (submittedRef) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`rounded-xl border p-8 text-center ${
          isDark
            ? 'border-white/15 bg-[#101827]/70 text-white'
            : 'border-slate-200 bg-[#F7F9FC] text-[#101827]'
        }`}
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#397BFA]/15 text-[#397BFA]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-display text-xl font-semibold">Enquiry Recorded (Demo Preview)</h3>
        <p className={`mx-auto mt-2 max-w-md text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-[#697586]'}`}>
          Thank you, <span className="font-medium">{form.fullName}</span>. Your sample enquiry for{' '}
          <span className="font-medium">{form.serviceRequired}</span> has passed validation with reference{' '}
          <span className="font-mono tabular-nums font-medium">{submittedRef}</span>.
        </p>
        <p className={`mt-3 text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          This frontend prototype does not transmit messages to a live email server.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className={`mt-6 inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
            isDark
              ? 'border-white/20 text-white hover:bg-white/10'
              : 'border-slate-300 text-[#101827] hover:bg-white'
          }`}
        >
          <RotateCcw className="h-4 w-4" />
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`enq-name-${surface}`} className={labelClass}>
            Full Name
          </label>
          <input
            id={`enq-name-${surface}`}
            type="text"
            autoComplete="name"
            placeholder="Alex Morgan"
            value={form.fullName}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, fullName: e.target.value }));
              if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
            }}
            className={`${inputBase} ${errors.fullName ? errorBorder : normalBorder}`}
          />
          {errors.fullName && (
            <p className={`mt-1.5 flex items-center gap-1.5 text-xs ${isDark ? 'text-red-400' : 'text-red-600'}`}>
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`enq-email-${surface}`} className={labelClass}>
            Business Email
          </label>
          <input
            id={`enq-email-${surface}`}
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            value={form.businessEmail}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, businessEmail: e.target.value }));
              if (errors.businessEmail) setErrors((prev) => ({ ...prev, businessEmail: undefined }));
            }}
            className={`${inputBase} ${errors.businessEmail ? errorBorder : normalBorder}`}
          />
          {errors.businessEmail && (
            <p className={`mt-1.5 flex items-center gap-1.5 text-xs ${isDark ? 'text-red-400' : 'text-red-600'}`}>
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.businessEmail}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`enq-company-${surface}`} className={labelClass}>
            Company
          </label>
          <input
            id={`enq-company-${surface}`}
            type="text"
            autoComplete="organization"
            placeholder="Organization name"
            value={form.company}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, company: e.target.value }));
              if (errors.company) setErrors((prev) => ({ ...prev, company: undefined }));
            }}
            className={`${inputBase} ${errors.company ? errorBorder : normalBorder}`}
          />
          {errors.company && (
            <p className={`mt-1.5 flex items-center gap-1.5 text-xs ${isDark ? 'text-red-400' : 'text-red-600'}`}>
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.company}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`enq-service-${surface}`} className={labelClass}>
            Service Required
          </label>
          <select
            id={`enq-service-${surface}`}
            value={form.serviceRequired}
            onChange={(e) => setForm((prev) => ({ ...prev, serviceRequired: e.target.value }))}
            className={`${inputBase} ${normalBorder}`}
          >
            {SERVICES.map((service) => (
              <option key={service.id} value={service.title} className="text-[#101827]">
                {service.title}
              </option>
            ))}
            <option value="General Enquiry" className="text-[#101827]">
              General Enquiry
            </option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`enq-details-${surface}`} className={labelClass}>
          Project Details
        </label>
        <textarea
          id={`enq-details-${surface}`}
          rows={4}
          placeholder="Tell us about your objectives, timeline, or where you need support."
          value={form.projectDetails}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, projectDetails: e.target.value }));
            if (errors.projectDetails) setErrors((prev) => ({ ...prev, projectDetails: undefined }));
          }}
          className={`${inputBase} resize-none ${errors.projectDetails ? errorBorder : normalBorder}`}
        />
        {errors.projectDetails && (
          <p className={`mt-1.5 flex items-center gap-1.5 text-xs ${isDark ? 'text-red-400' : 'text-red-600'}`}>
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span>{errors.projectDetails}</span>
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          Demo workflow only — no email is sent.
        </p>
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#08142E] px-7 py-3 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#1D6FF2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FF2] sm:w-auto"
        >
          <span>Send Enquiry</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
