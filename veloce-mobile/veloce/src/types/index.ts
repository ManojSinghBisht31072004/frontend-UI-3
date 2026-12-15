export type VehicleSizeId = 'sedan' | 'suv' | 'truck';

export interface VehicleTypeOption {
  id: VehicleSizeId;
  label: string;
  examples: string;
  priceMultiplier: number;
  surcharge: number;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  startingSamplePrice: number;
  image: string;
  imageAlt: string;
  highlights: string[];
  featured?: boolean;
  recommendedPackageId: string;
}

export interface PricingPackage {
  id: string;
  name: string;
  tagline: string;
  sampleBasePrice: number;
  estimatedTime: string;
  idealFor: string;
  featured?: boolean;
  inclusions: string[];
}

export interface TransformationItem {
  id: string;
  title: string;
  category: string;
  vehicleLabel: string;
  summary: string;
  mode: 'interactive-split' | 'editorial-pair';
  beforeImage: string;
  afterImage: string;
  beforeLabel: string;
  afterLabel: string;
  metrics: { label: string; value: string }[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Exterior' | 'Interior' | 'Ceramic & Paint';
  vehicle: string;
  servicePerformed: string;
  image: string;
  imageAlt: string;
}

export interface TestimonialItem {
  id: string;
  isPlaceholder: boolean;
  quote: string;
  clientName: string;
  vehicleOwned: string;
  serviceUsed: string;
  locationLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BookingFormValues {
  packageId: string;
  vehicleType: VehicleSizeId;
  vehicleMakeModel: string;
  preferredDate: string;
  preferredTime: string;
  fullName: string;
  phone: string;
  email: string;
  serviceAddress: string;
  notes: string;
}

export interface BookingConfirmation {
  referenceCode: string;
  submittedAt: string;
  values: BookingFormValues;
  estimatedSampleTotal: number;
  packageName: string;
  vehicleLabel: string;
}
