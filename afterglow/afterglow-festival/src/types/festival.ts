/**
 * Core domain types structured for straightforward migration to
 * WordPress Custom Post Types (CPT) + ACF fields + WooCommerce products.
 */

export type FestivalDayId = 'fri' | 'sat' | 'sun';

export type StageId = 'main-stage' | 'underground-stage' | 'sunset-stage' | 'electronic-arena';

export interface FestivalDay {
  id: FestivalDayId;
  label: string;
  shortLabel: string;
  dateLabel: string;
  dateIso: string;
}

export interface Stage {
  id: StageId;
  name: string;
  shortName: string;
  vibe: string;
  capacityLabel: string;
  accentHex: string;
  mapCoords: { x: number; y: number };
  description: string;
  soundSystem: string;
}

export type PosterPalette = 'lime' | 'orange' | 'purple' | 'sky';

export interface Artist {
  id: string;
  slug: string;
  name: string;
  genre: string;
  country: string;
  image?: string;
  imageAlt?: string;
  posterPalette: PosterPalette;
  posterInitials: string;
  featured: boolean;
  shortBio: string;
  bio: string;
  relatedIds: string[];
}

export interface Performance {
  id: string;
  artistId: string;
  dayId: FestivalDayId;
  stageId: StageId;
  /** 24-hour HH:mm format (supports after-midnight e.g. 24:30 for sorting) */
  startTime: string;
  endTime: string;
  isHeadliner?: boolean;
}

export interface EnrichedPerformance extends Performance {
  artist: Artist;
  stage: Stage;
  day: FestivalDay;
  startMinutes: number;
  endMinutes: number;
}

export interface TicketProduct {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  currencySymbol: string;
  badgeText?: string;
  availabilityLabel: string;
  status: 'available' | 'low' | 'sold-out';
  featured?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface FestivalHighlight {
  id: string;
  title: string;
  description: string;
  kicker: string;
  image?: string;
  accent: PosterPalette;
}

export interface FaqItem {
  id: string;
  category: 'Tickets' | 'Venue' | 'Schedule' | 'Safety';
  question: string;
  answer: string;
}
