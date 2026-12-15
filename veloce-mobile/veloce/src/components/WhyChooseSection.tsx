import { Link } from 'react-router-dom';
import { WHY_CHOOSE_ITEMS } from '@/data/highlights';
import { SmartImage } from '@/components/SmartImage';

export function WhyChooseSection() {
  return (
    <section id="about" className="border-y border-slate-200/80 bg-[#F7FAFF] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-stretch gap-12 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] text-[#0B68F5]">
                WHY CHOOSE VELOCE
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B1528] sm:text-4xl">
                More Than a Detail, A Premium Experience.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
                Most mobile washes trade paint safety for speed. Our mobile studio arrives with
                deionized filtration, plush microfiber, inspection lighting, and patient craft right
                at your home or office.
              </p>
              <div className="mt-6">
                <Link
                  to="/book"
                  className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-full bg-[#0B68F5] px-6 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(11,104,245,0.55)] transition-colors hover:bg-[#0854CC]"
                >
                  Reserve a Driveway Slot
                </Link>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
              <SmartImage
                src="/images/bmw-wheel-maintenance.jpg"
                alt="Freshly cleaned BMW M forged alloy wheel and red brake caliper rinsed with pure water"
                fallbackTitle="Precision BMW Wheel Care"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="divide-y divide-slate-200/90 border-t border-slate-200/90 lg:col-span-7 lg:border-t-0">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.title}
                className="grid gap-3 py-6 first:pt-2 last:pb-0 sm:grid-cols-12 sm:gap-6"
              >
                <div className="sm:col-span-2">
                  <span className="font-mono text-sm font-bold text-[#0B68F5]">{item.index}</span>
                </div>
                <div className="sm:col-span-10">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-[#0B1528]">{item.title}</h3>
                    <span className="font-mono text-xs font-medium text-[#52627A]">
                      {item.metric}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
