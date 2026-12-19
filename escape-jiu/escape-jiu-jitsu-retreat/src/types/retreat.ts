export interface RetreatDestination {
  id: string;
  slug: string;
  name: string;
  location: string;
  country: string;
  venue: string;
  dateLabel: string;
  status: string;
  headline: string;
  summary: string;
  heroImage: string;
  heroImageAlt: string;
  featured: boolean;
}

export interface ExperiencePillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  detailNote: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  imageScale?: string;
}

export interface PackageOption {
  id: string;
  name: string;
  tierLabel: string;
  summary: string;
  pricePlaceholder: string;
  priceNote: string;
  accommodationType: string;
  availabilityLabel: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  highlights: string[];
  inclusions: string[];
}

export interface InclusionItem {
  id: string;
  category: string;
  title: string;
  description: string;
  statusNote: string;
}

export interface ItineraryItem {
  time: string;
  activity: string;
  description: string;
  pillar: 'Train' | 'Recover' | 'Explore' | 'Connect' | 'Arrival' | 'Departure';
}

export interface ItineraryDay {
  day: number;
  label: string;
  title: string;
  focus: string;
  summary: string;
  items: ItineraryItem[];
}

export interface HostProfile {
  id: string;
  monogram: string;
  image?: string;
  imageAlt?: string;
  name: string;
  role: string;
  statusLabel: string;
  bio: string;
  background: string;
  philosophy: string;
  experience: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Coast & Surf' | 'Resort Life' | 'Suite & Calm' | 'On the Mat' | 'Community' | 'Garden';
  caption: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  imageScale?: string;
  span?: 'wide' | 'tall' | 'standard';
}

export interface FaqItem {
  id: string;
  category: 'General' | 'Training' | 'Travel & Booking';
  question: string;
  answer: string;
  isProvisional: boolean;
}
