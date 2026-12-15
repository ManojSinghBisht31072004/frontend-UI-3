import { PropertyListing } from '@/types/investment';

export interface ValuationEstimate {
  estimatedMarketValue: number;
  estimatedMonthlyRent: number;
  confidenceLabel: 'Sample Benchmark' | 'Live AVM';
  sourceNote: string;
}

export interface ValuationProvider {
  readonly providerName: string;
  readonly isLive: boolean;
  estimateValuation(property: PropertyListing): Promise<ValuationEstimate>;
}

class SampleValuationProvider implements ValuationProvider {
  readonly providerName = 'Sample AVM & Rent Benchmark Layer';
  readonly isLive = false;

  async estimateValuation(property: PropertyListing): Promise<ValuationEstimate> {
    return {
      estimatedMarketValue: property.estimatedArv,
      estimatedMonthlyRent: property.estimatedMonthlyRent,
      confidenceLabel: 'Sample Benchmark',
      sourceNote: 'Illustrative ARV and rent estimate. Connect RentCast or ATTOM AVM API in production.',
    };
  }
}

export function getValuationProvider(): ValuationProvider {
  return new SampleValuationProvider();
}
