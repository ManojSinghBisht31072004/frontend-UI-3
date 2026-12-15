export type ServiceIconName =
  | 'heart-handshake'
  | 'brain'
  | 'home-heart'
  | 'coffee'
  | 'moon'
  | 'stethoscope'
  | 'shield-check';

export interface CareService {
  slug: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  heroSummary: string;
  image: string;
  imageAlt: string;
  icon: ServiceIconName;
  whoItHelps: string[];
  includedSupport: string[];
  familyBenefits: string[];
  faq: {
    question: string;
    answer: string;
  }[];
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface TrustIndicator {
  title: string;
  description: string;
  icon: 'map-pin' | 'heart' | 'users';
}

export interface WhyChoosePillar {
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  attribution: string;
  contextLabel: string;
  isPlaceholder: boolean;
}

export interface FormValidationErrors {
  [key: string]: string;
}
