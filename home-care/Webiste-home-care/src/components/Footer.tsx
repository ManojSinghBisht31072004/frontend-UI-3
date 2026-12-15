import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { siteConfig } from '@/config';
import { careServices } from '@/data/services';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-forest-900 text-ivory-100">
      <div className="container-page relative z-10 pt-16 pb-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" aria-label="GraceWell Home Care home">
              <Logo variant="light" />
            </Link>
            <p className="text-sm leading-relaxed text-ivory-200/85 max-w-sm">
              Compassionate, personalized in-home care helping seniors and families in Tulsa,
              Oklahoma live with comfort, dignity, and peace of mind.
            </p>
            <p className="text-xs font-medium tracking-wide text-gold-300">
              {siteConfig.tagline}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-serif text-base font-semibold text-gold-300">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-ivory-200/90">
              <li>
                <Link to="/" className="hover:text-ivory-50 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-ivory-50 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-ivory-50 transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/why-gracewell" className="hover:text-ivory-50 transition-colors">
                  Why GraceWell
                </Link>
              </li>
              <li>
                <Link to="/request-assessment" className="hover:text-ivory-50 transition-colors">
                  Request Assessment
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-ivory-50 transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-serif text-base font-semibold text-gold-300">Our Services</h3>
            <ul className="space-y-2.5 text-sm text-ivory-200/90">
              {careServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-ivory-50 transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Service Area Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-base font-semibold text-gold-300">
              Tulsa Service Area
            </h3>
            <ul className="space-y-3 text-sm text-ivory-200/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-gold-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-medium text-ivory-50">
                    Serving {siteConfig.serviceArea}
                  </p>
                  <p className="text-xs text-ivory-200/70 mt-0.5">
                    {siteConfig.contact.address}
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-gold-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  {siteConfig.contact.hasVerifiedPhone ? (
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="font-medium text-ivory-50 hover:text-gold-300 transition-colors"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  ) : (
                    <div>
                      <span className="font-medium text-ivory-50">
                        {siteConfig.contact.phoneDisplay}
                      </span>
                      <p className="text-xs text-ivory-200/70">
                        {siteConfig.contact.phonePlaceholderNotice}
                      </p>
                    </div>
                  )}
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-gold-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  {siteConfig.contact.hasVerifiedEmail ? (
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="font-medium text-ivory-50 hover:text-gold-300 transition-colors"
                    >
                      {siteConfig.contact.email}
                    </a>
                  ) : (
                    <div>
                      <span className="font-medium text-ivory-50">
                        {siteConfig.contact.email}
                      </span>
                      <p className="text-xs text-ivory-200/70">
                        {siteConfig.contact.emailPlaceholderNotice}
                      </p>
                    </div>
                  )}
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Subtle Gold Tulsa Skyline Accent */}
      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8 flex justify-end pointer-events-none">
        <img
          src="/images/tulsa-skyline-banner.svg"
          alt="Tulsa, Oklahoma skyline line illustration"
          className="h-24 sm:h-28 w-auto opacity-85"
        />
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-forest-700/80 bg-forest-950/60 text-ivory-200 pb-20 lg:pb-0">
        <div className="container-page flex flex-col sm:flex-row items-center justify-between gap-3 py-5 text-xs">
          <p>
            &copy; {currentYear} {siteConfig.brandName}. Serving Tulsa, Oklahoma and surrounding
            communities.
          </p>
          <div className="flex items-center gap-5">
            <Link
              to="/privacy-policy"
              className="hover:text-ivory-50 transition-colors underline-offset-4 hover:underline"
            >
              Privacy Policy
            </Link>
            <Link
              to="/contact"
              className="hover:text-ivory-50 transition-colors underline-offset-4 hover:underline"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
