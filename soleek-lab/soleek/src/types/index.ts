export type ServiceSlug =
  | 'web-development'
  | 'mobile-app-development'
  | 'saas-cloud'
  | 'ui-ux-design'
  | 'api-integrations'
  | 'cloud-backend';

export interface ServiceDeliverable {
  title: string;
  description: string;
}

export interface ServiceCapabilityGroup {
  name: string;
  items: string[];
}

export interface ServiceItem {
  slug: ServiceSlug;
  number: string;
  title: string;
  shortDescription: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSummary: string;
  outcomes: string[];
  deliverables: ServiceDeliverable[];
  capabilities: ServiceCapabilityGroup[];
  idealFor: string[];
}

export interface CaseStudyItem {
  id: string;
  category: 'Web Platforms' | 'Mobile' | 'SaaS & Cloud';
  eyebrow: string;
  title: string;
  summary: string;
  challenge: string;
  solution: string;
  architectureHighlights: string[];
  stack: string[];
  isDemonstration: boolean;
  imageSrc: string;
}

export interface ProcessStep {
  stepLabel: string;
  number: string;
  title: string;
  description: string;
  visualType:
    | 'discovery'
    | 'planning'
    | 'design'
    | 'development'
    | 'testing'
    | 'launch';
  targetSlug: ServiceSlug;
}

export interface ValuePillar {
  title: string;
  description: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  company: string;
  projectType: string;
  budgetRange: string;
  description: string;
}

export interface ContactFormErrors {
  fullName?: string;
  email?: string;
  company?: string;
  projectType?: string;
  budgetRange?: string;
  description?: string;
}
