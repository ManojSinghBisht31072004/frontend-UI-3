import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { MEDIA_ASSETS } from '@/src/config/siteConfig';
import { inclusionItems, packageOptions } from '@/src/data/retreatData';
import { PageHero } from '@/src/components/PageHero';
import { PackageCard } from '@/src/components/PackageCard';
import { SectionHeader } from '@/src/components/SectionHeader';

export function PackagesPage() {
  return (
    <div className="bg-[#F9F7F3] text-[#1D1C19]">
      <PageHero
        eyebrow="Accommodation & Packages"
        title="Stay Somewhere Extraordinary."
        description="Explore our three editable retreat package tiers planned for Hotel Komune, Keramas, Bali. Pricing, room categories, availability counts, and confirmed inclusions will be finalized before bookings open."
        meta="Editable Placeholders · Pricing & Inclusions TBC"
        image={MEDIA_ASSETS.luxurySuite}
        imageAlt="Minimalist luxury hotel suite in warm neutral tones with arched windows"
      />

      <section className="bg-[#F2EDE4] py-24 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
          <div className="mb-10 border border-[#D8CFC0] bg-[#F9F7F3] px-6 py-4 text-[13px] leading-[1.6] text-[#5B564D]">
            <strong className="font-medium text-[#1D1C19]">Editable placeholder notice:</strong>{' '}
            No confirmed commercial rates, room inventory, or contractual inclusions are
            published yet. Values below are structured placeholders to be replaced prior to
            opening WeTravel checkout.
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {packageOptions.map((pkg) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                featured={pkg.id === 'premium'}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Clean Package Overview Comparison Table */}
      <section className="py-24 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
          <SectionHeader
            eyebrow="At a Glance"
            title="Package Structure Comparison"
            description="A clear view of planned placeholder tiers. All cells remain editable inside src/data/retreatData.ts."
          />

          <div className="mt-12 overflow-x-auto border-t border-b border-[#E2DBD0]">
            <table className="w-full min-w-[680px] text-left text-[14px]">
              <thead>
                <tr className="border-b border-[#E2DBD0] text-[11px] font-medium tracking-[0.14em] uppercase text-[#7A7368]">
                  <th className="py-4 pr-6">Element</th>
                  <th className="px-4 py-4">Essential</th>
                  <th className="px-4 py-4">Premium</th>
                  <th className="pl-4 py-4">Ultimate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DBD0] text-[#3A3732]">
                <tr>
                  <td className="py-5 pr-6 font-medium text-[#1D1C19]">Package Rate</td>
                  <td className="px-4 py-5 text-[#7A7368]">TBC (Placeholder)</td>
                  <td className="px-4 py-5 text-[#7A7368]">TBC (Placeholder)</td>
                  <td className="pl-4 py-5 text-[#7A7368]">TBC (Placeholder)</td>
                </tr>
                <tr>
                  <td className="py-5 pr-6 font-medium text-[#1D1C19]">Accommodation</td>
                  <td className="px-4 py-5">Standard / shared (TBC)</td>
                  <td className="px-4 py-5">Upgraded suite (TBC)</td>
                  <td className="pl-4 py-5">Signature private option (TBC)</td>
                </tr>
                <tr>
                  <td className="py-5 pr-6 font-medium text-[#1D1C19]">Jiu-Jitsu Sessions</td>
                  <td className="px-4 py-5">Full scheduled access</td>
                  <td className="px-4 py-5">Full scheduled access</td>
                  <td className="pl-4 py-5">Full scheduled access</td>
                </tr>
                <tr>
                  <td className="py-5 pr-6 font-medium text-[#1D1C19]">Lifestyle &amp; Recovery</td>
                  <td className="px-4 py-5">Selected gatherings (TBC)</td>
                  <td className="px-4 py-5">Expanded allowance (TBC)</td>
                  <td className="pl-4 py-5">Private curated options (TBC)</td>
                </tr>
                <tr>
                  <td className="py-5 pr-6 font-medium text-[#1D1C19]">Availability</td>
                  <td className="px-4 py-5">Waitlist priority</td>
                  <td className="px-4 py-5">Waitlist priority</td>
                  <td className="pl-4 py-5">Limited allocation</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Planned Inclusions Checklist */}
      <section className="bg-[#F2EDE4] py-24 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
          <SectionHeader
            eyebrow="Checklist"
            title="Planned Retreat Inclusions"
            description="Unconfirmed details remain subject to final retreat arrangements."
          />
          <div className="mt-12 grid grid-cols-1 gap-x-10 md:grid-cols-2 lg:grid-cols-3">
            {inclusionItems.map((item) => (
              <div key={item.id} className="border-t border-[#D8CFC0] py-6">
                <div className="flex items-start gap-3">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#4E5A47]" strokeWidth={1.6} />
                  <div>
                    <h3 className="font-display text-[22px] text-[#1D1C19]">{item.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-[1.65] text-[#5B564D]">
                      {item.description}
                    </p>
                    <p className="mt-2 text-[12px] text-[#8C674E]">{item.statusNote}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              to="/booking"
              className="inline-flex min-h-[48px] items-center justify-center bg-[#1D1C19] px-8 py-3 text-[12px] font-medium tracking-[0.14em] uppercase text-[#F9F7F3] transition-colors hover:bg-[#4E5A47]"
            >
              Proceed to Booking Desk
            </Link>
            <Link
              to="/waitlist"
              className="inline-flex min-h-[48px] items-center justify-center border border-[#1D1C19] px-8 py-3 text-[12px] font-medium tracking-[0.14em] uppercase text-[#1D1C19] transition-colors hover:bg-[#1D1C19] hover:text-[#F9F7F3]"
            >
              Join the Waitlist
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
