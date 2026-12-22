export type PetType = 'Dog' | 'Cat' | 'Other';

export type AppointmentStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Completed'
  | 'Rejected'
  | 'Cancelled';

export type ServiceCategory = 'Medical Care' | 'Preventive' | 'Grooming & Wellness';

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  category: ServiceCategory;
  shortDescription: string;
  fullDescription: string;
  duration: string;
  image: string;
  imagePosition?: string;
  highlights: string[];
  preparationTips: string[];
  active: boolean;
}

export interface Veterinarian {
  id: string;
  name: string;
  role: string;
  specialty: string;
  shortBio: string;
  fullBio: string;
  qualifications: string[];
  languages: string[];
  availability: string;
  servicesOffered: string[];
  image: string;
  featured: boolean;
}

export interface AppointmentRequest {
  id: string;
  createdAt: string;
  ownerName: string;
  email: string;
  phone: string;
  petName: string;
  petType: PetType;
  breed: string;
  age: string;
  serviceId: string;
  serviceName: string;
  preferredVetId?: string;
  preferredVetName?: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
  status: AppointmentStatus;
  adminNotes?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  ownerName: string;
  petLabel: string;
  avatar: string;
  avatarPosition?: string;
  isPlaceholderNote: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ContactDetails {
  addressLine1: string;
  addressLine2: string;
  phone: string;
  email: string;
  hoursWeekday: string;
  hoursSaturday: string;
  hoursSunday: string;
  mapImage: string;
}

export interface SiteContent {
  heroEyebrow: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroImage: string;
  introEyebrow: string;
  introHeadline: string;
  introBody: string;
  introImage: string;
  servicesHeadline: string;
  servicesSubheadline: string;
  whyHeadline: string;
  teamHeadline: string;
  bookingHeadline: string;
  bookingSubheadline: string;
  confirmationNote: string;
  contact: ContactDetails;
}

export interface ContactMessage {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface PawcareState {
  appointments: AppointmentRequest[];
  services: ServiceItem[];
  vets: Veterinarian[];
  siteContent: SiteContent;
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
  contactMessages: ContactMessage[];
}
