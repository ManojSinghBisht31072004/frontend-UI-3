import { Star } from 'lucide-react';
import { TESTIMONIALS_DATA } from '@/data/testimonials';

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.14em] text-[#0B68F5]">CLIENT REVIEWS</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B1528] sm:text-4xl">
              Trusted. Recommended. Loved.
            </h2>
          </div>

          <p className="max-w-md text-xs leading-relaxed text-[#52627A]">
            Editable placeholder templates below — replace each entry in{' '}
            <span className="font-mono text-[#0B1528]">src/data/testimonials.ts</span> with verified
            customer reviews.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS_DATA.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#F7FAFF] p-7 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-0.5 text-[#F59E0B]" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} className="h-4 w-4 fill-[#F59E0B]" />
                    ))}
                  </div>
                  {item.isPlaceholder && (
                    <span className="text-xs font-medium text-[#64748B]">Editable Template</span>
                  )}
                </div>

                <blockquote className="mt-5 text-sm italic leading-relaxed text-[#1E293B]">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-6 border-t border-slate-200/80 pt-4">
                <p className="font-display text-base font-bold text-[#0B1528]">{item.clientName}</p>
                <p className="mt-0.5 text-xs text-[#52627A]">
                  {item.vehicleOwned} · {item.serviceUsed} · {item.locationLabel}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
