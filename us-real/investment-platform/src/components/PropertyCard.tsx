import { Link } from 'react-router-dom';
import { Bookmark, GitCompare, Eye, ArrowUpRight } from 'lucide-react';
import { PropertyListing } from '@/types/investment';
import { formatCurrency, formatPercent } from '@/utils/investmentMath';
import { PropertyImage } from '@/components/PropertyImage';
import { usePortfolio } from '@/hooks/usePortfolio';

interface PropertyCardProps {
  property: PropertyListing;
  viewMode?: 'grid' | 'list';
  detailBasePath?: string;
  onAnalyzeClick?: (property: PropertyListing) => void;
}

export function PropertyCard({
  property,
  viewMode = 'grid',
  detailBasePath = '/properties',
  onAnalyzeClick,
}: PropertyCardProps) {
  const { savedPropertyIds, watchlistIds, compareIds, toggleSavedProperty, toggleWatchlist, toggleCompare } =
    usePortfolio();

  const isSaved = savedPropertyIds.includes(property.id);
  const isWatched = watchlistIds.includes(property.id);
  const isCompared = compareIds.includes(property.id);

  const totalBasis = property.price + property.estimatedRehab;
  const estSpread = property.estimatedArv - totalBasis;
  const grossYield = ((property.estimatedMonthlyRent * 12) / property.price) * 100;

  if (viewMode === 'list') {
    return (
      <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-slate-300 md:flex-row">
        <Link to={`${detailBasePath}/${property.id}`} className="md:w-72 shrink-0 bg-[#0B1120]">
          <PropertyImage
            src={property.imageUrl}
            alt={property.title}
            className="h-48 w-full object-cover md:h-full"
          />
        </Link>

        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-medium text-slate-500">
                <span>{property.listingCategory}</span>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span>{property.propertyType}</span>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span>{property.condition}</span>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span>Sample Data</span>
              </div>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                {property.daysOnMarket}d on market
              </span>
            </div>

            <Link
              to={`${detailBasePath}/${property.id}`}
              className="mt-2 block font-display text-lg font-semibold text-slate-900 hover:text-[#D99B16] transition-colors"
            >
              {property.title}
            </Link>
            <p className="mt-0.5 text-sm text-slate-600">
              {property.address}, {property.city}, {property.state} {property.zip}
            </p>
            <p className="mt-2 text-xs text-slate-500 tabular-nums">
              {property.beds} bd · {property.baths} ba · {property.sqft.toLocaleString()} sq ft · Built {property.yearBuilt}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-end justify-between gap-4 border-t border-slate-100 pt-4">
            <div className="grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-4">
              <div>
                <div className="text-xs text-slate-500">Ask Price</div>
                <div className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                  {formatCurrency(property.price)}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Est. ARV</div>
                <div className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                  {formatCurrency(property.estimatedArv)}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Est. Rent</div>
                <div className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                  {formatCurrency(property.estimatedMonthlyRent)}/mo
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Gross Yield</div>
                <div className="font-mono text-base font-semibold text-emerald-700 tabular-nums">
                  {formatPercent(grossYield)}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleSavedProperty(property.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isSaved
                    ? 'border-[#F5B731] bg-amber-50 text-slate-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" />
                {isSaved ? 'Saved' : 'Save'}
              </button>
              <button
                type="button"
                onClick={() => toggleCompare(property.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isCompared
                    ? 'border-[#0B1120] bg-[#0B1120] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <GitCompare className="h-3.5 w-3.5" />
                {isCompared ? 'Comparing' : 'Compare'}
              </button>
              {onAnalyzeClick ? (
                <button
                  type="button"
                  onClick={() => onAnalyzeClick(property)}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#F5B731] px-3.5 py-2 text-xs font-semibold text-[#0B1120] transition-colors hover:bg-[#FAC846] whitespace-nowrap shrink-0"
                >
                  Analyze Deal
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <Link
                  to={`${detailBasePath}/${property.id}`}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#0B1120] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  View Deal
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-200 hover:border-slate-300 hover:shadow-md">
      <div className="relative bg-[#0B1120] overflow-hidden">
        <Link to={`${detailBasePath}/${property.id}`} className="block">
          <PropertyImage
            src={property.imageUrl}
            alt={property.title}
            className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </Link>
        <button
          type="button"
          onClick={() => toggleSavedProperty(property.id)}
          title={isSaved ? 'Remove from saved properties' : 'Save property'}
          aria-label={isSaved ? 'Remove from saved properties' : 'Save property'}
          className={`absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-sm transition-colors ${
            isSaved
              ? 'bg-[#F5B731] text-[#0B1120] shadow-sm'
              : 'bg-[#0B1120]/65 text-white hover:bg-[#0B1120]/90'
          }`}
        >
          <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5 min-w-0">
        <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500 min-w-0">
          <span className="truncate">
            {property.listingCategory} · {property.condition} · Sample
          </span>
          <span className="font-mono tabular-nums shrink-0">{property.daysOnMarket}d</span>
        </div>

        <Link
          to={`${detailBasePath}/${property.id}`}
          className="mt-2 font-display text-base sm:text-lg font-semibold text-slate-900 hover:text-[#D99B16] transition-colors line-clamp-1"
        >
          {property.title}
        </Link>

        <p className="mt-0.5 text-sm text-slate-600 line-clamp-1">
          {property.city}, {property.state} {property.zip}
        </p>

        <p className="mt-2 text-xs text-slate-500 tabular-nums truncate">
          {property.beds} bd · {property.baths} ba · {property.sqft.toLocaleString()} sq ft · {property.propertyType}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-3 border-t border-slate-100 pt-4">
          <div className="min-w-0">
            <div className="text-xs text-slate-500 truncate">Purchase Price</div>
            <div className="font-mono text-sm sm:text-base font-semibold text-slate-900 tabular-nums truncate">
              {formatCurrency(property.price)}
            </div>
          </div>
          <div className="min-w-0">
            <div className="text-xs text-slate-500 truncate">Est. ARV</div>
            <div className="font-mono text-sm sm:text-base font-semibold text-slate-900 tabular-nums truncate">
              {formatCurrency(property.estimatedArv)}
            </div>
          </div>
          <div className="min-w-0">
            <div className="text-xs text-slate-500 truncate">Est. Rent / Yield</div>
            <div className="font-mono text-xs sm:text-sm font-medium text-slate-800 tabular-nums truncate">
              {formatCurrency(property.estimatedMonthlyRent)} · {formatPercent(grossYield)}
            </div>
          </div>
          <div className="min-w-0">
            <div className="text-xs text-slate-500 truncate">Value-Add Spread</div>
            <div
              className={`font-mono text-xs sm:text-sm font-semibold tabular-nums truncate ${
                estSpread >= 0 ? 'text-emerald-700' : 'text-rose-700'
              }`}
            >
              {formatCurrency(estSpread)}
            </div>
          </div>
        </div>

        <div className="mt-auto pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => toggleWatchlist(property.id)}
                title={isWatched ? 'Remove from watchlist' : 'Add to watchlist'}
                className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  isWatched
                    ? 'border-[#0B1120] bg-[#0B1120] text-white'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Eye className="h-3.5 w-3.5 shrink-0" />
                <span>{isWatched ? 'Watching' : 'Watch'}</span>
              </button>
              <button
                type="button"
                onClick={() => toggleCompare(property.id)}
                title={isCompared ? 'Remove from comparison' : 'Add to comparison'}
                className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors shrink-0 ${
                  isCompared
                    ? 'border-[#0B1120] bg-[#0B1120] text-[#F5B731]'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
                aria-label="Compare property"
              >
                <GitCompare className="h-3.5 w-3.5" />
              </button>
            </div>

            {onAnalyzeClick ? (
              <button
                type="button"
                onClick={() => onAnalyzeClick(property)}
                className="inline-flex h-9 items-center gap-1 rounded-lg bg-[#F5B731] px-3.5 text-xs font-semibold text-[#0B1120] transition-colors hover:bg-[#FAC846] whitespace-nowrap shrink-0"
              >
                Analyze
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <Link
                to={`${detailBasePath}/${property.id}`}
                className="inline-flex h-9 items-center gap-1 rounded-lg bg-[#0B1120] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                Details
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
