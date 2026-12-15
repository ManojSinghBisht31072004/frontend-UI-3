import { PageHeader } from '@/components/PageHeader';
import { WhyChooseSection } from '@/components/WhyChooseSection';
import { GallerySection } from '@/components/GallerySection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { FinalCtaSection } from '@/components/FinalCtaSection';
import { SmartImage } from '@/components/SmartImage';

const STUDIO_SPECS = [
  {
    label: 'Water Filtration',
    value: '0-PPM Spot-Free Deionized Tank',
    note: 'Prevents mineral water spotting even on dark clear coat in bright sunlight.',
  },
  {
    label: 'Surface Chemistry',
    value: 'pH-Neutral & Silicone-Free',
    note: 'Safe for ceramic coatings, matte PPF, open-pore wood, and Alcantara.',
  },
  {
    label: 'Towel Protocol',
    value: 'Single-Vehicle Edgeless Microfiber',
    note: 'Dedicated plush towels segregated by paint, wheels, glass, and interior.',
  },
  {
    label: 'Inspection Lighting',
    value: 'CRI 96+ Color-Match LEDs',
    note: 'Exposes hidden swirls, residue, or high spots prior to vehicle handoff.',
  },
];

export function AboutPage() {
  return (
    <main className="bg-white">
      <PageHeader
        kicker="About Veloce Detail"
        title="A Boutique Detailing Studio, Engineered to Come to You."
        description="We founded Veloce Detail for vehicle owners who expect studio-grade care without losing half a workday to drop-offs, loaner cars, or rushed tunnel washes."
      />

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-stretch gap-10 lg:grid-cols-12">
            <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-[#EEF5FF] shadow-sm lg:col-span-6">
              <SmartImage
                src="/images/bmw-interior-cabin.jpg"
                alt="Sunlit spotless BMW M4 interior restored to factory-matte perfection"
                fallbackTitle="Mobile Studio Standards"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-center space-y-6 lg:col-span-6">
              <div>
                <p className="text-xs font-bold tracking-[0.14em] text-[#0B68F5]">
                  INSIDE OUR MOBILE UNIT
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B1528]">
                  Equipment That Respects Modern Finishes.
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {STUDIO_SPECS.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-2xl border border-slate-200/90 bg-[#F7FAFF] p-5"
                  >
                    <p className="text-xs font-bold text-[#0B68F5]">{spec.label}</p>
                    <p className="mt-1.5 font-display text-base font-bold text-[#0B1528]">
                      {spec.value}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">{spec.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhyChooseSection />
      <GallerySection />
      <TestimonialsSection />
      <FinalCtaSection />
    </main>
  );
}
