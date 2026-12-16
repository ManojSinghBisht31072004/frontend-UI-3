import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { ContactFormData, ContactFormErrors } from '@/types';
import { validateContactField, validateContactForm } from '@/utils/validation';
import { Button } from './Button';

const PROJECT_TYPES = [
  'Web Application Development',
  'Mobile App Development',
  'SaaS Development',
  'UI/UX Design',
  'API & System Integrations',
  'Cloud & Backend Development',
];

const BUDGET_RANGES = [
  'Under $15,000',
  '$15,000 – $35,000',
  '$35,000 – $75,000',
  '$75,000+',
  'Not sure yet',
];

interface ContactFormProps {
  initialProjectType?: string;
}

export function ContactForm({ initialProjectType = '' }: ContactFormProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    company: '',
    projectType: PROJECT_TYPES.includes(initialProjectType) ? initialProjectType : '',
    budgetRange: '',
    description: '',
  });

  const [touched, setTouched] = useState<Partial<Record<keyof ContactFormData, boolean>>>({});
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitErrorMessage, setSubmitErrorMessage] = useState('');

  useEffect(() => {
    if (initialProjectType && PROJECT_TYPES.includes(initialProjectType)) {
      setFormData((prev) => ({ ...prev, projectType: initialProjectType }));
    }
  }, [initialProjectType]);

  const handleFieldChange = (name: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const fieldError = validateContactField(name, value);
      setErrors((prev) => ({ ...prev, [name]: fieldError }));
    }
  };

  const handleFieldBlur = (name: keyof ContactFormData) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldError = validateContactField(name, formData[name]);
    setErrors((prev) => ({ ...prev, [name]: fieldError }));
  };

  const submitInquiry = async (payload: ContactFormData): Promise<void> => {
    const endpoint = import.meta.env.VITE_CONTACT_API_URL;
    if (endpoint) {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...payload,
          submittedAt: new Date().toISOString(),
        }),
      });
      if (!response.ok) {
        throw new Error('Unable to send your inquiry right now. Please try again.');
      }
      return;
    }

    await new Promise((resolve) => window.setTimeout(resolve, 700));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitStatus('idle');
    setSubmitErrorMessage('');

    setTouched({
      fullName: true,
      email: true,
      company: true,
      projectType: true,
      budgetRange: true,
      description: true,
    });

    const validationErrors = validateContactForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      const firstErrorField = Object.keys(validationErrors)[0];
      const element = document.getElementById(`contact-${firstErrorField}`);
      element?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      await submitInquiry(formData);
      setSubmitStatus('success');
      setFormData({
        fullName: '',
        email: '',
        company: '',
        projectType: '',
        budgetRange: '',
        description: '',
      });
      setTouched({});
      setErrors({});
    } catch (err) {
      setSubmitStatus('error');
      setSubmitErrorMessage(
        err instanceof Error
          ? err.message
          : 'Something went wrong while submitting your request.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBaseClass =
    'mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-[14.5px] text-[#101B38] placeholder:text-[#536078]/60 transition-colors duration-150 focus:outline-none focus:ring-2';

  const getBorderClass = (field: keyof ContactFormData) =>
    errors[field]
      ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
      : 'border-[#DCE2EC] focus:border-[#1557E8] focus:ring-[#1557E8]/15';

  if (submitStatus === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl border border-[#DCE2EC] bg-white p-8 text-center sm:p-10"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#159568]/12 text-[#159568]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-[21px] font-bold text-[#101B38]">
          Project Inquiry Received
        </h3>
        <p className="mx-auto mt-2.5 max-w-md text-[15px] leading-relaxed text-[#536078]">
          Thank you for contacting Soleek Lab. We have recorded your project
          details and will follow up to schedule an initial discussion.
        </p>
        <div className="mt-6">
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={() => setSubmitStatus('idle')}
          >
            Send Another Inquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-[#DCE2EC] bg-white p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-fullName"
            className="block text-[13.5px] font-semibold text-[#101B38]"
          >
            Name <span className="text-[#1557E8]">*</span>
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            placeholder="Your name"
            value={formData.fullName}
            onChange={(e) => handleFieldChange('fullName', e.target.value)}
            onBlur={() => handleFieldBlur('fullName')}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'error-fullName' : undefined}
            className={`${inputBaseClass} ${getBorderClass('fullName')}`}
          />
          {errors.fullName && (
            <p id="error-fullName" className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-[13.5px] font-semibold text-[#101B38]"
          >
            Work email <span className="text-[#1557E8]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="name@company.com"
            value={formData.email}
            onChange={(e) => handleFieldChange('email', e.target.value)}
            onBlur={() => handleFieldBlur('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'error-email' : undefined}
            className={`${inputBaseClass} ${getBorderClass('email')}`}
          />
          {errors.email && (
            <p id="error-email" className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-company"
            className="block text-[13.5px] font-semibold text-[#101B38]"
          >
            Company <span className="text-[#1557E8]">*</span>
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            required
            placeholder="Company name"
            value={formData.company}
            onChange={(e) => handleFieldChange('company', e.target.value)}
            onBlur={() => handleFieldBlur('company')}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? 'error-company' : undefined}
            className={`${inputBaseClass} ${getBorderClass('company')}`}
          />
          {errors.company && (
            <p id="error-company" className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.company}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-projectType"
            className="block text-[13.5px] font-semibold text-[#101B38]"
          >
            Project type <span className="text-[#1557E8]">*</span>
          </label>
          <select
            id="contact-projectType"
            name="projectType"
            required
            value={formData.projectType}
            onChange={(e) => handleFieldChange('projectType', e.target.value)}
            onBlur={() => handleFieldBlur('projectType')}
            aria-invalid={Boolean(errors.projectType)}
            aria-describedby={errors.projectType ? 'error-projectType' : undefined}
            className={`${inputBaseClass} ${getBorderClass('projectType')}`}
          >
            <option value="">Select project type</option>
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.projectType && (
            <p id="error-projectType" className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.projectType}</span>
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="contact-budgetRange"
            className="block text-[13.5px] font-semibold text-[#101B38]"
          >
            Budget <span className="text-[#1557E8]">*</span>
          </label>
          <select
            id="contact-budgetRange"
            name="budgetRange"
            required
            value={formData.budgetRange}
            onChange={(e) => handleFieldChange('budgetRange', e.target.value)}
            onBlur={() => handleFieldBlur('budgetRange')}
            aria-invalid={Boolean(errors.budgetRange)}
            aria-describedby={errors.budgetRange ? 'error-budgetRange' : undefined}
            className={`${inputBaseClass} ${getBorderClass('budgetRange')}`}
          >
            <option value="">Select estimated budget</option>
            {BUDGET_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
          {errors.budgetRange && (
            <p id="error-budgetRange" className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.budgetRange}</span>
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="contact-description"
            className="block text-[13.5px] font-semibold text-[#101B38]"
          >
            Project details <span className="text-[#1557E8]">*</span>
          </label>
          <textarea
            id="contact-description"
            name="description"
            rows={4}
            required
            placeholder="Tell us about what you are planning, key goals, and timeline..."
            value={formData.description}
            onChange={(e) => handleFieldChange('description', e.target.value)}
            onBlur={() => handleFieldBlur('description')}
            aria-invalid={Boolean(errors.description)}
            aria-describedby={errors.description ? 'error-description' : undefined}
            className={`${inputBaseClass} resize-y ${getBorderClass('description')}`}
          />
          {errors.description && (
            <p id="error-description" className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.description}</span>
            </p>
          )}
        </div>
      </div>

      {submitStatus === 'error' && (
        <div
          role="alert"
          className="mt-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13.5px] text-red-700"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{submitErrorMessage}</span>
        </div>
      )}

      <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-[12.5px] text-[#536078]">
          Fields marked <span className="text-[#1557E8]">*</span> are required.
        </p>
        <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending Inquiry...</span>
            </>
          ) : (
            <span>Send Project Inquiry</span>
          )}
        </Button>
      </div>
    </form>
  );
}
