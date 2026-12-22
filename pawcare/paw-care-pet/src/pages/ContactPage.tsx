import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { usePawcareStore } from '@/hooks/usePawcareStore';
import { isValidEmail } from '@/utils/format';
import { SectionHeading } from '@/components/SectionHeading';

export function ContactPage() {
  const { siteContent, addContactMessage } = usePawcareStore();
  const { contact } = siteContent;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    addContactMessage({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      message: message.trim(),
    });
    setSent(true);
  };

  return (
    <section className="bg-ivory py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact & Location"
          title="We Would Love to Hear From You."
          subtitle="Reach out with general questions or use our online request form to schedule a visit for your pet."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Contact Details + Map Placeholder */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-[1.5rem] border border-line bg-white p-7 space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sage-deep" />
                <div>
                  <h2 className="font-display text-sm font-semibold text-forest">
                    Clinic Address
                  </h2>
                  <p className="mt-0.5 text-sm text-muted">
                    {contact.addressLine1}
                    <br />
                    {contact.addressLine2}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-sage-deep" />
                <div>
                  <h2 className="font-display text-sm font-semibold text-forest">Phone</h2>
                  <p className="mt-0.5 text-sm text-muted tabular-nums">{contact.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-sage-deep" />
                <div>
                  <h2 className="font-display text-sm font-semibold text-forest">Email</h2>
                  <p className="mt-0.5 text-sm text-muted">{contact.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-sage-deep" />
                <div>
                  <h2 className="font-display text-sm font-semibold text-forest">
                    Opening Hours
                  </h2>
                  <ul className="mt-0.5 space-y-0.5 text-sm text-muted tabular-nums">
                    <li>{contact.hoursWeekday}</li>
                    <li>{contact.hoursSaturday}</li>
                    <li>{contact.hoursSunday}</li>
                  </ul>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/book"
                  className="inline-flex w-full items-center justify-center rounded-xl bg-forest px-5 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-forest-hover"
                >
                  Book an Appointment
                </Link>
              </div>
            </div>

            <div className="overflow-hidden rounded-[1.5rem] border border-line bg-white">
              <img
                src={contact.mapImage}
                alt="Placeholder map showing the Pawcare clinic location"
                className="aspect-[16/10] w-full object-cover"
              />
              <p className="px-5 py-3 text-xs text-muted">
                Illustrative map placeholder — replace with an embedded clinic map before launch.
              </p>
            </div>
          </div>

          {/* Contact Message Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[1.5rem] border border-line bg-white p-7 sm:p-9">
              {sent ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-soft text-forest">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-semibold text-forest">
                    Message Sent (Demo)
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-sm text-muted">
                    Your note has been saved to the Admin Demo inbox inside your browser.
                    No real email was dispatched.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setName('');
                      setEmail('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="mt-6 rounded-xl border border-line px-5 py-2.5 text-sm font-semibold text-forest hover:bg-sage-soft"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-forest">
                      Send Us a Message
                    </h2>
                    <p className="mt-1 text-sm text-muted">
                      Have a quick question before visiting? We’ll note it right away.
                    </p>
                  </div>

                  {error && (
                    <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
                      {error}
                    </p>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-name" className="mb-1.5 block text-xs font-medium text-charcoal">
                        Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="w-full rounded-xl border border-line bg-ivory/60 px-3.5 py-2.5 text-sm focus:bg-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-email" className="mb-1.5 block text-xs font-medium text-charcoal">
                        Email Address <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-line bg-ivory/60 px-3.5 py-2.5 text-sm focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-phone" className="mb-1.5 block text-xs font-medium text-charcoal">
                      Phone Number (Optional)
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(555) 123-4567"
                      className="w-full rounded-xl border border-line bg-ivory/60 px-3.5 py-2.5 text-sm focus:bg-white"
                    />
                  </div>

                  <div>
                    <label htmlFor="c-message" className="mb-1.5 block text-xs font-medium text-charcoal">
                      Message <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="c-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can we help you and your pet?"
                      className="w-full rounded-xl border border-line bg-ivory/60 px-3.5 py-2.5 text-sm focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center rounded-xl bg-forest px-6 py-3.5 text-sm font-semibold text-ivory transition-colors hover:bg-forest-hover"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
