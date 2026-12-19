import { useState } from 'react';
import { Check } from 'lucide-react';
import { APP_CONFIG } from '@/config';

interface ContactFormProps {
  tone?: 'dark' | 'light';
}

interface FormValues {
  fullName: string;
  email: string;
  company: string;
  projectType: string;
  message: string;
}

const INITIAL_VALUES: FormValues = {
  fullName: '',
  email: '',
  company: '',
  projectType: 'Film & Television',
  message: '',
};

const PROJECT_TYPES = [
  'Film & Television',
  'Commercial',
  'Documentary',
  'Music & Entertainment',
  'Branded Content',
  'Creative Campaigns',
  'General Collaboration',
];

export function ContactForm({ tone = 'dark' }: ContactFormProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const isDark = tone === 'dark';
  const labelClass = `block text-[11px] font-medium tracking-[0.2em] uppercase ${
    isDark ? 'text-muted' : 'text-obsidian/65'
  }`;
  const inputClass = `mt-2 w-full bg-transparent border-b py-3 text-sm sm:text-base transition-colors focus:outline-none ${
    isDark
      ? 'border-ivory/25 text-ivory placeholder:text-ivory/35 focus:border-bronze'
      : 'border-obsidian/25 text-obsidian placeholder:text-obsidian/35 focus:border-bronze'
  }`;

  const validate = (next: FormValues) => {
    const nextErrors: Partial<Record<keyof FormValues, string>> = {};
    if (!next.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!next.email.trim()) {
      nextErrors.email = 'Please enter an email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!next.message.trim() || next.message.trim().length < 15) {
      nextErrors.message = 'Please share a brief note about your project (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        role="status"
        className={`border p-8 md:p-10 space-y-5 ${
          isDark
            ? 'border-bronze/50 bg-charcoal text-ivory'
            : 'border-bronze/50 bg-ivory text-obsidian'
        }`}
      >
        <div className="inline-flex h-10 w-10 items-center justify-center border border-bronze text-bronze">
          <Check className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <h3 className="font-serif text-3xl font-normal">
            Inquiry received.
          </h3>
          <p className={`text-sm leading-relaxed max-w-lg ${isDark ? 'text-ivory/80' : 'text-obsidian/75'}`}>
            Thank you, {values.fullName}. This prototype validates and records your message client-side for preview. In production on WordPress or your live backend, this form routes directly to{' '}
            <span className="font-medium">{APP_CONFIG.contactEmail}</span>.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setValues(INITIAL_VALUES);
            setErrors({});
            setSubmitted(false);
          }}
          className={`inline-flex items-center gap-2 border-b pb-1 text-[11px] font-medium tracking-[0.22em] uppercase transition-colors ${
            isDark
              ? 'border-bronze text-ivory hover:text-bronze'
              : 'border-obsidian text-obsidian hover:text-bronze hover:border-bronze'
          }`}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-7">
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor={`contact-name-${tone}`} className={labelClass}>
            Full Name *
          </label>
          <input
            id={`contact-name-${tone}`}
            type="text"
            value={values.fullName}
            onChange={(e) => setValues((prev) => ({ ...prev, fullName: e.target.value }))}
            placeholder="Your full name"
            className={inputClass}
          />
          {errors.fullName && (
            <p className={`mt-2 text-xs ${isDark ? 'text-amber-300' : 'text-red-700'}`} role="alert">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`contact-email-${tone}`} className={labelClass}>
            Email Address *
          </label>
          <input
            id={`contact-email-${tone}`}
            type="email"
            value={values.email}
            onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
            placeholder="name@company.com"
            className={inputClass}
          />
          {errors.email && (
            <p className={`mt-2 text-xs ${isDark ? 'text-amber-300' : 'text-red-700'}`} role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor={`contact-company-${tone}`} className={labelClass}>
            Company / Organization
          </label>
          <input
            id={`contact-company-${tone}`}
            type="text"
            value={values.company}
            onChange={(e) => setValues((prev) => ({ ...prev, company: e.target.value }))}
            placeholder="Optional"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor={`contact-type-${tone}`} className={labelClass}>
            Project Type
          </label>
          <select
            id={`contact-type-${tone}`}
            value={values.projectType}
            onChange={(e) => setValues((prev) => ({ ...prev, projectType: e.target.value }))}
            className={`${inputClass} ${isDark ? 'bg-obsidian' : 'bg-paper'}`}
          >
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type} className={isDark ? 'bg-obsidian text-ivory' : 'bg-paper text-obsidian'}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`contact-message-${tone}`} className={labelClass}>
          Message *
        </label>
        <textarea
          id={`contact-message-${tone}`}
          rows={4}
          value={values.message}
          onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
          placeholder="Tell us about your story, timeline, or production goals."
          className={`${inputClass} resize-y`}
        />
        {errors.message && (
          <p className={`mt-2 text-xs ${isDark ? 'text-amber-300' : 'text-red-700'}`} role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <div className="pt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className={`inline-flex items-center justify-center gap-3 px-8 py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-bronze ${
            isDark
              ? 'bg-ivory text-obsidian hover:bg-bronze hover:text-ivory'
              : 'bg-obsidian text-ivory hover:bg-bronze'
          }`}
        >
          Send Inquiry <span aria-hidden="true">→</span>
        </button>
        <p className={`text-xs ${isDark ? 'text-muted' : 'text-obsidian/55'}`}>
          Client-side demo validation · Ready for WordPress form hookup
        </p>
      </div>
    </form>
  );
}
