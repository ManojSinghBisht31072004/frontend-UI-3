import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface ConversionBannerProps {
  headline?: string;
  description?: string;
  buttonLabel?: string;
  to?: string;
}

export function ConversionBanner({
  headline = 'Looking for a Reliable Green Coffee Supply Partner?',
  description = 'Let’s discuss your green coffee requirements and explore how Arokara Coffee can support your sourcing needs.',
  buttonLabel = 'Start an Enquiry',
  to = '/contact',
}: ConversionBannerProps) {
  return (
    <section className="bg-forest text-ivory">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-ivory/70">
              International Buyers &amp; Importers
            </p>
            <h2 className="mt-4 font-serif text-3xl font-medium leading-tight tracking-tight text-ivory sm:text-4xl lg:text-[2.75rem]">
              {headline}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory/80">
              {description}
            </p>
          </div>
          <Link
            to={to}
            className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-sm bg-ivory px-7 py-3.5 text-sm font-semibold text-forest-deep transition-colors duration-150 hover:bg-linen"
          >
            <span>{buttonLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
