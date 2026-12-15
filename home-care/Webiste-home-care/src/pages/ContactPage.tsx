import { Link } from 'react-router-dom';
import { Calendar, Mail, MapPin, Phone } from 'lucide-react';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { siteConfig } from '@/config';
import { PageHero } from '@/components/PageHero';
import { ContactForm } from '@/components/ContactForm';

export function ContactPage() {
  useDocumentMeta({
    title: 'Contact Us | GraceWell Home Care in Tulsa, OK',
    description:
      'Contact GraceWell Home Care in Tulsa, Oklahoma to ask questions about in-home care, availability, or scheduling a free care consultation.',
    canonicalPath: '/contact',
  });

  return (
    <>
      <PageHero
        kicker="Contact GraceWell"
        title="We Are Here to Listen and Help."
        description="Whether you are planning ahead or navigating an urgent care transition in Tulsa, reach out with any question. There is never pressure or obligation."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      <section className="py-16 sm:py-20 bg-ivory-100">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          {/* Contact Information Sidebar */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-ivory-300 bg-ivory-50 p-7 shadow-card space-y-6">
              <h2 className="font-serif text-2xl font-semibold text-forest-800">
                Tulsa Contact Information
              </h2>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage-100 text-forest-800">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-pine-900">Phone</p>
                    {siteConfig.contact.hasVerifiedPhone ? (
                      <a
                        href={siteConfig.contact.phoneHref}
                        className="mt-0.5 inline-block text-base font-semibold text-forest-800 hover:underline"
                      >
                        {siteConfig.contact.phoneDisplay}
                      </a>
                    ) : (
                      <div className="mt-0.5">
                        <p className="text-base font-medium text-pine-900">
                          {siteConfig.contact.phoneDisplay}
                        </p>
                        <p className="text-xs text-pine-500 mt-0.5">
                          {siteConfig.contact.phonePlaceholderNotice}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage-100 text-forest-800">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-pine-900">Email</p>
                    {siteConfig.contact.hasVerifiedEmail ? (
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="mt-0.5 inline-block text-forest-800 font-medium hover:underline"
                      >
                        {siteConfig.contact.email}
                      </a>
                    ) : (
                      <div className="mt-0.5">
                        <p className="font-medium text-pine-900">{siteConfig.contact.email}</p>
                        <p className="text-xs text-pine-500 mt-0.5">
                          {siteConfig.contact.emailPlaceholderNotice}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage-100 text-forest-800">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-pine-900">Service Area</p>
                    <p className="mt-0.5 text-pine-700">
                      Serving {siteConfig.serviceArea}, including{' '}
                      {siteConfig.surroundingCommunities.join(', ')}.
                    </p>
                    <p className="mt-1 text-xs text-pine-500">{siteConfig.contact.address}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-forest-800 p-7 text-ivory-50 shadow-card">
              <h3 className="font-serif text-xl font-semibold text-ivory-50">
                Ready for a Personalized Care Plan?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ivory-200">
                Our complimentary assessment lets you walk through your loved one’s daily needs,
                preferred schedule, and questions at no cost.
              </p>
              <Link to="/request-assessment" className="mt-5 btn-gold w-full justify-center">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Request a Free Assessment</span>
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
