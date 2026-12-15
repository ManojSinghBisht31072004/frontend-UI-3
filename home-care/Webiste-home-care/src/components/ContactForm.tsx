import { FormEvent, useState } from 'react';
import { AlertCircle, Check, CheckCircle2, Copy } from 'lucide-react';
import { siteConfig } from '@/config';
import { FormValidationErrors } from '@/types';
import { ContactFormValues, validateContactForm } from '@/utils/validation';

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>({
    fullName: '',
    email: '',
    phone: '',
    topic: 'General Care Question',
    message: '',
    consent: false,
  });

  const [errors, setErrors] = useState<FormValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitMode, setSubmitMode] = useState<'idle' | 'delivered' | 'preview-ready' | 'error'>(
    'idle'
  );
  const [serverError, setServerError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateContactForm(values);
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
          formType: 'contact-inquiry',
          ...values,
        }),
      });

      if (!response.ok) {
        throw new Error('Unable to send your message right now. Please try again.');
      }
      setSubmitMode('delivered');
    } catch (err) {
      setSubmitMode('error');
      setServerError(
        err instanceof Error ? err.message : 'An error occurred while sending your message.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const formattedMessage = [
    `Name: ${values.fullName}`,
    `Email: ${values.email}`,
    values.phone ? `Phone: ${values.phone}` : '',
    `Topic: ${values.topic}`,
    `Message: ${values.message}`,
  ]
    .filter(Boolean)
    .join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  if (submitMode === 'delivered' || submitMode === 'preview-ready') {
    return (
      <div className="rounded-2xl border border-forest-800/20 bg-ivory-50 p-7 sm:p-8 shadow-card">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-sage-100 text-forest-800">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-4 font-serif text-2xl font-semibold text-forest-800">
          {submitMode === 'delivered'
            ? 'Thank You for Reaching Out'
            : 'Inquiry Validated (Integration Pending)'}
        </h3>
        {submitMode === 'delivered' ? (
          <p className="mt-2 text-sm leading-relaxed text-pine-700">
            We have received your message and a member of our Tulsa team will respond promptly.
          </p>
        ) : (
          <div className="mt-3 rounded-xl border border-gold-300 bg-gold-100/70 p-4 text-sm text-pine-900">
            <p className="font-semibold text-forest-900">
              Backend / Email Endpoint Not Connected Yet
            </p>
            <p className="mt-1 leading-relaxed text-pine-700">
              Your inquiry passed validation, and no message was transmitted externally because{' '}
              <code className="rounded bg-ivory-200 px-1.5 py-0.5 text-xs">
                VITE_FORM_ENDPOINT
              </code>{' '}
              is empty. Configure a form backend endpoint in{' '}
              <code className="rounded bg-ivory-200 px-1.5 py-0.5 text-xs">.env</code> to deliver
              submissions automatically.
            </p>
          </div>
        )}

        <div className="mt-5 rounded-xl border border-ivory-300 bg-ivory-100 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-forest-800">Message Summary</span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest-800 hover:text-gold-600"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Message'}</span>
            </button>
          </div>
          <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-pine-700">
            {formattedMessage}
          </pre>
        </div>

        <button
          type="button"
          onClick={() => setSubmitMode('idle')}
          className="mt-6 btn-secondary"
        >
          Send Another Note
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-ivory-300 bg-ivory-50 p-6 sm:p-9 shadow-card space-y-5"
    >
      <div>
        <h2 className="font-serif text-2xl font-semibold text-forest-800">
          Send Us a Message
        </h2>
        <p className="mt-1 text-sm text-pine-600">
          Have a question about care options, availability in Tulsa, or pricing? We are glad to help.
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
          <label htmlFor="contact-fullName" className="block text-sm font-medium text-pine-900">
            Full Name <span className="text-gold-600">*</span>
          </label>
          <input
            id="contact-fullName"
            type="text"
            value={values.fullName}
            onChange={(e) => setValues({ ...values, fullName: e.target.value })}
            aria-invalid={Boolean(errors.fullName)}
            className="mt-1.5 w-full rounded-xl border border-ivory-400 bg-ivory-100/60 px-4 py-2.5 text-sm text-pine-900 focus:border-forest-800 focus:bg-ivory-50 focus:outline-none focus:ring-2 focus:ring-forest-800/20"
            placeholder="Your full name"
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs font-medium text-red-700">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-pine-900">
            Email Address <span className="text-gold-600">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
            className="mt-1.5 w-full rounded-xl border border-ivory-400 bg-ivory-100/60 px-4 py-2.5 text-sm text-pine-900 focus:border-forest-800 focus:bg-ivory-50 focus:outline-none focus:ring-2 focus:ring-forest-800/20"
            placeholder="name@example.com"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs font-medium text-red-700">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-sm font-medium text-pine-900">
            Phone Number (Optional)
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={values.phone}
            onChange={(e) => setValues({ ...values, phone: e.target.value })}
            aria-invalid={Boolean(errors.phone)}
            className="mt-1.5 w-full rounded-xl border border-ivory-400 bg-ivory-100/60 px-4 py-2.5 text-sm text-pine-900 focus:border-forest-800 focus:bg-ivory-50 focus:outline-none focus:ring-2 focus:ring-forest-800/20"
            placeholder="(918) 555-0199"
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs font-medium text-red-700">{errors.phone}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-topic" className="block text-sm font-medium text-pine-900">
            How Can We Help?
          </label>
          <select
            id="contact-topic"
            value={values.topic}
            onChange={(e) => setValues({ ...values, topic: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-ivory-400 bg-ivory-100/60 px-4 py-2.5 text-sm text-pine-900 focus:border-forest-800 focus:bg-ivory-50 focus:outline-none focus:ring-2 focus:ring-forest-800/20"
          >
            <option value="General Care Question">General Care Question</option>
            <option value="Scheduling & Availability">Scheduling & Availability</option>
            <option value="Hospital Discharge Coordination">Hospital Discharge Coordination</option>
            <option value="Caregiver Careers">Caregiver Careers</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-pine-900">
          Your Message <span className="text-gold-600">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={values.message}
          onChange={(e) => setValues({ ...values, message: e.target.value })}
          aria-invalid={Boolean(errors.message)}
          className="mt-1.5 w-full rounded-xl border border-ivory-400 bg-ivory-100/60 px-4 py-3 text-sm text-pine-900 focus:border-forest-800 focus:bg-ivory-50 focus:outline-none focus:ring-2 focus:ring-forest-800/20"
          placeholder="Tell us a bit about your family's questions or timeline..."
        />
        {errors.message && (
          <p className="mt-1.5 text-xs font-medium text-red-700">{errors.message}</p>
        )}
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
            I consent to GraceWell Home Care responding to this message via email or phone.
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
        {submitting ? 'Sending Message...' : 'Send Message'}
      </button>
    </form>
  );
}
