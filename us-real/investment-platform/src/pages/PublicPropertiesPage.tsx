import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { LayoutGrid, List, Search, RotateCcw } from 'lucide-react';
import { PublicNavbar } from '@/components/PublicNavbar';
import { PublicFooter } from '@/components/PublicFooter';
import { PropertyCard } from '@/components/PropertyCard';
import { APP_CONFIG } from '@/config';
import { getPropertyDataProvider } from '@/services/propertyProvider';
import {
  ListingCategory,
  PropertyCondition,
  PropertyListing,
  PropertyType,
} from '@/types/investment';
import { usePortfolio } from '@/hooks/usePortfolio';
import { formatCurrency } from '@/utils/investmentMath';

export function PublicPropertiesPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { compareIds, toggleCompare } = usePortfolio();

  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [propertyType, setPropertyType] = useState<PropertyType | 'All'>('All');
  const [condition, setCondition] = useState<PropertyCondition | 'All'>('All');
  const [listingCategory, setListingCategory] = useState<ListingCategory | 'All'>(
    (searchParams.get('category') as ListingCategory | null) ?? 'All'
  );
  const [maxPrice, setMaxPrice] = useState<number>(700000);
  const [minBeds, setMinBeds] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [properties, setProperties] = useState<PropertyListing[]>([]);

  useEffect(() => {
    const provider = getPropertyDataProvider();
    provider
      .searchProperties({
        query,
        propertyType,
        condition,
        listingCategory,
        maxPrice,
        minBeds,
      })
      .then(setProperties);
  }, [query, propertyType, condition, listingCategory, maxPrice, minBeds]);

  const resetFilters = () => {
    setQuery('');
    setPropertyType('All');
    setCondition('All');
    setListingCategory('All');
    setMaxPrice(700000);
    setMinBeds(0);
  };

  const comparedProperties = properties.filter((p) => compareIds.includes(p.id));

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <PublicNavbar />

      <div className="bg-[#0B1120] text-white border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#F5B731]">US Property Discovery</p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight">
            Explore Investment & Foreclosure Listings
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            {APP_CONFIG.sampleDataNotice}
          </p>
        </div>
      </div>

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Filter Bar */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="grid gap-4 md:grid-cols-6">
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-600">
                City, State, ZIP or Address
              </label>
              <div className="mt-1.5 flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2">
                <Search className="h-4 w-4 text-slate-400 shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Austin, 28205, Columbus..."
                  className="w-full text-sm text-slate-900 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600">Category</label>
              <select
                value={listingCategory}
                onChange={(e) => setListingCategory(e.target.value as ListingCategory | 'All')}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              >
                <option value="All">All Categories</option>
                <option value="Standard">Standard MLS</option>
                <option value="Foreclosure">Foreclosure (REO)</option>
                <option value="Pre-Foreclosure">Pre-Foreclosure</option>
                <option value="Auction">County Auction</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600">Property Type</label>
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value as PropertyType | 'All')}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              >
                <option value="All">All Types</option>
                <option value="Single-Family">Single-Family</option>
                <option value="Multi-Family">Multi-Family</option>
                <option value="Townhome">Townhome</option>
                <option value="Condo">Condo</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600">Condition</label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value as PropertyCondition | 'All')}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              >
                <option value="All">Any Condition</option>
                <option value="Turnkey">Turnkey</option>
                <option value="Light Rehab">Light Rehab</option>
                <option value="Value-Add">Value-Add</option>
                <option value="Distressed">Distressed</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600">
                Max Price ({formatCurrency(maxPrice)})
              </label>
              <input
                type="range"
                min={200000}
                max={700000}
                step={25000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="mt-3 w-full accent-[#0B1120]"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <div className="flex items-center gap-3 text-xs text-slate-600">
              <span>
                Showing <strong className="font-mono text-slate-900">{properties.length}</strong> sample properties
              </span>
              <span aria-hidden="true">·</span>
              <label className="inline-flex items-center gap-1.5">
                <span>Min Beds:</span>
                <select
                  value={minBeds}
                  onChange={(e) => setMinBeds(Number(e.target.value))}
                  className="rounded border border-slate-200 px-2 py-1 text-xs"
                >
                  <option value={0}>Any</option>
                  <option value={3}>3+ bd</option>
                  <option value={4}>4+ bd</option>
                </select>
              </label>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>

            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  viewMode === 'grid' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                Grid
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  viewMode === 'list' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                <List className="h-3.5 w-3.5" />
                List
              </button>
            </div>
          </div>
        </div>

        {/* Comparison Tray when 2+ properties selected */}
        {comparedProperties.length > 0 && (
          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="font-display text-sm font-bold text-slate-900">
                Side-by-Side Comparison ({comparedProperties.length}/3 selected)
              </h2>
              <span className="text-xs text-slate-500">Click Compare on any card to add or remove</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 text-slate-500">
                  <tr>
                    <th className="py-2 pr-4 font-semibold">Property</th>
                    <th className="py-2 pr-4 font-semibold">Ask Price</th>
                    <th className="py-2 pr-4 font-semibold">Est. Rehab</th>
                    <th className="py-2 pr-4 font-semibold">Est. ARV</th>
                    <th className="py-2 pr-4 font-semibold">Est. Rent</th>
                    <th className="py-2 text-right font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {comparedProperties.map((p) => (
                    <tr key={p.id}>
                      <td className="py-2.5 pr-4 font-medium text-slate-900">
                        {p.title} ({p.city}, {p.state})
                      </td>
                      <td className="py-2.5 pr-4 font-mono tabular-nums">{formatCurrency(p.price)}</td>
                      <td className="py-2.5 pr-4 font-mono tabular-nums">{formatCurrency(p.estimatedRehab)}</td>
                      <td className="py-2.5 pr-4 font-mono tabular-nums">{formatCurrency(p.estimatedArv)}</td>
                      <td className="py-2.5 pr-4 font-mono tabular-nums">
                        {formatCurrency(p.estimatedMonthlyRent)}/mo
                      </td>
                      <td className="py-2.5 text-right">
                        <button
                          type="button"
                          onClick={() => toggleCompare(p.id)}
                          className="text-slate-500 hover:text-rose-600"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Property Results */}
        {properties.length === 0 ? (
          <div className="mt-8 rounded-xl border border-slate-200 bg-white p-12 text-center">
            <p className="font-display text-lg font-semibold text-slate-900">
              No sample properties match your filters
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Adjust your search query or reset filters to view all 8 sample US listings.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-lg bg-[#0B1120] px-4 py-2 text-xs font-semibold text-white"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div
            className={`mt-6 ${
              viewMode === 'grid' ? 'grid gap-6 md:grid-cols-2 lg:grid-cols-3' : 'space-y-4'
            }`}
          >
            {properties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                viewMode={viewMode}
                onAnalyzeClick={(prop) => navigate(`/app/analysis?propertyId=${prop.id}`)}
              />
            ))}
          </div>
        )}
      </main>

      <PublicFooter />
    </div>
  );
}
