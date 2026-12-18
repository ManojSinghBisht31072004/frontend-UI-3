import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EditorialImage } from '@/src/components/EditorialImage';
import { useStore } from '@/src/context/StoreContext';
import { LOOKBOOK_PLATES } from '@/src/data/lookbook';
import { formatPrice } from '@/src/utils/format';

export function EditorialPage() {
  const { products } = useStore();

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16 space-y-16">
      <div className="max-w-2xl space-y-3 pb-10 border-b border-[#E8E1D7]">
        <p className="text-[11px] tracking-[0.22em] uppercase text-[#A99B8A]">
          Autumn / Winter 2026 Campaign
        </p>
        <h1 className="font-serif text-4xl lg:text-5xl text-[#202020]">
          Editorial Lookbook
        </h1>
        <p className="text-sm text-[#88847F] leading-relaxed">
          Photographed across Milanese limestone courtyards and our Florentine workshop. Select any featured piece below each plate to view craftsmanship specifications.
        </p>
      </div>

      <div className="space-y-20">
        {LOOKBOOK_PLATES.map((plate) => {
          const featured = plate.featuredProductIds
            .map((id) => products.find((p) => p.id === id))
            .filter((p): p is NonNullable<typeof p> => Boolean(p));

          return (
            <article key={plate.id} className="space-y-8 pb-16 border-b border-[#E8E1D7] last:border-b-0">
              <div className="aspect-[16/9] bg-[#EAE4DA] overflow-hidden">
                <EditorialImage
                  src={plate.image}
                  alt={plate.title}
                  className="w-full h-full object-cover"
                  containerClassName="w-full h-full"
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-6 space-y-3">
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#A99B8A]">
                    {plate.plateNumber} · {plate.location}
                  </p>
                  <h2 className="font-serif text-3xl lg:text-4xl text-[#202020]">
                    {plate.title}
                  </h2>
                  <p className="text-sm text-[#88847F] leading-relaxed max-w-xl">
                    {plate.caption}
                  </p>
                  <div className="pt-2">
                    <Link
                      to={`/collections`}
                      className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-[#202020] border-b border-[#202020] pb-1"
                    >
                      Explore Collection <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {featured.map((item) => (
                    <Link
                      key={item.id}
                      to={`/product/${item.slug}`}
                      className="flex items-center gap-4 p-4 bg-[#FFFFFF] border border-[#E8E1D7] hover:border-[#202020] transition-colors"
                    >
                      <div className="w-16 h-20 bg-[#EFECE5] shrink-0 overflow-hidden">
                        <EditorialImage
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                          containerClassName="w-full h-full"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] tracking-[0.14em] uppercase text-[#88847F]">
                          {item.categoryLabel}
                        </p>
                        <p className="font-serif text-lg text-[#202020] truncate">{item.name}</p>
                        <p className="text-xs text-[#202020] tabular-nums mt-1">
                          {formatPrice(item.price)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
