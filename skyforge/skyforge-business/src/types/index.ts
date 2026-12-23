export type ServiceCategory = 'Advisory' | 'Engineering' | 'Operations';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: ServiceCategory;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  engagementNote: string;
  iconName: 'briefcase' | 'code' | 'headphones' | 'compass' | 'layers' | 'settings';
}

export interface PrincipleItem {
  id: string;
  title: string;
  description: string;
  iconName: 'check' | 'lightbulb' | 'message' | 'handshake';
}

export interface ApproachStep {
  number: string;
  title: string;
  summary: string;
  details: string;
  outputs: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  label: string;
  image: string;
  imageAlt: string;
  shortDescription: string;
  overview: string;
  scope: string[];
  deliverableSummary: string;
}

export interface NavLinkItem {
  label: string;
  to: string;
}

export type LegalDocType = 'privacy' | 'terms';

export interface EnquiryFormState {
  fullName: string;
  businessEmail: string;
  company: string;
  serviceRequired: string;
  projectDetails: string;
}

export type SupportPriority = 'Low' | 'Standard' | 'High' | 'Urgent';

export interface SupportFormState {
  name: string;
  email: string;
  company: string;
  issueCategory: string;
  priority: SupportPriority;
  description: string;
}
