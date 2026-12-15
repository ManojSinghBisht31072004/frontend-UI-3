import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { SmartImage } from '@/components/SmartImage';

export function FinalCtaSection() {
  return (
    <section
      aria-label="Final Call to Action"
      className="relative overflow-hidden bg-[#06152E]"
    >
      {/* Full-width midnight navy sports car photographic backdrop matching Screenshot 3 */}
      <div className="absolute inset-0">
        <SmartImage
          src="/images/bmw-cta-night.jpg"
          alt="Metallic royal-blue BMW M4 Coupe with glowing LED taillights in a dark midnight navy studio"
          className="h-full w-full object-cover object-left"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#06152E]/30 via-[#06152E]/82 to-[#061C40]/95"
        />
      </div>

      {/* Subtle top white curve sweeping cleanly into the dark navy banner */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 36"
        preserveAspectRatio="none"
        className="pointer-events-none relative z-10 block h-6 w-full"
      >
        <path d="M0,0 L1440,0 L1440,8 C1040,34 420,34 0,8 Z" fill="#FFFFFF" />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-12">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-xl lg:ml-64">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Ready to Fall in Love With Your Car Again?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-blue-100/85">
              Book your detailing service today and experience showroom gloss delivered right to your
              driveway.
            </p>
          </div>

          <Link
            to="/book"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#1279FF] to-[#085AE3] px-7 text-sm font-semibold text-white shadow-[0_14px_30px_-6px_rgba(18,121,255,0.65)] transition-all duration-150 hover:brightness-110"
          >
            <Calendar className="h-4 w-4" />
            <span>Book Your Detailing Today</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
