import { Headphones, Lightbulb, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

const ICON_MAP = {
  quality: ShieldCheck,
  creativity: Lightbulb,
  support: Headphones,
} as const;

export function TrustSection() {
  const { t, isRtl } = useLanguage();

  return (
    <section className="border-b border-[#E2E8F0] bg-white">
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <h2
          className="text-center text-xl font-bold text-[#0B1F3A] sm:text-2xl"
          style={{ letterSpacing: isRtl ? '0' : '-0.02em' }}
        >
          {t.trust.heading}
        </h2>

        <div className="mt-8 grid grid-cols-1 divide-y divide-[#E2E8F0] md:grid-cols-3 md:divide-y-0">
          {t.trust.items.map((item, idx) => {
            const Icon = ICON_MAP[item.id];
            const showEndDivider = idx < t.trust.items.length - 1;
            return (
              <div
                key={item.id}
                className={`flex items-center justify-center gap-3.5 py-5 md:py-2 ${
                  showEndDivider ? 'md:border-e md:border-[#E2E8F0]' : ''
                }`}
              >
                <Icon className="h-6 w-6 shrink-0 text-[#0F6FFF]" aria-hidden="true" />
                <span className="text-[16px] font-semibold text-[#0B1F3A]">
                  {item.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
