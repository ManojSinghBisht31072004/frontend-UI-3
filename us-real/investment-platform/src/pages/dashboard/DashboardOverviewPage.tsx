import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Trash2 } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  AreaChart,
  Area,
} from 'recharts';
import { DashboardLayout, WorkspaceTab } from '@/components/DashboardLayout';
import { usePortfolio } from '@/hooks/usePortfolio';
import { SAMPLE_PROPERTIES } from '@/data/sampleProperties';
import { SAMPLE_NEIGHBORHOOD_INSIGHTS } from '@/data/sampleMarketInsights';
import { formatCurrency, formatPercent } from '@/utils/investmentMath';
import { PropertyCard } from '@/components/PropertyCard';

const DASHBOARD_TABS: WorkspaceTab[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'opportunities', label: 'Opportunities' },
  { id: 'analyses', label: 'Recent Analyses' },
];

export function DashboardOverviewPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const { savedPropertyIds, savedAnalyses, deleteAnalysis } = usePortfolio();
  const navigate = useNavigate();

  const savedProps = SAMPLE_PROPERTIES.filter((p) => savedPropertyIds.includes(p.id));
  const avgEstimatedRoi =
    savedAnalyses.length > 0
      ? savedAnalyses.reduce((sum, a) => sum + a.outputs.cashOnCashRoi, 0) / savedAnalyses.length
      : 0;
  const totalPotentialInvestment = savedAnalyses.reduce(
    (sum, a) => sum + a.outputs.totalInvestment,
    0
  );

  const analysisChartData = savedAnalyses.slice(0, 6).map((record) => ({
    name: record.inputs.propertyAddress.split(',')[0],
    cashFlow: Math.round(record.outputs.annualCashFlow),
    capRate: Number(record.outputs.capRate.toFixed(1)),
    roi: Number(record.outputs.cashOnCashRoi.toFixed(1)),
  }));

  const marketSeries = SAMPLE_NEIGHBORHOOD_INSIGHTS[0].historicalTrends;

  const opportunities = SAMPLE_PROPERTIES.filter(
    (p) => p.listingCategory !== 'Standard' || p.estimatedArv - (p.price + p.estimatedRehab) >= 55000
  );

  return (
    <DashboardLayout
      title="Investor Dashboard"
      breadcrumb="Crestline Workspace / Dashboard"
      tabs={DASHBOARD_TABS}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      primaryAction={{
        label: 'Analyze New Deal',
        onClick: () => navigate('/app/analysis'),
      }}
    >
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* 4 Primary KPI Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="text-xs font-medium text-slate-500">Total Saved Properties</div>
              <div className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {savedProps.length}
              </div>
              <div className="mt-1 text-xs text-slate-500">From sample US inventory</div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="text-xs font-medium text-slate-500">Properties Under Analysis</div>
              <div className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {savedAnalyses.length}
              </div>
              <div className="mt-1 text-xs text-slate-500">Saved underwriting models</div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="text-xs font-medium text-slate-500">Average Estimated ROI</div>
              <div className="mt-2 font-mono text-2xl font-bold text-emerald-700 tabular-nums">
                {formatPercent(avgEstimatedRoi)}
              </div>
              <div className="mt-1 text-xs text-slate-500">Mean cash-on-cash projection</div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="text-xs font-medium text-slate-500">Total Potential Investment</div>
              <div className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {formatCurrency(totalPotentialInvestment)}
              </div>
              <div className="mt-1 text-xs text-slate-500">Purchase + rehab + closing</div>
            </div>
          </div>

          {/* 2 Core Charts */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between gap-4 mb-4">
                <div>
                  <h2 className="font-display text-base font-bold text-slate-900">
                    Underwritten Deals — Projected Annual Cash Flow
                  </h2>
                  <p className="text-xs text-slate-500">
                    Based on your active saved underwriting assumptions
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('analyses')}
                  className="text-xs font-semibold text-[#0B1120] hover:text-[#D99B16] whitespace-nowrap"
                >
                  View all analyses
                </button>
              </div>
              <div className="h-64 w-full">
                {analysisChartData.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center text-sm text-slate-500">
                    <p>No saved deal analyses yet.</p>
                    <Link
                      to="/app/analysis"
                      className="mt-2 text-xs font-semibold text-[#D99B16]"
                    >
                      Run your first property analysis
                    </Link>
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={analysisChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="name" stroke="#64748B" fontSize={12} />
                      <YAxis
                        stroke="#64748B"
                        fontSize={12}
                        tickFormatter={(v) => `$${v}`}
                      />
                      <Tooltip formatter={(val) => formatCurrency(Number(val ?? 0))} />
                      <Bar
                        dataKey="cashFlow"
                        name="Annual Cash Flow"
                        fill="#0B1120"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between gap-4 mb-4">
                <div>
                  <h2 className="font-display text-base font-bold text-slate-900">
                    Market Activity — Charlotte Benchmark
                  </h2>
                  <p className="text-xs text-slate-500">Sample 5-year median price trajectory</p>
                </div>
                <Link
                  to="/app/market-insights"
                  className="text-xs font-semibold text-[#0B1120] hover:text-[#D99B16] whitespace-nowrap"
                >
                  Compare metros
                </Link>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={marketSeries}>
                    <defs>
                      <linearGradient id="dashPriceFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#F5B731" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#F5B731" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="period" stroke="#64748B" fontSize={12} />
                    <YAxis
                      stroke="#64748B"
                      fontSize={12}
                      tickFormatter={(v) => `$${Math.round(v / 1000)}k`}
                    />
                    <Tooltip formatter={(val) => formatCurrency(Number(val ?? 0))} />
                    <Area
                      type="monotone"
                      dataKey="medianPrice"
                      name="Median Price"
                      stroke="#D99B16"
                      strokeWidth={2}
                      fill="url(#dashPriceFill)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'opportunities' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-600">
              High-spread and distressed sample listings flagged for value-add or foreclosure underwriting.
            </p>
            <Link
              to="/app/properties"
              className="text-xs font-semibold text-[#0B1120] hover:text-[#D99B16]"
            >
              Open full property discovery
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {opportunities.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                detailBasePath="/app/properties"
                onAnalyzeClick={(prop) => navigate(`/app/analysis?propertyId=${prop.id}`)}
              />
            ))}
          </div>
        </div>
      )}

      {activeTab === 'analyses' && (
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
            <h2 className="font-display text-base font-bold text-slate-900">
              Saved Underwriting Models ({savedAnalyses.length})
            </h2>
            <button
              type="button"
              onClick={() => navigate('/app/analysis')}
              className="text-xs font-semibold text-[#0B1120] hover:text-[#D99B16]"
            >
              Create New Model
            </button>
          </div>

          {savedAnalyses.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-500">
              No saved property analyses yet. Open the AI Deal Analyzer to save a model.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs font-semibold text-slate-500 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-3">Property Address</th>
                    <th className="px-6 py-3 text-right">Total Basis</th>
                    <th className="px-6 py-3 text-right">Cap Rate</th>
                    <th className="px-6 py-3 text-right">Cash-on-Cash ROI</th>
                    <th className="px-6 py-3 text-right">Monthly Cash Flow</th>
                    <th className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {savedAnalyses.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/70">
                      <td className="px-6 py-3.5 font-medium text-slate-900">
                        {item.inputs.propertyAddress}
                      </td>
                      <td className="px-6 py-3.5 text-right font-mono tabular-nums">
                        {formatCurrency(item.outputs.totalInvestment)}
                      </td>
                      <td className="px-6 py-3.5 text-right font-mono tabular-nums">
                        {formatPercent(item.outputs.capRate)}
                      </td>
                      <td className="px-6 py-3.5 text-right font-mono font-semibold text-emerald-700 tabular-nums">
                        {formatPercent(item.outputs.cashOnCashRoi)}
                      </td>
                      <td className="px-6 py-3.5 text-right font-mono tabular-nums">
                        {formatCurrency(item.outputs.monthlyCashFlow)}
                      </td>
                      <td className="px-6 py-3.5 text-right">
                        <div className="inline-flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              navigate(
                                item.inputs.propertyId
                                  ? `/app/analysis?propertyId=${item.inputs.propertyId}`
                                  : '/app/analysis'
                              )
                            }
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B1120] hover:text-[#D99B16]"
                          >
                            Open
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteAnalysis(item.id)}
                            aria-label="Delete saved analysis"
                            className="text-slate-400 hover:text-rose-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </DashboardLayout>
  );
}
