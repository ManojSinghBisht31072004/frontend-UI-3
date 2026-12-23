import { Link } from 'react-router-dom';
import { DirectionalArrow } from '@/components/DirectionalArrow';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import { APP_CONFIG } from '@/config';
import { useLanguage } from '@/hooks/useLanguage';

interface AboutSectionProps {
  showCta?: boolean;
  showMixedDemo?: boolean;
}

export function AboutSection({ showCta = true, showMixedDemo = false }: AboutSectionProps) {
  const { isRtl, t, localizedPath } = useLanguage();

  return (
    <section id="about" className="relative overflow-hidden border-b border-[#E2E8F0] bg-white">
      {/* Subtle decorative pale-blue arc on end edge mirroring in RTL */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-24 top-1/2 hidden h-[420px] w-[420px] -translate-y-1/2 rounded-full border-[52px] border-[#EBF3FF]/70 lg:block"
      />

      <div className="relative mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Photography Column */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl shadow-[0_12px_32px_rgba(11,31,58,0.08)]">
              <ResponsiveImage
                src={APP_CONFIG.images.aboutTeam}
                alt={t.about.imageAlt}
                containerClassName="aspect-[16/11] w-full"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-3">
              <p
                className={`text-xs font-bold uppercase text-[#0F6FFF] ${
                  isRtl ? '' : 'tracking-[0.08em]'
                }`}
              >
                {t.about.sectionLabel}
              </p>
              <span className="h-px w-8 bg-[#CBD5E1]" aria-hidden="true" />
            </div>

            <h2
              className="mt-3 text-3xl font-bold text-[#0B1F3A] sm:text-[36px]"
              style={{ letterSpacing: isRtl ? '0' : '-0.022em' }}
            >
              {t.about.heading}
            </h2>

            {showMixedDemo ? (
              <div className="mt-5 space-y-4 text-[16px] leading-relaxed text-[#495568]">
                {t.about.paragraphs.map((paragraph, index) => (
                  <p key={index} dir="auto">
                    {paragraph}
                  </p>
                ))}
              </div>
            ) : (
              <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-[#495568]" dir="auto">
                {t.about.homeParagraph}
              </p>
            )}

            {showMixedDemo && (
              <div className="mt-6 rounded-xl border border-[#E2E8F0] bg-[#F4F7FC] p-5">
                <p className="text-xs font-semibold text-[#0B1F3A]">
                  {t.about.mixedDemoLabel}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#495568]" dir="auto">
                  {isRtl ? (
                    <>
                      في المواقع الثنائية اللغة، تظهر المصطلحات الإنجليزية مثل{' '}
                      <bdi dir="ltr" className="font-medium text-[#0B1F3A]">React</bdi> و
                      <bdi dir="ltr" className="font-medium text-[#0B1F3A]">TypeScript</bdi> و
                      <bdi dir="ltr" className="font-medium text-[#0B1F3A]">NOVA DIGITAL</bdi>{' '}
                      ضمن جمل عربية، إلى جانب أرقام الهواتف (
                      <bdi dir="ltr" className="tabular-nums text-[#0B1F3A]">
                        {APP_CONFIG.contact.phone}
                      </bdi>
                      ) والبريد الإلكتروني (
                      <bdi dir="ltr" className="text-[#0F6FFF]">
                        {APP_CONFIG.contact.email}
                      </bdi>
                      ). يحافظ العزل الاتجاهي على ترتيب القراءة الصحيح دون تداخل علامات الترقيم.
                    </>
                  ) : (
                    <>
                      In real bilingual websites, English product names like{' '}
                      <bdi dir="ltr" className="font-medium text-[#0B1F3A]">React</bdi>,{' '}
                      <bdi dir="ltr" className="font-medium text-[#0B1F3A]">TypeScript</bdi>, and{' '}
                      <bdi dir="ltr" className="font-medium text-[#0B1F3A]">NOVA DIGITAL</bdi>{' '}
                      frequently sit alongside phone numbers (
                      <bdi dir="ltr" className="tabular-nums text-[#0B1F3A]">
                        {APP_CONFIG.contact.phone}
                      </bdi>
                      ) and email addresses (
                      <bdi dir="ltr" className="text-[#0F6FFF]">
                        {APP_CONFIG.contact.email}
                      </bdi>
                      ). Proper directional isolation keeps reading order accurate in both languages.
                    </>
                  )}
                </p>
              </div>
            )}

            {showCta && (
              <div className="mt-8">
                <Link
                  to={localizedPath('/about')}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#0F6FFF] px-7 py-2.5 text-[15px] font-semibold text-white shadow-[0_6px_18px_rgba(15,111,255,0.28)] transition-colors duration-150 hover:bg-[#0B5BD3]"
                >
                  <span>{t.about.cta}</span>
                  <DirectionalArrow direction="forward" className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
