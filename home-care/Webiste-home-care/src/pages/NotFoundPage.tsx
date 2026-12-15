import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

export function NotFoundPage() {
  useDocumentMeta({
    title: 'Page Not Found | GraceWell Home Care',
    description: 'The page you requested could not be found on GraceWell Home Care.',
  });

  return (
    <section className="py-24 sm:py-32 bg-ivory-100">
      <div className="container-page text-center max-w-xl">
        <p className="text-xs font-semibold tracking-[0.14em] text-gold-600">404</p>
        <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold text-forest-800">
          We Couldn’t Find That Page.
        </h1>
        <p className="mt-4 text-base text-pine-700 leading-relaxed">
          The link you followed may have moved or is no longer available. Return home or explore our
          Tulsa home care services below.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link to="/" className="btn-primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
          <Link to="/services" className="btn-secondary">
            <span>View Care Services</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
