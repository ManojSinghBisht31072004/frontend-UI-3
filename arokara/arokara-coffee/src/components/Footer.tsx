import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config';
import { BrandMark } from './BrandMark';

export function Footer() {
  return (
    <footer className="bg-forest-deep text-ivory">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand & Introduction */}
          <div className="lg:col-span-5">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-ivory transition-opacity hover:opacity-85"
            >
              <BrandMark className="h-6 w-6 text-ivory" />
              <span className="font-serif text-2xl font-semibold tracking-wider">
                {SITE_CONFIG.brandName}
              </span>
            </Link>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-ivory/80">
              {SITE_CONFIG.tagline} Focused on careful green bean processing,
              clear specifications, and direct dialogue with international
              coffee buyers.
            </p>
            <p className="mt-4 text-xs tracking-wide text-ivory/65">
              {SITE_CONFIG.locationFull} · {SITE_CONFIG.coordinates}
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold tracking-wider text-ivory/65">
              Navigation
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {SITE_CONFIG.navItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-ivory/85 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/contact"
                  className="text-ivory/85 transition-colors hover:text-ivory"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-wider text-ivory/65">
              Trade Enquiries
            </h2>
            <dl className="mt-4 space-y-3 text-sm text-ivory/80">
              <div>
                <dt className="text-xs text-ivory/55">Location</dt>
                <dd className="mt-0.5">{SITE_CONFIG.locationShort}</dd>
              </div>
              <div>
                <dt className="text-xs text-ivory/55">Business Email</dt>
                <dd className="mt-0.5">{SITE_CONFIG.contact.email}</dd>
              </div>
              <div>
                <dt className="text-xs text-ivory/55">Telephone</dt>
                <dd className="mt-0.5">{SITE_CONFIG.contact.phone}</dd>
              </div>
            </dl>
          </div>

          {/* Enquiry CTA */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold tracking-wider text-ivory/65">
              Work With Us
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ivory/80">
              Discuss green coffee sourcing, processing details, or upcoming
              export enquiries.
            </p>
            <Link
              to="/contact"
              className="mt-5 inline-flex items-center gap-1.5 border border-ivory/40 px-4 py-2.5 text-sm font-medium text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-forest-deep"
            >
              <span>Start an Enquiry</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-ivory/15 pt-8 text-xs text-ivory/60 sm:flex-row sm:items-center">
          <p>
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}. All rights
            reserved.
          </p>
          <p>
            Frontend prototype · Placeholder business specifications are marked
            for editorial review.
          </p>
        </div>
      </div>
    </footer>
  );
}
