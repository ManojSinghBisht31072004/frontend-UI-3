import { FormEvent, useState } from 'react';
import { CheckCircle2, AlertCircle, Copy, Check } from 'lucide-react';
import { careServices } from '@/data/services';
import { siteConfig } from '@/config';
import { FormValidationErrors } from '@/types';
import { AssessmentFormValues, validateAssessmentForm } from '@/utils/validation';

interface AssessmentFormProps {
  initialService?: string;
}

export function AssessmentForm({ initialService = '' }: AssessmentFormProps) {
  const matchedInitial = careServices.find(
    (s) => s.slug === initialService || s.title === initialService
  );

  const [values, setValues] = useState<AssessmentFormValues>({
    fullName: '',
    email: '',
    phone: '',
    relationship: '',
    careCity: 'Tulsa, OK',
    selectedServices: matchedInitial ? [matchedInitial.title] : [],
    preferredTimeline: 'Within the next 2 weeks',
    notes: '',
    consent: false,
  });

  const [errors, setErrors] = useState<FormValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitMode, setSubmitMode] = useState<'idle' | 'delivered' | 'preview-ready' | 'error'>(
    'idle'
  );
  const [serverError, setServerError] = useState('');
  const [copied, setCopied] = useState(false);

  const toggleService = (title: string) => {
    setValues((prev) => {
      const exists = prev.selectedServices.includes(title);
      const next = exists
        ? prev.selectedServices.filter((item) => item !== title)
        : [...prev.selectedServices, title];
      return { ...prev, selectedServices: next };
    });
    if (errors.selectedServices) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy.selectedServices;
        return copy;
      });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateAssessmentForm(values);
    setErrors(validationErrors);
    setServerError('');

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (!siteConfig.formEndpoint) {
      setSubmitMode('preview-ready');
      return;
    }

    try {
      setSubmitting(true);
      const response = await fetch(siteConfig.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          formType: 'free-care-assessment',
          ...values,
        }),
      });

      if (!response.ok) {
        throw new Error('Unable to submit assessment request at this moment.');
      }
      setSubmitMode('delivered');
    } catch (err) {
      setSubmitMode('error');
      setServerError(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred while submitting your request.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const formattedSummary = [
    `Name: ${values.fullName}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone}`,
    `Relationship: ${values.relationship}`,
    `Community: ${values.careCity}`,
    `Timeline: ${values.preferredTimeline}`,
    `Selected Services: ${values.selectedServices.join(', ')}`,
    values.notes ? `Notes: ${values.notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formattedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  if (submitMode === 'delivered' || submitMode === 'preview-ready') {
    return (
      <div className="rounded-2xl border border-forest-800/20 bg-ivory-50 p-7 sm:p-9 shadow-card">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-sage-100 text-forest-800">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-4 font-serif text-2xl font-semibold text-forest-800">
          {submitMode === 'delivered'
            ? 'Your Assessment Request Has Been Received'
            : 'Assessment Details Validated (Integration Pending)'}
        </h3>
        {submitMode === 'delivered' ? (
          <p className="mt-2 text-sm leading-relaxed text-pine-700">
            Thank you, {values.fullName}. Our Tulsa care leadership team has received your request
            and will reach out shortly to coordinate a comfortable conversation.
          </p>
        ) : (
          <div className="mt-3 rounded-xl border border-gold-300 bg-gold-100/70 p-4 text-sm text-pine-900">
            <p className="font-semibold text-forest-900">
              Backend / Email Endpoint Not Connected Yet
            </p>
            <p className="mt-1 leading-relaxed text-pine-700">
              Your inputs passed validation, and no external submission was sent because{' '}
              <code className="rounded bg-ivory-200 px-1.5 py-0.5 text-xs">
                VITE_FORM_ENDPOINT
              </code>{' '}
              is not configured yet. Connect your form endpoint in{' '}
              <code className="rounded bg-ivory-200 px-1.5 py-0.5 text-xs">.env</code> to deliver
              requests directly to your intake inbox.
            </p>
          </div>
        )}

        <div className="mt-6 rounded-xl border border-ivory-300 bg-ivory-100 p-4">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs font-semibold text-forest-800">
              Request Summary
            </span>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest-800 hover:text-gold-600"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Summary</span>
                </>
              )}
            </button>
          </div>
          <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-pine-700">
            {formattedSummary}
          </pre>
        </div>

        <button
          type="button"
          onClick={() => setSubmitMode('idle')}
          className="mt-6 btn-secondary"
        >
          Edit or Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-ivory-300 bg-ivory-50 p-6 sm:p-9 shadow-card space-y-6"
    >
      <div>
        <h2 className="font-serif text-2xl font-semibold text-forest-800">
          Request Your Free In-Home Assessment
        </h2>
        <p className="mt-1.5 text-sm text-pine-600">
          Share a few details below so we can prepare thoughtfully for our conversation.
        </p>
      </div>

      {submitMode === 'error' && serverError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="h-5 w-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{serverError}</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="assessment-fullName" className="block text-sm font-medium text-pine-900">
            Your Full Name <span className="text-gold-600">*</span>
          </label>
          <input
            id="assessment-fullName"
            type="text"
            value={values.fullName}
            onChange={(e) => setValues({ ...values, fullName: e.target.value })}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'assessment-fullName-error' : undefined}
            className="mt-1.5 w-full rounded-xl border border-ivory-400 bg-ivory-100/60 px-4 py-2.5 text-sm text-pine-900 focus:border-forest-800 focus:bg-ivory-50 focus:outline-none focus:ring-2 focus:ring-forest-800/20"
            placeholder="Jane Smith"
          />
          {errors.fullName && (
            <p id="assessment-fullName-error" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="assessment-phone" className="block text-sm font-medium text-pine-900">
            Phone Number <span className="text-gold-600">*</span>
          </label>
          <input
            id="assessment-phone"
            type="tel"
            value={values.phone}
            onChange={(e) => setValues({ ...values, phone: e.target.value })}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'assessment-phone-error' : undefined}
            className="mt-1.5 w-full rounded-xl border border-ivory-400 bg-ivory-100/60 px-4 py-2.5 text-sm text-pine-900 focus:border-forest-800 focus:bg-ivory-50 focus:outline-none focus:ring-2 focus:ring-forest-800/20"
            placeholder="(918) 555-0199"
          />
          {errors.phone && (
            <p id="assessment-phone-error" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="assessment-email" className="block text-sm font-medium text-pine-900">
            Email Address <span className="text-gold-600">*</span>
          </label>
          <input
            id="assessment-email"
            type="email"
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'assessment-email-error' : undefined}
            className="mt-1.5 w-full rounded-xl border border-ivory-400 bg-ivory-100/60 px-4 py-2.5 text-sm text-pine-900 focus:border-forest-800 focus:bg-ivory-50 focus:outline-none focus:ring-2 focus:ring-forest-800/20"
            placeholder="name@example.com"
          />
          {errors.email && (
            <p id="assessment-email-error" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="assessment-relationship"
            className="block text-sm font-medium text-pine-900"
          >
            Relationship to Loved One <span className="text-gold-600">*</span>
          </label>
          <select
            id="assessment-relationship"
            value={values.relationship}
            onChange={(e) => setValues({ ...values, relationship: e.target.value })}
            aria-invalid={Boolean(errors.relationship)}
            aria-describedby={errors.relationship ? 'assessment-relationship-error' : undefined}
            className="mt-1.5 w-full rounded-xl border border-ivory-400 bg-ivory-100/60 px-4 py-2.5 text-sm text-pine-900 focus:border-forest-800 focus:bg-ivory-50 focus:outline-none focus:ring-2 focus:ring-forest-800/20"
          >
            <option value="">Select relationship...</option>
            <option value="Adult Child">Adult Child</option>
            <option value="Spouse / Partner">Spouse / Partner</option>
            <option value="Self (Arranging Own Care)">Self (Arranging Own Care)</option>
            <option value="Other Family Member">Other Family Member</option>
            <option value="Healthcare / Discharge Planner">Healthcare / Discharge Planner</option>
          </select>
          {errors.relationship && (
            <p
              id="assessment-relationship-error"
              className="mt-1.5 text-xs font-medium text-red-700"
            >
              {errors.relationship}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="assessment-city" className="block text-sm font-medium text-pine-900">
            Oklahoma Community
          </label>
          <select
            id="assessment-city"
            value={values.careCity}
            onChange={(e) => setValues({ ...values, careCity: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-ivory-400 bg-ivory-100/60 px-4 py-2.5 text-sm text-pine-900 focus:border-forest-800 focus:bg-ivory-50 focus:outline-none focus:ring-2 focus:ring-forest-800/20"
          >
            {siteConfig.surroundingCommunities.map((city) => (
              <option key={city} value={`${city}, OK`}>
                {city}, OK
              </option>
            ))}
            <option value="Other Surrounding Community">Other Surrounding Community</option>
          </select>
        </div>

        <div>
          <label htmlFor="assessment-timeline" className="block text-sm font-medium text-pine-900">
            Preferred Start Timeline
          </label>
          <select
            id="assessment-timeline"
            value={values.preferredTimeline}
            onChange={(e) => setValues({ ...values, preferredTimeline: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-ivory-400 bg-ivory-100/60 px-4 py-2.5 text-sm text-pine-900 focus:border-forest-800 focus:bg-ivory-50 focus:outline-none focus:ring-2 focus:ring-forest-800/20"
          >
            <option value="Immediately / Hospital Discharge">Immediately / Hospital Discharge</option>
            <option value="Within the next 2 weeks">Within the next 2 weeks</option>
            <option value="Within 1–2 months">Within 1–2 months</option>
            <option value="Planning ahead / Gathering information">
              Planning ahead / Gathering information
            </option>
          </select>
        </div>
      </div>

      {/* Service Selection */}
      <fieldset>
        <legend className="text-sm font-medium text-pine-900">
          Care Services Needed <span className="text-gold-600">*</span>
        </legend>
        <p className="mt-0.5 text-xs text-pine-600">Select all areas you would like to explore.</p>
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {careServices.map((service) => {
            const checked = values.selectedServices.includes(service.title);
            return (
              <label
                key={service.slug}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition-colors ${
                  checked
                    ? 'border-forest-800 bg-sage-100/75 text-forest-900 font-medium'
                    : 'border-ivory-300 bg-ivory-100/50 text-pine-700 hover:border-forest-800/40'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleService(service.title)}
                  className="h-4 w-4 rounded border-ivory-400 text-forest-800 focus:ring-forest-800"
                />
                <span>{service.shortTitle}</span>
              </label>
            );
          })}
        </div>
        {errors.selectedServices && (
          <p className="mt-1.5 text-xs font-medium text-red-700">{errors.selectedServices}</p>
        )}
      </fieldset>

      <div>
        <label htmlFor="assessment-notes" className="block text-sm font-medium text-pine-900">
          Tell Us About Your Loved One (Optional)
        </label>
        <textarea
          id="assessment-notes"
          rows={4}
          value={values.notes}
          onChange={(e) => setValues({ ...values, notes: e.target.value })}
          className="mt-1.5 w-full rounded-xl border border-ivory-400 bg-ivory-100/60 px-4 py-3 text-sm text-pine-900 focus:border-forest-800 focus:bg-ivory-50 focus:outline-none focus:ring-2 focus:ring-forest-800/20"
          placeholder="Share preferred schedule, daily routines, mobility considerations, or questions for our care team..."
        />
      </div>

      <div>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={values.consent}
            onChange={(e) => setValues({ ...values, consent: e.target.checked })}
            className="mt-1 h-4 w-4 rounded border-ivory-400 text-forest-800 focus:ring-forest-800"
          />
          <span className="text-xs leading-relaxed text-pine-600">
            I confirm that GraceWell Home Care may contact me by phone or email regarding this
            assessment request. Please avoid sharing sensitive medical record numbers in this form.
          </span>
        </label>
        {errors.consent && (
          <p className="mt-1.5 text-xs font-medium text-red-700">{errors.consent}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="btn-primary w-full sm:w-auto disabled:opacity-60"
      >
        {submitting ? 'Submitting Request...' : 'Request Free Assessment'}
      </button>
    </form>
  );
}
