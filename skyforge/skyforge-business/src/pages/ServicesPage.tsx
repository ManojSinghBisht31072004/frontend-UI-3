import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES } from '@/src/data/siteData';
import type { ServiceCategory, ServiceItem } from '@/src/types';
import { ServiceIcon } from '@/src/components/ServiceIcon';
import { ServiceModal } from '@/src/components/ServiceModal';
import { Reveal } from '@/src/components/MotionPrimitives';

type FilterOption = 'All' | ServiceCategory;
const FILTERS: FilterOption[] = ['All', 'Advisory', 'Engineering', 'Operations'];

export function ServicesPage() {
  const [searchParams] = useSearchParams();
  const [filter, setFilter] = useState<FilterOption>('All');
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    const requestedId = searchParams.get('service');
    if (requestedId) {
      const match = SERVICES.find((s) => s.id === requestedId);
      if (match) setActiveService(match);
    }
  }, [searchParams]);

  const filteredServices =
    filter === 'All' ? SERVICES : SERVICES.filter((service) => service.category === filter);

  return (
    <>
      <section className="hero-luminous-bg relative -mt-[80px] overflow-hidden pb-16 pt-[124px] text-[#08142E] lg:pb-20 lg:pt-[140px]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#1D6FF2]">Services</p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#08142E] sm:text-5xl">
              Solutions Designed Around Your Business.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#42526B] sm:text-lg">
              Review editable sample service categories organized by advisory, engineering, and
              ongoing operations. Replace descriptions with your finalized service catalog at any
              time.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#F7F9FC] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Interactive horizontal category tabs */}
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="tablist"
              aria-label="Filter services by category"
              className="inline-flex flex-wrap gap-1 rounded-full bg-[#E6EFFD] p-1"
            >
              {FILTERS.map((option) => {
                const isActive = filter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setFilter(option)}
                    className={`rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? 'bg-[#08142E] text-white shadow-sm'
                        : 'text-[#42526B] hover:text-[#08142E]'
                    }`}
                  >
                    {option === 'All' ? 'All Services' : option}
                  </button>
                );
              })}
            </div>
            <p className="text-sm text-[#697586]">
              Showing <span className="font-medium tabular-nums text-[#101827]">{filteredServices.length}</span>{' '}
              sample {filteredServices.length === 1 ? 'category' : 'categories'}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {filteredServices.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.05}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 transition-colors duration-200 hover:border-[#397BFA]/50">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0F5FF] text-[#397BFA]">
                        <ServiceIcon name={service.iconName} className="h-5 w-5" />
                      </div>
                      <p className="text-xs font-medium text-[#697586]">
                        <span className="tabular-nums">{service.number}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{service.category}</span>
                      </p>
                    </div>

                    <h2 className="mt-6 font-display text-2xl font-bold text-[#101827]">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                      {service.fullDescription}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-[#475569]">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#397BFA]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#08142E] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D6FF2]"
                    >
                      <span>Enquire Now</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setActiveService(service)}
                      className="text-sm font-medium text-[#475569] transition-colors hover:text-[#397BFA]"
                    >
                      View Details
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ServiceModal service={activeService} onClose={() => setActiveService(null)} />
    </>
  );
}
