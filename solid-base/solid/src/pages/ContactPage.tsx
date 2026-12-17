import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { SITE_CONFIG } from '@/config';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSending(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setSending(false);
    setSent(true);
  };

  return (
    <>
      <PageHeader
        eyebrow="CONTACT US"
        title="Get in Touch With Solid Base Renovation"
        description="Serving homeowners in St. Catharines and across the Niagara Region. Contact details below are editable placeholders until confirmed by the business owner."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      <section className="bg-[#F7F5ED] py-14 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Contact Details Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#192416] text-[#F7F5ED] rounded-sm p-7 sm:p-8 space-y-6">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#C4CCB8]">
                    DIRECT CONTACT
                  </span>
                  <h2 className="font-serif text-[28px] font-semibold text-white mt-1">
                    St. Catharines &amp; Niagara Office
                  </h2>
                </div>

                <ul className="space-y-4 text-[14px] text-[#E4E0D5]">
                  <li className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#94A188] shrink-0 mt-1" />
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-[#94A188]">
                        Phone
                      </span>
                      <span>{SITE_CONFIG.contact.phone}</span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#94A188] shrink-0 mt-1" />
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-[#94A188]">
                        Email
                      </span>
                      <span className="break-all">
                        {SITE_CONFIG.contact.email}
                      </span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#94A188] shrink-0 mt-1" />
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-[#94A188]">
                        Service Area
                      </span>
                      <span>{SITE_CONFIG.contact.addressPlaceholder}</span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#94A188] shrink-0 mt-1" />
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-[#94A188]">
                        Hours
                      </span>
                      <span>{SITE_CONFIG.contact.hoursPlaceholder}</span>
                    </div>
                  </li>
                </ul>

                <div className="pt-4 border-t border-white/10">
                  <p className="text-[12px] text-[#C4CCB8] mb-4">
                    Looking for a detailed scope and budget walkthrough?
                  </p>
                  <Link
                    to="/estimate"
                    className="inline-flex items-center gap-2 bg-[#F7F5ED] hover:bg-white text-[#192416] text-[13px] font-semibold px-5 py-2.5 rounded-sm transition-colors"
                  >
                    <span>Go to Free Estimate Form</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* General Enquiry Form */}
            <div className="lg:col-span-7">
              {sent ? (
                <div className="bg-white border border-[#E4E0D5] rounded-sm p-8 shadow-sm">
                  <div className="flex items-start gap-3 mb-4">
                    <CheckCircle2 className="w-6 h-6 text-[#26351C] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-serif text-[26px] font-semibold text-[#292A24]">
                        Message Validated (Preview Mode)
                      </h3>
                      <p className="text-[14px] text-[#5C5E54] mt-1.5 leading-relaxed">
                        Your message details passed validation. Connect an email
                        or CRM webhook in{' '}
                        <code className="text-[12px] bg-[#F7F5ED] px-1.5 py-0.5 border border-[#E4E0D5]">
                          .env
                        </code>{' '}
                        to route live customer messages.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setName('');
                      setEmail('');
                      setSubject('');
                      setMessage('');
                      setSent(false);
                    }}
                    className="bg-[#26351C] text-white text-[13px] font-medium px-5 py-2.5 rounded-sm cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="bg-white border border-[#E4E0D5] rounded-sm p-7 sm:p-9 shadow-[0_4px_20px_rgba(25,36,22,0.04)] space-y-5"
                >
                  <div className="pb-4 border-b border-[#E4E0D5]">
                    <h2 className="font-serif text-[28px] font-semibold text-[#292A24]">
                      Send a General Message
                    </h2>
                    <p className="text-[14px] text-[#5C5E54] mt-1">
                      Questions about timelines, service coverage, or project
                      feasibility? Write to us below.
                    </p>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="bg-red-50 border border-red-200 text-red-900 px-4 py-3 rounded-sm text-[13px]"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[13px] font-medium text-[#292A24] mb-1.5"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="w-full bg-[#F7F5ED]/60 border border-[#D8D3C4] rounded-sm px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-[#26351C]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[13px] font-medium text-[#292A24] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.ca"
                        className="w-full bg-[#F7F5ED]/60 border border-[#D8D3C4] rounded-sm px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-[#26351C]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-[13px] font-medium text-[#292A24] mb-1.5"
                    >
                      Subject (Optional)
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Kitchen remodel question in St. Catharines"
                      className="w-full bg-[#F7F5ED]/60 border border-[#D8D3C4] rounded-sm px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-[#26351C]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[13px] font-medium text-[#292A24] mb-1.5"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can we help with your upcoming renovation?"
                      className="w-full bg-[#F7F5ED]/60 border border-[#D8D3C4] rounded-sm px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-[#26351C]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex items-center gap-2 bg-[#26351C] hover:bg-[#192416] text-white text-[14px] font-medium px-6 py-3 rounded-sm transition-colors cursor-pointer"
                  >
                    {sending ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Preparing...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
