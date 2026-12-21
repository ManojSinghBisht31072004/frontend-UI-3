import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SITE_CONFIG } from '../config';
import {
  EXPORT_FAQS,
  EXPORT_LOGISTICS_PLACEHOLDERS,
  EXPORT_WORKFLOW,
} from '../data/exportData';
import { ConversionBanner } from '../components/ConversionBanner';
import { PngOriginMap } from '../components/PngOriginMap';
import { SafeImage } from '../components/SafeImage';

export function ExportPage() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(EXPORT_FAQS[0].id);

  return (
    <div>
      {/* Export Warehouse Split Header */}
      <section className="border-b border-stone bg-linen py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-medium tracking-wider text-umber">
                Export Services · International Buyers
              </p>
              <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
                Structured Preparation for International Green Coffee Supply.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                From initial sourcing enquiry through lot review, bagging, and
                shipping coordination, Arokara Coffee supports direct trade
                conversations from Kainantu, Papua New Guinea.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-sm bg-stone lg:h-full lg:aspect-auto">
                <SafeImage
                  src={SITE_CONFIG.images.exportSacks}
                  alt="Clean export warehouse stacked with unmarked natural jute coffee sacks"
                  loading="eager"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Stage Export Workflow */}
      <section className="bg-ivory py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-umber">
              Export Workflow
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-ink sm:text-4xl">
              From Initial Enquiry to Dispatch
            </h2>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {EXPORT_WORKFLOW.map((stage) => (
              <div key={stage.index} className="border-t border-rule pt-6">
                <span className="font-mono text-xs text-umber tabular-nums">
                  {stage.index}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-medium text-ink">
                  {stage.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Logistics Table + PNG Origin Map */}
      <section className="border-y border-stone bg-cream py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-wider text-umber">
                Shipping &amp; Documentation
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-ink sm:text-4xl">
                Commercial Export Parameters
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-muted">
                All terms below are editable placeholders for confirmed ports,
                Incoterms, minimum order quantities, and export paperwork.
              </p>

              <dl className="mt-8 divide-y divide-rule border-y border-rule">
                {EXPORT_LOGISTICS_PLACEHOLDERS.map((row) => (
                  <div
                    key={row.label}
                    className="grid gap-1.5 py-5 sm:grid-cols-12 sm:gap-6"
                  >
                    <dt className="text-sm font-semibold text-ink sm:col-span-4">
                      {row.label}
                    </dt>
                    <dd className="text-sm leading-relaxed text-ink-muted sm:col-span-8">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-5">
              <PngOriginMap variant="light" />
            </div>
          </div>
        </div>
      </section>

      {/* Buyer FAQs */}
      <section className="bg-ivory py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <div className="text-center">
            <p className="text-xs font-medium tracking-wider text-umber">
              Frequently Asked Questions
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-ink sm:text-4xl">
              Information for Overseas Buyers
            </h2>
          </div>

          <div className="mt-10 divide-y divide-rule border-y border-rule">
            {EXPORT_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenFaqId(isOpen ? null : faq.id)
                    }
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-medium text-ink transition-colors hover:text-forest"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-ink-soft transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-forest' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-6 pr-8 text-sm leading-relaxed text-ink-muted">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ConversionBanner
        headline="Ready to Discuss Export Requirements?"
        description="Share your destination market, volume estimate, and preferred coffee specifications to open an enquiry."
        buttonLabel="Start an Export Enquiry"
        to="/contact?type=Export%20Supply%20Enquiry"
      />
    </div>
  );
}
