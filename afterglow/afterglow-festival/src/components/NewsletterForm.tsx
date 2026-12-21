import { FormEvent, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

interface NewsletterFormProps {
  heading?: string;
  description?: string;
  buttonLabel?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NewsletterForm({
  heading = "Don't Miss a Beat",
  description = 'Sign up for secret sets, timetable changes, and second-release ticket drops.',
  buttonLabel = 'Notify Me',
}: NewsletterFormProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setError('Please enter your email address.');
      return;
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
      setError('Please enter a valid email address (for example, alex@example.com).');
      return;
    }
    setError('');
    setSubmittedEmail(trimmed);
    setEmail('');
  };

  if (submittedEmail) {
    return (
      <div className="rounded-2xl border border-[#C8FF00]/35 bg-[#171A20] p-6 sm:p-8">
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#C8FF00]" />
            <div>
              <h3 className="font-display text-2xl font-bold text-[#F4F5F7]">You are on the list</h3>
              <p className="mt-1 text-sm text-[#C7CCD6]">
                Demo confirmation for <span className="font-medium text-[#F4F5F7]">{submittedEmail}</span>. No real emails are sent from this prototype.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSubmittedEmail(null)}
            className="min-h-[40px] text-sm font-semibold text-[#C8FF00] hover:underline whitespace-nowrap shrink-0"
          >
            Add another email
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/8 bg-[#14171D] p-6 sm:p-8">
      <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F4F5F7]">
        {heading}
      </h2>
      <p className="mt-2 max-w-xl text-sm sm:text-base text-[#9EA4B0]">{description}</p>

      <form onSubmit={handleSubmit} noValidate className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-start">
        <div className="flex-1">
          <label htmlFor="waitlist-email" className="sr-only">
            Email address
          </label>
          <input
            id="waitlist-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError('');
            }}
            placeholder="Enter your email address"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'waitlist-error' : undefined}
            className="h-12 w-full rounded-xl border border-white/14 bg-[#0B0C0E] px-4 text-sm text-[#F4F5F7] placeholder:text-[#737A87] focus:border-[#C8FF00] focus:outline-none"
          />
          {error && (
            <p id="waitlist-error" role="alert" className="mt-2 text-xs font-medium text-[#FF6B2C]">
              {error}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="h-12 shrink-0 rounded-xl bg-[#C8FF00] px-7 text-sm font-bold text-[#0B0C0E] hover:bg-[#D6FF3D] transition-colors whitespace-nowrap"
        >
          {buttonLabel}
        </button>
      </form>
    </div>
  );
}
