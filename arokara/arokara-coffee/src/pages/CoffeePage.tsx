import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config';
import { COFFEE_TABS } from '../data/coffeeData';
import { ConversionBanner } from '../components/ConversionBanner';
import { HorizontalTabs } from '../components/HorizontalTabs';
import { SafeImage } from '../components/SafeImage';

export function CoffeePage() {
  const [activeTabId, setActiveTabId] = useState(COFFEE_TABS[0].id);
  const currentTab =
    COFFEE_TABS.find((t) => t.id === activeTabId) ?? COFFEE_TABS[0];

  return (
    <div>
      {/* Editorial Split Hero */}
      <section className="border-b border-stone bg-linen py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-medium tracking-wider text-umber">
                Our Coffee · Green Arabica
              </p>
              <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
                Highland Green Coffee Prepared for Export.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                Explore the origin profile, specification framework, and
                packaging options for green coffee beans prepared in Kainantu,
                Papua New Guinea.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact?type=Sample%20Request"
                  className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-sm bg-forest px-6 py-3 text-sm font-medium text-ivory transition-colors hover:bg-forest-deep"
                >
                  <span>Request Sample Discussion</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/processing"
                  className="text-sm font-semibold text-ink underline-offset-4 hover:text-forest hover:underline"
                >
                  View Processing Standards
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-sm bg-stone lg:h-full lg:aspect-auto">
                <SafeImage
                  src={SITE_CONFIG.images.greenBeans}
                  alt="Raw unroasted green Arabica coffee beans on natural woven jute"
                  loading="eager"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Horizontal Tabbed Specification Area */}
      <section className="bg-ivory py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <HorizontalTabs
            ariaLabel="Coffee information sections"
            tabs={COFFEE_TABS.map((t) => ({ id: t.id, label: t.label }))}
            activeId={activeTabId}
            onChange={setActiveTabId}
          />

          <div
            role="tabpanel"
            id={`panel-${currentTab.id}`}
            aria-labelledby={`tab-${currentTab.id}`}
            className="mt-12"
          >
            <div className="grid items-start gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2 className="font-serif text-3xl font-medium leading-tight text-ink sm:text-4xl">
                  {currentTab.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {currentTab.lead}
                </p>

                {currentTab.image && (
                  <div className="mt-8 aspect-[4/3] w-full overflow-hidden rounded-sm bg-linen">
                    <SafeImage
                      src={currentTab.image}
                      alt={currentTab.imageAlt ?? currentTab.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <div className="mt-8 rounded-sm border border-rule bg-cream p-5 text-xs leading-relaxed text-ink-muted">
                  <strong className="text-ink">Buyer Note:</strong> Current crop
                  specifications, screen sizes, and moisture measurements should
                  be verified directly against each active lot offer sheet prior
                  to contract.
                </div>
              </div>

              <div className="lg:col-span-7">
                <dl className="divide-y divide-rule border-y border-rule">
                  {currentTab.details.map((detail) => (
                    <div
                      key={detail.heading}
                      className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-6"
                    >
                      <dt className="sm:col-span-4">
                        <span className="block text-sm font-semibold text-ink">
                          {detail.heading}
                        </span>
                        {detail.meta && (
                          <span className="mt-1 block text-xs text-ink-soft">
                            {detail.meta}
                          </span>
                        )}
                      </dt>
                      <dd className="text-sm leading-relaxed text-ink-muted sm:col-span-8 sm:text-base">
                        {detail.body}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ConversionBanner
        headline="Need Current Lot Specifications or Sample Availability?"
        description="Contact our team with your preferred grade, processing style, and destination market to start a direct green coffee enquiry."
        buttonLabel="Enquire About Our Coffee"
        to="/contact?type=Pricing%20%26%20Availability"
      />
    </div>
  );
}
