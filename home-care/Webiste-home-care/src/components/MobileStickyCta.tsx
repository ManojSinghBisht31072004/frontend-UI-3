import { Link } from 'react-router-dom';
import { Calendar, Phone } from 'lucide-react';
import { siteConfig } from '@/config';

export function MobileStickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ivory-300 bg-ivory-50/95 backdrop-blur-md px-3 py-2 shadow-elevated lg:hidden">
      <div className="mx-auto flex max-w-lg items-center gap-2">
        <Link
          to="/request-assessment"
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-forest-800 px-4 py-2.5 text-xs font-semibold text-ivory-50 transition-colors hover:bg-forest-900 whitespace-nowrap"
        >
          <Calendar className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
          <span>Free Assessment</span>
        </Link>

        {siteConfig.contact.hasVerifiedPhone ? (
          <a
            href={siteConfig.contact.phoneHref}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-forest-800/25 bg-gold-400 px-4 py-2.5 text-xs font-semibold text-forest-950 transition-colors hover:bg-gold-300 whitespace-nowrap"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Call Team</span>
          </a>
        ) : (
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-forest-800/25 bg-gold-400 px-4 py-2.5 text-xs font-semibold text-forest-950 transition-colors hover:bg-gold-300 whitespace-nowrap"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Contact Us</span>
          </Link>
        )}
      </div>
    </div>
  );
}
