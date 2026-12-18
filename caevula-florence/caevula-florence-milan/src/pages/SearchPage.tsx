import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { ProductCard } from '@/src/components/ProductCard';
import { useStore } from '@/src/context/StoreContext';

const POPULAR_SEARCHES = ['Atelier Tote', 'Cashmere Coat', 'Loafer', 'Brass Belt', 'Silk'];
const COLOR_FILTERS = ['All', 'Dark Espresso', 'Warm Sand', 'Warm Taupe', 'Cognac', 'Deep Bordeaux', 'Ivory'];

export function SearchPage() {
  const { products, recentSearches, addRecentSearch, clearRecentSearches } = useStore();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(3000);
  const [colorFilter, setColorFilter] = useState<string>('All');
  const [availability, setAvailability] = useState<'all' | 'in-stock' | 'limited-edition'>('all');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      const matchesCategory = category === 'all' || p.category === category;
      const matchesPrice = p.price <= maxPrice;
      const matchesColor =
        colorFilter === 'All' || p.colors.some((c) => c.name === colorFilter);
      const matchesAvail = availability === 'all' || p.availability === availability;
      return matchesQuery && matchesCategory && matchesPrice && matchesColor && matchesAvail;
    });
  }, [products, query, category, maxPrice, colorFilter, availability]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      addRecentSearch(query.trim());
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16 space-y-10">
      <div className="max-w-3xl space-y-6">
        <p className="text-[11px] tracking-[0.22em] uppercase text-[#A99B8A]">
          Catalog Archive
        </p>
        <h1 className="font-serif text-4xl lg:text-5xl text-[#202020]">Search &amp; Filters</h1>

        <form onSubmit={handleSubmit} className="relative">
          <Search className="w-4 h-4 text-[#88847F] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search calfskin totes, cashmere coats, loafers, or materials..."
            aria-label="Search CAEVULA catalog"
            className="w-full bg-[#FFFFFF] border border-[#E8E1D7] pl-11 pr-11 py-3.5 text-sm text-[#202020] placeholder:text-[#88847F] focus:outline-none focus:border-[#202020]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search query"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-[#88847F] hover:text-[#202020] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </form>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
          <span className="uppercase tracking-[0.12em] text-[#88847F]">Popular:</span>
          {POPULAR_SEARCHES.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => {
                setQuery(term);
                addRecentSearch(term);
              }}
              className="text-[#202020] hover:text-[#88847F] border-b border-transparent hover:border-[#202020] transition-colors cursor-pointer"
            >
              {term}
            </button>
          ))}
        </div>

        {recentSearches.length > 0 && (
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            <span className="uppercase tracking-[0.12em] text-[#88847F]">Recent:</span>
            {recentSearches.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="text-[#88847F] hover:text-[#202020] cursor-pointer"
              >
                {term}
              </button>
            ))}
            <button
              type="button"
              onClick={clearRecentSearches}
              className="text-[11px] uppercase tracking-[0.1em] text-[#A99B8A] hover:text-[#202020] cursor-pointer"
            >
              Clear
            </button>
          </div>
        )}
      </div>

      {/* Filters Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-6 bg-[#FFFFFF] border border-[#E8E1D7]">
        <div className="space-y-1.5">
          <label htmlFor="filter-cat" className="block text-[11px] tracking-[0.14em] uppercase text-[#88847F]">
            Category
          </label>
          <select
            id="filter-cat"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-[#F7F5F0] border border-[#E8E1D7] px-3 py-2.5 text-xs text-[#202020]"
          >
            <option value="all">All Departments</option>
            <option value="handbags">Handbags</option>
            <option value="ready-to-wear">Ready-to-Wear</option>
            <option value="footwear">Footwear</option>
            <option value="small-leather-goods">Small Leather Goods</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="filter-color" className="block text-[11px] tracking-[0.14em] uppercase text-[#88847F]">
            Color Shade
          </label>
          <select
            id="filter-color"
            value={colorFilter}
            onChange={(e) => setColorFilter(e.target.value)}
            className="w-full bg-[#F7F5F0] border border-[#E8E1D7] px-3 py-2.5 text-xs text-[#202020]"
          >
            {COLOR_FILTERS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="filter-avail" className="block text-[11px] tracking-[0.14em] uppercase text-[#88847F]">
            Availability
          </label>
          <select
            id="filter-avail"
            value={availability}
            onChange={(e) => setAvailability(e.target.value as typeof availability)}
            className="w-full bg-[#F7F5F0] border border-[#E8E1D7] px-3 py-2.5 text-xs text-[#202020]"
          >
            <option value="all">All Pieces</option>
            <option value="in-stock">Immediate Dispatch</option>
            <option value="limited-edition">Numbered Edition</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] tracking-[0.14em] uppercase text-[#88847F]">
            <label htmlFor="filter-price">Max Price</label>
            <span className="text-[#202020] tabular-nums">€{maxPrice.toLocaleString()}</span>
          </div>
          <input
            id="filter-price"
            type="range"
            min={300}
            max={3000}
            step={50}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full accent-[#202020] mt-2"
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-[#88847F]">
        <span className="tabular-nums">{results.length} pieces found</span>
        {(query || category !== 'all' || colorFilter !== 'All' || availability !== 'all' || maxPrice < 3000) && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('all');
              setColorFilter('All');
              setAvailability('all');
              setMaxPrice(3000);
            }}
            className="uppercase tracking-[0.12em] text-[#202020] border-b border-[#202020] pb-0.5 cursor-pointer"
          >
            Reset All Filters
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <div className="py-20 text-center border border-[#E8E1D7] bg-[#FFFFFF] space-y-3">
          <p className="font-serif text-2xl text-[#202020]">No matching pieces found</p>
          <p className="text-xs text-[#88847F]">
            Refine your search term or broaden your selected color and price parameters.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-12">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
