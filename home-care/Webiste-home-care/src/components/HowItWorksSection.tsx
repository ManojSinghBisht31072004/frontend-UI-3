import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { howItWorksSteps } from '@/data/siteContent';

export function HowItWorksSection() {
  return (
    <section className="py-16 sm:py-24 bg-ivory-100">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <div className="editorial-kicker justify-center">
            <span className="h-px w-6 bg-gold-400" aria-hidden="true" />
            <span>How It Works</span>
            <span className="h-px w-6 bg-gold-400" aria-hidden="true" />
          </div>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-forest-800">
            Thoughtful Support, One Calm Step at a Time
          </h2>
          <p className="mt-3 text-base text-pine-700 leading-relaxed">
            Arranging care for someone you love shouldn’t feel overwhelming. Here is how we guide
            Tulsa families from your first question to steady in-home support.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {howItWorksSteps.map((step) => (
            <div
              key={step.stepNumber}
              className="relative flex flex-col justify-between rounded-2xl border border-ivory-300 bg-ivory-50 p-7 shadow-card"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl font-semibold text-gold-500 tabular-nums">
                    {step.stepNumber}
                  </span>
                  <span className="h-px flex-1 ml-4 bg-ivory-300" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-serif text-xl font-semibold text-forest-800">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-pine-700">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link to="/request-assessment" className="btn-primary">
            <span>Schedule Your Free Assessment</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
