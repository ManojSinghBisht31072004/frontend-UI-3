import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '@/src/config';
import { ABOUT_CONTENT, PRINCIPLES } from '@/src/data/siteData';
import { SafeImage } from '@/src/components/SafeImage';
import { PrincipleIcon } from '@/src/components/ServiceIcon';
import { Reveal } from '@/src/components/MotionPrimitives';

export function AboutPage() {
  return (
    <>
      <section className="hero-luminous-bg relative -mt-[80px] overflow-hidden pb-16 pt-[124px] text-[#08142E] lg:pb-20 lg:pt-[140px]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#1D6FF2]">About Us</p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#08142E] sm:text-5xl">
              Practical Thinking. Built Around Dependable Execution.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#42526B] sm:text-lg">
              {ABOUT_CONTENT.lead} All company details on this page are editable placeholders ready
              to be replaced with your verified background and team profile.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-[#F7F9FC]">
                <SafeImage
                  src={SITE_CONFIG.assets.aboutTeam}
                  alt="Skyforge team reviewing plans around a modern office conference table"
                  fallbackTitle="Skyforge team photo placeholder"
                  className="aspect-[4/3] h-full w-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="flex flex-col justify-center lg:col-span-6">
              <h2 className="font-display text-2xl font-bold text-[#101827] sm:text-3xl">
                Who Skyforge Is
              </h2>
              <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-[#475569]">
                {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <p>
                  When finalizing this website for publication, insert your founding context,
                  leadership introduction, core sectors served, and regional presence here.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-[#08142E] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1D6FF2]"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/approach"
                  className="inline-flex items-center rounded-full border border-[#08142E]/30 bg-white px-6 py-3 text-sm font-medium text-[#08142E] transition-colors hover:border-[#1D6FF2] hover:text-[#1D6FF2]"
                >
                  Our Approach
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FC] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#397BFA]">How We Operate</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#101827]">
              Three Operating Commitments.
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {ABOUT_CONTENT.highlights.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.08}>
                <div className="h-full border-t border-slate-300 pt-6">
                  <p className="font-display text-sm font-semibold tabular-nums text-[#397BFA]">
                    0{idx + 1}
                  </p>
                  <h3 className="mt-3 font-display text-xl font-semibold text-[#101827]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#697586]">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-br from-[#08142E] via-[#0F2C6B] to-[#1D6FF2] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#93C5FD]">
              Guiding Principles
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white">
              Standards We Hold Across Every Engagement.
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((principle, idx) => (
              <Reveal key={principle.id} delay={idx * 0.07}>
                <div className="flex h-full flex-col rounded-2xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-[#BAE6FD]">
                    <PrincipleIcon name={principle.iconName} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-white">
                    {principle.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-blue-100/90">
                    {principle.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
