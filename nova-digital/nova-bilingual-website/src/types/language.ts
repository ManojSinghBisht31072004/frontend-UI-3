export type Language = 'en' | 'ar';
export type Direction = 'ltr' | 'rtl';

export type NavKey = 'home' | 'about' | 'services' | 'projects' | 'contact';

export type ServiceId = 'web-development' | 'custom-applications' | 'digital-solutions' | 'technical-support';

export type ProjectCategory = 'all' | 'corporate-website' | 'business-application' | 'ecommerce-platform';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface ServiceItem {
  id: ServiceId;
  number: string;
  title: LocalizedText;
  description: LocalizedText;
  details: LocalizedText;
  deliverables: {
    en: string[];
    ar: string[];
  };
}

export interface ProjectItem {
  slug: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  overview: LocalizedText;
  scope: {
    en: string[];
    ar: string[];
  };
  image: string;
  imageAlt: LocalizedText;
  bilingualHighlights: {
    en: string[];
    ar: string[];
  };
}

export interface TranslationDictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: Record<NavKey, string>;
  navAria: {
    main: string;
    toggleMenu: string;
    closeMenu: string;
    languageSwitch: string;
  };
  hero: {
    label: string;
    headlinePrefix: string;
    headlineHighlight: string;
    supportingText: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
  };
  trust: {
    heading: string;
    items: Array<{
      id: 'quality' | 'creativity' | 'support';
      title: string;
      description: string;
    }>;
  };
  services: {
    sectionLabel: string;
    heading: string;
    intro: string;
    learnMore: string;
    viewAllCta: string;
    deliverablesHeading: string;
    requestServiceCta: string;
  };
  about: {
    sectionLabel: string;
    heading: string;
    homeParagraph: string;
    paragraphs: string[];
    mixedDemoLabel: string;
    cta: string;
    imageAlt: string;
    principlesHeading: string;
    principles: Array<{
      number: string;
      title: string;
      description: string;
    }>;
  };
  projects: {
    sectionLabel: string;
    heading: string;
    intro: string;
    viewProject: string;
    allProjectsCta: string;
    backToProjects: string;
    scopeHeading: string;
    highlightsHeading: string;
    startSimilarProject: string;
    prototypeNotice: string;
    filters: Record<ProjectCategory, string>;
  };
  supportBanner: {
    heading: string;
    description: string;
    cta: string;
  };
  contact: {
    sectionLabel: string;
    heading: string;
    intro: string;
    directInfoHeading: string;
    emailLabel: string;
    phoneLabel: string;
    locationLabel: string;
    hoursLabel: string;
    form: {
      fullName: string;
      fullNamePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      company: string;
      companyPlaceholder: string;
      service: string;
      servicePlaceholder: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      sendAnother: string;
      successTitle: string;
      successDescription: string;
      errors: {
        fullNameRequired: string;
        emailRequired: string;
        emailInvalid: string;
        serviceRequired: string;
        messageRequired: string;
        messageShort: string;
      };
    };
  };
  footer: {
    description: string;
    navigationHeading: string;
    servicesHeading: string;
    contactHeading: string;
    privacyPolicy: string;
    termsConditions: string;
    copyright: string;
    socialLabel: string;
  };
}
