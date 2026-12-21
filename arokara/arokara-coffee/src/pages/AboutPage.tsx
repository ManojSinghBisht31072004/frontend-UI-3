import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config';
import { ABOUT_PRINCIPLES, BUSINESS_PROFILE_ROWS } from '../data/aboutData';
import { ConversionBanner } from '../components/ConversionBanner';
import { SafeImage } from '../components/SafeImage';

export function AboutPage() {
  return (
    <div>
      {/* Editorial Header */}
      <section className="border-b border-stone bg-linen py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-xs font-medium tracking-wider text-umber">
            About Us · {SITE_CONFIG.locationShort}
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
            Dedicated to Highland Green Coffee Processing &amp; Export.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Arokara Coffee operates from Kainantu in Papua New Guinea’s Eastern
            Highlands, focusing on responsible sourcing, structured green bean
            preparation, and direct international trade enquiries.
          </p>
        </div>
      </section>

      {/* Wide Editorial Landscape */}
      <section className="bg-ivory pt-14 lg:pt-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <figure>
            <div className="aspect-[16/9] w-full overflow-hidden rounded-sm bg-linen lg:aspect-[21/9]">
              <SafeImage
                src={SITE_CONFIG.images.highlandsValley}
                alt="Mountain ridges and forested valley in the Eastern Highlands of Papua New Guinea"
                loading="eager"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-ink-soft">
              <span>Eastern Highlands Province, Papua New Guinea</span>
              <span className="font-mono tabular-nums">
                {SITE_CONFIG.coordinates}
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Company Overview Split */}
      <section className="bg-ivory py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-sm bg-linen lg:h-full lg:aspect-auto">
                <SafeImage
                  src={SITE_CONFIG.images.cherryHarvest}
                  alt="Highland farmer selecting ripe red coffee cherries"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-medium tracking-wider text-umber">
                Our Role in the Supply Chain
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-ink sm:text-4xl">
                Connecting Regional Coffee Preparation with Global Markets
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink-muted">
                As a green coffee bean processor and exporter, Arokara Coffee
                sits between Papua New Guinea’s highland harvest and overseas
                commercial coffee buyers. Our focus is keeping handling,
                preparation, quality checking, and export readiness clear and
                dependable.
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                [Editable Company Background: Replace this paragraph with
                Arokara Coffee’s verified story, founding background, and grower
                network overview. Avoid adding unconfirmed dates, historical
                milestones, or annual export volumes.]
              </p>
              <div className="mt-8 flex flex-wrap gap-6 border-t border-rule pt-6">
                <Link
                  to="/processing"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-forest-deep"
                >
                  <span>Processing &amp; Quality</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/export"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-forest"
                >
                  <span>Export Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guiding Principles */}
      <section className="border-y border-stone bg-linen py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wider text-umber">
              Operating Principles
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-ink sm:text-4xl">
              How We Approach Every Relationship
            </h2>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {ABOUT_PRINCIPLES.map((item) => (
              <div key={item.index} className="border-t border-rule pt-6">
                <span className="font-mono text-xs text-umber tabular-nums">
                  {item.index}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-medium text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editable Business Profile Ledger */}
      <section className="bg-ivory py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium tracking-wider text-umber">
                Business Profile
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-ink">
                Company Summary
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                This summary table keeps corporate details editable in one data
                file without inventing unverified licenses or metrics.
              </p>
            </div>
            <div className="lg:col-span-8">
              <dl className="divide-y divide-rule border-y border-rule">
                {BUSINESS_PROFILE_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className="grid gap-1.5 py-5 sm:grid-cols-12 sm:gap-6"
                  >
                    <dt className="text-sm font-semibold text-ink sm:col-span-4">
                      {row.label}
                    </dt>
                    <dd className="sm:col-span-8">
                      <p className="text-sm text-ink sm:text-base">
                        {row.value}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-soft">{row.note}</p>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <ConversionBanner
        headline="Interested in Learning More About Arokara Coffee?"
        description="Reach out directly to discuss sourcing requirements, company details, or upcoming green coffee enquiries."
      />
    </div>
  );
}
