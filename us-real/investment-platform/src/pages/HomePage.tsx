import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ArrowRight,
  Check,
  Home as HomeIcon,
  BarChart3,
  Wrench,
  TrendingUp,
  Landmark,
  ShieldCheck,
  Star,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { PublicNavbar } from '@/components/PublicNavbar';
import { PublicFooter } from '@/components/PublicFooter';
import { PropertyCard } from '@/components/PropertyCard';
import { SAMPLE_PROPERTIES } from '@/data/sampleProperties';
import { SAMPLE_NEIGHBORHOOD_INSIGHTS } from '@/data/sampleMarketInsights';
import { APP_CONFIG } from '@/config';
import {
  calculateRenovationEstimate,
  formatCurrency,
} from '@/utils/investmentMath';
import { RenovationScopeKey } from '@/types/investment';

const CAPABILITY_STRIP = [
  {
    label: 'Property Valuation',
    icon: HomeIcon,
    to: '/properties',
  },
  {
    label: 'Investment Analysis',
    icon: BarChart3,
    to: '/app/analysis',
  },
  {
    label: 'Renovation Cost Estimate',
    icon: Wrench,
    to: '/app/analysis?tab=renovation',
  },
  {
    label: 'Neighborhood Growth Trends',
    icon: TrendingUp,
    to: '/app/market-insights',
  },
  {
    label: 'Foreclosure & Distressed Listings',
    icon: Landmark,
    to: '/properties?category=Foreclosure',
  },
];

const DASHBOARD_SERIES = [
  { month: 'Jan', value: 742000 },
  { month: 'Mar', value: 768000 },
  { month: 'May', value: 794000 },
  { month: 'Jul', value: 816000 },
  { month: 'Sep', value: 834000 },
  { month: 'Nov', value: 850000 },
];

const STRATEGY_MIX = [
  { name: 'Buy & Hold', value: 58, color: '#0B1120' },
  { name: 'Value-Add', value: 27, color: '#F5B731' },
  { name: 'Fix & Flip', value: 15, color: '#10B981' },
];

const PREVIEW_SCOPES: Array<{ key: RenovationScopeKey; label: string }> = [
  { key: 'kitchen', label: 'Kitchen' },
  { key: 'bathroom', label: 'Bathroom' },
  { key: 'flooring', label: 'Flooring' },
  { key: 'roofing', label: 'Roofing' },
  { key: 'electrical', label: 'Electrical' },
];

export function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [previewRehabScopes, setPreviewRehabScopes] = useState<RenovationScopeKey[]>([
    'kitchen',
    'flooring',
  ]);
  const [selectedMetroId, setSelectedMetroId] = useState(SAMPLE_NEIGHBORHOOD_INSIGHTS[0].id);
  const navigate = useNavigate();

  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/properties?q=${encodeURIComponent(q)}` : '/properties');
  };

  const previewRenovation = calculateRenovationEstimate({
    location: 'Austin, TX',
    sqft: 1850,
    condition: 'Light Rehab',
    quality: 'Mid-Market',
    selectedScopes: previewRehabScopes,
    contingencyPercent: 15,
  });

  const activeMarket =
    SAMPLE_NEIGHBORHOOD_INSIGHTS.find((m) => m.id === selectedMetroId) ??
    SAMPLE_NEIGHBORHOOD_INSIGHTS[0];

  const toggleScope = (key: RenovationScopeKey) => {
    setPreviewRehabScopes((prev) =>
      prev.includes(key)
        ? prev.length > 1
          ? prev.filter((k) => k !== key)
          : prev
        : [...prev, key]
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <PublicNavbar />

      {/* Full-Bleed Architectural Twilight Hero matching reference layout */}
      <section className="relative overflow-hidden bg-[#090D16] text-white">
        <img
          src="/images/hero-luxury-home.jpg"
          alt="Luxury modern residential investment property at twilight"
          className="absolute inset-0 h-full w-full object-cover object-right opacity-100"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#090D16]/95 via-[#090D16]/70 via-45% to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#090D16]/55 via-transparent to-transparent"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-24 sm:px-6 lg:px-8 lg:pt-20 lg:pb-28">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-[#F5B731]">
                {APP_CONFIG.heroBadge}
              </p>

              <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] leading-[1.06] [text-wrap:balance]">
                Smarter Investments.{' '}
                <span className="block text-[#F5B731]">Greater Returns.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200">
                Discover, analyze, and evaluate residential and distressed real estate opportunities across the United States with transparent underwriting and AI-assisted insights.
              </p>

              {/* Prominent White Search Bar matching reference layout */}
              <form
                onSubmit={handleHeroSearch}
                className="mt-7 flex max-w-2xl flex-col gap-2 rounded-xl bg-white p-2 shadow-lg sm:flex-row sm:items-center"
              >
                <div className="flex flex-1 items-center gap-2.5 px-3">
                  <Search className="h-4 w-4 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by city, state, ZIP or address..."
                    className="w-full bg-transparent py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F5B731] px-5 py-2.5 text-sm font-semibold text-[#0B1120] transition-colors hover:bg-[#FAC846] whitespace-nowrap shrink-0"
                >
                  Search Properties
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-200">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#F5B731]" />
                  AI Deal Analysis
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#F5B731]" />
                  Market Insights
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#F5B731]" />
                  Renovation Estimates
                </span>
              </div>
            </div>

            {/* Bottom-Right Floating ROI Sample Callout Card */}
            <div className="lg:col-span-5 flex lg:justify-end">
              <div className="rounded-xl border border-slate-200/90 bg-white/95 p-5 text-slate-900 shadow-lg backdrop-blur-sm max-w-xs">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1120] text-[#F5B731] shrink-0">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-slate-500">
                      Sample Value-Add Model
                    </div>
                    <div className="font-display text-2xl font-extrabold text-slate-900 tabular-nums">
                      Up to 18.5%+
                    </div>
                    <div className="text-xs text-slate-600">
                      Illustrative Cash-on-Cash ROI
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Tile Feature Capability Strip overlapping Hero seam */}
      <section className="relative z-10 mx-auto -mt-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:grid-cols-3 lg:grid-cols-5">
          {CAPABILITY_STRIP.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                to={item.to}
                className="flex items-center gap-3 rounded-lg px-3.5 py-3 text-left transition-colors hover:bg-slate-50"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B1120]/5 text-[#0B1120] shrink-0">
                  <Icon className="h-4 w-4 text-[#D99B16]" />
                </span>
                <span className="text-xs font-semibold leading-snug text-slate-800">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Investment Opportunities Split Section matching reference layout */}
      <section className="bg-slate-50/70 py-16 sm:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-3">
              <p className="text-xs font-semibold tracking-wide text-[#D99B16]">
                Featured Investment Opportunities
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                Find the Best Deals in the Right Markets
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Explore sample residential and foreclosure properties pre-loaded with ARV, rent, and rehab estimates.
              </p>
              <Link
                to="/properties"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0B1120] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap"
              >
                Browse All Properties
                <ArrowRight className="h-3.5 w-3.5 text-[#F5B731]" />
              </Link>
            </div>

            <div className="lg:col-span-9 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {SAMPLE_PROPERTIES.slice(0, 3).map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  onAnalyzeClick={(prop) => navigate(`/app/analysis?propertyId=${prop.id}`)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI-Powered Analysis Dashboard Preview Split Section matching reference layout */}
      <section id="ai-analysis" className="bg-white py-16 sm:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Framed Dashboard Preview Card */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3.5">
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900">
                    Investment Dashboard Preview
                  </h3>
                  <p className="text-xs text-slate-500">Illustrative sample portfolio model</p>
                </div>
                <span className="font-mono text-xs font-medium text-slate-500">12-Month View</span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                  <div className="text-xs text-slate-500">Total Portfolio</div>
                  <div className="mt-1 font-mono text-lg font-bold text-slate-900 tabular-nums">
                    $850K
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                  <div className="text-xs text-slate-500">Potential Profit</div>
                  <div className="mt-1 font-mono text-lg font-bold text-slate-900 tabular-nums">
                    $125K
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                  <div className="text-xs text-slate-500">Average ROI</div>
                  <div className="mt-1 font-mono text-lg font-bold text-emerald-700 tabular-nums">
                    18.5%
                  </div>
                </div>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-12">
                <div className="sm:col-span-4 overflow-hidden rounded-lg border border-slate-200 bg-white">
                  <img
                    src="/images/property-phoenix-home.jpg"
                    alt="Sample portfolio residential asset"
                    className="h-32 w-full object-cover"
                  />
                  <div className="p-2.5 text-xs">
                    <div className="font-semibold text-slate-900 truncate">Phoenix Value-Add</div>
                    <div className="font-mono text-emerald-700 tabular-nums">+10.2% Est. Yield</div>
                  </div>
                </div>

                <div className="sm:col-span-5 rounded-lg border border-slate-200 bg-white p-3">
                  <div className="text-xs font-semibold text-slate-700 mb-1">Equity Curve (Sample)</div>
                  <div className="h-32 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={DASHBOARD_SERIES}>
                        <defs>
                          <linearGradient id="previewEquity" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#F5B731" stopOpacity={0.35} />
                            <stop offset="95%" stopColor="#F5B731" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                        <XAxis dataKey="month" stroke="#94A3B8" fontSize={10} />
                        <YAxis hide domain={[720000, 860000]} />
                        <Tooltip formatter={(val) => formatCurrency(Number(val ?? 0))} />
                        <Area
                          type="monotone"
                          dataKey="value"
                          stroke="#0B1120"
                          strokeWidth={2}
                          fill="url(#previewEquity)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="sm:col-span-3 rounded-lg border border-slate-200 bg-white p-3 flex flex-col justify-between">
                  <div className="text-xs font-semibold text-slate-700">Strategy Mix</div>
                  <div className="h-24 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={STRATEGY_MIX}
                          dataKey="value"
                          innerRadius={20}
                          outerRadius={34}
                          paddingAngle={2}
                        >
                          {STRATEGY_MIX.map((entry) => (
                            <Cell key={entry.name} fill={entry.color} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-0.5 text-[11px] text-slate-600">
                    <div>Rental 58% · Flip 15%</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Explanatory Copy */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-[#D99B16]">
                Powered by AI & Transparent Math
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                Get Deep Insights with AI-Powered Analysis
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Evaluate purchase basis, debt service, monthly cash flow, cap rate, and break-even occupancy before making an offer—with every formula editable.
              </p>

              <ul className="mt-6 space-y-3 text-sm font-medium text-slate-800">
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#D99B16] shrink-0" />
                  Calculate investment returns & break-even months
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#D99B16] shrink-0" />
                  Estimate itemized renovation costs & contingencies
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#D99B16] shrink-0" />
                  Explore neighborhood price, rent & permit trends
                </li>
              </ul>

              <div className="mt-7">
                <Link
                  to="/app/analysis"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0B1120] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
                >
                  Start Analyzing
                  <ArrowRight className="h-4 w-4 text-[#F5B731]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Renovation Estimator + Market Insights Dual Preview */}
      <section id="market-insights" className="bg-slate-50 py-16 sm:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Renovation Estimator Preview Card */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#D99B16]">Renovation Estimation Preview</p>
                <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
                  Scope Budgets in Seconds
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Toggle renovation categories for a 1,850 sq ft Austin Mid-Market property (incl. 15% contingency).
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {PREVIEW_SCOPES.map((scope) => {
                    const selected = previewRehabScopes.includes(scope.key);
                    return (
                      <button
                        key={scope.key}
                        type="button"
                        onClick={() => toggleScope(scope.key)}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                          selected
                            ? 'border-[#0B1120] bg-[#0B1120] text-[#F5B731]'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {scope.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs text-slate-500">Estimated Planning Range</div>
                  <div className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                    {formatCurrency(previewRenovation.totalLow)} – {formatCurrency(previewRenovation.totalHigh)}
                  </div>
                  <div className="mt-1 text-xs text-slate-500">
                    Schedule: {previewRenovation.estimatedTimelineWeeks} · Planning benchmark only, not a contractor quote.
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <Link
                  to="/app/analysis?tab=renovation"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1120] hover:text-[#D99B16]"
                >
                  Open full 8-scope Renovation Estimator
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Neighborhood Growth Insights Preview Card */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-[#D99B16]">Neighborhood Market Trends</p>
                    <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
                      {activeMarket.metro} ({activeMarket.zip})
                    </h2>
                  </div>
                  <div className="flex gap-1">
                    {SAMPLE_NEIGHBORHOOD_INSIGHTS.slice(0, 3).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setSelectedMetroId(m.id)}
                        className={`rounded-md border px-2.5 py-1 text-xs font-medium ${
                          selectedMetroId === m.id
                            ? 'border-[#0B1120] bg-[#0B1120] text-[#F5B731]'
                            : 'border-slate-200 text-slate-600'
                        }`}
                      >
                        {m.state}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4 h-44 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={activeMarket.historicalTrends}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="period" stroke="#64748B" fontSize={11} />
                      <YAxis
                        stroke="#64748B"
                        fontSize={11}
                        tickFormatter={(v) => `$${Math.round(v / 1000)}k`}
                      />
                      <Tooltip formatter={(val) => formatCurrency(Number(val ?? 0))} />
                      <Area
                        type="monotone"
                        dataKey="medianPrice"
                        stroke="#0B1120"
                        strokeWidth={2}
                        fill="#F5B731"
                        fillOpacity={0.22}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <p className="mt-2 text-xs text-slate-500">
                  {activeMarket.sourceAttribution}
                </p>
              </div>

              <div className="mt-4">
                <Link
                  to="/app/market-insights"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1120] hover:text-[#D99B16]"
                >
                  Compare all US sample submarkets
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clearly Marked Placeholder Social Proof Strip matching reference layout */}
      <section id="about" className="bg-white py-10 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 rounded-xl border border-slate-200 bg-slate-50/60 p-6 md:grid-cols-3 md:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0B1120] text-[#F5B731] shrink-0">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <div className="font-display text-sm font-bold text-slate-900">
                  Illustrative Investor Feedback
                </div>
                <div className="text-xs text-slate-500">
                  Placeholder testimonials for prototype preview
                </div>
              </div>
            </div>

            <blockquote className="text-xs leading-relaxed text-slate-700 border-slate-200 md:border-x md:px-6">
              “Placeholder Testimonial — Crestline streamlined our BRRRR underwriting and rehab contingency checks across Austin and Charlotte.”
              <footer className="mt-1 font-semibold text-slate-900">
                — Sarah Mitchell, Residential Investor (Placeholder)
              </footer>
            </blockquote>

            <div className="flex items-center justify-between md:justify-end gap-4">
              <div>
                <div className="flex items-center gap-1 text-[#F5B731]">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <div className="mt-1 text-xs text-slate-600">
                  <strong className="font-mono text-slate-900">4.9/5</strong> Sample Prototype Rating
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Navy Bottom Conversion Banner matching reference layout */}
      <section className="bg-[#0B1120] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-800 bg-gradient-to-r from-[#0F172A] to-[#16233E] p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Start Your Real Estate Journey Today
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Get personalized investment calculations, renovation budgets, and market comparisons in minutes.
              </p>
            </div>
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 rounded-lg bg-[#F5B731] px-6 py-3 text-sm font-semibold text-[#0B1120] transition-colors hover:bg-[#FAC846] whitespace-nowrap shrink-0"
            >
              Create Free Account
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
