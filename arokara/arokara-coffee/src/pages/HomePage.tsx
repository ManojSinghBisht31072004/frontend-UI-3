import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config';
import {
  COFFEE_JOURNEY,
  COFFEE_QUALITY_SPECS,
  PROCESSING_CAPABILITIES,
  WHY_AROKARA,
} from '../data/homeData';
import { ConversionBanner } from '../components/ConversionBanner';
import { PngOriginMap } from '../components/PngOriginMap';
import { SafeImage } from '../components/SafeImage';

export function HomePage() {
  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative min-h-[78vh] w-full overflow-hidden bg-forest-deep sm:min-h-[82vh]">
        <SafeImage
          src={SITE_CONFIG.images.heroHighlands}
          alt="Lush green coffee plantations across misty mountain ridges in Kainantu, Eastern Highlands, Papua New Guinea"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#111914]/85 via-[#111914]/45 to-[#111914]/25"
        />

        <div className="relative mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-end px-6 pb-16 pt-28 sm:min-h-[82vh] lg:px-10 lg:pb-24">
          <p className="text-xs font-medium tracking-wider text-ivory/85 sm:text-sm">
            {SITE_CONFIG.locationFull}
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-[clamp(2.5rem,5vw,4.25rem)] font-medium leading-[1.06] tracking-tight text-ivory">
            From the Highlands of Papua New Guinea to the World.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/90 sm:text-lg">
            Responsibly sourced, carefully processed green coffee beans from the
            heart of Kainantu.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/coffee"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-sm bg-ivory px-6 py-3.5 text-sm font-semibold text-forest-deep transition-colors duration-150 hover:bg-linen"
            >
              <span>Explore Our Coffee</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact?type=Export%20Supply%20Enquiry"
              className="inline-flex shrink-0 items-center whitespace-nowrap rounded-sm border border-ivory/55 px-6 py-3.5 text-sm font-medium text-ivory transition-colors duration-150 hover:border-ivory hover:bg-ivory/10"
            >
              Enquire About Exports
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Introduction / About Arokara */}
      <section className="bg-ivory py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-medium tracking-wider text-umber">
                About Arokara Coffee
              </p>
              <h2 className="mt-4 font-serif text-3xl font-medium leading-[1.12] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
                Rooted in the Highlands. Connected to the World.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-ink-muted">
                Arokara Coffee is a green coffee bean processing and export
                business based in Kainantu, Eastern Highlands Province, Papua
                New Guinea. We focus on the practical fundamentals that matter
                to international buyers: attentive regional sourcing, careful
                post-harvest preparation, disciplined quality review, and clear
                export readiness.
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                Built as a direct trade interface for overseas importers,
                wholesalers, and commercial roasters, our approach values
                straightforward communication and factual specification over
                exaggeration.
              </p>
              <div className="mt-8 border-t border-rule pt-6">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-forest-deep"
                >
                  <span>Read more about Arokara Coffee</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-sm bg-linen lg:h-full lg:aspect-auto">
                <SafeImage
                  src={SITE_CONFIG.images.cherryHarvest}
                  alt="Papua New Guinean coffee farmer carefully harvesting ripe crimson Arabica cherries"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Coffee Journey */}
      <section className="border-y border-stone bg-linen py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-rule pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wider text-umber">
                Our Coffee Journey
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                Four Stages from Highland Origin to Export Readiness
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
              A clear, disciplined sequence connecting growing regions in Papua
              New Guinea with overseas green coffee markets.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {COFFEE_JOURNEY.map((step) => (
              <article key={step.index} className="flex flex-col">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-sm bg-stone">
                  <SafeImage
                    src={step.image}
                    alt={step.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-5 border-t border-rule pt-4">
                  <span className="font-mono text-xs text-umber tabular-nums">
                    {step.index}
                  </span>
                  <h3 className="mt-1.5 font-serif text-2xl font-medium text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-snug text-ink">
                    {step.summary}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {step.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Processing Capabilities */}
      <section className="bg-ivory py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-umber">
              Processing Capabilities
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
              Structured Green Bean Preparation
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Each step is presented around our operational focus. Specific
              equipment, volumes, and process parameters are marked as editable
              placeholders until confirmed.
            </p>
          </div>

          <div className="mt-14 divide-y divide-rule border-y border-rule">
            {PROCESSING_CAPABILITIES.map((cap, idx) => (
              <div
                key={cap.index}
                className="grid items-stretch gap-8 py-10 lg:grid-cols-12 lg:gap-12 lg:py-12"
              >
                <div className="flex flex-col justify-center lg:col-span-7">
                  <span className="font-mono text-xs text-ink-soft tabular-nums">
                    {cap.index} / Capability
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-ink sm:text-3xl">
                    {cap.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
                    {cap.description}
                  </p>
                  <p className="mt-4 text-xs text-ink-soft">{cap.notes}</p>
                </div>
                <div
                  className={`lg:col-span-5 ${
                    idx % 2 === 1 ? 'lg:order-first' : ''
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-sm bg-linen lg:h-full lg:aspect-auto">
                    <SafeImage
                      src={cap.image}
                      alt={cap.imageAlt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex justify-end">
            <Link
              to="/processing"
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-forest-deep"
            >
              <span>View Processing &amp; Quality Details</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Coffee & Quality */}
      <section className="border-t border-stone bg-cream py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-wider text-umber">
                Coffee &amp; Quality
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                Origin &amp; Specification Framework
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                The specification framework below is structured for quick
                updating with verified harvest-year details. Unknown technical
                values are clearly identified as placeholders.
              </p>

              <div className="mt-8 aspect-[4/3] w-full overflow-hidden rounded-sm bg-linen">
                <SafeImage
                  src={SITE_CONFIG.images.greenBeans}
                  alt="Sorted raw unroasted green Arabica coffee beans on natural jute cloth"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-6">
                <Link
                  to="/coffee"
                  className="inline-flex items-center gap-2 rounded-sm bg-forest px-5 py-3 text-sm font-medium text-ivory transition-colors hover:bg-forest-deep"
                >
                  <span>Explore Our Coffee</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <dl className="divide-y divide-rule border-y border-rule">
                {COFFEE_QUALITY_SPECS.map((spec) => (
                  <div
                    key={spec.id}
                    className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-6"
                  >
                    <dt className="text-sm font-semibold text-ink sm:col-span-4">
                      {spec.label}
                    </dt>
                    <dd className="sm:col-span-8">
                      <p className="text-sm font-medium text-ink sm:text-base">
                        {spec.value}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                        {spec.placeholderNote}
                      </p>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Why Arokara Coffee */}
      <section className="border-t border-stone bg-ivory py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-umber">
              Why Arokara Coffee
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
              Grounded Fundamentals for Commercial Buyers
            </h2>
          </div>

          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_AROKARA.map((item) => (
              <div
                key={item.index}
                className="border-t border-rule pt-6"
              >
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

      {/* 7. Papua New Guinea Origin */}
      <section className="border-t border-stone bg-linen py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-wider text-umber">
                Papua New Guinea Origin
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.12] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
                Discover Coffee from Papua New Guinea’s Eastern Highlands.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                Situated in the rugged mountain corridors of the Eastern
                Highlands, Kainantu sits amidst cool highland air, rich valley
                soils, and long-standing agricultural communities shaped by the
                terrain.
              </p>
            </div>
          </div>

          <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-sm bg-stone lg:h-full lg:aspect-auto">
                <SafeImage
                  src={SITE_CONFIG.images.highlandsValley}
                  alt="Sweeping panoramic view of the Eastern Highlands valley near Kainantu, Papua New Guinea"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <PngOriginMap variant="light" />
              <div className="border-t border-rule pt-4 text-xs leading-relaxed text-ink-soft">
                <span className="font-medium text-ink">
                  Regional Context:
                </span>{' '}
                Kainantu lies along the eastern approach to Papua New Guinea’s
                central highlands corridor, connected overland toward the
                coastal port region of Lae.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. International Buyers CTA */}
      <ConversionBanner />
    </div>
  );
}
