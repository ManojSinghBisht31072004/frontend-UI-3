import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Bookmark, Check, Eye } from 'lucide-react';
import { PublicNavbar } from '@/components/PublicNavbar';
import { PublicFooter } from '@/components/PublicFooter';
import { PropertyImage } from '@/components/PropertyImage';
import { getPropertyDataProvider } from '@/services/propertyProvider';
import { PropertyListing } from '@/types/investment';
import { calculateDealAnalysis, formatCurrency, formatPercent } from '@/utils/investmentMath';
import { usePortfolio } from '@/hooks/usePortfolio';
import { APP_CONFIG } from '@/config';

export function PropertyDetailPage({ insideDashboard = false }: { insideDashboard?: boolean }) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [property, setProperty] = useState<PropertyListing | null>(null);
  const { savedPropertyIds, watchlistIds, toggleSavedProperty, toggleWatchlist } = usePortfolio();

  useEffect(() => {
    if (!id) return;
    getPropertyDataProvider().getPropertyById(id).then(setProperty);
  }, [id]);

  if (!property) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50">
        {!insideDashboard && <PublicNavbar />}
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
          <h1 className="font-display text-2xl font-bold text-slate-900">Property Not Found</h1>
          <p className="mt-2 text-sm text-slate-600">
            The selected sample listing could not be located.
          </p>
          <Link
            to={insideDashboard ? '/app/properties' : '/properties'}
            className="mt-4 rounded-lg bg-[#0B1120] px-4 py-2 text-xs font-semibold text-white"
          >
            Back to Properties
          </Link>
        </div>
        {!insideDashboard && <PublicFooter />}
      </div>
    );
  }

  const analysis = calculateDealAnalysis({
    propertyId: property.id,
    propertyAddress: `${property.address}, ${property.city}, ${property.state} ${property.zip}`,
    purchasePrice: property.price,
    estimatedMarketValue: property.estimatedArv,
    renovationBudget: property.estimatedRehab,
    closingCostsPercent: 3,
    expectedMonthlyRent: property.estimatedMonthlyRent,
    vacancyRatePercent: 5,
    propertyTaxAnnual: property.taxAnnual,
    insuranceAnnual: property.insuranceAnnual,
    maintenancePercent: 6,
    managementPercent: 8,
    holdingPeriodMonths: 12,
    useFinancing: true,
    downPaymentPercent: 20,
    interestRatePercent: 6.65,
    loanTermYears: 30,
    sellingCostsPercent: 6,
  });

  const isSaved = savedPropertyIds.includes(property.id);
  const isWatched = watchlistIds.includes(property.id);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {!insideDashboard && <PublicNavbar />}

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <Link
            to={insideDashboard ? '/app/properties' : '/properties'}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Property Discovery
          </Link>
          <span className="text-xs text-slate-500">{APP_CONFIG.sampleDataNotice}</span>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#0B1120]">
              <PropertyImage
                src={property.imageUrl}
                alt={property.title}
                className="h-80 w-full object-cover"
              />
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="text-xs font-medium text-slate-500">
                {property.listingCategory} · {property.propertyType} · {property.condition} · Sample Data
              </div>
              <h1 className="mt-2 font-display text-2xl font-bold text-slate-900">
                {property.title}
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                {property.address}, {property.city}, {property.state} {property.zip} ({property.neighborhood})
              </p>

              <div className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-100 pt-5 sm:grid-cols-4">
                <div>
                  <div className="text-xs text-slate-500">Beds / Baths</div>
                  <div className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                    {property.beds} bd / {property.baths} ba
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Living Area</div>
                  <div className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                    {property.sqft.toLocaleString()} sq ft
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Year Built</div>
                  <div className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                    {property.yearBuilt}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Lot Size</div>
                  <div className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                    {property.lotSqft.toLocaleString()} sq ft
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-5">
                <h2 className="font-display text-base font-bold text-slate-900">
                  Deal Underwriting Notes
                </h2>
                <ul className="mt-3 space-y-2">
                  {property.highlights.map((note) => (
                    <li key={note} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check className="h-4 w-4 text-[#D99B16] shrink-0 mt-0.5" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-baseline justify-between">
                <div>
                  <div className="text-xs text-slate-500">Sample Asking Price</div>
                  <div className="font-mono text-3xl font-bold text-slate-900 tabular-nums">
                    {formatCurrency(property.price)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-500">Estimated ARV</div>
                  <div className="font-mono text-lg font-semibold text-emerald-700 tabular-nums">
                    {formatCurrency(property.estimatedArv)}
                  </div>
                </div>
              </div>

              <div className="mt-5 divide-y divide-slate-100 border-t border-slate-100 text-sm">
                <div className="flex justify-between py-2.5">
                  <span className="text-slate-600">Estimated Rehab Budget</span>
                  <span className="font-mono font-semibold tabular-nums">
                    {formatCurrency(property.estimatedRehab)}
                  </span>
                </div>
                <div className="flex justify-between py-2.5">
                  <span className="text-slate-600">Expected Monthly Rent</span>
                  <span className="font-mono font-semibold tabular-nums">
                    {formatCurrency(property.estimatedMonthlyRent)}/mo
                  </span>
                </div>
                <div className="flex justify-between py-2.5">
                  <span className="text-slate-600">Baseline Cap Rate (20% Down)</span>
                  <span className="font-mono font-semibold tabular-nums">
                    {formatPercent(analysis.capRate)}
                  </span>
                </div>
                <div className="flex justify-between py-2.5">
                  <span className="text-slate-600">Baseline Monthly Cash Flow</span>
                  <span className="font-mono font-semibold tabular-nums">
                    {formatCurrency(analysis.monthlyCashFlow)}
                  </span>
                </div>
                <div className="flex justify-between py-2.5">
                  <span className="text-slate-600">Annual Property Tax / Insurance</span>
                  <span className="font-mono tabular-nums">
                    {formatCurrency(property.taxAnnual)} / {formatCurrency(property.insuranceAnnual)}
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={() => navigate(`/app/analysis?propertyId=${property.id}`)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#F5B731] px-4 py-3 text-sm font-semibold text-[#0B1120] hover:bg-[#FAC846] transition-colors"
                >
                  Open in AI Deal Analyzer
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate(`/app/analysis?tab=renovation&propertyId=${property.id}`)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50 transition-colors"
                >
                  Estimate Renovation Scope
                </button>
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => toggleSavedProperty(property.id)}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold ${
                      isSaved
                        ? 'border-[#F5B731] bg-amber-50 text-slate-900'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Bookmark className="h-3.5 w-3.5" />
                    {isSaved ? 'Saved' : 'Save Property'}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWatchlist(property.id)}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold ${
                      isWatched
                        ? 'border-[#0B1120] bg-[#0B1120] text-white'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    {isWatched ? 'On Watchlist' : 'Watchlist'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {!insideDashboard && <PublicFooter />}
    </div>
  );
}
