import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Info, Save, Sparkles } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { DashboardLayout, WorkspaceTab } from '@/components/DashboardLayout';
import { SAMPLE_PROPERTIES } from '@/data/sampleProperties';
import { APP_CONFIG } from '@/config';
import {
  calculateDealAnalysis,
  calculateRenovationEstimate,
  formatCurrency,
  formatPercent,
  RENOVATION_SCOPE_CATALOG,
} from '@/utils/investmentMath';
import {
  DealAnalysisInputs,
  PropertyCondition,
  RenovationEstimatorInput,
  RenovationQuality,
  RenovationScopeKey,
} from '@/types/investment';
import { usePortfolio } from '@/hooks/usePortfolio';
import {
  AiInsightResponse,
  generateDealAnalysisCommentary,
  generateRenovationRecommendations,
} from '@/services/aiAnalysisService';

const ANALYSIS_TABS: WorkspaceTab[] = [
  { id: 'calculator', label: 'Investment Analysis' },
  { id: 'renovation', label: 'Renovation Estimator' },
];

const ALL_SCOPE_KEYS: RenovationScopeKey[] = [
  'kitchen',
  'bathroom',
  'flooring',
  'painting',
  'roofing',
  'electrical',
  'plumbing',
  'structural',
];

export function DealAnalysisStudioPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') === 'renovation' ? 'renovation' : 'calculator';
  const [activeTab, setActiveTab] = useState(initialTab);

  const propertyIdParam = searchParams.get('propertyId');
  const initialProperty =
    SAMPLE_PROPERTIES.find((p) => p.id === propertyIdParam) ?? SAMPLE_PROPERTIES[1];

  const [inputs, setInputs] = useState<DealAnalysisInputs>({
    propertyId: initialProperty.id,
    propertyAddress: `${initialProperty.address}, ${initialProperty.city}, ${initialProperty.state} ${initialProperty.zip}`,
    purchasePrice: initialProperty.price,
    estimatedMarketValue: initialProperty.estimatedArv,
    renovationBudget: initialProperty.estimatedRehab,
    closingCostsPercent: 3.0,
    expectedMonthlyRent: initialProperty.estimatedMonthlyRent,
    vacancyRatePercent: 5.0,
    propertyTaxAnnual: initialProperty.taxAnnual,
    insuranceAnnual: initialProperty.insuranceAnnual,
    maintenancePercent: 6.0,
    managementPercent: 8.0,
    holdingPeriodMonths: 12,
    useFinancing: true,
    downPaymentPercent: 20,
    interestRatePercent: 6.65,
    loanTermYears: 30,
    sellingCostsPercent: 6.0,
  });

  const [renovationInput, setRenovationInput] = useState<RenovationEstimatorInput>({
    location: `${initialProperty.city}, ${initialProperty.state}`,
    sqft: initialProperty.sqft,
    condition: initialProperty.condition,
    quality: 'Mid-Market',
    selectedScopes: ['kitchen', 'bathroom', 'flooring', 'painting'],
    contingencyPercent: 15,
  });

  const [savedToast, setSavedToast] = useState(false);
  const [dealAiInsight, setDealAiInsight] = useState<AiInsightResponse | null>(null);
  const [dealAiLoading, setDealAiLoading] = useState(false);
  const [rehabAiInsight, setRehabAiInsight] = useState<AiInsightResponse | null>(null);
  const [rehabAiLoading, setRehabAiLoading] = useState(false);
  const [appliedToast, setAppliedToast] = useState(false);

  const { saveAnalysis } = usePortfolio();

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam === 'renovation' || tabParam === 'calculator') {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  const handleTabSwitch = (tabId: string) => {
    setActiveTab(tabId);
    const next = new URLSearchParams(searchParams);
    next.set('tab', tabId);
    setSearchParams(next, { replace: true });
  };

  const handleLoadProperty = (propId: string) => {
    const prop = SAMPLE_PROPERTIES.find((p) => p.id === propId);
    if (!prop) return;
    setInputs((prev) => ({
      ...prev,
      propertyId: prop.id,
      propertyAddress: `${prop.address}, ${prop.city}, ${prop.state} ${prop.zip}`,
      purchasePrice: prop.price,
      estimatedMarketValue: prop.estimatedArv,
      renovationBudget: prop.estimatedRehab,
      expectedMonthlyRent: prop.estimatedMonthlyRent,
      propertyTaxAnnual: prop.taxAnnual,
      insuranceAnnual: prop.insuranceAnnual,
    }));
    setRenovationInput((prev) => ({
      ...prev,
      location: `${prop.city}, ${prop.state}`,
      sqft: prop.sqft,
      condition: prop.condition,
    }));
    setDealAiInsight(null);
  };

  const outputs = useMemo(() => calculateDealAnalysis(inputs), [inputs]);
  const rehabResult = useMemo(
    () => calculateRenovationEstimate(renovationInput),
    [renovationInput]
  );

  const handleSaveAnalysis = () => {
    saveAnalysis(inputs, outputs);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  const handleGenerateDealMemo = async () => {
    setDealAiLoading(true);
    const res = await generateDealAnalysisCommentary(inputs, outputs);
    setDealAiInsight(res);
    setDealAiLoading(false);
  };

  const handleGenerateRehabMemo = async () => {
    setRehabAiLoading(true);
    const res = await generateRenovationRecommendations(renovationInput, rehabResult);
    setRehabAiInsight(res);
    setRehabAiLoading(false);
  };

  const toggleRehabScope = (key: RenovationScopeKey) => {
    setRenovationInput((prev) => {
      const exists = prev.selectedScopes.includes(key);
      return {
        ...prev,
        selectedScopes: exists
          ? prev.selectedScopes.filter((s) => s !== key)
          : [...prev.selectedScopes, key],
      };
    });
  };

  const applyRenovationToDeal = () => {
    setInputs((prev) => ({
      ...prev,
      renovationBudget: rehabResult.totalMid,
    }));
    setAppliedToast(true);
    setTimeout(() => setAppliedToast(false), 3000);
  };

  return (
    <DashboardLayout
      title="AI Deal & Renovation Studio"
      breadcrumb="Crestline Workspace / AI Analysis"
      tabs={ANALYSIS_TABS}
      activeTab={activeTab}
      onTabChange={handleTabSwitch}
      primaryAction={{
        label: savedToast ? 'Saved to Portfolio' : 'Save Deal Model',
        onClick: handleSaveAnalysis,
      }}
    >
      {activeTab === 'calculator' ? (
        <div className="space-y-6">
          {/* Property Preset Selector */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap items-center gap-3">
              <label htmlFor="preset-property" className="text-xs font-semibold text-slate-700">
                Load Sample Property:
              </label>
              <select
                id="preset-property"
                value={inputs.propertyId ?? ''}
                onChange={(e) => handleLoadProperty(e.target.value)}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              >
                {SAMPLE_PROPERTIES.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title} — {p.city}, {p.state} ({formatCurrency(p.price)})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleSaveAnalysis}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-900 hover:bg-slate-50"
              >
                {savedToast ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Save className="h-3.5 w-3.5" />}
                {savedToast ? 'Saved!' : 'Save to Portfolio'}
              </button>
              <button
                type="button"
                onClick={handleGenerateDealMemo}
                disabled={dealAiLoading}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#F5B731] px-4 py-2 text-xs font-semibold text-[#0B1120] hover:bg-[#FAC846] disabled:opacity-60"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {dealAiLoading ? 'Analyzing...' : 'Generate AI Memo'}
              </button>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Editable Underwriting Inputs */}
            <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 space-y-5">
              <h2 className="font-display text-base font-bold text-slate-900">
                Editable Deal Assumptions
              </h2>

              <div>
                <label className="block text-xs font-semibold text-slate-600">Property Address</label>
                <input
                  type="text"
                  value={inputs.propertyAddress}
                  onChange={(e) => setInputs({ ...inputs, propertyAddress: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Purchase Price ($)</label>
                  <input
                    type="number"
                    min={0}
                    step={5000}
                    value={inputs.purchasePrice}
                    onChange={(e) => setInputs({ ...inputs, purchasePrice: Number(e.target.value) })}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Est. Market Value / ARV ($)</label>
                  <input
                    type="number"
                    min={0}
                    step={5000}
                    value={inputs.estimatedMarketValue}
                    onChange={(e) =>
                      setInputs({ ...inputs, estimatedMarketValue: Number(e.target.value) })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Renovation Budget ($)</label>
                  <input
                    type="number"
                    min={0}
                    step={1000}
                    value={inputs.renovationBudget}
                    onChange={(e) =>
                      setInputs({ ...inputs, renovationBudget: Number(e.target.value) })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Closing Costs (%)</label>
                  <input
                    type="number"
                    min={0}
                    max={15}
                    step={0.25}
                    value={inputs.closingCostsPercent}
                    onChange={(e) =>
                      setInputs({ ...inputs, closingCostsPercent: Number(e.target.value) })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Expected Monthly Rent ($)</label>
                  <input
                    type="number"
                    min={0}
                    step={50}
                    value={inputs.expectedMonthlyRent}
                    onChange={(e) =>
                      setInputs({ ...inputs, expectedMonthlyRent: Number(e.target.value) })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Holding Period (Months)</label>
                  <input
                    type="number"
                    min={1}
                    max={120}
                    value={inputs.holdingPeriodMonths}
                    onChange={(e) =>
                      setInputs({ ...inputs, holdingPeriodMonths: Number(e.target.value) })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums"
                  />
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-700">Financing Assumptions</span>
                  <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={inputs.useFinancing}
                      onChange={(e) => setInputs({ ...inputs, useFinancing: e.target.checked })}
                      className="rounded accent-[#0B1120]"
                    />
                    Use Mortgage Financing
                  </label>
                </div>

                {inputs.useFinancing && (
                  <div className="mt-3 grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs text-slate-600">Down Payment %</label>
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={inputs.downPaymentPercent}
                        onChange={(e) =>
                          setInputs({ ...inputs, downPaymentPercent: Number(e.target.value) })
                        }
                        className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-2 font-mono text-sm tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-600">Interest Rate %</label>
                      <input
                        type="number"
                        min={0}
                        max={20}
                        step={0.125}
                        value={inputs.interestRatePercent}
                        onChange={(e) =>
                          setInputs({ ...inputs, interestRatePercent: Number(e.target.value) })
                        }
                        className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-2 font-mono text-sm tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-600">Term (Yrs)</label>
                      <input
                        type="number"
                        min={5}
                        max={40}
                        value={inputs.loanTermYears}
                        onChange={(e) =>
                          setInputs({ ...inputs, loanTermYears: Number(e.target.value) })
                        }
                        className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-2 font-mono text-sm tabular-nums"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
                <div>
                  <label className="block text-xs text-slate-600">Annual Tax ($)</label>
                  <input
                    type="number"
                    min={0}
                    value={inputs.propertyTaxAnnual}
                    onChange={(e) =>
                      setInputs({ ...inputs, propertyTaxAnnual: Number(e.target.value) })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-2 font-mono text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-600">Annual Insurance ($)</label>
                  <input
                    type="number"
                    min={0}
                    value={inputs.insuranceAnnual}
                    onChange={(e) =>
                      setInputs({ ...inputs, insuranceAnnual: Number(e.target.value) })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-2 font-mono text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-600">Vacancy Allowance %</label>
                  <input
                    type="number"
                    min={0}
                    max={50}
                    value={inputs.vacancyRatePercent}
                    onChange={(e) =>
                      setInputs({ ...inputs, vacancyRatePercent: Number(e.target.value) })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-2 font-mono text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-600">Selling Costs %</label>
                  <input
                    type="number"
                    min={0}
                    max={15}
                    value={inputs.sellingCostsPercent}
                    onChange={(e) =>
                      setInputs({ ...inputs, sellingCostsPercent: Number(e.target.value) })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-2 font-mono text-sm tabular-nums"
                  />
                </div>
              </div>
            </div>

            {/* Transparent Calculations & Output Dashboard */}
            <div className="lg:col-span-7 space-y-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="text-xs text-slate-500">Est. Total Investment</div>
                  <div className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums">
                    {formatCurrency(outputs.totalInvestment)}
                  </div>
                  <div className="mt-1 text-xs text-slate-500 tabular-nums">
                    Cash Required: {formatCurrency(outputs.cashRequired)}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="text-xs text-slate-500">Monthly Cash Flow</div>
                  <div
                    className={`mt-1 font-mono text-xl font-bold tabular-nums ${
                      outputs.monthlyCashFlow >= 0 ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {formatCurrency(outputs.monthlyCashFlow)}
                  </div>
                  <div className="mt-1 text-xs text-slate-500 tabular-nums">
                    Annual: {formatCurrency(outputs.annualCashFlow)}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="text-xs text-slate-500">Cap Rate / Cash-on-Cash ROI</div>
                  <div className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums">
                    {formatPercent(outputs.capRate)} / {formatPercent(outputs.cashOnCashRoi)}
                  </div>
                  <div className="mt-1 text-xs text-slate-500 tabular-nums">
                    Gross Yield: {formatPercent(outputs.grossRentalYield)}
                  </div>
                </div>
              </div>

              {/* Transparent Breakdown Table */}
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h3 className="font-display text-base font-bold text-slate-900">
                  Transparent Financial Breakdown
                </h3>
                <div className="mt-4 grid gap-6 sm:grid-cols-2 text-sm">
                  <div className="space-y-2.5">
                    <div className="text-xs font-semibold text-slate-500">Monthly Income & Expenses</div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Effective Rent (after {inputs.vacancyRatePercent}% vacancy)</span>
                      <span className="font-mono font-semibold tabular-nums">
                        {formatCurrency(outputs.effectiveMonthlyIncome)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Operating Expenses (Tax, Ins, Maint, Mgmt)</span>
                      <span className="font-mono text-rose-700 tabular-nums">
                        -{formatCurrency(outputs.monthlyOperatingExpenses)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Net Operating Income (NOI / mo)</span>
                      <span className="font-mono font-semibold tabular-nums">
                        {formatCurrency(outputs.monthlyNetOperatingIncome)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Mortgage P&I ({formatCurrency(outputs.loanAmount)} loan)</span>
                      <span className="font-mono text-rose-700 tabular-nums">
                        -{formatCurrency(outputs.monthlyMortgagePI)}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <div className="text-xs font-semibold text-slate-500">Resale & Break-Even Analysis</div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Potential Resale Value</span>
                      <span className="font-mono font-semibold tabular-nums">
                        {formatCurrency(outputs.potentialResaleValue)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Est. Flip / Exit Profit</span>
                      <span
                        className={`font-mono font-semibold tabular-nums ${
                          outputs.potentialFlipProfit >= 0 ? 'text-emerald-700' : 'text-rose-700'
                        }`}
                      >
                        {formatCurrency(outputs.potentialFlipProfit)} ({formatPercent(outputs.flipRoiPercent)})
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Break-Even Occupancy</span>
                      <span className="font-mono font-semibold tabular-nums">
                        {formatPercent(outputs.breakEvenOccupancyPercent)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Cash Payback Horizon</span>
                      <span className="font-mono tabular-nums">
                        {outputs.breakEvenMonths > 0
                          ? `${outputs.breakEvenMonths} months`
                          : 'Negative cash flow'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 5-Year Chart */}
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h3 className="font-display text-base font-bold text-slate-900 mb-4">
                  5-Year Projected Return Composition
                </h3>
                <div className="h-60 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={outputs.projectionSeries}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="year" stroke="#64748B" fontSize={12} />
                      <YAxis
                        stroke="#64748B"
                        fontSize={12}
                        tickFormatter={(v) => `$${Math.round(v / 1000)}k`}
                      />
                      <Tooltip formatter={(val) => formatCurrency(Number(val ?? 0))} />
                      <Bar dataKey="equityBuilt" name="Equity Built" fill="#F5B731" radius={[4, 4, 0, 0]} />
                      <Bar
                        dataKey="cumulativeCashFlow"
                        name="Cumulative Cash Flow"
                        fill="#0B1120"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* AI Memo Output */}
              {dealAiInsight && (
                <div className="rounded-xl border border-slate-200 bg-[#0B1120] p-6 text-white space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-base font-bold text-[#F5B731]">
                      AI Deal Underwriting Memo
                    </h3>
                    <span className="text-xs text-slate-400">
                      {dealAiInsight.mode === 'live-llm' ? 'Live LLM Analysis' : 'Deterministic Preview'}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-200">{dealAiInsight.summary}</p>
                  <div className="grid gap-4 sm:grid-cols-2 border-t border-slate-800 pt-4 text-xs">
                    <div>
                      <div className="font-semibold text-amber-300 mb-2">Key Risks to Verify</div>
                      <ul className="space-y-1.5 text-slate-300">
                        {dealAiInsight.keyRisks.map((r) => (
                          <li key={r}>• {r}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="font-semibold text-emerald-300 mb-2">Recommended Next Steps</div>
                      <ul className="space-y-1.5 text-slate-300">
                        {dealAiInsight.actionRecommendations.map((a) => (
                          <li key={a}>• {a}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <p className="text-xs text-slate-400 border-t border-slate-800 pt-3">
                    {dealAiInsight.disclaimer}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Renovation Estimator Tab */
        <div className="space-y-6">
          <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-950">
            <Info className="h-4 w-4 text-[#D99B16] shrink-0 mt-0.5" />
            <span>{APP_CONFIG.renovationDisclaimer}</span>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 space-y-5">
              <h2 className="font-display text-base font-bold text-slate-900">
                Property & Scope Configuration
              </h2>

              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-slate-600">
                    Location (City, State)
                  </label>
                  <input
                    type="text"
                    value={renovationInput.location}
                    onChange={(e) =>
                      setRenovationInput({ ...renovationInput, location: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">
                    Living Area (Sq Ft)
                  </label>
                  <input
                    type="number"
                    min={500}
                    step={50}
                    value={renovationInput.sqft}
                    onChange={(e) =>
                      setRenovationInput({ ...renovationInput, sqft: Number(e.target.value) })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Condition</label>
                  <select
                    value={renovationInput.condition}
                    onChange={(e) =>
                      setRenovationInput({
                        ...renovationInput,
                        condition: e.target.value as PropertyCondition,
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    <option value="Turnkey">Turnkey</option>
                    <option value="Light Rehab">Light Rehab</option>
                    <option value="Value-Add">Value-Add</option>
                    <option value="Distressed">Distressed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">
                    Renovation Quality
                  </label>
                  <select
                    value={renovationInput.quality}
                    onChange={(e) =>
                      setRenovationInput({
                        ...renovationInput,
                        quality: e.target.value as RenovationQuality,
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    <option value="Rental Grade">Rental Grade</option>
                    <option value="Mid-Market">Mid-Market</option>
                    <option value="Luxury">Luxury</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">
                    Contingency Reserve (%)
                  </label>
                  <input
                    type="number"
                    min={5}
                    max={30}
                    value={renovationInput.contingencyPercent}
                    onChange={(e) =>
                      setRenovationInput({
                        ...renovationInput,
                        contingencyPercent: Number(e.target.value),
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums"
                  />
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <div className="text-xs font-semibold text-slate-700 mb-3">
                  Select Renovation Categories
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {ALL_SCOPE_KEYS.map((key) => {
                    const checked = renovationInput.selectedScopes.includes(key);
                    return (
                      <label
                        key={key}
                        className={`flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-xs font-medium cursor-pointer transition-colors ${
                          checked
                            ? 'border-[#0B1120] bg-[#0B1120] text-[#F5B731]'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleRehabScope(key)}
                          className="accent-[#F5B731]"
                        />
                        <span>{RENOVATION_SCOPE_CATALOG[key].label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
                  <div>
                    <div className="text-xs text-slate-500">
                      Total Planning Range (incl. {renovationInput.contingencyPercent}% Contingency)
                    </div>
                    <div className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                      {formatCurrency(rehabResult.totalLow)} – {formatCurrency(rehabResult.totalHigh)}
                    </div>
                    <div className="mt-1 text-xs text-slate-600 tabular-nums">
                      Midpoint Budget: <strong>{formatCurrency(rehabResult.totalMid)}</strong> · Est. Timeline:{' '}
                      <strong>{rehabResult.estimatedTimelineWeeks}</strong>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={applyRenovationToDeal}
                      className="rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                    >
                      {appliedToast ? 'Applied to Deal Calculator!' : 'Apply Midpoint to Calculator'}
                    </button>
                    <button
                      type="button"
                      onClick={handleGenerateRehabMemo}
                      disabled={rehabAiLoading}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#F5B731] px-4 py-2 text-xs font-semibold text-[#0B1120] hover:bg-[#FAC846] disabled:opacity-60"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      {rehabAiLoading ? 'Generating...' : 'AI Scope Recommendations'}
                    </button>
                  </div>
                </div>

                {rehabResult.lineItems.length === 0 ? (
                  <p className="py-8 text-center text-sm text-slate-500">
                    Select one or more renovation categories on the left to generate an itemized cost breakdown.
                  </p>
                ) : (
                  <>
                    <div className="mt-4 overflow-x-auto">
                      <table className="w-full text-left text-sm">
                        <thead className="border-b border-slate-200 text-xs text-slate-500">
                          <tr>
                            <th className="py-2.5 pr-4 font-semibold">Category & Scope</th>
                            <th className="py-2.5 pr-4 text-right font-semibold">Low</th>
                            <th className="py-2.5 pr-4 text-right font-semibold">Midpoint</th>
                            <th className="py-2.5 text-right font-semibold">High</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {rehabResult.lineItems.map((item) => (
                            <tr key={item.key}>
                              <td className="py-3 pr-4">
                                <div className="font-medium text-slate-900">{item.label}</div>
                                <div className="text-xs text-slate-500">{item.notes}</div>
                              </td>
                              <td className="py-3 pr-4 text-right font-mono tabular-nums">
                                {formatCurrency(item.lowEstimate)}
                              </td>
                              <td className="py-3 pr-4 text-right font-mono font-semibold tabular-nums">
                                {formatCurrency(item.midEstimate)}
                              </td>
                              <td className="py-3 text-right font-mono tabular-nums">
                                {formatCurrency(item.highEstimate)}
                              </td>
                            </tr>
                          ))}
                          <tr className="bg-slate-50/70">
                            <td className="py-3 pr-4 font-medium text-slate-700">
                              Contingency Reserve ({renovationInput.contingencyPercent}%)
                            </td>
                            <td className="py-3 pr-4 text-right font-mono tabular-nums">
                              {formatCurrency(rehabResult.totalLow - rehabResult.subtotalLow)}
                            </td>
                            <td className="py-3 pr-4 text-right font-mono font-semibold tabular-nums">
                              {formatCurrency(rehabResult.contingencyAmount)}
                            </td>
                            <td className="py-3 text-right font-mono tabular-nums">
                              {formatCurrency(rehabResult.totalHigh - rehabResult.subtotalHigh)}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="mt-6 h-56 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={rehabResult.lineItems}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                          <XAxis dataKey="label" stroke="#64748B" fontSize={11} />
                          <YAxis
                            stroke="#64748B"
                            fontSize={11}
                            tickFormatter={(v) => `$${Math.round(v / 1000)}k`}
                          />
                          <Tooltip formatter={(val) => formatCurrency(Number(val ?? 0))} />
                          <Bar dataKey="midEstimate" name="Midpoint Estimate" fill="#0B1120" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </>
                )}
              </div>

              {rehabAiInsight && (
                <div className="rounded-xl border border-slate-200 bg-[#0B1120] p-6 text-white space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-base font-bold text-[#F5B731]">
                      AI Renovation Sequencing & Scope Commentary
                    </h3>
                    <span className="text-xs text-slate-400">
                      {rehabAiInsight.mode === 'live-llm' ? 'Live LLM Output' : 'Deterministic Preview'}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-200">{rehabAiInsight.summary}</p>
                  <div className="grid gap-4 sm:grid-cols-2 border-t border-slate-800 pt-4 text-xs">
                    <div>
                      <div className="font-semibold text-amber-300 mb-2">Scope Risks</div>
                      <ul className="space-y-1.5 text-slate-300">
                        {rehabAiInsight.keyRisks.map((r) => (
                          <li key={r}>• {r}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="font-semibold text-emerald-300 mb-2">Execution Guidance</div>
                      <ul className="space-y-1.5 text-slate-300">
                        {rehabAiInsight.actionRecommendations.map((a) => (
                          <li key={a}>• {a}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <p className="text-xs text-slate-400 border-t border-slate-800 pt-3">
                    {rehabAiInsight.disclaimer}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
