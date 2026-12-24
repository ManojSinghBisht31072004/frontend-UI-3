import { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { PublicHeader } from '../components/PublicHeader';
import { PublicFooter } from '../components/PublicFooter';
import { APP_CONFIG } from '../config';
import { isValidEmail } from '../utils/formatters';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Application question');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please include a brief message (at least 10 characters).');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FCF8F4]">
      <PublicHeader />
      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-[#1F1A17]">
                Contact the service desk
              </h1>
              <p className="mt-3 text-base text-[#66584F]">
                Reach out for application assistance, authorized integration inquiries, or privacy
                documentation requests.
              </p>
            </div>

            <div className="space-y-4 border-t border-[#E7DBD1] pt-6 text-sm text-[#5F534A]">
              <p className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#C4683F] shrink-0" aria-hidden="true" />
                <span>{APP_CONFIG.supportEmail}</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#C4683F] shrink-0" aria-hidden="true" />
                <span>+31 20 555 0148 (Mon–Fri, 09:00–17:30 CET)</span>
              </p>
              <p className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-[#C4683F] shrink-0" aria-hidden="true" />
                <span>{APP_CONFIG.officeLocation}</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#E7DBD1] bg-white p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 text-center space-y-3">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#C4683F]" aria-hidden="true" />
                  <h2 className="text-xl font-semibold text-[#1F1A17]">Inquiry received (Demo)</h2>
                  <p className="text-sm text-[#66584F] max-w-md mx-auto">
                    Thank you, {name}. In production, this message routes to our regional desk and
                    sends a copy to {email}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="mt-4 px-4 py-2 text-sm font-semibold text-[#1F1A17] border border-[#DFCABB] rounded-md hover:bg-[#FCF8F4] cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-medium text-[#26201D]">
                        Full name
                      </label>
                      <input
                        id="contact-name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Elena Rostova"
                        className="mt-1.5 w-full rounded-md border border-[#DFCABB] px-3.5 py-2.5 text-sm focus:border-[#C4683F] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-medium text-[#26201D]">
                        Email address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.eu"
                        className="mt-1.5 w-full rounded-md border border-[#DFCABB] px-3.5 py-2.5 text-sm focus:border-[#C4683F] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="block text-sm font-medium text-[#26201D]">
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-[#DFCABB] bg-white px-3.5 py-2.5 text-sm focus:border-[#C4683F] focus:outline-none"
                    >
                      <option>Application question</option>
                      <option>Payment reconciliation</option>
                      <option>Authorized API integration</option>
                      <option>GDPR &amp; privacy inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium text-[#26201D]">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe how we can help..."
                      className="mt-1.5 w-full rounded-md border border-[#DFCABB] px-3.5 py-2.5 text-sm focus:border-[#C4683F] focus:outline-none"
                    />
                  </div>

                  {error && <p className="text-xs font-medium text-[#B42318]">{error}</p>}

                  <button
                    type="submit"
                    className="rounded-md bg-[#C4683F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#A95430] transition-colors cursor-pointer"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
