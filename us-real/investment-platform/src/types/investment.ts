export type PropertyType = 'Single-Family' | 'Multi-Family' | 'Townhome' | 'Condo';
export type PropertyCondition = 'Turnkey' | 'Light Rehab' | 'Value-Add' | 'Distressed';
export type ListingCategory = 'Standard' | 'Foreclosure' | 'Pre-Foreclosure' | 'Auction';

export interface PropertyListing {
  id: string;
  title: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  neighborhood: string;
  price: number;
  estimatedArv: number;
  estimatedMonthlyRent: number;
  estimatedRehab: number;
  beds: number;
  baths: number;
  sqft: number;
  yearBuilt: number;
  lotSqft: number;
  propertyType: PropertyType;
  condition: PropertyCondition;
  listingCategory: ListingCategory;
  daysOnMarket: number;
  taxAnnual: number;
  insuranceAnnual: number;
  hoaMonthly: number;
  imageUrl: string;
  highlights: string[];
  isSampleData: true;
}

export interface DealAnalysisInputs {
  propertyId?: string;
  propertyAddress: string;
  purchasePrice: number;
  estimatedMarketValue: number;
  renovationBudget: number;
  closingCostsPercent: number;
  expectedMonthlyRent: number;
  vacancyRatePercent: number;
  propertyTaxAnnual: number;
  insuranceAnnual: number;
  maintenancePercent: number;
  managementPercent: number;
  holdingPeriodMonths: number;
  useFinancing: boolean;
  downPaymentPercent: number;
  interestRatePercent: number;
  loanTermYears: number;
  sellingCostsPercent: number;
}

export interface DealAnalysisOutputs {
  totalInvestment: number;
  cashRequired: number;
  closingCosts: number;
  loanAmount: number;
  monthlyMortgagePI: number;
  effectiveMonthlyIncome: number;
  monthlyOperatingExpenses: number;
  monthlyNetOperatingIncome: number;
  monthlyCashFlow: number;
  annualCashFlow: number;
  grossRentalYield: number;
  capRate: number;
  cashOnCashRoi: number;
  potentialResaleValue: number;
  potentialFlipProfit: number;
  flipRoiPercent: number;
  breakEvenOccupancyPercent: number;
  breakEvenMonths: number;
  projectionSeries: Array<{
    year: string;
    cumulativeCashFlow: number;
    equityBuilt: number;
    totalReturn: number;
  }>;
}

export type RenovationScopeKey =
  | 'kitchen'
  | 'bathroom'
  | 'flooring'
  | 'painting'
  | 'roofing'
  | 'electrical'
  | 'plumbing'
  | 'structural';

export type RenovationQuality = 'Rental Grade' | 'Mid-Market' | 'Luxury';

export interface RenovationEstimatorInput {
  location: string;
  sqft: number;
  condition: PropertyCondition;
  quality: RenovationQuality;
  selectedScopes: RenovationScopeKey[];
  contingencyPercent: number;
}

export interface RenovationLineItem {
  key: RenovationScopeKey;
  label: string;
  lowEstimate: number;
  midEstimate: number;
  highEstimate: number;
  notes: string;
}

export interface RenovationEstimateResult {
  lineItems: RenovationLineItem[];
  subtotalLow: number;
  subtotalMid: number;
  subtotalHigh: number;
  contingencyAmount: number;
  totalLow: number;
  totalMid: number;
  totalHigh: number;
  estimatedTimelineWeeks: string;
}

export interface SavedAnalysisRecord {
  id: string;
  createdAt: string;
  inputs: DealAnalysisInputs;
  outputs: DealAnalysisOutputs;
}

export interface MarketTrendPoint {
  period: string;
  medianPrice: number;
  medianRent: number;
  inventoryMonths: number;
}

export interface NeighborhoodInsight {
  id: string;
  metro: string;
  neighborhood: string;
  state: string;
  zip: string;
  medianPrice: number;
  yoyPriceGrowth: number;
  medianMonthlyRent: number;
  rentGrowthYoY: number;
  capRateAvg: number;
  populationGrowth5Yr: number;
  employmentGrowthYoY: number;
  activePermits: number;
  daysOnMarketAvg: number;
  walkScore: number;
  schoolIndex: string;
  developmentHighlights: string[];
  historicalTrends: MarketTrendPoint[];
  sourceAttribution: string;
  isSampleData: true;
}

export interface InvestorUser {
  id: string;
  name: string;
  email: string;
  strategy: 'BRRRR' | 'Buy & Hold' | 'Fix & Flip' | 'Multi-Family';
  targetMarkets: string[];
  authMode: 'demo-local' | 'supabase-configured';
  createdAt: string;
}
