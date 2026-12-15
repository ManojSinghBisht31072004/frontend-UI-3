import { SAMPLE_PROPERTIES } from '@/data/sampleProperties';
import { ListingCategory, PropertyCondition, PropertyListing, PropertyType } from '@/types/investment';

export interface PropertySearchFilters {
  query?: string;
  propertyType?: PropertyType | 'All';
  condition?: PropertyCondition | 'All';
  listingCategory?: ListingCategory | 'All';
  minPrice?: number;
  maxPrice?: number;
  minBeds?: number;
}

export interface PropertyDataProvider {
  readonly providerName: string;
  readonly isLive: boolean;
  searchProperties(filters?: PropertySearchFilters): Promise<PropertyListing[]>;
  getPropertyById(id: string): Promise<PropertyListing | null>;
}

class SamplePropertyDataProvider implements PropertyDataProvider {
  readonly providerName = 'Sample US Residential & Foreclosure Dataset';
  readonly isLive = false;

  async searchProperties(filters: PropertySearchFilters = {}): Promise<PropertyListing[]> {
    const q = (filters.query ?? '').trim().toLowerCase();

    return SAMPLE_PROPERTIES.filter((item) => {
      if (q) {
        const haystack = `${item.title} ${item.address} ${item.city} ${item.state} ${item.zip} ${item.neighborhood}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (filters.propertyType && filters.propertyType !== 'All' && item.propertyType !== filters.propertyType) {
        return false;
      }

      if (filters.condition && filters.condition !== 'All' && item.condition !== filters.condition) {
        return false;
      }

      if (
        filters.listingCategory &&
        filters.listingCategory !== 'All' &&
        item.listingCategory !== filters.listingCategory
      ) {
        return false;
      }

      if (typeof filters.minPrice === 'number' && filters.minPrice > 0 && item.price < filters.minPrice) {
        return false;
      }

      if (typeof filters.maxPrice === 'number' && filters.maxPrice > 0 && item.price > filters.maxPrice) {
        return false;
      }

      if (typeof filters.minBeds === 'number' && filters.minBeds > 0 && item.beds < filters.minBeds) {
        return false;
      }

      return true;
    });
  }

  async getPropertyById(id: string): Promise<PropertyListing | null> {
    return SAMPLE_PROPERTIES.find((item) => item.id === id) ?? null;
  }
}

export function getPropertyDataProvider(): PropertyDataProvider {
  // Replace with live ATTOM / Bridge / MLS backend proxy adapter when VITE_PROPERTY_DATA_PROVIDER !== 'sample'
  return new SamplePropertyDataProvider();
}
