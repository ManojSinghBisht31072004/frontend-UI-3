import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config';
import {
  FACILITY_EDITABLE_NOTES,
  PROCESSING_TABS,
} from '../data/processingData';
import { ConversionBanner } from '../components/ConversionBanner';
import { HorizontalTabs } from '../components/HorizontalTabs';
import { SafeImage } from '../components/SafeImage';

export function ProcessingPage() {
  const [activePhase, setActivePhase] = useState(PROCESSING_TABS[0].id);
  const currentPhase =
    PROCESSING_TABS.find((p) => p.id === activePhase) ?? PROCESSING_TABS[0];

  return (
    <div>
      {/* Full-Width Drying Station Hero */}
      <section className="relative min-h-[52vh] w-full overflow-hidden bg-forest-deep">
        <SafeImage
          src={SITE_CONFIG.images.wetMill}
          alt="Washed parchment coffee drying on sunlit raised mesh beds in Papua New Guinea"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#111914]/85 via-[#111914]/45 to-[#111914]/25"
        />
        <div className="relative mx-auto flex min-h-[52vh] max-w-7xl flex-col justify-end px-6 pb-14 pt-24 lg:px-10 lg:pb-20">
          <p className="text-xs font-medium tracking-wider text-ivory/80">
            Processing &amp; Quality
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-medium leading-[1.08] tracking-tight text-ivory sm:text-5xl">
            Careful Preparation from Cherry Intake to Graded Green Coffee.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ivory/88">
            An honest overview of the processing, drying, sorting, and quality
            review stages supporting export-ready green bean lots.
          </p>
        </div>
      </section>

      {/* Interactive Phase Tabs */}
      <section className="bg-ivory py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-umber">
              Workflow Overview
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-ink sm:text-4xl">
              Step Through Each Processing Stage
            </h2>
          </div>

          <HorizontalTabs
            ariaLabel="Processing workflow stages"
            tabs={PROCESSING_TABS.map((p) => ({ id: p.id, label: p.label }))}
            activeId={activePhase}
            onChange={setActivePhase}
          />

          <div
            role="tabpanel"
            id={`panel-${currentPhase.id}`}
            aria-labelledby={`tab-${currentPhase.id}`}
            className="mt-12 grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14"
          >
            <div className="flex flex-col justify-center lg:col-span-6">
              <h3 className="font-serif text-3xl font-medium text-ink">
                {currentPhase.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                {currentPhase.lead}
              </p>

              <div className="mt-8 space-y-6 border-t border-rule pt-6">
                {currentPhase.details.map((detail) => (
                  <div key={detail.heading}>
                    <h4 className="text-sm font-semibold text-ink">
                      {detail.heading}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                      {detail.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-sm bg-linen lg:h-full lg:aspect-auto">
                <SafeImage
                  src={currentPhase.image ?? SITE_CONFIG.images.wetMill}
                  alt={currentPhase.imageAlt ?? currentPhase.title}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editable Facility Notes */}
      <section className="border-y border-stone bg-linen py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-rule pb-8 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-wider text-umber">
                Transparency First
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-ink sm:text-4xl">
                Facility &amp; Compliance Placeholders
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-ink-muted">
              No unverified equipment lists, throughput claims, or certificates
              are published in this prototype. Populate the fields below once
              documentation is confirmed.
            </p>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {FACILITY_EDITABLE_NOTES.map((item) => (
              <div key={item.heading} className="border-t border-rule pt-5">
                <h3 className="text-sm font-semibold text-ink">
                  {item.heading}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Pairing */}
      <section className="bg-ivory py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-6 md:grid-cols-2">
            <figure>
              <div className="aspect-[4/3] w-full overflow-hidden rounded-sm bg-linen">
                <SafeImage
                  src={SITE_CONFIG.images.cherryHarvest}
                  alt="Ripe coffee cherries harvested in the highlands"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-ink-soft">
                Harvested ripe cherry intake
              </figcaption>
            </figure>
            <figure>
              <div className="aspect-[4/3] w-full overflow-hidden rounded-sm bg-linen">
                <SafeImage
                  src={SITE_CONFIG.images.greenBeans}
                  alt="Sorted milled green coffee beans prepared for grading"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-ink-soft">
                Sorted green coffee prior to export bagging
              </figcaption>
            </figure>
          </div>

          <div className="mt-12 flex justify-end border-t border-rule pt-8">
            <Link
              to="/export"
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-forest-deep"
            >
              <span>Continue to Export Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <ConversionBanner
        headline="Have Questions About Our Processing Approach?"
        description="Send us a processing information enquiry and outline the requirements for your roasting or importing program."
        buttonLabel="Request Processing Info"
        to="/contact?type=Processing%20Information"
      />
    </div>
  );
}
