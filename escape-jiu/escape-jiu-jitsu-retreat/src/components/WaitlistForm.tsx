import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';

interface WaitlistFormProps {
  compact?: boolean;
  onSuccess?: (name: string) => void;
}

interface FormState {
  fullName: string;
  email: string;
  country: string;
  interest: string;
  consent: boolean;
}

const INITIAL_STATE: FormState = {
  fullName: '',
  email: '',
  country: '',
  interest: 'Bali Retreat — Full Training & Stay',
  consent: false,
};

export function WaitlistForm({ compact = false, onSuccess }: WaitlistFormProps) {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!compact && !form.country.trim()) {
      next.country = 'Please indicate your country of residence.';
    }
    if (!form.consent) {
      next.consent = 'Please confirm you would like to receive retreat updates.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    const displayName = form.fullName.trim();
    setSubmittedName(displayName);
    onSuccess?.(displayName);
  };

  if (submittedName) {
    return (
      <div className="rounded-lg border border-[#D8CFC0] bg-[#FBF9F5] p-6 md:p-8">
        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#4E5A47]/40 text-[#4E5A47]">
          <Check className="h-4 w-4" strokeWidth={1.6} />
        </div>
        <h3 className="mt-4 font-display text-[28px] font-medium leading-tight text-[#1D1C19]">
          Thank you, {submittedName}.
        </h3>
        <p className="mt-2.5 text-[14px] leading-[1.65] text-[#5B564D]">
          Your interest in the November 2027 Bali retreat has been noted for this preview
          session.
        </p>
        <p className="mt-4 border-t border-[#E2DBD0] pt-3 text-[12px] leading-[1.55] text-[#7A7368]">
          Demo note: Submissions remain in local browser state only and are not saved to a
          live database.
        </p>
        <button
          type="button"
          onClick={() => {
            setForm(INITIAL_STATE);
            setSubmittedName(null);
            setErrors({});
          }}
          className="mt-5 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1D1C19] editorial-link"
        >
          Submit another inquiry
        </button>
      </div>
    );
  }

  const inputBase =
    'w-full rounded-md border border-[#D8CFC0] bg-[#FBF9F5] px-4 py-3 text-[14px] text-[#1D1C19] placeholder:text-[#8E867A] transition-colors focus:border-[#1D1C19] focus:outline-none';

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? 'space-y-3.5' : 'space-y-4'}>
      <div>
        <label htmlFor="waitlist-name" className="sr-only">
          Full Name
        </label>
        <input
          id="waitlist-name"
          type="text"
          value={form.fullName}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, fullName: e.target.value }));
            if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
          }}
          placeholder="Full Name"
          className={inputBase}
        />
        {errors.fullName && (
          <p className="mt-1 text-[12px] text-[#8C3B2B]">{errors.fullName}</p>
        )}
      </div>

      <div>
        <label htmlFor="waitlist-email" className="sr-only">
          Email Address
        </label>
        <input
          id="waitlist-email"
          type="email"
          value={form.email}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, email: e.target.value }));
            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
          }}
          placeholder="Email Address"
          className={inputBase}
        />
        {errors.email && (
          <p className="mt-1 text-[12px] text-[#8C3B2B]">{errors.email}</p>
        )}
      </div>

      {!compact && (
        <div>
          <label htmlFor="waitlist-country" className="sr-only">
            Country
          </label>
          <input
            id="waitlist-country"
            type="text"
            value={form.country}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, country: e.target.value }));
              if (errors.country) setErrors((prev) => ({ ...prev, country: undefined }));
            }}
            placeholder="Country of Residence"
            className={inputBase}
          />
          {errors.country && (
            <p className="mt-1 text-[12px] text-[#8C3B2B]">{errors.country}</p>
          )}
        </div>
      )}

      <div>
        <label htmlFor="waitlist-interest" className="sr-only">
          Interest / Experience Level
        </label>
        <select
          id="waitlist-interest"
          value={form.interest}
          onChange={(e) => setForm((prev) => ({ ...prev, interest: e.target.value }))}
          className={`${inputBase} cursor-pointer`}
        >
          <option>Bali Retreat — Full Training &amp; Stay</option>
          <option>Attending with a Non-Training Partner</option>
          <option>Solo Traveler / Shared Room Option</option>
          <option>Future International Destinations</option>
        </select>
      </div>

      <div className="pt-1">
        <label className="flex cursor-pointer items-start gap-2.5">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, consent: e.target.checked }));
              if (errors.consent) setErrors((prev) => ({ ...prev, consent: undefined }));
            }}
            className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#1D1C19]"
          />
          <span className="text-[11.5px] leading-[1.5] text-[#6A6358]">
            I agree to receive early retreat announcements. (Local demo only — no data is
            stored externally.)
          </span>
        </label>
        {errors.consent && (
          <p className="mt-1 text-[12px] text-[#8C3B2B]">{errors.consent}</p>
        )}
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="inline-flex min-h-[46px] w-full items-center justify-center rounded-md bg-[#1D1C19] px-6 py-3 text-[11px] font-semibold tracking-[0.15em] uppercase text-[#F9F7F3] transition-colors duration-200 hover:bg-[#3A3832]"
        >
          Join the Waitlist
        </button>
      </div>
    </form>
  );
}
