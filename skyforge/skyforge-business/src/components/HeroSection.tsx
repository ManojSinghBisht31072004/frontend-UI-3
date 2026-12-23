import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '@/src/config';
import { HERO_CONTENT } from '@/src/data/siteData';
import { SafeImage } from '@/src/components/SafeImage';
import { SKYFORGE_EASE } from '@/src/components/MotionPrimitives';

export function HeroSection() {
  return (
    <section className="hero-luminous-bg relative -mt-[80px] overflow-hidden pt-[112px] text-[#08142E]">
      {/* Soft glowing atmospheric blue arc behind visual */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.35, 0.55, 0.35], scale: [1, 1.04, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-10 right-[4%] h-[520px] w-[520px] rounded-full bg-[#60A5FA]/30 blur-[110px]"
      />

      {/* Soft warm pearl bloom on top left for richness */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-6%] top-[12%] h-[360px] w-[360px] rounded-full bg-[#FDE7D2]/50 blur-[100px]"
      />

      <div className="relative z-10 mx-auto grid min-h-[580px] max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-20 pt-8 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pb-24 lg:pt-12">
        {/* Left column: Headline and primary CTAs */}
        <div className="lg:col-span-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: SKYFORGE_EASE }}
            className="text-xs font-semibold tracking-[0.12em] text-[#1D6FF2]"
          >
            {HERO_CONTENT.kicker}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: SKYFORGE_EASE }}
            className="mt-4 font-display text-[clamp(2.55rem,4.8vw,4rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#08142E]"
          >
            {HERO_CONTENT.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: SKYFORGE_EASE }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#42526B] sm:text-lg"
          >
            {HERO_CONTENT.supportingText}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: SKYFORGE_EASE }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <Link
              to="/services"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#08142E] px-7 py-3.5 text-sm font-medium text-white shadow-[0_12px_24px_-8px_rgba(8,20,46,0.35)] whitespace-nowrap transition-all duration-150 hover:bg-[#1D6FF2] hover:shadow-[0_12px_24px_-8px_rgba(29,111,242,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FF2] focus-visible:ring-offset-2"
            >
              <span>{HERO_CONTENT.primaryCta}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full border border-[#08142E]/70 bg-white/70 px-7 py-3.5 text-sm font-medium text-[#08142E] backdrop-blur-sm whitespace-nowrap transition-colors duration-150 hover:border-[#1D6FF2] hover:bg-white hover:text-[#1D6FF2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FF2] focus-visible:ring-offset-2"
            >
              {HERO_CONTENT.secondaryCta}
            </Link>
          </motion.div>
        </div>

        {/* Right column: Floating chrome & glowing blue glass cube */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.14, ease: SKYFORGE_EASE }}
          className="relative flex items-center justify-center lg:col-span-6 lg:justify-end"
        >
          <motion.div
            animate={{ y: [-8, 8, -8] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-full max-w-[500px]"
          >
            <SafeImage
              src={SITE_CONFIG.assets.heroCube}
              alt="Architectural 3D metallic wireframe cube with glowing electric blue glass core and orbital rings"
              loading="eager"
              fallbackTitle="Skyforge geometric visual"
              className="hero-cube-light-mask aspect-square w-full object-cover mix-blend-multiply select-none"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Layered subtle wave transition into the white About section */}
      <svg
        viewBox="0 0 1440 84"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        preserveAspectRatio="none"
        className="pointer-events-none relative z-10 -mb-px block h-12 w-full sm:h-16"
      >
        <path
          d="M0 44C280 92 520 6 860 34C1120 55 1290 66 1440 30V84H0V44Z"
          fill="#DDEAFF"
          fillOpacity="0.6"
        />
        <path
          d="M0 64C320 26 660 88 1040 52C1220 35 1350 48 1440 60V84H0V64Z"
          fill="#FFFFFF"
        />
      </svg>
    </section>
  );
}
