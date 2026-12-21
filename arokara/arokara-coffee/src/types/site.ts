export interface JourneyStep {
  index: string;
  title: string;
  summary: string;
  detail: string;
  image: string;
  imageAlt: string;
}

export interface CapabilityItem {
  index: string;
  title: string;
  description: string;
  notes: string;
  image: string;
  imageAlt: string;
}

export interface SpecificationItem {
  id: string;
  label: string;
  value: string;
  placeholderNote: string;
}

export interface FeatureBlock {
  index: string;
  title: string;
  description: string;
}

export interface PrincipleItem {
  index: string;
  title: string;
  description: string;
}

export interface TabSectionItem {
  id: string;
  label: string;
  title: string;
  lead: string;
  details: {
    heading: string;
    body: string;
    meta?: string;
  }[];
  image?: string;
  imageAlt?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface EnquiryFormValues {
  fullName: string;
  companyName: string;
  businessEmail: string;
  country: string;
  enquiryType: string;
  estimatedQuantity: string;
  message: string;
}

export type EnquiryFormErrors = Partial<Record<keyof EnquiryFormValues, string>>;
