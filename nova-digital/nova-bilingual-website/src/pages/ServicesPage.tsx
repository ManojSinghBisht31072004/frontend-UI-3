import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check } from 'lucide-react';
import { ContactSection } from '@/components/ContactSection';
import { DirectionalArrow } from '@/components/DirectionalArrow';
import { SERVICES } from '@/data/services';
import { useLanguage } from '@/hooks/useLanguage';
import type { ServiceId } from '@/types/language';

function isServiceId(value: string | null): value is ServiceId {
  return SERVICES.some((s) => s.id === value);
}

export function ServicesPage() {
  const { language, isRtl, t, localizedPath } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get('tab');

  const [activeId, setActiveId] = useState<ServiceId>(
    isServiceId(tabParam) ? tabParam : SERVICES[0].id
  );

  useEffect(() => {
    if (isServiceId(tabParam) && tabParam !== activeId) {
      setActiveId(tabParam);
    }
  }, [tabParam, activeId]);

  const activeService = SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];

  const handleSelectTab = (id: ServiceId) => {
    setActiveId(id);
    setSearchParams({ tab: id }, { replace: true });
  };

  return (
    <>
      <section className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#3478F6]">
              {t.services.sectionLabel}
            </p>
            <h1
              className="mt-2 text-3xl font-bold text-[#14243A] sm:text-4xl"
              style={{ letterSpacing: isRtl ? '0' : '-0.025em' }}
            >
              {t.services.heading}
            </h1>
            <p className="mt-4 text-[16px] leading-relaxed text-[#495568]">
              {t.services.intro}
            </p>
          </div>

          {/* Horizontal side-by-side service tabs */}
          <div
            role="tablist"
            aria-label={t.services.heading}
            className="mt-10 flex gap-2 overflow-x-auto border-b border-[#E2E8F0] pb-px"
          >
            {SERVICES.map((service) => {
              const selected = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => handleSelectTab(service.id)}
                  className={`min-h-[44px] shrink-0 whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors ${
                    selected
                      ? 'border-[#3478F6] text-[#14243A]'
                      : 'border-transparent text-[#64748B] hover:text-[#14243A]'
                  }`}
                >
                  <span
                    className="me-2 text-xs tabular-nums text-[#3478F6]"
                    style={{ fontFamily: 'var(--font-latin)' }}
                  >
                    {service.number}
                  </span>
                  {service.title[language]}
                </button>
              );
            })}
          </div>

          {/* Active Tab Panel */}
          <div
            role="tabpanel"
            className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-6">
              <span
                className="text-sm font-semibold tabular-nums text-[#3478F6]"
                style={{ fontFamily: 'var(--font-latin)' }}
              >
                {activeService.number}
              </span>
              <h2 className="mt-3 text-2xl font-bold text-[#14243A] sm:text-3xl">
                {activeService.title[language]}
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-[#495568]">
                {activeService.description[language]}
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-[#495568]">
                {activeService.details[language]}
              </p>

              <div className="mt-8">
                <Link
                  to={localizedPath('/contact')}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#3478F6] px-6 py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#2563EB]"
                >
                  <span>{t.services.requestServiceCta}</span>
                  <DirectionalArrow direction="forward" className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] p-6 sm:p-8">
                <h3 className="text-sm font-semibold text-[#14243A]">
                  {t.services.deliverablesHeading}
                </h3>
                <ul className="mt-5 space-y-4">
                  {activeService.deliverables[language].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-[15px] text-[#495568]">
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[#3478F6]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection key={activeService.id} defaultService={activeService.id} />
    </>
  );
}
