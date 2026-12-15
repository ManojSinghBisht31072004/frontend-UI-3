import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutGrid, List, Search, RotateCcw } from 'lucide-react';
import { DashboardLayout, WorkspaceTab } from '@/components/DashboardLayout';
import { PropertyCard } from '@/components/PropertyCard';
import { getPropertyDataProvider } from '@/services/propertyProvider';
import { usePortfolio } from '@/hooks/usePortfolio';
import {
  ListingCategory,
  PropertyCondition,
  PropertyListing,
  PropertyType,
} from '@/types/investment';
import { formatCurrency, formatPercent } from '@/utils/investmentMath';

const PROPERTY_TABS: WorkspaceTab[] = [
  { id: 'discover', label: 'Discover Properties' },
  { id: 'foreclosures', label: 'Foreclosures & Distressed' },
  { id: 'portfolio', label: 'My Portfolio' },
  { id: 'compare', label: 'Compare Deals' },
];

export function WorkspacePropertiesPage() {
  const [activeTab, setActiveTab] = useState('discover');
  const [query, setQuery] = useState('');
  const [propertyType, setPropertyType] = useState<PropertyType | 'All'>('All');
  const [condition, setCondition] = useState<PropertyCondition | 'All'>('All');
  const [maxPrice, setMaxPrice] = useState(700000);
  const [minBeds, setMinBeds] = useState(0);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [portfolioFilter, setPortfolioFilter] = useState<'saved' | 'watchlist'>('saved');
  const [allProperties, setAllProperties] = useState<PropertyListing[]>([]);

  const { savedPropertyIds, watchlistIds, compareIds, toggleCompare } = usePortfolio();
  const navigate = useNavigate();

  useEffect(() => {
    const provider = getPropertyDataProvider();
    const categoryFilter: ListingCategory | 'All' =
      activeTab === 'foreclosures' ? 'All' : 'All';

    provider
      .searchProperties({
        query,
        propertyType,
        condition,
        listingCategory: categoryFilter,
        maxPrice,
        minBeds,
      })
      .then(setAllProperties);
  }, [query, propertyType, condition, maxPrice, minBeds, activeTab]);

  const visibleProperties = allProperties.filter((p) => {
    if (activeTab === 'foreclosures') {
      return p.listingCategory !== 'Standard' || p.condition === 'Distressed';
    }
    if (activeTab === 'portfolio') {
      return portfolioFilter === 'saved'
        ? savedPropertyIds.includes(p.id)
        : watchlistIds.includes(p.id);
    }
    return true;
  });

  const comparedProperties = allProperties.filter((p) => compareIds.includes(p.id));

  const resetFilters = () => {
    setQuery('');
    setPropertyType('All');
    setCondition('All');
    setMaxPrice(700000);
    setMinBeds(0);
  };

  return (
    <DashboardLayout
      title="Properties & Portfolio"
      breadcrumb="Crestline Workspace / Properties"
      tabs={PROPERTY_TABS}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      {activeTab !== 'compare' ? (
        <div className="space-y-6">
          {/* Sub-controls */}
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="grid gap-3 md:grid-cols-5">
              <div className="md:col-span-2 flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2">
                <Search className="h-4 w-4 text-slate-400 shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter by city, state, ZIP, or street..."
                  className="w-full text-sm focus:outline-none"
                />
              </div>

              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value as PropertyType | 'All')}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="All">All Property Types</option>
                <option value="Single-Family">Single-Family</option>
                <option value="Multi-Family">Multi-Family</option>
                <option value="Townhome">Townhome</option>
                <option value="Condo">Condo</option>
              </select>

              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value as PropertyCondition | 'All')}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="All">Any Condition</option>
                <option value="Turnkey">Turnkey</option>
                <option value="Light Rehab">Light Rehab</option>
                <option value="Value-Add">Value-Add</option>
                <option value="Distressed">Distressed</option>
              </select>

              <div className="flex items-center justify-between gap-2">
                <select
                  value={minBeds}
                  onChange={(e) => setMinBeds(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  <option value={0}>Any Beds</option>
                  <option value={3}>3+ Beds</option>
                  <option value={4}>4+ Beds</option>
                </select>
                <button
                  type="button"
                  onClick={resetFilters}
                  title="Reset filters"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 shrink-0"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
              {activeTab === 'portfolio' ? (
                <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
                  <button
                    type="button"
                    onClick={() => setPortfolioFilter('saved')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      portfolioFilter === 'saved' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    Saved Properties ({savedPropertyIds.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setPortfolioFilter('watchlist')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      portfolioFilter === 'watchlist' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    Investment Watchlist ({watchlistIds.length})
                  </button>
                </div>
              ) : (
                <span className="text-xs text-slate-500">
                  {visibleProperties.length} matching sample properties · Max price {formatCurrency(maxPrice)}
                </span>
              )}

              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min={200000}
                  max={700000}
                  step={25000}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  aria-label="Maximum purchase price"
                  className="w-28 accent-[#0B1120]"
                />
                <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                      viewMode === 'grid' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    <LayoutGrid className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                      viewMode === 'list' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    <List className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {visibleProperties.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
              <p className="font-display text-base font-bold text-slate-900">
                No properties in this view
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Save or watch listings from Discover Properties, or reset your active filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  resetFilters();
                  setActiveTab('discover');
                }}
                className="mt-4 rounded-lg bg-[#0B1120] px-4 py-2 text-xs font-semibold text-white"
              >
                Browse All Properties
              </button>
            </div>
          ) : (
            <div
              className={
                viewMode === 'grid' ? 'grid gap-6 md:grid-cols-2 lg:grid-cols-3' : 'space-y-4'
              }
            >
              {visibleProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  viewMode={viewMode}
                  detailBasePath="/app/properties"
                  onAnalyzeClick={(prop) => navigate(`/app/analysis?propertyId=${prop.id}`)}
                />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <h2 className="font-display text-base font-bold text-slate-900">
                Property Comparison Matrix
              </h2>
              <p className="text-xs text-slate-500">
                Select up to 3 properties from Discover or My Portfolio using the Compare icon.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('discover')}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Select Properties
            </button>
          </div>

          {comparedProperties.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-500">
              No properties currently queued for comparison.
            </div>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 text-xs text-slate-500">
                  <tr>
                    <th className="py-3 pr-4 font-semibold">Metric</th>
                    {comparedProperties.map((p) => (
                      <th key={p.id} className="py-3 px-4 font-semibold text-slate-900">
                        <div>{p.title}</div>
                        <div className="font-normal text-xs text-slate-500">
                          {p.city}, {p.state}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="py-3 pr-4 text-slate-600">Listing Category</td>
                    {comparedProperties.map((p) => (
                      <td key={p.id} className="py-3 px-4 font-medium">
                        {p.listingCategory}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-slate-600">Asking Price</td>
                    {comparedProperties.map((p) => (
                      <td key={p.id} className="py-3 px-4 font-mono tabular-nums">
                        {formatCurrency(p.price)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-slate-600">Estimated Rehab</td>
                    {comparedProperties.map((p) => (
                      <td key={p.id} className="py-3 px-4 font-mono tabular-nums">
                        {formatCurrency(p.estimatedRehab)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-slate-600">Estimated ARV</td>
                    {comparedProperties.map((p) => (
                      <td key={p.id} className="py-3 px-4 font-mono font-semibold tabular-nums">
                        {formatCurrency(p.estimatedArv)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-slate-600">Expected Monthly Rent</td>
                    {comparedProperties.map((p) => (
                      <td key={p.id} className="py-3 px-4 font-mono tabular-nums">
                        {formatCurrency(p.estimatedMonthlyRent)}/mo
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-slate-600">Gross Rental Yield</td>
                    {comparedProperties.map((p) => (
                      <td key={p.id} className="py-3 px-4 font-mono font-semibold text-emerald-700 tabular-nums">
                        {formatPercent(((p.estimatedMonthlyRent * 12) / p.price) * 100)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-slate-600">Action</td>
                    {comparedProperties.map((p) => (
                      <td key={p.id} className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => navigate(`/app/analysis?propertyId=${p.id}`)}
                            className="rounded-lg bg-[#F5B731] px-3 py-1.5 text-xs font-semibold text-[#0B1120]"
                          >
                            Underwrite
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleCompare(p.id)}
                            className="text-xs text-slate-500 hover:text-rose-600"
                          >
                            Remove
                          </button>
                        </div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </DashboardLayout>
  );
}
