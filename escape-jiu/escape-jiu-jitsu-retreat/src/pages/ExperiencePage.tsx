import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS } from '@/src/config/siteConfig';
import { experiencePillars } from '@/src/data/retreatData';
import { PageHero } from '@/src/components/PageHero';
import { EditorialImage } from '@/src/components/EditorialImage';
import { Reveal } from '@/src/components/Reveal';

export function ExperiencePage() {
  return (
    <div className="bg-[#F9F7F3] text-[#1D1C19]">
      <PageHero
        eyebrow="The Experience"
        title="Four Pillars. One Unhurried Rhythm."
        description="Escape retreats are built on the belief that Jiu-Jitsu feels even richer when paired with beautiful places, deep rest, cultural curiosity, and genuine community."
        meta="Train · Recover · Explore · Connect"
        image={MEDIA_ASSETS.heroOceanfront}
        imageAlt="Oceanfront resort umbrellas overlooking surf at Keramas, Bali"
      />

      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-[1380px] space-y-24 px-6 md:px-10 lg:space-y-32 lg:px-14">
          {experiencePillars.map((pillar, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <Reveal
                key={pillar.id}
                className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16"
              >
                <div
                  className={`group lg:col-span-7 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <EditorialImage
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    aspectClassName="aspect-[16/10]"
                    objectPosition={pillar.imagePosition}
                    scaleClassName={pillar.imageScale}
                    fallbackTitle={pillar.title}
                  />
                </div>
                <div className={`lg:col-span-5 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <p className="text-[12px] font-medium tracking-[0.16em] uppercase text-[#8C674E] tabular-nums">
                    {pillar.number}. {pillar.title}
                  </p>
                  <h2 className="mt-3 font-display text-[clamp(2.1rem,3.4vw,3rem)] leading-[1.08] font-normal text-[#1D1C19]">
                    {pillar.subtitle}
                  </h2>
                  <p className="mt-5 text-[15px] leading-[1.78] text-[#5B564D]">
                    {pillar.description}
                  </p>
                  <p className="mt-6 border-t border-[#E2DBD0] pt-4 text-[12px] leading-[1.6] text-[#7A7368]">
                    {pillar.detailNote}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="border-t border-[#E2DBD0] bg-[#F2EDE4] py-20 lg:py-24">
        <div className="mx-auto max-w-[920px] px-6 text-center md:px-10">
          <p className="text-[12px] font-medium tracking-[0.16em] uppercase text-[#8C674E]">
            Inaugural Edition
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.1rem,3.8vw,3.3rem)] leading-[1.08] text-[#1D1C19]">
            See how each pillar shapes the week.
          </h2>
          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/itinerary"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#1D1C19] px-8 py-3 text-[12px] font-medium tracking-[0.14em] uppercase text-[#F9F7F3] transition-colors hover:bg-[#4E5A47]"
            >
              View Sample Itinerary
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
            <Link
              to="/packages"
              className="inline-flex min-h-[48px] items-center justify-center border border-[#1D1C19] px-8 py-3 text-[12px] font-medium tracking-[0.14em] uppercase text-[#1D1C19] transition-colors hover:bg-[#1D1C19] hover:text-[#F9F7F3]"
            >
              Explore Packages
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
