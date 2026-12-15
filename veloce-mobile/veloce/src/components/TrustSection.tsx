import { Star } from 'lucide-react';
import { SITE_CONFIG } from '@/config';
import { TRUST_HIGHLIGHTS } from '@/data/highlights';

export function TrustSection() {
  return (
    <section
      id="trust"
      aria-label="Service standards and editable review profile"
      className="border-y border-slate-200/80 bg-[#F7FAFF]"
    >
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-200/80 pb-8 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <div className="flex items-center gap-0.5 text-[#F59E0B]" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="h-4 w-4 fill-[#F59E0B]" />
              ))}
            </div>
            <p className="font-display text-sm font-bold text-[#0B1528]">
              Verified Client Rating Slot (Editable)
            </p>
            <span aria-hidden="true" className="hidden text-slate-300 sm:inline">
              ·
            </span>
            <p className="text-xs text-[#52627A] sm:text-sm">{SITE_CONFIG.reviewPlaceholderNote}</p>
          </div>
          <a
            href="#testimonials"
            className="shrink-0 whitespace-nowrap text-xs font-semibold text-[#0B68F5] hover:text-[#0854CC]"
          >
            View review templates →
          </a>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_HIGHLIGHTS.map((item) => (
            <div key={item.title} className="space-y-1.5">
              <p className="text-xs font-bold tracking-wide text-[#0B68F5]">{item.label}</p>
              <h2 className="font-display text-base font-bold text-[#0B1528]">{item.title}</h2>
              <p className="text-xs leading-relaxed text-[#52627A]">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
