import { useEffect, useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { DashboardLayout, WorkspaceTab } from '@/components/DashboardLayout';
import { getMarketDataProvider } from '@/services/marketDataProvider';
import { NeighborhoodInsight } from '@/types/investment';
import { formatCurrency } from '@/utils/investmentMath';

const MARKET_TABS: WorkspaceTab[] = [
  { id: 'trends', label: 'Regional Trends' },
  { id: 'compare', label: 'Neighborhood Compare' },
  { id: 'growth', label: 'Growth & Development' },
];

export function MarketInsightsPage() {
  const [activeTab, setActiveTab] = useState('trends');
  const [markets, setMarkets] = useState<NeighborhoodInsight[]>([]);
  const [selectedId, setSelectedId] = useState('');

  useEffect(() => {
    getMarketDataProvider()
      .listNeighborhoodInsights()
      .then((list) => {
        setMarkets(list);
        if (list.length > 0) setSelectedId(list[0].id);
      });
  }, []);

  const selected = markets.find((m) => m.id === selectedId) ?? markets[0];

  const comparisonData = markets.map((m) => ({
    metro: m.metro,
    medianPrice: m.medianPrice,
    medianRent: m.medianMonthlyRent,
    capRateAvg: m.capRateAvg,
    populationGrowth: m.populationGrowth5Yr,
    employmentGrowth: m.employmentGrowthYoY,
    activePermits: m.activePermits,
  }));

  return (
    <DashboardLayout
      title="Neighborhood Market Insights"
      breadcrumb="Crestline Workspace / Market Insights"
      tabs={MARKET_TABS}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      {!selected ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          Loading sample market intelligence...
        </div>
      ) : (
        <div className="space-y-6">
          {/* Submarket Selector & Attribution */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap items-center gap-2">
              {markets.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedId(m.id)}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    selected.id === m.id
                      ? 'border-[#0B1120] bg-[#0B1120] text-[#F5B731]'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {m.metro} · {m.zip}
                </button>
              ))}
            </div>
            <span className="text-xs text-slate-500">{selected.sourceAttribution}</span>
          </div>

          {activeTab === 'trends' && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <div className="text-xs text-slate-500">Median Property Price</div>
                  <div className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                    {formatCurrency(selected.medianPrice)}
                  </div>
                  <div className="mt-1 text-xs text-emerald-700 font-mono tabular-nums">
                    +{selected.yoyPriceGrowth}% YoY (Sample)
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <div className="text-xs text-slate-500">Median Monthly Rent</div>
                  <div className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                    {formatCurrency(selected.medianMonthlyRent)}
                  </div>
                  <div className="mt-1 text-xs text-emerald-700 font-mono tabular-nums">
                    +{selected.rentGrowthYoY}% YoY rent growth
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <div className="text-xs text-slate-500">Average Cap Rate / DOM</div>
                  <div className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                    {selected.capRateAvg}% · {selected.daysOnMarketAvg}d
                  </div>
                  <div className="mt-1 text-xs text-slate-500">
                    Walk Score {selected.walkScore} · Schools {selected.schoolIndex}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <div className="text-xs text-slate-500">5-Yr Population / Job Growth</div>
                  <div className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                    +{selected.populationGrowth5Yr}% / +{selected.employmentGrowthYoY}%
                  </div>
                  <div className="mt-1 text-xs text-slate-500 tabular-nums">
                    {selected.activePermits} active permits
                  </div>
                </div>
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-6">
                  <h2 className="font-display text-base font-bold text-slate-900 mb-4">
                    Historical Median Price ({selected.neighborhood})
                  </h2>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={selected.historicalTrends}>
                        <defs>
                          <linearGradient id="mktPrice" x1="0" y1="0" x2="0" y2="1">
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
                          stroke="#0B1120"
                          strokeWidth={2}
                          fill="url(#mktPrice)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-6">
                  <h2 className="font-display text-base font-bold text-slate-900 mb-4">
                    Historical Monthly Rent & Inventory Supply
                  </h2>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={selected.historicalTrends}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                        <XAxis dataKey="period" stroke="#64748B" fontSize={12} />
                        <YAxis stroke="#64748B" fontSize={12} />
                        <Tooltip />
                        <Legend />
                        <Line
                          type="monotone"
                          dataKey="medianRent"
                          name="Median Rent ($)"
                          stroke="#D99B16"
                          strokeWidth={2.5}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'compare' && (
            <div className="space-y-6">
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h2 className="font-display text-base font-bold text-slate-900 mb-4">
                  Sample Submarket Comparison — Median Price vs. Annualized Yield Benchmarks
                </h2>
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={comparisonData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="metro" stroke="#64748B" fontSize={12} />
                      <YAxis
                        stroke="#64748B"
                        fontSize={12}
                        tickFormatter={(v) => `$${Math.round(v / 1000)}k`}
                      />
                      <Tooltip formatter={(val) => formatCurrency(Number(val ?? 0))} />
                      <Bar dataKey="medianPrice" name="Median Price" fill="#0B1120" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-500">
                    <tr>
                      <th className="px-6 py-3">Neighborhood / Metro</th>
                      <th className="px-6 py-3 text-right">Median Price</th>
                      <th className="px-6 py-3 text-right">Median Rent</th>
                      <th className="px-6 py-3 text-right">Avg Cap Rate</th>
                      <th className="px-6 py-3 text-right">5-Yr Pop Growth</th>
                      <th className="px-6 py-3 text-right">Active Permits</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {markets.map((m) => (
                      <tr key={m.id} className="hover:bg-slate-50/70">
                        <td className="px-6 py-3.5">
                          <div className="font-medium text-slate-900">{m.neighborhood}</div>
                          <div className="text-xs text-slate-500">
                            {m.metro} · {m.zip}
                          </div>
                        </td>
                        <td className="px-6 py-3.5 text-right font-mono tabular-nums">
                          {formatCurrency(m.medianPrice)}
                        </td>
                        <td className="px-6 py-3.5 text-right font-mono tabular-nums">
                          {formatCurrency(m.medianMonthlyRent)}/mo
                        </td>
                        <td className="px-6 py-3.5 text-right font-mono font-semibold text-emerald-700 tabular-nums">
                          {m.capRateAvg}%
                        </td>
                        <td className="px-6 py-3.5 text-right font-mono tabular-nums">
                          +{m.populationGrowth5Yr}%
                        </td>
                        <td className="px-6 py-3.5 text-right font-mono tabular-nums">
                          {m.activePermits}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'growth' && (
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6">
                <h2 className="font-display text-base font-bold text-slate-900 mb-4">
                  Population & Employment Expansion Comparison
                </h2>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={comparisonData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="metro" stroke="#64748B" fontSize={12} />
                      <YAxis stroke="#64748B" fontSize={12} tickFormatter={(v) => `${v}%`} />
                      <Tooltip />
                      <Legend />
                      <Bar
                        dataKey="populationGrowth"
                        name="5-Yr Population Growth (%)"
                        fill="#F5B731"
                        radius={[4, 4, 0, 0]}
                      />
                      <Bar
                        dataKey="employmentGrowth"
                        name="YoY Job Growth (%)"
                        fill="#0B1120"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6">
                <h2 className="font-display text-base font-bold text-slate-900">
                  Local Development Activity — {selected.neighborhood}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {selected.activePermits} active building permits · {selected.daysOnMarketAvg} avg days on market
                </p>

                <ul className="mt-5 space-y-3">
                  {selected.developmentHighlights.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-500">
                  Source attribution framework: Replace sample data provider in{' '}
                  <code className="font-mono text-slate-700">src/services/marketDataProvider.ts</code>{' '}
                  with US Census ACS, BLS, and municipal permit APIs.
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </DashboardLayout>
  );
}
