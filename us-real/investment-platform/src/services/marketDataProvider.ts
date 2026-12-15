import { SAMPLE_NEIGHBORHOOD_INSIGHTS } from '@/data/sampleMarketInsights';
import { NeighborhoodInsight } from '@/types/investment';

export interface MarketDataProvider {
  readonly providerName: string;
  readonly isLive: boolean;
  listNeighborhoodInsights(): Promise<NeighborhoodInsight[]>;
  getNeighborhoodById(id: string): Promise<NeighborhoodInsight | null>;
}

class SampleMarketDataProvider implements MarketDataProvider {
  readonly providerName = 'Sample Metro & Neighborhood Market Feed';
  readonly isLive = false;

  async listNeighborhoodInsights(): Promise<NeighborhoodInsight[]> {
    return SAMPLE_NEIGHBORHOOD_INSIGHTS;
  }

  async getNeighborhoodById(id: string): Promise<NeighborhoodInsight | null> {
    return SAMPLE_NEIGHBORHOOD_INSIGHTS.find((item) => item.id === id) ?? null;
  }
}

export function getMarketDataProvider(): MarketDataProvider {
  return new SampleMarketDataProvider();
}
