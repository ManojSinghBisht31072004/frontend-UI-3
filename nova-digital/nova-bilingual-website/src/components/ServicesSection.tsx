import { Link } from 'react-router-dom';
import { BarChart3, Box, Code2, Headphones } from 'lucide-react';
import { DirectionalArrow } from '@/components/DirectionalArrow';
import { SERVICES } from '@/data/services';
import { useLanguage } from '@/hooks/useLanguage';
import type { ServiceId } from '@/types/language';

const SERVICE_ICONS: Record<ServiceId, typeof Code2> = {
  'web-development': Code2,
  'custom-applications': Box,
  'digital-solutions': BarChart3,
  'technical-support': Headphones,
};

interface ServicesSectionProps {
  showViewAll?: boolean;
}

export function ServicesSection({ showViewAll = false }: ServicesSectionProps) {
  const { language, isRtl, t, localizedPath } = useLanguage();

  return (
    <section id="services" className="border-b border-[#E2E8F0] bg-[#F4F7FC]">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-3">
            <p
              className={`text-xs font-bold uppercase text-[#0F6FFF] ${
                isRtl ? '' : 'tracking-[0.08em]'
              }`}
            >
              {t.services.sectionLabel}
            </p>
            <span className="h-px w-8 bg-[#CBD5E1]" aria-hidden="true" />
          </div>

          <h2
            className="mt-3 text-3xl font-bold text-[#0B1F3A] sm:text-[36px]"
            style={{ letterSpacing: isRtl ? '0' : '-0.022em' }}
          >
            {t.services.heading}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id];
            return (
              <article
                key={service.id}
                className="group flex flex-col items-center rounded-2xl border border-[#E5ECF6] bg-white px-6 py-8 text-center shadow-[0_8px_24px_rgba(11,31,58,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CFE0FA] hover:shadow-[0_12px_28px_rgba(11,31,58,0.06)]"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EBF3FF] text-[#0F6FFF]">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </div>

                <h3 className="mt-6 text-[18px] font-bold text-[#0B1F3A]">
                  {service.title[language]}
                </h3>

                <p className="mt-3 flex-1 text-[14px] leading-relaxed text-[#495568]">
                  {service.description[language]}
                </p>

                <Link
                  to={localizedPath(`/services?tab=${service.id}`)}
                  className="mt-6 inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#0F6FFF] transition-colors hover:text-[#0B5BD3]"
                >
                  <span>{t.services.learnMore}</span>
                  <DirectionalArrow direction="forward" className="h-4 w-4" />
                </Link>
              </article>
            );
          })}
        </div>

        {showViewAll && (
          <div className="mt-10 text-center">
            <Link
              to={localizedPath('/services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] transition-colors hover:text-[#0F6FFF]"
            >
              <span>{t.services.viewAllCta}</span>
              <DirectionalArrow direction="forward" className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
