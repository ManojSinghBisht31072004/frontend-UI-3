import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { siteConfig } from '@/src/config/siteConfig';
import { PageHero } from '@/src/components/PageHero';

interface ContactState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

const INITIAL_CONTACT: ContactState = {
  name: '',
  email: '',
  topic: 'Bali 2027 Retreat Inquiry',
  message: '',
};

export function ContactPage() {
  const [form, setForm] = useState<ContactState>(INITIAL_CONTACT);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const next: Partial<Record<keyof ContactState, string>> = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please include a brief message (at least 10 characters).';
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSubmitted(true);
  };

  const inputBase =
    'w-full border-b border-[#CFC6B8] bg-transparent py-3 text-[15px] text-[#1D1C19] placeholder:text-[#8E867A] transition-colors focus:border-[#1D1C19] focus:outline-none';

  return (
    <div className="bg-[#F9F7F3] text-[#1D1C19]">
      <PageHero
        eyebrow="Contact"
        title="Speak With Our Team"
        description="Questions about the November 2027 Bali retreat, traveling with a partner, private group inquiries, or future destinations—send us a note."
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-5">
              <div>
                <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#8C674E]">
                  Direct Email
                </p>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="mt-2 block font-display text-[26px] text-[#1D1C19] transition-opacity hover:opacity-70"
                >
                  {siteConfig.contact.email}
                </a>
              </div>

              <div className="border-t border-[#E2DBD0] pt-8">
                <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#8C674E]">
                  Social
                </p>
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 font-display text-[24px] text-[#1D1C19] transition-opacity hover:opacity-70"
                >
                  {siteConfig.contact.instagramHandle}
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </a>
              </div>

              <div className="border-t border-[#E2DBD0] pt-8">
                <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#8C674E]">
                  Inaugural Destination
                </p>
                <p className="mt-2 font-display text-[24px] text-[#1D1C19]">
                  {siteConfig.inauguralRetreat.venue}
                </p>
                <p className="mt-1 text-[14px] text-[#5B564D]">
                  {siteConfig.inauguralRetreat.location} ·{' '}
                  {siteConfig.inauguralRetreat.dateLabel}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              {submitted ? (
                <div className="border border-[#E2DBD0] bg-[#F2EDE4] p-8 md:p-11">
                  <div className="flex h-10 w-10 items-center justify-center border border-[#4E5A47]/40 text-[#4E5A47]">
                    <Check className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <h2 className="mt-5 font-display text-[30px] text-[#1D1C19]">
                    Message Received in Demo Mode
                  </h2>
                  <p className="mt-3 max-w-md text-[15px] leading-[1.7] text-[#5B564D]">
                    Thank you, {form.name}. Connect this form to your preferred email or
                    CRM provider before launch to receive live submissions.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(INITIAL_CONTACT);
                      setSubmitted(false);
                      setErrors({});
                    }}
                    className="mt-6 text-[12px] font-medium tracking-[0.12em] uppercase text-[#1D1C19] editorial-link"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="border border-[#E2DBD0] bg-[#F2EDE4] p-8 md:p-11 space-y-6"
                >
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#5B564D]"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Your name"
                        className={inputBase}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-[12px] text-[#8C3B2B]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#5B564D]"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="you@example.com"
                        className={inputBase}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-[12px] text-[#8C3B2B]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#5B564D]"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={form.topic}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, topic: e.target.value }))
                      }
                      className={`${inputBase} cursor-pointer`}
                    >
                      <option>Bali 2027 Retreat Inquiry</option>
                      <option>Non-Training Partner Inquiry</option>
                      <option>Group or Academy Collaboration</option>
                      <option>General Question</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#5B564D]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message)
                          setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="How can we help plan your retreat?"
                      className={`${inputBase} resize-none`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-[12px] text-[#8C3B2B]">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] items-center justify-center bg-[#1D1C19] px-8 py-3 text-[12px] font-medium tracking-[0.14em] uppercase text-[#F9F7F3] transition-colors hover:bg-[#4E5A47]"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
