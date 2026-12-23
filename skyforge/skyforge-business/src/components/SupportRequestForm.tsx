import { useState } from 'react';
import type { FormEvent } from 'react';
import { AlertCircle, CheckCircle2, RotateCcw, Send } from 'lucide-react';
import { SUPPORT_CATEGORIES } from '@/src/data/siteData';
import type { SupportFormState, SupportPriority } from '@/src/types';

interface SupportRequestFormProps {
  surface?: 'dark' | 'light';
}

type FieldErrors = Partial<Record<keyof SupportFormState, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PRIORITIES: SupportPriority[] = ['Low', 'Standard', 'High', 'Urgent'];

export function SupportRequestForm({ surface = 'dark' }: SupportRequestFormProps) {
  const [form, setForm] = useState<SupportFormState>({
    name: '',
    email: '',
    company: '',
    issueCategory: SUPPORT_CATEGORIES[0],
    priority: 'Standard',
    description: '',
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [ticketId, setTicketId] = useState<string | null>(null);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!form.email.trim() || !EMAIL_PATTERN.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.company.trim()) {
      next.company = 'Please enter your company name.';
    }
    if (!form.description.trim() || form.description.trim().length < 15) {
      next.description = 'Please describe the issue (at least 15 characters).';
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
    setTicketId(`SF-SUP-${String(Math.floor(1000 + Math.random() * 9000))}`);
  };

  const handleReset = () => {
    setForm({
      name: '',
      email: '',
      company: '',
      issueCategory: SUPPORT_CATEGORIES[0],
      priority: 'Standard',
      description: '',
    });
    setErrors({});
    setTicketId(null);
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

  if (ticketId) {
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
        <h3 className="mt-4 font-display text-xl font-semibold">
          Support Request Logged (Demo Preview)
        </h3>
        <p className={`mx-auto mt-2 max-w-md text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-[#697586]'}`}>
          Reference <span className="font-mono tabular-nums font-medium">{ticketId}</span> ·{' '}
          <span className="font-medium">{form.priority} Priority</span> ·{' '}
          <span>{form.issueCategory}</span>
        </p>
        <p className={`mt-3 text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          Demonstration workflow only — not connected to a live ticketing system.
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
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`sup-name-${surface}`} className={labelClass}>
            Name
          </label>
          <input
            id={`sup-name-${surface}`}
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={form.name}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, name: e.target.value }));
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            className={`${inputBase} ${errors.name ? errorBorder : normalBorder}`}
          />
          {errors.name && (
            <p className={`mt-1.5 flex items-center gap-1.5 text-xs ${isDark ? 'text-red-400' : 'text-red-600'}`}>
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`sup-email-${surface}`} className={labelClass}>
            Email
          </label>
          <input
            id={`sup-email-${surface}`}
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            value={form.email}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, email: e.target.value }));
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            className={`${inputBase} ${errors.email ? errorBorder : normalBorder}`}
          />
          {errors.email && (
            <p className={`mt-1.5 flex items-center gap-1.5 text-xs ${isDark ? 'text-red-400' : 'text-red-600'}`}>
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`sup-company-${surface}`} className={labelClass}>
            Company
          </label>
          <input
            id={`sup-company-${surface}`}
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
          <label htmlFor={`sup-category-${surface}`} className={labelClass}>
            Issue Category
          </label>
          <select
            id={`sup-category-${surface}`}
            value={form.issueCategory}
            onChange={(e) => setForm((prev) => ({ ...prev, issueCategory: e.target.value }))}
            className={`${inputBase} ${normalBorder}`}
          >
            {SUPPORT_CATEGORIES.map((category) => (
              <option key={category} value={category} className="text-[#101827]">
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <span className={labelClass}>Priority</span>
        <div
          role="radiogroup"
          aria-label="Priority selector"
          className={`mt-1.5 grid grid-cols-4 gap-1 rounded-lg border p-1 ${
            isDark ? 'border-white/15 bg-[#101827]' : 'border-slate-300 bg-slate-100'
          }`}
        >
          {PRIORITIES.map((priority) => {
            const active = form.priority === priority;
            return (
              <button
                key={priority}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setForm((prev) => ({ ...prev, priority }))}
                className={`rounded-md px-2 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-[#397BFA] text-white shadow-sm'
                    : isDark
                    ? 'text-slate-300 hover:bg-white/5 hover:text-white'
                    : 'text-[#475569] hover:bg-white hover:text-[#101827]'
                }`}
              >
                {priority}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label htmlFor={`sup-desc-${surface}`} className={labelClass}>
          Description
        </label>
        <textarea
          id={`sup-desc-${surface}`}
          rows={3}
          placeholder="Outline what happened, steps to reproduce, or the technical assistance required."
          value={form.description}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, description: e.target.value }));
            if (errors.description) setErrors((prev) => ({ ...prev, description: undefined }));
          }}
          className={`${inputBase} resize-none ${errors.description ? errorBorder : normalBorder}`}
        />
        {errors.description && (
          <p className={`mt-1.5 flex items-center gap-1.5 text-xs ${isDark ? 'text-red-400' : 'text-red-600'}`}>
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span>{errors.description}</span>
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          Demonstration support workflow only.
        </p>
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#08142E] px-7 py-3 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#1D6FF2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FF2] sm:w-auto"
        >
          <span>Request Technical Support</span>
          <Send className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
