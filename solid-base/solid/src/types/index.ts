export type ServiceIconType =
  | 'kitchen'
  | 'bathroom'
  | 'basement'
  | 'flooring'
  | 'deck'
  | 'exterior';

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  image: string;
  imageAlt: string;
  icon: ServiceIconType;
  summary: string;
  overview: string;
  typicalTimeline: string;
  deliverables: string[];
  materials: string[];
  processSteps: Array<{ step: string; detail: string }>;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  location: string;
  image: string;
  imageAlt: string;
  isSample: boolean;
  summary: string;
  scope: string[];
  highlights: Array<{ label: string; value: string }>;
  narrative: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientLabel: string;
  initials: string;
  location: string;
  projectType: string;
  rating: number;
  isSamplePlaceholder: boolean;
}

export interface EstimateFormValues {
  fullName: string;
  email: string;
  phone: string;
  addressOrPostal: string;
  renovationType: string;
  budgetRange: string;
  preferredStartDate: string;
  description: string;
  photos: File[];
}
