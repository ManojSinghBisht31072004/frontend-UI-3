import { Quote } from 'lucide-react';
import { placeholderTestimonials } from '@/data/siteContent';

export function TestimonialSection() {
  return (
    <section className="py-16 sm:py-24 bg-ivory-200/60 border-y border-ivory-300">
      <div className="container-page">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="max-w-xl">
            <div className="editorial-kicker">
              <span className="h-px w-6 bg-gold-400" aria-hidden="true" />
              <span>Family Perspectives</span>
            </div>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-forest-800">
              Words From Families We Serve
            </h2>
          </div>
          <p className="text-xs text-pine-600 max-w-sm">
            Layout ready for verified client stories. Placeholder copy below is clearly marked for
            replacement prior to public launch.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {placeholderTestimonials.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-ivory-300 bg-ivory-50 p-7 sm:p-8 shadow-card"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <Quote className="h-7 w-7 text-gold-400" aria-hidden="true" />
                  <span className="text-xs font-medium text-pine-500">
                    {item.contextLabel}
                  </span>
                </div>
                <p className="mt-5 font-serif text-lg italic leading-relaxed text-pine-900">
                  “{item.quote}”
                </p>
              </div>
              <footer className="mt-6 pt-4 border-t border-ivory-200 text-xs font-medium text-pine-600">
                — {item.attribution}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
