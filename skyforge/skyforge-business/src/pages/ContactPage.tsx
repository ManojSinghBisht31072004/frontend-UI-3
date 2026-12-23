import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Clock, Headphones, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/src/config';
import { ContactForm } from '@/src/components/ContactForm';
import { SupportRequestForm } from '@/src/components/SupportRequestForm';
import { Reveal } from '@/src/components/MotionPrimitives';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') === 'support' ? 'support' : 'enquiry';
  const defaultService = searchParams.get('service') || '';
  const [tab, setTab] = useState<'enquiry' | 'support'>(initialTab);

  useEffect(() => {
    setTab(searchParams.get('tab') === 'support' ? 'support' : 'enquiry');
  }, [searchParams]);

  return (
    <>
      <section className="hero-luminous-bg relative -mt-[80px] overflow-hidden pb-16 pt-[124px] text-[#08142E] lg:pb-20 lg:pt-[140px]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#1D6FF2]">Contact</p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#08142E] sm:text-5xl">
              Have a Project in Mind? Let&apos;s Talk.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#42526B] sm:text-lg">
              Choose between a general project enquiry or a technical support request. Both forms
              include client-side validation and confirmation previews.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#F7F9FC] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Contact Information Column */}
            <Reveal className="space-y-8 lg:col-span-4">
              <div>
                <h2 className="font-display text-xl font-bold text-[#101827]">
                  Contact Details (Placeholders)
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#697586]">
                  Update these placeholder entries inside <code className="text-xs text-[#101827]">src/config.ts</code> before deployment.
                </p>
              </div>

              <ul className="space-y-5 text-sm text-[#334155]">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#397BFA]" />
                  <div>
                    <p className="font-medium text-[#101827]">Email</p>
                    <p className="text-[#697586]">{SITE_CONFIG.contact.email}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#397BFA]" />
                  <div>
                    <p className="font-medium text-[#101827]">Phone</p>
                    <p className="text-[#697586]">{SITE_CONFIG.contact.phone}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#397BFA]" />
                  <div>
                    <p className="font-medium text-[#101827]">Location</p>
                    <p className="text-[#697586]">{SITE_CONFIG.contact.location}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#397BFA]" />
                  <div>
                    <p className="font-medium text-[#101827]">Hours</p>
                    <p className="text-[#697586]">{SITE_CONFIG.contact.hours}</p>
                  </div>
                </li>
              </ul>

              <div className="border-t border-slate-200 pt-6">
                <div className="flex items-center gap-2 text-[#101827]">
                  <Headphones className="h-4 w-4 text-[#397BFA]" />
                  <h3 className="font-display text-base font-semibold">
                    Technical Department Requests
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#697586]">
                  Use the Technical Support tab for issue triage, access questions, or ongoing
                  project maintenance requests.
                </p>
              </div>
            </Reveal>

            {/* Right Tabbed Form Card */}
            <Reveal delay={0.08} className="lg:col-span-8">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
                <div
                  role="tablist"
                  aria-label="Choose form type"
                  className="mb-7 grid grid-cols-2 gap-1 rounded-full bg-[#EEF4FF] p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tab === 'enquiry'}
                    onClick={() => setTab('enquiry')}
                    className={`rounded-full px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors ${
                      tab === 'enquiry'
                        ? 'bg-[#08142E] text-white shadow-sm'
                        : 'text-[#42526B] hover:text-[#08142E]'
                    }`}
                  >
                    Project Enquiry
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tab === 'support'}
                    onClick={() => setTab('support')}
                    className={`rounded-full px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors ${
                      tab === 'support'
                        ? 'bg-[#08142E] text-white shadow-sm'
                        : 'text-[#42526B] hover:text-[#08142E]'
                    }`}
                  >
                    Technical Support
                  </button>
                </div>

                {tab === 'enquiry' ? (
                  <ContactForm defaultService={defaultService} surface="light" />
                ) : (
                  <SupportRequestForm surface="light" />
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
