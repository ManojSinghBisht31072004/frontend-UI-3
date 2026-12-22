import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND_CONFIG } from '@/config';
import { usePawcareStore } from '@/hooks/usePawcareStore';
import { PawcareLogo } from '@/components/PawcareLogo';

export function Footer() {
  const { siteContent } = usePawcareStore();
  const { contact } = siteContent;

  return (
    <footer className="bg-forest text-ivory">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-4">
            <PawcareLogo inverted />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/75">
              {BRAND_CONFIG.tagline}
            </p>
            <p className="mt-5 text-xs leading-relaxed text-ivory/60">
              Interactive frontend prototype — appointments and edits are stored locally
              in your browser for demonstration.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold tracking-wide text-ivory">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/75">
              {BRAND_CONFIG.navLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="transition-colors hover:text-ivory">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/book" className="transition-colors hover:text-ivory">
                  Book an Appointment
                </Link>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1 text-peach transition-colors hover:text-ivory"
                >
                  Admin Demo
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold tracking-wide text-ivory">
              Contact Info
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-ivory/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                <span>
                  {contact.addressLine1}
                  <br />
                  {contact.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-sage" />
                <span className="tabular-nums">{contact.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-sage" />
                <span>{contact.email}</span>
              </li>
            </ul>
          </div>

          {/* Opening Hours & Mini Map */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold tracking-wide text-ivory">
              Opening Hours
            </h3>
            <ul className="mt-4 space-y-1.5 text-sm text-ivory/75 tabular-nums">
              <li>{contact.hoursWeekday}</li>
              <li>{contact.hoursSaturday}</li>
              <li>{contact.hoursSunday}</li>
            </ul>
            <Link
              to="/contact"
              className="mt-4 block overflow-hidden rounded-xl border border-ivory/15 transition-opacity hover:opacity-90"
              aria-label="View clinic location and map"
            >
              <img
                src={contact.mapImage}
                alt="Illustrative map showing Pawcare clinic location"
                className="h-28 w-full object-cover"
              />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-ivory/15 pt-7 text-xs text-ivory/60 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {BRAND_CONFIG.name}. All rights reserved. Sample prototype brand.</p>
          <div className="flex items-center gap-5">
            <Link to="/book" className="transition-colors hover:text-ivory">
              Request Appointment
            </Link>
            <Link to="/admin" className="transition-colors hover:text-ivory">
              Clinic Admin Demo
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
