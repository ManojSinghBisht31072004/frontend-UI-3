import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/src/components/Button';
import { EditorialImage } from '@/src/components/EditorialImage';
import { COLLECTIONS } from '@/src/data/collections';

export function CollectionsPage() {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16 space-y-14">
      <div className="max-w-2xl space-y-3 pb-10 border-b border-[#E8E1D7]">
        <p className="text-[11px] tracking-[0.22em] uppercase text-[#A99B8A]">
          Seasonal &amp; Permanent Archives
        </p>
        <h1 className="font-serif text-4xl lg:text-5xl text-[#202020]">Collections</h1>
        <p className="text-sm text-[#88847F] leading-relaxed">
          Three distinct disciplines uniting Tuscan saddlery, Biella wool tailoring, and quiet architectural form.
        </p>
      </div>

      <div className="space-y-16">
        {COLLECTIONS.map((col, idx) => (
          <article
            key={col.id}
            className="grid grid-cols-1 lg:grid-cols-12 border border-[#E8E1D7] bg-[#FFFFFF] items-stretch"
          >
            <div
              className={`lg:col-span-7 aspect-[16/10] bg-[#EFECE5] overflow-hidden ${
                idx % 2 === 1 ? 'lg:order-2' : ''
              }`}
            >
              <EditorialImage
                src={col.image}
                alt={col.title}
                className="w-full h-full object-cover"
                containerClassName="w-full h-full"
              />
            </div>

            <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#A99B8A]">
                  {col.season} · {col.productCount} Pieces
                </p>
                <h2 className="font-serif text-3xl lg:text-4xl text-[#202020]">{col.title}</h2>
                <p className="text-sm font-medium text-[#202020]">{col.subtitle}</p>
                <p className="text-sm text-[#88847F] leading-relaxed">{col.description}</p>
              </div>

              <div className="pt-4 border-t border-[#E8E1D7] flex items-center justify-between gap-4">
                <Link to={`/category/${col.filterCategory}`}>
                  <Button>
                    Explore Collection <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </Link>
                <Link
                  to="/editorial"
                  className="text-xs tracking-[0.12em] uppercase text-[#88847F] hover:text-[#202020]"
                >
                  Lookbook
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
