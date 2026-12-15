import { Link } from 'react-router-dom';
import { Calendar, Phone } from 'lucide-react';
import { siteConfig } from '@/config';

export function FinalCtaBanner() {
  return (
    <section className="py-12 sm:py-16 bg-ivory-100">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-forest-800 px-7 py-12 sm:px-12 sm:py-16 text-ivory-50 shadow-elevated">
          {/* Subtle decorative organic leaf-gold curve */}
          <svg
            aria-hidden="true"
            viewBox="0 0 320 200"
            fill="none"
            className="pointer-events-none absolute -right-10 -bottom-10 h-56 w-80 opacity-20"
          >
            <path
              d="M20 160C110 120 175 70 290 25"
              stroke="#D4A94E"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M120 120C140 85 180 65 220 75C205 110 165 130 120 120Z"
              stroke="#D4A94E"
              strokeWidth="2"
            />
          </svg>

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-gold-300">
                Start a Conversation
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-ivory-50">
                Let’s Talk About the Care Your Family Needs.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ivory-200">
                Every family’s situation is different. Let’s find the right care and support for
                your loved one in Tulsa or a surrounding community.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link to="/request-assessment" className="btn-gold">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Request a Free Assessment</span>
              </Link>

              {siteConfig.contact.hasVerifiedPhone ? (
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-ivory-200/35 bg-forest-900/50 px-6 py-3 text-sm font-semibold text-ivory-50 transition-colors hover:bg-forest-700 whitespace-nowrap shrink-0"
                >
                  <Phone className="h-4 w-4 text-gold-300" aria-hidden="true" />
                  <span>Call Our Team</span>
                </a>
              ) : (
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-ivory-200/35 bg-forest-900/50 px-6 py-3 text-sm font-semibold text-ivory-50 transition-colors hover:bg-forest-700 whitespace-nowrap shrink-0"
                >
                  <Phone className="h-4 w-4 text-gold-300" aria-hidden="true" />
                  <span>Call Our Team</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
