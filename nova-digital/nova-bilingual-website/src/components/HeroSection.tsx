import { Link } from 'react-router-dom';
import { DirectionalArrow } from '@/components/DirectionalArrow';
import { APP_CONFIG } from '@/config';
import { useLanguage } from '@/hooks/useLanguage';

export function HeroSection() {
  const { t, isRtl, localizedPath } = useLanguage();

  return (
    <section
      id="home"
      className="relative -mt-[84px] flex min-h-[580px] w-full items-center overflow-hidden bg-[#061838] pt-[84px] sm:-mt-[88px] sm:min-h-[620px] sm:pt-[88px] lg:min-h-[640px]"
    >
      {/* Full-bleed background photograph positioned opposite text side */}
      <img
        src={APP_CONFIG.images.heroWorkspace}
        alt={t.hero.imageAlt}
        loading="eager"
        referrerPolicy="no-referrer"
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-300 ${
          isRtl
            ? 'scale-x-[-1] object-[65%_22%]'
            : 'object-[68%_22%]'
        }`}
      />

      {/* Smooth deep-navy gradient scrim mirroring in RTL */}
      <div className="hero-navy-scrim pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-[600px]">
          <div className="flex items-center gap-4">
            <p
              className={`text-xs font-semibold uppercase text-[#DBEAFE] sm:text-[13px] ${
                isRtl ? '' : 'tracking-[0.06em]'
              }`}
            >
              {t.hero.label}
            </p>
            <span className="hidden h-px w-12 bg-white/30 sm:block" aria-hidden="true" />
          </div>

          <h1
            className="mt-5 font-bold text-white"
            style={{
              fontSize: 'clamp(2.25rem, 4.1vw, 3.65rem)',
              lineHeight: isRtl ? 1.24 : 1.09,
              letterSpacing: isRtl ? '0' : '-0.028em',
            }}
          >
            {t.hero.headlinePrefix}
            <span className="text-[#1A7CFF]">{t.hero.headlineHighlight}</span>
          </h1>

          <p className="mt-6 max-w-lg text-[16px] leading-relaxed text-[#E2E8F0] sm:text-[18px]">
            {t.hero.supportingText}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              to={localizedPath('/contact')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#0F6FFF] px-7 py-3 text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(15,111,255,0.35)] transition-colors duration-150 hover:bg-[#0B5BD3]"
            >
              <span>{t.hero.primaryCta}</span>
              <DirectionalArrow direction="forward" className="h-4 w-4 shrink-0" />
            </Link>

            <Link
              to={localizedPath('/services')}
              className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-full border border-white/40 bg-[#0B1F3A]/45 px-7 py-3 text-[15px] font-semibold text-white backdrop-blur-xs transition-colors duration-150 hover:border-white/70 hover:bg-white/15"
            >
              {t.hero.secondaryCta}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
