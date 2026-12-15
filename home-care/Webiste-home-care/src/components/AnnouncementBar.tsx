import { Link } from 'react-router-dom';
import { Phone, MapPin, ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config';

export function AnnouncementBar() {
  return (
    <div className="bg-forest-900 text-ivory-100 border-b border-forest-700/60">
      <div className="container-page flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 py-2 text-xs">
        <div className="flex items-center gap-2 text-ivory-200">
          <MapPin className="h-3.5 w-3.5 text-gold-400 shrink-0" aria-hidden="true" />
          <span>Serving {siteConfig.serviceArea}</span>
        </div>

        <div className="flex items-center gap-5">
          {siteConfig.contact.hasVerifiedPhone ? (
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-ivory-50 hover:text-gold-300 transition-colors whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>
          ) : (
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 font-medium text-ivory-100 hover:text-gold-300 transition-colors whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
              <span>Speak With Our Team</span>
            </Link>
          )}
          <span className="hidden sm:inline text-forest-500" aria-hidden="true">
            |
          </span>
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-1 font-medium text-gold-300 hover:text-gold-200 transition-colors whitespace-nowrap"
          >
            <span>Contact Us</span>
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
