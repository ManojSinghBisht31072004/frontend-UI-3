import {
  DealAnalysisInputs,
  DealAnalysisOutputs,
  RenovationEstimateResult,
  RenovationEstimatorInput,
} from '@/types/investment';
import { formatCurrency, formatPercent } from '@/utils/investmentMath';

export interface AiInsightResponse {
  mode: 'live-llm' | 'deterministic-preview';
  summary: string;
  keyRisks: string[];
  actionRecommendations: string[];
  disclaimer: string;
}

export async function generateDealAnalysisCommentary(
  inputs: DealAnalysisInputs,
  outputs: DealAnalysisOutputs
): Promise<AiInsightResponse> {
  const baseUrl = (import.meta.env.VITE_API_BASE_URL ?? '').trim();
  const endpoint = `${baseUrl}/api/ai-analysis`;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind: 'deal', inputs, outputs }),
    });

    if (response.ok) {
      const data = (await response.json()) as AiInsightResponse;
      if (data && data.summary) {
        return data;
      }
    }
  } catch {
    // Fallback to transparent deterministic underwriting preview when static SPA has no /api server
  }

  const cashFlowTone =
    outputs.monthlyCashFlow >= 300
      ? 'generates positive monthly cash flow under your current financing and vacancy assumptions'
      : outputs.monthlyCashFlow >= 0
      ? 'operates near cash-flow break-even, placing more weight on equity appreciation or rent upside'
      : 'shows negative monthly cash flow at current debt service and may require a lower purchase basis or higher down payment';

  const equitySpread = inputs.estimatedMarketValue - (inputs.purchasePrice + inputs.renovationBudget);

  return {
    mode: 'deterministic-preview',
    summary: `Underwriting preview for ${inputs.propertyAddress || 'this property'}: at a ${formatCurrency(
      inputs.purchasePrice
    )} acquisition price and ${formatCurrency(inputs.renovationBudget)} rehab budget, the deal ${cashFlowTone}. Estimated cap rate is ${formatPercent(
      outputs.capRate
    )} with ${formatPercent(outputs.cashOnCashRoi)} cash-on-cash ROI and ${formatCurrency(
      equitySpread
    )} gross value-add spread before selling costs.`,
    keyRisks: [
      `Break-even occupancy sits at ${formatPercent(outputs.breakEvenOccupancyPercent)} — verify local leasing velocity before closing.`,
      outputs.monthlyCashFlow < 150
        ? 'Thin monthly debt coverage leaves limited buffer for property tax reassessments or CapEx surprises.'
        : 'Confirm insurance premiums and property taxes post-renovation reassessment.',
      `Holding period (${inputs.holdingPeriodMonths} months) carries interest carry of ~${formatCurrency(
        outputs.monthlyMortgagePI * inputs.holdingPeriodMonths
      )}.`,
    ],
    actionRecommendations: [
      'Stress-test monthly rent 8% below projection and add a 15% renovation contingency before submitting an offer.',
      'Order a licensed general contractor walk-through and sewer/roof inspection during the due diligence contingency.',
      'Compare 3–5 closed 90-day comps within a 0.5-mile radius to validate the post-rehab valuation.',
    ],
    disclaimer:
      'Deterministic Underwriting Preview — Connect your backend /api/ai-analysis route with GEMINI_API_KEY for live LLM deal memos. All figures depend on your editable inputs.',
  };
}

export async function generateRenovationRecommendations(
  input: RenovationEstimatorInput,
  estimate: RenovationEstimateResult
): Promise<AiInsightResponse> {
  const baseUrl = (import.meta.env.VITE_API_BASE_URL ?? '').trim();
  const endpoint = `${baseUrl}/api/ai-analysis`;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind: 'renovation', input, estimate }),
    });

    if (response.ok) {
      const data = (await response.json()) as AiInsightResponse;
      if (data && data.summary) {
        return data;
      }
    }
  } catch {
    // Fallback when running purely static Vite preview without serverless backend
  }

  const scopeLabels = estimate.lineItems.map((item) => item.label).join(', ');
  const includesMechanical = input.selectedScopes.some((s) =>
    ['roofing', 'electrical', 'plumbing', 'structural'].includes(s)
  );

  return {
    mode: 'deterministic-preview',
    summary: `Planning range for a ${input.sqft.toLocaleString()} sq ft ${input.condition.toLowerCase()} property in ${
      input.location || 'your target market'
    } at ${input.quality} finish level is ${formatCurrency(estimate.totalLow)} to ${formatCurrency(
      estimate.totalHigh
    )} (midpoint ${formatCurrency(estimate.totalMid)} including ${
      input.contingencyPercent
    }% contingency). Selected scopes: ${scopeLabels || 'None selected'}.`,
    keyRisks: [
      includesMechanical
        ? 'Mechanical/structural scopes frequently trigger municipal permit inspections and concealed framing or panel discoveries.'
        : 'Even cosmetic scopes can surface subfloor moisture or outdated shutoff valves once demolition begins.',
      `Material lead times and regional labor availability in ${
        input.location || 'this metro'
      } can shift schedules beyond ${estimate.estimatedTimelineWeeks}.`,
    ],
    actionRecommendations: [
      'Sequence rough-in electrical, plumbing, and structural framing prior to drywall, flooring, and cabinet installation.',
      'Collect at least three itemized, fixed-price bids from licensed and insured local contractors before finalizing underwriting.',
      `Hold ${formatCurrency(estimate.contingencyAmount)} (${input.contingencyPercent}%) in dedicated CapEx reserve until final sign-off.`,
    ],
    disclaimer:
      'Planning Benchmark Only — Never treat algorithmic or AI renovation ranges as verified contractor quotes. Obtain licensed on-site bids before closing.',
  };
}
