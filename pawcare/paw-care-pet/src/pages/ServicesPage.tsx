import { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePawcareStore } from '@/hooks/usePawcareStore';
import type { ServiceCategory } from '@/types';
import { SectionHeading } from '@/components/SectionHeading';
import { ServiceCard } from '@/components/ServiceCard';

const FILTER_OPTIONS: ('All' | ServiceCategory)[] = [
  'All',
  'Medical Care',
  'Preventive',
  'Grooming & Wellness',
];

export function ServicesPage() {
  const { services, siteContent } = usePawcareStore();
  const [filter, setFilter] = useState<'All' | ServiceCategory>('All');

  const activeServices = services.filter((s) => s.active);
  const filtered =
    filter === 'All'
      ? activeServices
      : activeServices.filter((s) => s.category === filter);

  return (
    <section className="bg-ivory py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title={siteContent.servicesHeadline}
          subtitle={siteContent.servicesSubheadline}
        />

        {/* Interactive Category Tabs */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-xl border border-line bg-white p-1.5">
            {FILTER_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setFilter(option)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  filter === option
                    ? 'bg-forest text-ivory'
                    : 'text-muted hover:text-forest'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        <div className="mt-16 rounded-[1.5rem] bg-peach-soft px-6 py-10 text-center sm:px-10">
          <h3 className="font-display text-2xl font-semibold text-forest">
            Not sure which service fits your pet best?
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted">
            Submit a general consultation request and tell us what you have noticed. Our
            team will help guide you to the right visit type.
          </p>
          <Link
            to="/book"
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-forest px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-forest-hover"
          >
            Request an Appointment
          </Link>
        </div>
      </div>
    </section>
  );
}
