import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/src/components/Button';
import { EditorialImage } from '@/src/components/EditorialImage';

const PILLARS = [
  {
    index: '01',
    title: 'Tuscan Vegetable Tanning',
    detail:
      'Every hide is slow-tanned in chestnut and mimosa bark drums along the Arno valley, preserving open pores that deepen in warmth with every year of carry.',
  },
  {
    index: '02',
    title: 'Two-Needle Saddle Stitching',
    detail:
      'Our leatherworkers join structural panels exclusively by hand using waxed Irish linen cord—creating independent lock-stitches that resist unraveling across decades.',
  },
  {
    index: '03',
    title: 'Biella Double-Faced Tailoring',
    detail:
      'Woven cashmere and virgin wool fabrics are hand-split along every seam edge and blind-stitched internally so coats drape effortlessly without stiff interlining.',
  },
];

export function BrandStoryPage() {
  return (
    <div>
      <section className="border-b border-[#E8E1D7]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 xl:p-20 flex flex-col justify-center space-y-6">
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#A99B8A]">
              The Atelier · Florence &amp; Milan
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl leading-[1.08] text-[#202020] [text-wrap:balance]">
              Made with intention. Designed to endure.
            </h1>
            <p className="text-sm sm:text-base text-[#88847F] leading-relaxed max-w-lg">
              CAEVULA was established between a sunlit leather bench in Florence’s Oltrarno quarter and an architectural tailoring studio in Milan. We reject seasonal excess in favor of disciplined proportions and noble raw materials.
            </p>
            <div>
              <Link to="/collections">
                <Button>
                  Explore Permanent Archive <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:min-h-[560px] bg-[#EAE4DA] overflow-hidden">
            <EditorialImage
              src="/images/atelier-craftsmanship.png"
              alt="Florence master artisan hand-stitching leather"
              className="w-full h-full object-cover"
              containerClassName="w-full h-full"
            />
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
          {PILLARS.map((pillar) => (
            <div key={pillar.index} className="space-y-4 pt-6 border-t border-[#E8E1D7]">
              <span className="font-serif text-2xl text-[#A99B8A] tabular-nums">
                {pillar.index}
              </span>
              <h2 className="font-serif text-2xl text-[#202020]">{pillar.title}</h2>
              <p className="text-sm text-[#88847F] leading-relaxed">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-[#E8E1D7] bg-[#FFFFFF]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 aspect-[16/10] bg-[#EAE4DA] overflow-hidden">
            <EditorialImage
              src="/images/hero-editorial.png"
              alt="Milan architectural street study"
              className="w-full h-full object-cover"
              containerClassName="w-full h-full"
            />
          </div>
          <div className="lg:col-span-5 p-8 sm:p-12 lg:p-16 flex flex-col justify-center space-y-5">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#A99B8A]">
              Heritage &amp; Repair
            </p>
            <h2 className="font-serif text-3xl text-[#202020]">
              Lifetime Atelier Stewardship
            </h2>
            <p className="text-sm text-[#88847F] leading-relaxed">
              Every CAEVULA bag carries an embossed workshop mark entitling its owner to complimentary edge re-burnishing, stitch inspection, and conditioning at our Via dei Serragli atelier.
            </p>
            <Link
              to="/editorial"
              className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-[#202020] border-b border-[#202020] pb-1 w-fit"
            >
              View Autumn / Winter Lookbook <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
