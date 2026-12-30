export enum EnquiryStatus {
  NEW = 'New',
  CONTACTED = 'Contacted',
  CONSULTATION_SCHEDULED = 'Consultation Scheduled',
  QUOTATION_SENT = 'Quotation Sent',
  CONVERTED = 'Converted',
  CLOSED = 'Closed',
}

export const ENQUIRY_STATUSES: EnquiryStatus[] = [
  EnquiryStatus.NEW,
  EnquiryStatus.CONTACTED,
  EnquiryStatus.CONSULTATION_SCHEDULED,
  EnquiryStatus.QUOTATION_SENT,
  EnquiryStatus.CONVERTED,
  EnquiryStatus.CLOSED,
];

/**
 * Validation boundaries synchronized verbatim with firebase-blueprint.json & firestore.rules.
 */
export const VALIDATION_LIMITS = {
  CUSTOMER_NAME_MIN: 2,
  CUSTOMER_NAME_MAX: 100,
  PHONE_MIN: 8,
  PHONE_MAX: 20,
  EMAIL_MAX: 120,
  CITY_MIN: 2,
  CITY_MAX: 80,
  KITCHEN_TYPE_MIN: 2,
  KITCHEN_TYPE_MAX: 60,
  BUDGET_MIN: 2,
  BUDGET_MAX: 60,
  DATE_MIN: 4,
  DATE_MAX: 30,
  REQUIREMENTS_MAX: 1500,
  SUBMISSION_TOKEN_MIN: 8,
  SUBMISSION_TOKEN_MAX: 80,
  PROJECT_TITLE_MIN: 2,
  PROJECT_TITLE_MAX: 120,
  PROJECT_DESC_MIN: 10,
  PROJECT_DESC_MAX: 1500,
  PROJECT_LOCATION_MIN: 2,
  PROJECT_LOCATION_MAX: 100,
  PROJECT_MATERIALS_MAX: 10,
  PROJECT_IMAGES_MAX: 6,
  MEDIA_DATA_URL_MAX: 450000,
  TESTIMONIAL_QUOTE_MIN: 10,
  TESTIMONIAL_QUOTE_MAX: 800,
  CATEGORY_NAME_MIN: 2,
  CATEGORY_NAME_MAX: 80,
  CATEGORY_SHORT_DESC_MIN: 10,
  CATEGORY_SHORT_DESC_MAX: 260,
  CATEGORY_FULL_DESC_MIN: 10,
  CATEGORY_FULL_DESC_MAX: 1200,
} as const;

export const PHONE_REGEX = /^[+0-9\s\-()]{8,20}$/;
export const SLUG_REGEX = /^[a-z0-9\-]+$/;
export const ID_REGEX = /^[a-zA-Z0-9_\-]+$/;

export interface EnquiryRecord {
  id: string;
  customerName: string;
  phone: string;
  email: string;
  city: string;
  kitchenType: string;
  budget: string;
  preferredDate: string;
  requirements: string;
  status: EnquiryStatus;
  submissionToken: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ProjectRecord {
  id: string;
  title: string;
  kitchenType: string;
  designStyle: string;
  location: string;
  materials: string[];
  description: string;
  imageUrls: string[];
  featured: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface TestimonialRecord {
  id: string;
  customerName: string;
  location: string;
  projectType: string;
  quote: string;
  photoUrl: string;
  published: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface KitchenCategoryRecord {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  dimensionsNote: string;
  imageKey: string;
  sortOrder: number;
  isActive: boolean;
  updatedAt?: unknown;
}

export interface SiteSettingsRecord {
  brandTagline: string;
  heroHeadline: string;
  heroSubheading: string;
  introHeading: string;
  introBody: string;
  ctaHeadline: string;
  ctaSubtext: string;
  showroomAddress: string;
  cityRegion: string;
  phoneDisplay: string;
  whatsappNumber: string;
  emailAddress: string;
  openingHours: string;
  googleMapsUrl: string;
  instagramUrl: string;
  facebookUrl: string;
  updatedAt?: unknown;
}

export type PageRoute =
  | '/'
  | '/interiors'
  | '/modular-kitchens'
  | '/kitchen-collections'
  | '/wardrobes'
  | '/our-projects'
  | '/materials-and-finishes'
  | '/about-reflection'
  | '/contact-us'
  | '/admin';
