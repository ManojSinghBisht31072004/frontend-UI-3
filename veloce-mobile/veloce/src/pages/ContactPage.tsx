import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Info } from 'lucide-react';
import { SITE_CONFIG } from '@/config';
import { PageHeader } from '@/components/PageHeader';

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export function ContactPage() {
  const [form, setForm] = useState<ContactFormState>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (
      !form.name.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ||
      form.message.trim().length < 8
    ) {
      setError(
        'Please enter your name, a valid email address, and a brief message about your vehicle.',
      );
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <main className="bg-white">
      <PageHeader
        kicker="Contact & Coverage"
        title="Questions About Paint Correction, Fleets, or Custom Care?"
        description="Reach out for multi-vehicle household quotes, matte paint consultations, or ceramic coating prep. For standard packages, you can book online in under two minutes."
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Contact Info & Service Areas */}
            <div className="space-y-9 lg:col-span-5">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#0B1528]">Direct Contact</h2>
                <p className="mt-1 text-xs text-[#64748B]">
                  Editable business details configured in src/config.ts
                </p>
                <dl className="mt-5 space-y-4 text-sm">
                  <div className="border-b border-slate-200 pb-4">
                    <dt className="text-xs font-medium text-[#64748B]">Phone</dt>
                    <dd className="mt-1 font-mono text-base font-semibold text-[#0B1528]">
                      {SITE_CONFIG.phone}
                    </dd>
                  </div>
                  <div className="border-b border-slate-200 pb-4">
                    <dt className="text-xs font-medium text-[#64748B]">Email</dt>
                    <dd className="mt-1 text-base font-medium text-[#0B1528]">
                      {SITE_CONFIG.email}
                    </dd>
                  </div>
                  <div className="border-b border-slate-200 pb-4">
                    <dt className="text-xs font-medium text-[#64748B]">Primary Region</dt>
                    <dd className="mt-1 text-[#334155]">{SITE_CONFIG.cityRegion}</dd>
                  </div>
                </dl>
              </div>

              <div>
                <h3 className="font-display text-lg font-bold text-[#0B1528]">
                  Neighborhoods Served
                </h3>
                <ul className="mt-4 grid gap-2.5 text-sm text-[#334155] sm:grid-cols-2">
                  {SITE_CONFIG.serviceAreas.map((area) => (
                    <li key={area} className="flex items-center gap-2">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#0B68F5]" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-lg font-bold text-[#0B1528]">Operating Hours</h3>
                <dl className="mt-4 space-y-2.5 text-sm">
                  {SITE_CONFIG.hours.map((row) => (
                    <div key={row.day} className="flex items-baseline justify-between gap-4">
                      <dt className="text-[#52627A]">{row.day}</dt>
                      <dd className="font-mono text-xs font-semibold text-[#0B1528] tabular-nums">
                        {row.time}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Quick Inquiry Form */}
            <div className="rounded-3xl border border-slate-200/90 bg-[#F7FAFF] p-7 shadow-sm sm:p-9 lg:col-span-7">
              {submitted ? (
                <div className="space-y-5 py-6">
                  <CheckCircle2 className="h-8 w-8 text-[#0B68F5]" />
                  <h2 className="font-display text-2xl font-bold text-[#0B1528]">
                    Message Validated
                  </h2>
                  <p className="text-sm leading-relaxed text-[#475569]">
                    Thank you, {form.name}. Your inquiry has been validated in the frontend
                    prototype. Ready to lock in a date now?
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      to="/book"
                      className="inline-flex h-11 items-center justify-center rounded-full bg-[#0B68F5] px-6 text-sm font-semibold text-white hover:bg-[#0854CC]"
                    >
                      Continue to Booking
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({ name: '', email: '', phone: '', message: '' });
                      }}
                      className="inline-flex h-11 items-center justify-center rounded-full border border-slate-300 bg-white px-5 text-sm font-semibold text-[#0B1528] hover:border-[#0B68F5] hover:text-[#0B68F5]"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#0B1528]">
                      Send a Quick Message
                    </h2>
                    <p className="mt-1 text-sm text-[#52627A]">
                      Looking to book a package directly?{' '}
                      <Link to="/book" className="font-semibold text-[#0B68F5] hover:text-[#0854CC]">
                        Use our booking form instead →
                      </Link>
                    </p>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
                    >
                      {error}
                    </p>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contactName"
                        className="block text-xs font-semibold text-[#334155]"
                      >
                        Full Name
                      </label>
                      <input
                        id="contactName"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                        placeholder="Jordan Taylor"
                        className="mt-2 h-11 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm text-[#0B1528] placeholder:text-slate-400 focus:border-[#0B68F5] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contactPhone"
                        className="block text-xs font-semibold text-[#334155]"
                      >
                        Phone (Optional)
                      </label>
                      <input
                        id="contactPhone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                        placeholder="(555) 234-5678"
                        className="mt-2 h-11 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm text-[#0B1528] placeholder:text-slate-400 focus:border-[#0B68F5] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contactEmail"
                      className="block text-xs font-semibold text-[#334155]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contactEmail"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      placeholder="jordan@example.com"
                      className="mt-2 h-11 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm text-[#0B1528] placeholder:text-slate-400 focus:border-[#0B68F5] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contactMessage"
                      className="block text-xs font-semibold text-[#334155]"
                    >
                      Tell Us About Your Vehicle
                    </label>
                    <textarea
                      id="contactMessage"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                      placeholder="Vehicle make/model, paint finish, ceramic coating questions, or multi-car scheduling..."
                      className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0B1528] placeholder:text-slate-400 focus:border-[#0B68F5] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-12 items-center justify-center whitespace-nowrap rounded-full bg-[#0B68F5] px-7 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(11,104,245,0.6)] transition-colors hover:bg-[#0854CC]"
                  >
                    Send Inquiry
                  </button>

                  <div className="flex items-start gap-2.5 text-xs text-[#52627A]">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0B68F5]" />
                    <p>
                      Prototype contact form: connect an email service or webhook endpoint before
                      production launch.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
