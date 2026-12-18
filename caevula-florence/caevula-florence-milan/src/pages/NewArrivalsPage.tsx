import { useMemo, useState } from 'react';
import { ProductCard } from '@/src/components/ProductCard';
import { useStore } from '@/src/context/StoreContext';

export function NewArrivalsPage() {
  const { products } = useStore();
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const arrivals = useMemo(() => {
    const base = products.filter((p) => p.isNewArrival || p.isFeatured);
    const filtered =
      categoryFilter === 'all' ? base : base.filter((p) => p.category === categoryFilter);

    if (sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    return filtered;
  }, [products, categoryFilter, sortBy]);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
      <div className="max-w-2xl space-y-3 pb-10 border-b border-[#E8E1D7]">
        <p className="text-[11px] tracking-[0.22em] uppercase text-[#A99B8A]">
          Autumn / Winter 2026
        </p>
        <h1 className="font-serif text-4xl lg:text-5xl text-[#202020]">New Arrivals</h1>
        <p className="text-sm text-[#88847F] leading-relaxed">
          First seasonal releases from our Florence leather atelier and Milan tailoring rooms.
        </p>
      </div>

      <div className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8E1D7]">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'all', label: 'All Pieces' },
            { id: 'handbags', label: 'Handbags' },
            { id: 'ready-to-wear', label: 'Ready-to-Wear' },
            { id: 'footwear', label: 'Footwear' },
            { id: 'small-leather-goods', label: 'Small Leather' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategoryFilter(tab.id)}
              className={`px-4 py-2 text-xs tracking-[0.1em] uppercase transition-colors cursor-pointer ${
                categoryFilter === tab.id
                  ? 'bg-[#202020] text-[#F7F5F0]'
                  : 'bg-[#FFFFFF] text-[#88847F] border border-[#E8E1D7] hover:text-[#202020]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <label htmlFor="arrivals-sort" className="text-xs text-[#88847F] uppercase tracking-[0.1em]">
            Sort
          </label>
          <select
            id="arrivals-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="bg-[#FFFFFF] border border-[#E8E1D7] px-3 py-2 text-xs text-[#202020] focus:outline-none focus:border-[#202020]"
          >
            <option value="featured">Curated Order</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-12 lg:gap-x-8">
        {arrivals.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
