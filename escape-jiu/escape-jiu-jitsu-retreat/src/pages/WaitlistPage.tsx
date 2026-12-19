import { MEDIA_ASSETS, siteConfig } from '@/src/config/siteConfig';
import { PageHero } from '@/src/components/PageHero';
import { WaitlistForm } from '@/src/components/WaitlistForm';
import { EditorialImage } from '@/src/components/EditorialImage';

export function WaitlistPage() {
  return (
    <div className="bg-[#F9F7F3] text-[#1D1C19]">
      <PageHero
        eyebrow="Priority Waitlist"
        title="Be First to Experience Escape."
        description="Get early access to confirmed dates, accommodation options, instructor announcements, and WeTravel booking release for Bali — November 2027."
        meta="Hotel Komune · Keramas, Bali · November 2027"
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <div className="border border-[#E2DBD0] bg-[#F2EDE4] p-8 md:p-12">
                <h2 className="font-display text-[32px] leading-tight text-[#1D1C19]">
                  Register Your Interest
                </h2>
                <p className="mt-3 text-[14px] leading-[1.7] text-[#5B564D]">
                  Waitlist members will be notified first when package pricing, confirmed
                  dates, and official WeTravel booking links become available.
                </p>
                <div className="mt-9">
                  <WaitlistForm />
                </div>
              </div>
            </div>

            <div className="space-y-8 lg:col-span-5">
              <EditorialImage
                src={MEDIA_ASSETS.sunsetInfinityPool}
                alt="Sunset light reflected across the oceanfront pool at Hotel Komune, Bali"
                aspectClassName="aspect-[4/3]"
                fallbackTitle="Bali November 2027"
              />
              <div className="space-y-4 border-t border-[#E2DBD0] pt-6 text-[14px] leading-[1.7] text-[#5B564D]">
                <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#8C674E]">
                  What Waitlist Access Covers
                </p>
                <ul className="space-y-2.5 text-[#3A3732]">
                  <li>· First notification of confirmed November 2027 dates</li>
                  <li>· Early access to finalized package tiers &amp; room types</li>
                  <li>· Official WeTravel booking launch announcement</li>
                  <li>· Updates on future international retreat destinations</li>
                </ul>
                <p className="pt-2 text-[12px] text-[#7A7368]">
                  Note: In this frontend preview, submissions remain in local browser state
                  only and are not stored on a remote server.
                </p>
                <p className="text-[12px] text-[#7A7368]">
                  Direct inquiries:{' '}
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="underline decoration-[#CFC6B8] underline-offset-4 hover:text-[#1D1C19]"
                  >
                    {siteConfig.contact.email}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
