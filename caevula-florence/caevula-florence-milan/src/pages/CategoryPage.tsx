import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ProductCard } from '@/src/components/ProductCard';
import { useStore } from '@/src/context/StoreContext';
import { DepartmentSlug } from '@/src/types';

const DEPARTMENT_META: Record<
  DepartmentSlug,
  { title: string; subtitle: string }
> = {
  all: {
    title: 'Complete Collection',
    subtitle: 'Every piece crafted between Florence and Milan.',
  },
  'leather-goods': {
    title: 'Leather Goods',
    subtitle: 'Hand-built handbags, bridle belts, and edge-painted small leather pieces.',
  },
  handbags: {
    title: 'Handbags',
    subtitle: 'Structured Tuscan calfskin and unlined suede architecture.',
  },
  'ready-to-wear': {
    title: 'Ready-to-Wear',
    subtitle: 'Double-faced cashmere outerwear, Biella gabardine, and Como silk.',
  },
  footwear: {
    title: 'Footwear',
    subtitle: 'Hand-lasted Italian loafers and stacked leather soles.',
  },
  'small-leather-goods': {
    title: 'Small Leather Goods',
    subtitle: 'Sand-cast solid brass buckles and folded French box calfskin.',
  },
};

export function CategoryPage() {
  const { slug = 'all' } = useParams<{ slug: string }>();
  const { products } = useStore();
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const normalizedSlug = (
    slug in DEPARTMENT_META ? slug : 'all'
  ) as DepartmentSlug;
  const meta = DEPARTMENT_META[normalizedSlug];

  const items = useMemo(() => {
    let list = products.filter((p) => {
      if (normalizedSlug === 'all') return true;
      if (normalizedSlug === 'leather-goods') {
        return p.category === 'handbags' || p.category === 'small-leather-goods';
      }
      return p.category === normalizedSlug;
    });

    if (onlyAvailable) {
      list = list.filter((p) => p.availability === 'in-stock');
    }

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [products, normalizedSlug, onlyAvailable, sortBy]);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
      <div className="space-y-3 pb-8 border-b border-[#E8E1D7]">
        <p className="text-[11px] tracking-[0.22em] uppercase text-[#A99B8A]">
          CAEVULA Catalog · <span className="tabular-nums">{items.length}</span> Pieces
        </p>
        <h1 className="font-serif text-4xl lg:text-5xl text-[#202020]">{meta.title}</h1>
        <p className="text-sm text-[#88847F] max-w-xl">{meta.subtitle}</p>
      </div>

      <div className="py-6 border-b border-[#E8E1D7] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {(Object.keys(DEPARTMENT_META) as DepartmentSlug[]).map((dept) => (
            <Link
              key={dept}
              to={`/category/${dept}`}
              className={`px-3.5 py-2 text-xs tracking-[0.1em] uppercase transition-colors ${
                normalizedSlug === dept
                  ? 'bg-[#202020] text-[#F7F5F0]'
                  : 'bg-[#FFFFFF] text-[#88847F] border border-[#E8E1D7] hover:text-[#202020]'
              }`}
            >
              {DEPARTMENT_META[dept].title}
            </Link>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <label className="inline-flex items-center gap-2 text-xs text-[#202020] cursor-pointer">
            <input
              type="checkbox"
              checked={onlyAvailable}
              onChange={(e) => setOnlyAvailable(e.target.checked)}
              className="accent-[#202020] w-4 h-4"
            />
            Immediate Dispatch Only
          </label>

          <select
            aria-label="Sort products"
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

      {items.length === 0 ? (
        <div className="py-20 text-center space-y-4">
          <p className="font-serif text-2xl text-[#202020]">No pieces match this filter.</p>
          <button
            type="button"
            onClick={() => setOnlyAvailable(false)}
            className="text-xs tracking-[0.14em] uppercase border-b border-[#202020] pb-1 cursor-pointer"
          >
            Reset Availability Filter
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-12">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
