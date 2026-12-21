import { FormEvent, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronDown, Mail, MapPin, Phone } from 'lucide-react';
import { VenueMap } from '@/src/components/VenueMap';
import { FESTIVAL_CONFIG } from '@/src/config';
import { FAQ_ITEMS, TRAVEL_OPTIONS } from '@/src/data/info';
import { STAGES } from '@/src/data/stages';

type InfoTabId = 'about' | 'stages' | 'venue' | 'travel' | 'faqs' | 'contact';

const INFO_TABS: { id: InfoTabId; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'stages', label: 'Stages' },
  { id: 'venue', label: 'Venue & Map' },
  { id: 'travel', label: 'Travel' },
  { id: 'faqs', label: 'FAQs' },
  { id: 'contact', label: 'Contact' },
];

export function InfoPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramTab = searchParams.get('tab') as InfoTabId | null;
  const resolvedTab: InfoTabId = INFO_TABS.some((t) => t.id === paramTab) ? (paramTab as InfoTabId) : 'about';

  const [activeTab, setActiveTab] = useState<InfoTabId>(resolvedTab);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState('');
  const [contactSent, setContactSent] = useState(false);

  useEffect(() => {
    setActiveTab(resolvedTab);
  }, [resolvedTab]);

  const switchTab = (tab: InfoTabId) => {
    setActiveTab(tab);
    const next = new URLSearchParams(searchParams);
    next.set('tab', tab);
    setSearchParams(next, { replace: true });
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      setContactError('Please complete your name, email, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      setContactError('Please provide a valid email address.');
      return;
    }
    setContactError('');
    setContactSent(true);
    setContactName('');
    setContactEmail('');
    setContactMessage('');
  };

  return (
    <div className="min-h-screen bg-[#0B0C0E] pb-16">
      {/* Header & horizontal tabs */}
      <section className="border-b border-white/8 bg-[#111317] pt-8 sm:pt-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#F4F5F7]">
            Festival Guide
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#9EA4B0]">
            Everything you need to plan your weekend at {FESTIVAL_CONFIG.locationLabel}.
          </p>

          <div
            role="tablist"
            aria-label="Festival information sections"
            className="no-scrollbar mt-6 flex gap-1 overflow-x-auto border-t border-white/8 pt-3"
          >
            {INFO_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => switchTab(tab.id)}
                  className={`min-h-[44px] shrink-0 border-b-2 px-4 text-sm font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'border-[#C8FF00] text-[#C8FF00]'
                      : 'border-transparent text-[#9EA4B0] hover:text-[#F4F5F7]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {activeTab === 'about' && (
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-start">
            <div className="space-y-5">
              <h2 className="font-display text-4xl font-extrabold leading-tight text-[#F4F5F7]">
                Built for Music Fans, Not Queue Lines.
              </h2>
              <p className="text-base leading-relaxed text-[#C7CCD6]">
                AFTERGLOW FESTIVAL is a fictional three-day gathering created to showcase a fast, mobile-first festival web experience. Across four distinct stages at Riverside Fields, the concept blends international electronic headliners, indie bands, late-night modular synth performers, and local street food.
              </p>
              <p className="text-base leading-relaxed text-[#C7CCD6]">
                Every structural piece—Artists, Stages, Festival Days, Performance Schedules, Ticket Products, and FAQs—is organized cleanly so the final site can move straight into WordPress, Elementor Pro, ACF, and WooCommerce without re-architecting content.
              </p>
              <div className="grid gap-4 pt-2 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-[#14171D] p-5">
                  <p className="font-display text-3xl font-extrabold text-[#C8FF00]">18–20 Sep</p>
                  <p className="mt-1 text-xs text-[#9EA4B0]">Three full days (2027 demo)</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#14171D] p-5">
                  <p className="font-display text-3xl font-extrabold text-[#F4F5F7]">4 Stages</p>
                  <p className="mt-1 text-xs text-[#9EA4B0]">Walkable riverfront grounds</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#14171D] p-5">
                  <p className="font-display text-3xl font-extrabold text-[#F4F5F7]">Zero Login</p>
                  <p className="mt-1 text-xs text-[#9EA4B0]">Offline-ready My Night plan</p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/10">
              <img
                src="/images/festival-crowd-editorial.jpg"
                alt="Riverside Fields festival grounds illuminated at sunset"
                className="aspect-[4/3] w-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="bg-[#14171D] p-5">
                <p className="text-xs font-semibold text-[#C8FF00]">Riverside Fields · Sample Valley</p>
                <p className="mt-1 text-sm text-[#C7CCD6]">
                  Gates open 1:00 PM daily. Music runs until 11:45 PM inside the arena canopies.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'stages' && (
          <div className="grid gap-5 md:grid-cols-2">
            {STAGES.map((stage) => (
              <article
                key={stage.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#14171D] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold" style={{ color: stage.accentHex }}>
                      {stage.capacityLabel}
                    </span>
                    <span className="text-[#9EA4B0]">{stage.soundSystem}</span>
                  </div>
                  <h2 className="mt-2 font-display text-4xl font-extrabold text-[#F4F5F7]">
                    {stage.name}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[#D2D6DF]">{stage.vibe}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#9EA4B0]">{stage.description}</p>
                </div>

                <Link
                  to={`/lineup?stage=${stage.id}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#C8FF00] hover:underline"
                >
                  <span>View {stage.shortName} Timetable</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        )}

        {activeTab === 'venue' && <VenueMap />}

        {activeTab === 'travel' && (
          <div className="grid gap-5 sm:grid-cols-2">
            {TRAVEL_OPTIONS.map((option) => (
              <article
                key={option.id}
                className="rounded-2xl border border-white/10 bg-[#14171D] p-6"
              >
                <p className="text-xs font-semibold text-[#C8FF00]">{option.meta}</p>
                <h2 className="mt-1 font-display text-3xl font-extrabold text-[#F4F5F7]">
                  {option.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#C7CCD6]">{option.details}</p>
              </article>
            ))}
          </div>
        )}

        {activeTab === 'faqs' && (
          <div className="max-w-3xl divide-y divide-white/8 rounded-2xl border border-white/10 bg-[#14171D]">
            {FAQ_ITEMS.map((faq) => {
              const open = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaqId(open ? null : faq.id)}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-white/3 transition-colors"
                  >
                    <div>
                      <span className="text-xs font-semibold text-[#C8FF00]">{faq.category}</span>
                      <h3 className="mt-0.5 text-base font-semibold text-[#F4F5F7]">
                        {faq.question}
                      </h3>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#9EA4B0] transition-transform ${
                        open ? 'rotate-180 text-[#C8FF00]' : ''
                      }`}
                    />
                  </button>
                  {open && (
                    <div className="px-5 pb-5 text-sm leading-relaxed text-[#C7CCD6]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-5">
              <h2 className="font-display text-4xl font-extrabold text-[#F4F5F7]">
                Get in Touch
              </h2>
              <p className="text-sm leading-relaxed text-[#C7CCD6]">
                Questions about tickets, accessibility, press passes, or vendor applications? Reach the festival team using the sample details or form below.
              </p>

              <div className="space-y-3 pt-2 text-sm text-[#D2D6DF]">
                <p className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#C8FF00]" />
                  <span>{FESTIVAL_CONFIG.contactEmail}</span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[#C8FF00]" />
                  <span>{FESTIVAL_CONFIG.phoneDisplay}</span>
                </p>
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8FF00]" />
                  <span>100 Meadowbank River Road, Sample Valley SV1 4AF (Placeholder)</span>
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#14171D] p-6">
              {contactSent ? (
                <div className="py-6">
                  <CheckCircle2 className="h-8 w-8 text-[#C8FF00]" />
                  <h3 className="mt-3 font-display text-3xl font-bold text-[#F4F5F7]">
                    Message Received (Demo)
                  </h3>
                  <p className="mt-2 text-sm text-[#C7CCD6]">
                    Thanks for trying the contact form. No real emails are dispatched in this prototype.
                  </p>
                  <button
                    type="button"
                    onClick={() => setContactSent(false)}
                    className="mt-5 min-h-[42px] rounded-full bg-[#C8FF00] px-6 text-sm font-bold text-[#0B0C0E]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-[#C7CCD6]">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Your name"
                      className="h-12 w-full rounded-xl border border-white/14 bg-[#0B0C0E] px-4 text-sm text-[#F4F5F7] placeholder:text-[#737A87] focus:border-[#C8FF00] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-[#C7CCD6]">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="h-12 w-full rounded-xl border border-white/14 bg-[#0B0C0E] px-4 text-sm text-[#F4F5F7] placeholder:text-[#737A87] focus:border-[#C8FF00] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-[#C7CCD6]">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="How can we help?"
                      className="w-full rounded-xl border border-white/14 bg-[#0B0C0E] p-4 text-sm text-[#F4F5F7] placeholder:text-[#737A87] focus:border-[#C8FF00] focus:outline-none"
                    />
                  </div>
                  {contactError && (
                    <p role="alert" className="text-xs font-medium text-[#FF6B2C]">
                      {contactError}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="min-h-[46px] w-full rounded-full bg-[#C8FF00] text-sm font-bold text-[#0B0C0E] hover:bg-[#D6FF3D] transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
