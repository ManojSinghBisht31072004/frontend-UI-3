export type ProjectCategory =
  | 'Film & Television'
  | 'Commercial'
  | 'Documentary'
  | 'Music & Entertainment'
  | 'Branded Content'
  | 'Creative Campaigns';

export type PersonRole =
  | 'Director'
  | 'Producer'
  | 'Cinematographer'
  | 'Editor & Post'
  | 'Featured Talent';

export interface CreditEntry {
  role: string;
  name: string;
  personSlug?: string;
}

export interface GalleryFrame {
  id: string;
  src: string;
  alt: string;
  caption: string;
  aspect: 'wide' | 'portrait' | 'standard';
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  year: string;
  runtime: string;
  format: string;
  featured: boolean;
  isPlaceholderContent: boolean;
  summary: string;
  introduction: string;
  description: string[];
  heroImage: string;
  heroAlt: string;
  videoUrl: string;
  videoNote: string;
  gallery: GalleryFrame[];
  credits: CreditEntry[];
  relatedSlugs: string[];
}

export interface PersonItem {
  id: string;
  slug: string;
  name: string;
  role: PersonRole;
  title: string;
  location: string;
  portrait: string;
  portraitAlt: string;
  isPlaceholderContent: boolean;
  shortBio: string;
  biography: string[];
  selectedProjectSlugs: string[];
  emailPlaceholder?: string;
}

export interface CollaboratorItem {
  id: string;
  name: string;
  discipline: string;
  websiteUrl: string;
  associatedProjectSlug?: string;
  isPlaceholderContent: boolean;
}

export interface BehindTheScenesItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  productionNote: string;
  aspect: 'wide' | 'portrait' | 'standard';
}

export interface SiteContentData {
  hero: {
    label: string;
    headlineLines: string[];
    supportingCopy: string;
    categoryLine: string;
    primaryCta: string;
    secondaryCta: string;
    image: string;
    imageAlt: string;
  };
  intro: {
    label: string;
    headline: string;
    copy: string;
    image: string;
    imageAlt: string;
    caption: string;
  };
  workSection: {
    label: string;
    headline: string;
    note: string;
  };
  peopleSection: {
    label: string;
    headline: string;
    subcopy: string;
  };
  aboutSection: {
    label: string;
    headline: string;
    lead: string;
    paragraphs: string[];
    pillars: { number: string; title: string; copy: string }[];
    image: string;
    imageAlt: string;
  };
  collaboratorsSection: {
    heading: string;
    note: string;
  };
  contactSection: {
    label: string;
    headline: string;
    supportingCopy: string;
    ctaLabel: string;
    locationLabel: string;
    responseWindow: string;
  };
}

export interface CmsFieldDefinition {
  name: string;
  wpKey: string;
  type: string;
  required: boolean;
  description: string;
}

export interface CmsPostTypeSchema {
  id: string;
  title: string;
  postType: string;
  restEndpoint: string;
  taxonomy: string;
  summary: string;
  fields: CmsFieldDefinition[];
  sampleCountLabel: string;
}
