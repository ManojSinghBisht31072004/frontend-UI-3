import {
  DealAnalysisInputs,
  DealAnalysisOutputs,
  PropertyCondition,
  RenovationEstimateResult,
  RenovationEstimatorInput,
  RenovationLineItem,
  RenovationScopeKey,
} from '@/types/investment';

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);
}

export function formatPercent(value: number, decimals = 1): string {
  return `${(Number.isFinite(value) ? value : 0).toFixed(decimals)}%`;
}

export function calculateMonthlyMortgage(
  principal: number,
  annualInterestRatePercent: number,
  loanTermYears: number
): number {
  if (principal <= 0 || loanTermYears <= 0) return 0;
  const monthlyRate = annualInterestRatePercent / 100 / 12;
  const totalPayments = loanTermYears * 12;
  if (monthlyRate === 0) return principal / totalPayments;
  const factor = Math.pow(1 + monthlyRate, totalPayments);
  return (principal * (monthlyRate * factor)) / (factor - 1);
}

export function calculateDealAnalysis(inputs: DealAnalysisInputs): DealAnalysisOutputs {
  const closingCosts = inputs.purchasePrice * (inputs.closingCostsPercent / 100);
  const totalInvestment = inputs.purchasePrice + inputs.renovationBudget + closingCosts;

  const downPayment = inputs.useFinancing
    ? inputs.purchasePrice * (inputs.downPaymentPercent / 100)
    : inputs.purchasePrice;
  const loanAmount = inputs.useFinancing ? Math.max(0, inputs.purchasePrice - downPayment) : 0;
  const cashRequired = downPayment + inputs.renovationBudget + closingCosts;

  const monthlyMortgagePI = inputs.useFinancing
    ? calculateMonthlyMortgage(loanAmount, inputs.interestRatePercent, inputs.loanTermYears)
    : 0;

  const effectiveMonthlyIncome =
    inputs.expectedMonthlyRent * (1 - Math.min(95, Math.max(0, inputs.vacancyRatePercent)) / 100);

  const monthlyTax = inputs.propertyTaxAnnual / 12;
  const monthlyInsurance = inputs.insuranceAnnual / 12;
  const monthlyMaintenance = inputs.expectedMonthlyRent * (inputs.maintenancePercent / 100);
  const monthlyManagement = effectiveMonthlyIncome * (inputs.managementPercent / 100);

  const monthlyOperatingExpenses =
    monthlyTax + monthlyInsurance + monthlyMaintenance + monthlyManagement;

  const monthlyNetOperatingIncome = effectiveMonthlyIncome - monthlyOperatingExpenses;
  const monthlyCashFlow = monthlyNetOperatingIncome - monthlyMortgagePI;
  const annualCashFlow = monthlyCashFlow * 12;

  const grossAnnualRent = inputs.expectedMonthlyRent * 12;
  const grossRentalYield =
    inputs.purchasePrice > 0 ? (grossAnnualRent / inputs.purchasePrice) * 100 : 0;

  const annualNOI = monthlyNetOperatingIncome * 12;
  const capRate = totalInvestment > 0 ? (annualNOI / totalInvestment) * 100 : 0;

  const cashOnCashRoi = cashRequired > 0 ? (annualCashFlow / cashRequired) * 100 : 0;

  // Resale / Value-Add exit projection
  const potentialResaleValue = inputs.estimatedMarketValue;
  const sellingCosts = potentialResaleValue * (inputs.sellingCostsPercent / 100);
  const holdingInterestAndExpenses =
    (monthlyMortgagePI + monthlyTax + monthlyInsurance) * inputs.holdingPeriodMonths;
  const potentialFlipProfit =
    potentialResaleValue -
    inputs.purchasePrice -
    inputs.renovationBudget -
    closingCosts -
    sellingCosts -
    holdingInterestAndExpenses;

  const flipRoiPercent = cashRequired > 0 ? (potentialFlipProfit / cashRequired) * 100 : 0;

  const fixedMonthlyObligations = monthlyOperatingExpenses + monthlyMortgagePI;
  const breakEvenOccupancyPercent =
    inputs.expectedMonthlyRent > 0
      ? Math.min(100, (fixedMonthlyObligations / inputs.expectedMonthlyRent) * 100)
      : 100;

  const breakEvenMonths =
    monthlyCashFlow > 0 ? Math.ceil(cashRequired / monthlyCashFlow) : 0;

  // 5-year projection chart series (assuming modest 3% annual appreciation & 2.5% rent growth)
  const projectionSeries = Array.from({ length: 5 }, (_, idx) => {
    const yearNum = idx + 1;
    const growthMultiplier = Math.pow(1.025, idx);
    const cumulativeCashFlow = Math.round(annualCashFlow * yearNum * growthMultiplier);
    const appreciatedValue = potentialResaleValue * Math.pow(1.03, yearNum);
    const principalPaydown = inputs.useFinancing
      ? Math.min(loanAmount, loanAmount * 0.022 * yearNum)
      : 0;
    const equityBuilt = Math.round(
      appreciatedValue - inputs.purchasePrice - inputs.renovationBudget + principalPaydown
    );
    return {
      year: `Year ${yearNum}`,
      cumulativeCashFlow,
      equityBuilt,
      totalReturn: cumulativeCashFlow + equityBuilt,
    };
  });

  return {
    totalInvestment,
    cashRequired,
    closingCosts,
    loanAmount,
    monthlyMortgagePI,
    effectiveMonthlyIncome,
    monthlyOperatingExpenses,
    monthlyNetOperatingIncome,
    monthlyCashFlow,
    annualCashFlow,
    grossRentalYield,
    capRate,
    cashOnCashRoi,
    potentialResaleValue,
    potentialFlipProfit,
    flipRoiPercent,
    breakEvenOccupancyPercent,
    breakEvenMonths,
    projectionSeries,
  };
}

export const RENOVATION_SCOPE_CATALOG: Record<
  RenovationScopeKey,
  {
    label: string;
    baseFixed: number;
    perSqft: number;
    notes: string;
    weeks: number;
  }
> = {
  kitchen: {
    label: 'Kitchen Renovation',
    baseFixed: 9500,
    perSqft: 6.5,
    notes: 'Cabinets, stone counters, sink/faucet, lighting, and appliance package',
    weeks: 3,
  },
  bathroom: {
    label: 'Bathroom Renovation',
    baseFixed: 6200,
    perSqft: 3.8,
    notes: 'Vanity, tiled shower surround, waterproofing, fixtures, and exhaust fan',
    weeks: 2,
  },
  flooring: {
    label: 'Flooring Replacement',
    baseFixed: 1500,
    perSqft: 5.5,
    notes: 'LVP or engineered hardwood supply, underlayment, baseboards, and prep',
    weeks: 1.5,
  },
  painting: {
    label: 'Interior & Exterior Painting',
    baseFixed: 1800,
    perSqft: 2.9,
    notes: 'Wall prep, primer, two-coat interior finish, trim, and exterior touch-up',
    weeks: 1,
  },
  roofing: {
    label: 'Roofing Replacement',
    baseFixed: 6800,
    perSqft: 4.2,
    notes: 'Architectural shingle tear-off, synthetic underlayment, flashing, and vents',
    weeks: 1,
  },
  electrical: {
    label: 'Electrical Upgrade',
    baseFixed: 4200,
    perSqft: 2.6,
    notes: '200A panel upgrade, GFCI/AFCI circuits, switches, and recessed fixtures',
    weeks: 1.5,
  },
  plumbing: {
    label: 'Plumbing & Repipe',
    baseFixed: 4800,
    perSqft: 2.8,
    notes: 'PEX supply lines, shutoff valves, drain line repairs, and water heater',
    weeks: 1.5,
  },
  structural: {
    label: 'Structural Repairs',
    baseFixed: 8500,
    perSqft: 4.5,
    notes: 'Foundation stabilization, load-bearing beam framing, and subfloor repair',
    weeks: 3,
  },
};

function getLocationCostMultiplier(location: string): number {
  const lower = location.toLowerCase();
  if (/(san francisco|new york|nyc|boston|seattle|los angeles|denver|dc)/.test(lower)) {
    return 1.24;
  }
  if (/(austin|miami|phoenix|nashville|tampa|raleigh|charlotte)/.test(lower)) {
    return 1.04;
  }
  if (/(columbus|cleveland|indianapolis|memphis|kansas city|detroit)/.test(lower)) {
    return 0.92;
  }
  return 1.0;
}

function getConditionMultiplier(condition: PropertyCondition): number {
  switch (condition) {
    case 'Turnkey':
      return 0.85;
    case 'Light Rehab':
      return 1.0;
    case 'Value-Add':
      return 1.15;
    case 'Distressed':
      return 1.32;
  }
}

export function calculateRenovationEstimate(
  input: RenovationEstimatorInput
): RenovationEstimateResult {
  const qualityMultiplier =
    input.quality === 'Rental Grade' ? 0.88 : input.quality === 'Mid-Market' ? 1.12 : 1.48;
  const locationMultiplier = getLocationCostMultiplier(input.location);
  const conditionMultiplier = getConditionMultiplier(input.condition);
  const combinedFactor = qualityMultiplier * locationMultiplier * conditionMultiplier;

  let totalWeeks = 0;

  const lineItems: RenovationLineItem[] = input.selectedScopes.map((key) => {
    const spec = RENOVATION_SCOPE_CATALOG[key];
    const base = (spec.baseFixed + spec.perSqft * Math.max(600, input.sqft)) * combinedFactor;
    const lowEstimate = Math.round((base * 0.88) / 100) * 100;
    const midEstimate = Math.round(base / 100) * 100;
    const highEstimate = Math.round((base * 1.18) / 100) * 100;
    totalWeeks += spec.weeks * 0.7;

    return {
      key,
      label: spec.label,
      lowEstimate,
      midEstimate,
      highEstimate,
      notes: spec.notes,
    };
  });

  const subtotalLow = lineItems.reduce((sum, item) => sum + item.lowEstimate, 0);
  const subtotalMid = lineItems.reduce((sum, item) => sum + item.midEstimate, 0);
  const subtotalHigh = lineItems.reduce((sum, item) => sum + item.highEstimate, 0);

  const contingencyAmount = Math.round(subtotalMid * (input.contingencyPercent / 100));
  const totalLow = subtotalLow + Math.round(subtotalLow * (input.contingencyPercent / 100));
  const totalMid = subtotalMid + contingencyAmount;
  const totalHigh = subtotalHigh + Math.round(subtotalHigh * (input.contingencyPercent / 100));

  const minWeeks = Math.max(2, Math.round(totalWeeks));
  const maxWeeks = Math.max(minWeeks + 2, Math.round(totalWeeks * 1.35));

  return {
    lineItems,
    subtotalLow,
    subtotalMid,
    subtotalHigh,
    contingencyAmount,
    totalLow,
    totalMid,
    totalHigh,
    estimatedTimelineWeeks: input.selectedScopes.length > 0 ? `${minWeeks}–${maxWeeks} weeks` : '0 weeks',
  };
}
