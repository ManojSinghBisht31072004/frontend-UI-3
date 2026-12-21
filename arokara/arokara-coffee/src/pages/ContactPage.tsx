import { useSearchParams } from 'react-router-dom';
import { Mail, MapPin, Phone, Clock } from 'lucide-react';
import { SITE_CONFIG } from '../config';
import { EnquiryForm } from '../components/EnquiryForm';
import { PngOriginMap } from '../components/PngOriginMap';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get('type') ?? undefined;

  return (
    <div className="bg-ivory">
      {/* Header Band */}
      <section className="border-b border-stone bg-linen py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-xs font-medium tracking-wider text-umber">
            Contact Us · International Buyer Enquiries
          </p>
          <h1 className="mt-4 max-w-2xl font-serif text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl">
            Start a Green Coffee Enquiry.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Reach out regarding green coffee sourcing, sample discussions,
            processing information, or general commercial enquiries from
            Kainantu, Papua New Guinea.
          </p>
        </div>
      </section>

      {/* Main Split: Details + Form */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Contact Placeholders Column */}
            <aside className="space-y-8 lg:col-span-5">
              <div>
                <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
                  Trade Desk Details
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  Replace the placeholder details below inside{' '}
                  <span className="font-mono text-xs text-ink">
                    src/config.ts
                  </span>{' '}
                  before publishing the live website.
                </p>

                <dl className="mt-7 divide-y divide-rule border-y border-rule text-sm">
                  <div className="flex items-start gap-3.5 py-4">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-medium text-ink-soft">
                        Location
                      </dt>
                      <dd className="mt-0.5 leading-relaxed text-ink">
                        {SITE_CONFIG.contact.officeAddress}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5 py-4">
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-medium text-ink-soft">
                        Business Email
                      </dt>
                      <dd className="mt-0.5 text-ink">
                        {SITE_CONFIG.contact.email}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5 py-4">
                    <Phone
                      className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-medium text-ink-soft">
                        Telephone
                      </dt>
                      <dd className="mt-0.5 text-ink">
                        {SITE_CONFIG.contact.phone}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5 py-4">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-medium text-ink-soft">
                        Office Hours
                      </dt>
                      <dd className="mt-0.5 text-ink">
                        {SITE_CONFIG.contact.hours}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <PngOriginMap variant="light" />
            </aside>

            {/* Validated Form Column */}
            <div className="lg:col-span-7">
              <EnquiryForm initialEnquiryType={initialType} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
