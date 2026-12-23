import { AboutSection } from '@/components/AboutSection';
import { ContactSection } from '@/components/ContactSection';
import { TrustSection } from '@/components/TrustSection';
import { useLanguage } from '@/hooks/useLanguage';

export function AboutPage() {
  const { isRtl, t } = useLanguage();

  return (
    <>
      <AboutSection showCta={false} showMixedDemo={true} />

      <section className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <h2
              className="text-3xl font-bold text-[#14243A] sm:text-[32px]"
              style={{ letterSpacing: isRtl ? '0' : '-0.02em' }}
            >
              {t.about.principlesHeading}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {t.about.principles.map((principle) => (
              <div
                key={principle.number}
                className="rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] p-7"
              >
                <span
                  className="text-sm font-semibold tabular-nums text-[#3478F6]"
                  style={{ fontFamily: 'var(--font-latin)' }}
                >
                  {principle.number}
                </span>
                <h3 className="mt-4 text-xl font-semibold text-[#14243A]">
                  {principle.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#495568]">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TrustSection />
      <ContactSection />
    </>
  );
}
