import { type FormEvent, useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Copy, Info, RotateCcw } from 'lucide-react';
import {
  COMMON_COUNTRIES,
  ENQUIRY_TYPES,
  QUANTITY_OPTIONS,
} from '../data/contactData';
import type { EnquiryFormErrors, EnquiryFormValues } from '../types/site';

interface EnquiryFormProps {
  initialEnquiryType?: string;
}

const INITIAL_VALUES: EnquiryFormValues = {
  fullName: '',
  companyName: '',
  businessEmail: '',
  country: '',
  enquiryType: ENQUIRY_TYPES[0],
  estimatedQuantity: QUANTITY_OPTIONS[5],
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values: EnquiryFormValues): EnquiryFormErrors {
  const errors: EnquiryFormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!values.companyName.trim()) {
    errors.companyName = 'Please enter your company or organization name.';
  }
  if (!values.businessEmail.trim()) {
    errors.businessEmail = 'Please enter your business email address.';
  } else if (!EMAIL_PATTERN.test(values.businessEmail.trim())) {
    errors.businessEmail = 'Please enter a valid email address.';
  }
  if (!values.country.trim()) {
    errors.country = 'Please select or enter your destination country.';
  }
  if (!values.enquiryType.trim()) {
    errors.enquiryType = 'Please choose an enquiry type.';
  }
  if (!values.message.trim()) {
    errors.message = 'Please include a short message about your requirements.';
  } else if (values.message.trim().length < 20) {
    errors.message =
      'Please provide at least 20 characters so your enquiry context is clear.';
  }

  return errors;
}

export function EnquiryForm({ initialEnquiryType }: EnquiryFormProps) {
  const [values, setValues] = useState<EnquiryFormValues>(() => ({
    ...INITIAL_VALUES,
    enquiryType:
      initialEnquiryType &&
      ENQUIRY_TYPES.some((t) => t === initialEnquiryType)
        ? initialEnquiryType
        : INITIAL_VALUES.enquiryType,
  }));
  const [errors, setErrors] = useState<EnquiryFormErrors>({});
  const [submittedAt, setSubmittedAt] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (
      initialEnquiryType &&
      ENQUIRY_TYPES.some((t) => t === initialEnquiryType)
    ) {
      setValues((prev) => ({ ...prev, enquiryType: initialEnquiryType }));
    }
  }, [initialEnquiryType]);

  const handleFieldChange = (
    field: keyof EnquiryFormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const formattedTime = new Intl.DateTimeFormat('en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date());

    setErrors({});
    setSubmittedAt(formattedTime);
  };

  const handleCopySummary = async () => {
    const summaryText = [
      'Arokara Coffee — Prototype Enquiry Summary',
      `Recorded: ${submittedAt ?? ''}`,
      `Full Name: ${values.fullName}`,
      `Company: ${values.companyName}`,
      `Business Email: ${values.businessEmail}`,
      `Country: ${values.country}`,
      `Type of Enquiry: ${values.enquiryType}`,
      `Estimated Quantity: ${values.estimatedQuantity}`,
      `Message: ${values.message}`,
      'Note: Frontend prototype only. Not transmitted to a server.',
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedAt(null);
    setCopied(false);
    setErrors({});
    setValues(INITIAL_VALUES);
  };

  const inputBaseClass = (hasError?: string) =>
    `w-full rounded-sm border bg-cream px-4 py-3 text-sm text-ink placeholder:text-ink-soft/75 transition-colors focus:border-forest focus:outline-none ${
      hasError ? 'border-danger bg-danger-bg/40' : 'border-rule hover:border-ink-soft'
    }`;

  if (submittedAt) {
    return (
      <div className="rounded-sm border border-rule bg-cream p-7 sm:p-10">
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-forest"
            aria-hidden="true"
          />
          <div>
            <p className="text-xs font-medium tracking-wider text-forest">
              Prototype Validation Complete
            </p>
            <h3 className="mt-1.5 font-serif text-3xl font-medium text-ink">
              Enquiry Summary Prepared
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Thank you, {values.fullName}. Because this website is a frontend
              prototype, your message has <strong>not</strong> been sent to an
              email server. Below is a clean summary of the details you entered.
            </p>
          </div>
        </div>

        <dl className="mt-8 divide-y divide-stone border-y border-stone text-sm">
          <div className="grid gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
            <dt className="text-ink-soft">Recorded</dt>
            <dd className="font-mono text-xs text-ink tabular-nums sm:col-span-2 sm:text-sm">
              {submittedAt}
            </dd>
          </div>
          <div className="grid gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
            <dt className="text-ink-soft">Company</dt>
            <dd className="text-ink sm:col-span-2">{values.companyName}</dd>
          </div>
          <div className="grid gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
            <dt className="text-ink-soft">Business Email</dt>
            <dd className="text-ink sm:col-span-2">{values.businessEmail}</dd>
          </div>
          <div className="grid gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
            <dt className="text-ink-soft">Country</dt>
            <dd className="text-ink sm:col-span-2">{values.country}</dd>
          </div>
          <div className="grid gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
            <dt className="text-ink-soft">Type of Enquiry</dt>
            <dd className="text-ink sm:col-span-2">{values.enquiryType}</dd>
          </div>
          <div className="grid gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
            <dt className="text-ink-soft">Estimated Quantity</dt>
            <dd className="text-ink sm:col-span-2">{values.estimatedQuantity}</dd>
          </div>
          <div className="grid gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
            <dt className="text-ink-soft">Message</dt>
            <dd className="whitespace-pre-line leading-relaxed text-ink sm:col-span-2">
              {values.message}
            </dd>
          </div>
        </dl>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center gap-2 rounded-sm bg-forest px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-forest-deep"
          >
            <Copy className="h-4 w-4" aria-hidden="true" />
            <span>{copied ? 'Summary Copied' : 'Copy Summary'}</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-sm border border-rule bg-ivory px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-linen"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Submit Another Enquiry</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-sm border border-rule bg-cream p-6 sm:p-9 lg:p-10"
    >
      {/* Honest prototype disclaimer */}
      <div className="mb-8 flex items-start gap-3 rounded-sm border border-rule bg-linen/70 p-4 text-xs leading-relaxed text-ink-muted">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
        <p>
          <strong>Frontend Prototype Notice:</strong> This enquiry form performs
          full client-side validation and generates a summary receipt. It does
          not send messages to a live email server or external database.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {/* Full Name */}
        <div>
          <label
            htmlFor="enquiry-fullName"
            className="mb-2 block text-xs font-semibold tracking-wide text-ink"
          >
            Full Name <span className="text-danger">*</span>
          </label>
          <input
            id="enquiry-fullName"
            type="text"
            autoComplete="name"
            value={values.fullName}
            onChange={(e) => handleFieldChange('fullName', e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'error-fullName' : undefined}
            placeholder="Your full name"
            className={inputBaseClass(errors.fullName)}
          />
          {errors.fullName && (
            <p
              id="error-fullName"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-danger"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        {/* Company Name */}
        <div>
          <label
            htmlFor="enquiry-companyName"
            className="mb-2 block text-xs font-semibold tracking-wide text-ink"
          >
            Company Name <span className="text-danger">*</span>
          </label>
          <input
            id="enquiry-companyName"
            type="text"
            autoComplete="organization"
            value={values.companyName}
            onChange={(e) => handleFieldChange('companyName', e.target.value)}
            aria-invalid={Boolean(errors.companyName)}
            aria-describedby={
              errors.companyName ? 'error-companyName' : undefined
            }
            placeholder="Importer, roaster, or trading company"
            className={inputBaseClass(errors.companyName)}
          />
          {errors.companyName && (
            <p
              id="error-companyName"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-danger"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.companyName}</span>
            </p>
          )}
        </div>

        {/* Business Email */}
        <div>
          <label
            htmlFor="enquiry-businessEmail"
            className="mb-2 block text-xs font-semibold tracking-wide text-ink"
          >
            Business Email <span className="text-danger">*</span>
          </label>
          <input
            id="enquiry-businessEmail"
            type="email"
            autoComplete="email"
            value={values.businessEmail}
            onChange={(e) => handleFieldChange('businessEmail', e.target.value)}
            aria-invalid={Boolean(errors.businessEmail)}
            aria-describedby={
              errors.businessEmail ? 'error-businessEmail' : undefined
            }
            placeholder="name@company.com"
            className={inputBaseClass(errors.businessEmail)}
          />
          {errors.businessEmail && (
            <p
              id="error-businessEmail"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-danger"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.businessEmail}</span>
            </p>
          )}
        </div>

        {/* Country */}
        <div>
          <label
            htmlFor="enquiry-country"
            className="mb-2 block text-xs font-semibold tracking-wide text-ink"
          >
            Country <span className="text-danger">*</span>
          </label>
          <select
            id="enquiry-country"
            value={values.country}
            onChange={(e) => handleFieldChange('country', e.target.value)}
            aria-invalid={Boolean(errors.country)}
            aria-describedby={errors.country ? 'error-country' : undefined}
            className={inputBaseClass(errors.country)}
          >
            <option value="">Select destination country</option>
            {COMMON_COUNTRIES.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
          {errors.country && (
            <p
              id="error-country"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-danger"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.country}</span>
            </p>
          )}
        </div>

        {/* Type of Enquiry */}
        <div>
          <label
            htmlFor="enquiry-type"
            className="mb-2 block text-xs font-semibold tracking-wide text-ink"
          >
            Type of Enquiry <span className="text-danger">*</span>
          </label>
          <select
            id="enquiry-type"
            value={values.enquiryType}
            onChange={(e) => handleFieldChange('enquiryType', e.target.value)}
            aria-invalid={Boolean(errors.enquiryType)}
            className={inputBaseClass(errors.enquiryType)}
          >
            {ENQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Estimated Quantity */}
        <div>
          <label
            htmlFor="enquiry-quantity"
            className="mb-2 block text-xs font-semibold tracking-wide text-ink"
          >
            Estimated Quantity Required
          </label>
          <select
            id="enquiry-quantity"
            value={values.estimatedQuantity}
            onChange={(e) =>
              handleFieldChange('estimatedQuantity', e.target.value)
            }
            className={inputBaseClass()}
          >
            {QUANTITY_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Message */}
      <div className="mt-6">
        <label
          htmlFor="enquiry-message"
          className="mb-2 block text-xs font-semibold tracking-wide text-ink"
        >
          Message <span className="text-danger">*</span>
        </label>
        <textarea
          id="enquiry-message"
          rows={5}
          value={values.message}
          onChange={(e) => handleFieldChange('message', e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'error-message' : undefined}
          placeholder="Outline preferred processing style, target grades, shipping timing, or questions for the team."
          className={inputBaseClass(errors.message)}
        />
        {errors.message && (
          <p
            id="error-message"
            className="mt-1.5 flex items-center gap-1.5 text-xs text-danger"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      <div className="mt-8 flex flex-col justify-between gap-4 border-t border-stone pt-6 sm:flex-row sm:items-center">
        <p className="text-xs text-ink-soft">
          Required fields are marked with <span className="text-danger">*</span>
        </p>
        <button
          type="submit"
          className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-sm bg-forest px-8 py-3.5 text-sm font-medium text-ivory transition-colors duration-150 hover:bg-forest-deep"
        >
          Submit Enquiry
        </button>
      </div>
    </form>
  );
}
