import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { MEDIA_ASSETS, siteConfig } from '@/src/config/siteConfig';
import { galleryItems, inclusionItems } from '@/src/data/retreatData';
import { PageHero } from '@/src/components/PageHero';
import { SectionHeader } from '@/src/components/SectionHeader';
import { EditorialImage } from '@/src/components/EditorialImage';
import { GalleryMosaic } from '@/src/components/GalleryMosaic';
import { Reveal } from '@/src/components/Reveal';

export function BaliRetreatPage() {
  return (
    <div className="bg-[#F9F7F3] text-[#1D1C19]">
      <PageHero
        eyebrow="Inaugural Retreat · Bali 2027"
        title="Hotel Komune, Keramas"
        description="Set beside one of Bali’s most celebrated coastal breaks, our first international edition pairs deliberate Jiu-Jitsu training with unhurried resort living on the island’s quiet east coast."
        meta="Keramas, Bali, Indonesia · November 2027 · Waitlist Open"
        image={MEDIA_ASSETS.sunsetInfinityPool}
        imageAlt="Sunset over the oceanfront infinity pool and coconut palms at Hotel Komune, Keramas, Bali"
      />

      {/* Resort & Destination Story */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <SectionHeader
                eyebrow="The Setting"
                title="East Coast Calm, Volcanic Shoreline & Open Horizon"
                description="Keramas sits away from the bustle of southern Bali—offering morning ocean mist, black-sand coastline, rolling reef waves, and the unhurried pace that lets a retreat genuinely restore you."
              />
              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E2DBD0] pt-8 sm:grid-cols-2">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#7A7368]">
                    Venue
                  </p>
                  <p className="mt-1.5 font-display text-[24px] text-[#1D1C19]">
                    {siteConfig.inauguralRetreat.venue}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#7A7368]">
                    Timing
                  </p>
                  <p className="mt-1.5 font-display text-[24px] text-[#1D1C19]">
                    {siteConfig.inauguralRetreat.dateLabel}
                  </p>
                </div>
                <div className="sm:col-span-2">
                  <p className="flex items-center gap-2 text-[13px] text-[#5B564D]">
                    <MapPin className="h-4 w-4 text-[#8C674E]" strokeWidth={1.5} />
                    <span>
                      {siteConfig.inauguralRetreat.location} ·{' '}
                      <span className="tabular-nums">
                        {siteConfig.inauguralRetreat.coordinates}
                      </span>
                    </span>
                  </p>
                </div>
              </div>
              <p className="mt-5 text-[12px] leading-[1.6] text-[#7A7368]">
                Notice: Exact retreat arrival/departure dates, confirmed resort facilities,
                and included amenities will be shared once final arrangements with Hotel
                Komune are complete.
              </p>
            </Reveal>

            <Reveal delay={1} className="lg:col-span-6">
              <div className="group">
                <EditorialImage
                  src={MEDIA_ASSETS.heroOceanfront}
                  alt="Oceanfront deck overlooking rolling waves along Keramas Beach"
                  aspectClassName="aspect-[16/11]"
                  fallbackTitle="Keramas Coastline"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Accommodation Preview */}
      <section className="bg-[#F2EDE4] py-24 lg:py-32">
        <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="order-2 lg:order-1 lg:col-span-7">
              <div className="group">
                <EditorialImage
                  src={MEDIA_ASSETS.luxurySuite}
                  alt="Minimalist suite interior with warm plaster tones and arched coastal windows"
                  aspectClassName="aspect-[16/10]"
                  fallbackTitle="Retreat Suite Concept"
                />
              </div>
            </Reveal>
            <Reveal delay={1} className="order-1 lg:order-2 lg:col-span-5">
              <SectionHeader
                eyebrow="Stay & Rest"
                title="Calm Spaces Between Every Session"
                description="Room categories and private stay options are currently being finalized into three editable retreat tiers: Essential, Premium, and Ultimate."
              />
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/packages"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#1D1C19] px-7 py-3 text-[12px] font-medium tracking-[0.14em] uppercase text-[#F9F7F3] transition-colors hover:bg-[#4E5A47]"
                >
                  View Packages
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
                <Link
                  to="/itinerary"
                  className="inline-flex min-h-[48px] items-center justify-center border border-[#1D1C19] px-7 py-3 text-[12px] font-medium tracking-[0.14em] uppercase text-[#1D1C19] transition-colors hover:bg-[#1D1C19] hover:text-[#F9F7F3]"
                >
                  Sample Itinerary
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Planned Highlights */}
      <section className="py-24 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
          <SectionHeader
            eyebrow="Provisional Highlights"
            title="Planned Elements for Bali 2027"
            description="Every item below is subject to final confirmation before live booking opens via WeTravel."
          />
          <div className="mt-12 grid grid-cols-1 border-t border-[#E2DBD0] md:grid-cols-2 lg:grid-cols-3">
            {inclusionItems.map((item) => (
              <div key={item.id} className="border-b border-[#E2DBD0] py-7 md:pr-10">
                <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#8C674E]">
                  {item.category}
                </p>
                <h3 className="mt-2 font-display text-[24px] text-[#1D1C19]">{item.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.68] text-[#5B564D]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-[#F2EDE4] py-24 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
          <SectionHeader
            eyebrow="Visual Atmosphere"
            title="Coast, Light & Movement"
            className="mb-12"
          />
          <GalleryMosaic items={galleryItems} />
        </div>
      </section>

      {/* Future Destinations Note */}
      <section className="border-t border-[#E2DBD0] bg-[#F9F7F3] py-20">
        <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center md:px-10 lg:px-14">
          <div className="max-w-xl">
            <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#8C674E]">
              Reserve Early Interest
            </p>
            <h2 className="mt-2 font-display text-[32px] leading-tight text-[#1D1C19]">
              Join the priority waitlist for November 2027.
            </h2>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/waitlist"
              className="inline-flex min-h-[48px] items-center justify-center bg-[#1D1C19] px-8 py-3 text-[12px] font-medium tracking-[0.14em] uppercase text-[#F9F7F3] transition-colors hover:bg-[#4E5A47]"
            >
              Join the Waitlist
            </Link>
            <Link
              to="/booking"
              className="inline-flex min-h-[48px] items-center justify-center border border-[#1D1C19] px-8 py-3 text-[12px] font-medium tracking-[0.14em] uppercase text-[#1D1C19] transition-colors hover:bg-[#1D1C19] hover:text-[#F9F7F3]"
            >
              Booking Details
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
