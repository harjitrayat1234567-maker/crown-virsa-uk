export type ServiceSlug =
  | "dhol-players"
  | "bhangra-classes"
  | "live-singing"
  | "bhangra-performances"
  | "bhangra-workshops"
  | "band-baja";

export interface ServicePackage {
  id: string;
  name: string;
  priceFromGbp: number;
  duration: string;
  summary: string;
  includes: string[];
  popular?: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "General" | "Booking" | "Corporate" | "Weddings" | ServiceSlug;
}

export interface ServiceItem {
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  tagline: string;
  heroImage: string;
  heroAlt: string;
  heroObjectPosition?: string;
  intro: string;
  description: string[];
  suitableEvents: string[];
  performanceOptions: {
    title: string;
    detail: string;
  }[];
  whatToExpect: string[];
  packages: ServicePackage[];
  faqs: { question: string; answer: string }[];
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
}

export interface LocationItem {
  slug: string;
  city: string;
  region: string;
  active: boolean;
  headline: string;
  description: string;
  highlights: string[];
  travelNote: string;
  seoTitle: string;
  seoDescription: string;
  extraKeywords?: string[];
  suburbs?: string[];
  popularVenues?: string[];
  nearbySlugs?: string[];
  faqs?: { question: string; answer: string }[];
}

export type GalleryCategory =
  | "All"
  | "Corporate Events"
  | "Weddings"
  | "Dhol Performances"
  | "Bhangra Performances"
  | "Bhangra Classes"
  | "Live Singing"
  | "Workshops"
  | "Band Baja";

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  mediaType: "image" | "video";
  src: string;
  posterSrc?: string;
  alt: string;
  location: string;
  aspect: "tall" | "wide" | "square";
  objectPosition?: string;
  featured?: boolean;
  isAuthentic?: boolean;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  roleOrEvent: string;
  location: string;
  quote: string;
  serviceTag: string;
  verifiedLabel: string;
  isPlaceholder?: boolean;
}

export interface BlogArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogArticleTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  sections?: BlogArticleSection[];
  table?: BlogArticleTable;
  faqs?: { question: string; answer: string }[];
  category: string;
  publishedAt: string;
  readTime: string;
  coverImage: string;
  published: boolean;
}

export type EnquiryStatus =
  | "New Enquiry"
  | "Contacted"
  | "Quote Sent"
  | "Confirmed"
  | "Completed"
  | "Cancelled";

export type EnquiryKind = "general" | "corporate" | "wedding";

export interface EnquiryRecord {
  id: string;
  reference: string;
  kind: EnquiryKind;
  status: EnquiryStatus;
  createdAt: string;
  services: string[];
  eventType: string;
  eventDate: string;
  preferredTime: string;
  location: string;
  postcode: string;
  guestCount: string;
  budgetGbp: string;
  contactName: string;
  email: string;
  phone: string;
  companyName?: string;
  partnershipInterest?: boolean;
  requirements: string;
  adminNotes?: string;
}

export interface SiteSettings {
  brandName: string;
  tagline: string;
  founderName: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  corporateEmail: string;
  officeAddress: string;
  googleMapsUrl: string;
  companyRegistrationNote: string;
  insuranceNote: string;
  heroHeadline: string;
  heroSubheadline: string;
  brandIntroTitle: string;
  brandIntroBody: string;
  instagramUrl: string;
  facebookUrl: string;
  youtubeUrl: string;
  linkedinUrl: string;
}

export interface SiteStore {
  settings: SiteSettings;
  services: ServiceItem[];
  locations: LocationItem[];
  gallery: GalleryItem[];
  testimonials: TestimonialItem[];
  faqs: FAQItem[];
  articles: BlogArticle[];
  enquiries: EnquiryRecord[];
}
