import { Link } from 'react-router-dom';
import { HOW_IT_WORKS_STEPS } from '@/data/highlights';

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="border-y border-slate-200/80 bg-[#F7FAFF] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.14em] text-[#0B68F5]">HOW IT WORKS</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B1528] sm:text-4xl">
              From Booking to Showroom Shine in Three Steps.
            </h2>
          </div>

          <Link
            to="/book"
            className="whitespace-nowrap text-sm font-semibold text-[#0B68F5] hover:text-[#0854CC]"
          >
            Start your booking →
          </Link>
        </div>

        <ol className="mt-12 grid gap-6 lg:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <li
              key={step.number}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-slate-100 pb-4">
                  <span className="font-mono text-2xl font-bold text-[#0B68F5] tabular-nums">
                    {step.number}
                  </span>
                  <span className="text-xs font-medium text-[#64748B]">{step.timeframe}</span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-[#0B1528]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
