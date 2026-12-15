import { createContext, useContext, useState, ReactNode } from 'react';
import { SAMPLE_PROPERTIES } from '@/data/sampleProperties';
import {
  getSavedAnalyses,
  getSavedPropertyIds,
  getWatchlistIds,
  setSavedAnalyses,
  setSavedPropertyIds,
  setWatchlistIds,
} from '@/services/authService';
import { DealAnalysisInputs, DealAnalysisOutputs, SavedAnalysisRecord } from '@/types/investment';
import { calculateDealAnalysis } from '@/utils/investmentMath';

function createInitialAnalyses(): SavedAnalysisRecord[] {
  const existing = getSavedAnalyses();
  if (existing.length > 0) return existing;

  const seedProps = [SAMPLE_PROPERTIES[0], SAMPLE_PROPERTIES[1], SAMPLE_PROPERTIES[4]];
  return seedProps.map((p, index) => {
    const inputs: DealAnalysisInputs = {
      propertyId: p.id,
      propertyAddress: `${p.address}, ${p.city}, ${p.state} ${p.zip}`,
      purchasePrice: p.price,
      estimatedMarketValue: p.estimatedArv,
      renovationBudget: p.estimatedRehab,
      closingCostsPercent: 3.0,
      expectedMonthlyRent: p.estimatedMonthlyRent,
      vacancyRatePercent: 5.0,
      propertyTaxAnnual: p.taxAnnual,
      insuranceAnnual: p.insuranceAnnual,
      maintenancePercent: 6.0,
      managementPercent: 8.0,
      holdingPeriodMonths: 12,
      useFinancing: true,
      downPaymentPercent: 20,
      interestRatePercent: 6.65,
      loanTermYears: 30,
      sellingCostsPercent: 6.0,
    };
    return {
      id: `seed-an-${index + 1}`,
      createdAt: new Date(Date.now() - index * 86400000 * 2).toISOString(),
      inputs,
      outputs: calculateDealAnalysis(inputs),
    };
  });
}

interface PortfolioContextValue {
  savedPropertyIds: string[];
  watchlistIds: string[];
  compareIds: string[];
  savedAnalyses: SavedAnalysisRecord[];
  toggleSavedProperty: (id: string) => void;
  toggleWatchlist: (id: string) => void;
  toggleCompare: (id: string) => void;
  saveAnalysis: (inputs: DealAnalysisInputs, outputs: DealAnalysisOutputs) => SavedAnalysisRecord;
  deleteAnalysis: (id: string) => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [savedPropertyIds, setSavedPropertyState] = useState<string[]>(() => getSavedPropertyIds());
  const [watchlistIds, setWatchlistState] = useState<string[]>(() => getWatchlistIds());
  const [compareIds, setCompareIds] = useState<string[]>(['prop-aus-01', 'prop-clt-02']);
  const [savedAnalyses, setSavedAnalysesState] = useState<SavedAnalysisRecord[]>(() =>
    createInitialAnalyses()
  );

  const toggleSavedProperty = (id: string) => {
    setSavedPropertyState((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [id, ...prev];
      setSavedPropertyIds(next);
      return next;
    });
  };

  const toggleWatchlist = (id: string) => {
    setWatchlistState((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [id, ...prev];
      setWatchlistIds(next);
      return next;
    });
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const saveAnalysis = (inputs: DealAnalysisInputs, outputs: DealAnalysisOutputs) => {
    const record: SavedAnalysisRecord = {
      id: `an-${Date.now()}`,
      createdAt: new Date().toISOString(),
      inputs,
      outputs,
    };
    setSavedAnalysesState((prev) => {
      const next = [record, ...prev];
      setSavedAnalyses(next);
      return next;
    });
    return record;
  };

  const deleteAnalysis = (id: string) => {
    setSavedAnalysesState((prev) => {
      const next = prev.filter((item) => item.id !== id);
      setSavedAnalyses(next);
      return next;
    });
  };

  return (
    <PortfolioContext.Provider
      value={{
        savedPropertyIds,
        watchlistIds,
        compareIds,
        savedAnalyses,
        toggleSavedProperty,
        toggleWatchlist,
        toggleCompare,
        saveAnalysis,
        deleteAnalysis,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used inside PortfolioProvider');
  return ctx;
}
