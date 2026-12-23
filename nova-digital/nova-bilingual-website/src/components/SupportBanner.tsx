import { Link } from 'react-router-dom';
import { Headphones } from 'lucide-react';
import { DirectionalArrow } from '@/components/DirectionalArrow';
import { useLanguage } from '@/hooks/useLanguage';

export function SupportBanner() {
  const { t, localizedPath } = useLanguage();

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="support-banner-bg flex flex-col items-start justify-between gap-6 rounded-2xl px-6 py-8 text-white shadow-[0_14px_34px_rgba(7,39,96,0.18)] sm:px-10 sm:py-10 md:flex-row md:items-center">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/20">
              <Headphones className="h-8 w-8 text-white" aria-hidden="true" />
            </div>

            <div className="max-w-xl">
              <h2 className="text-2xl font-bold text-white sm:text-[26px]">
                {t.supportBanner.heading}
              </h2>
              <p className="mt-1.5 text-[15px] leading-relaxed text-[#DBEAFE]">
                {t.supportBanner.description}
              </p>
            </div>
          </div>

          <Link
            to={localizedPath('/contact')}
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-7 py-2.5 text-[15px] font-semibold text-[#0B1F3A] shadow-sm transition-colors hover:bg-[#F4F7FC]"
          >
            <span>{t.supportBanner.cta}</span>
            <DirectionalArrow direction="forward" className="h-4 w-4 text-[#0B1F3A]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
