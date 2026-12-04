import type {
  Listing,
  ListingPlan,
  ListingRatingBucket,
  ListingReview,
} from "@/src/types/catalog";

export type ServiceNamedItem = {
  id: string;
  name: string;
  icon: string;
  description?: string;
};

export type ServiceFaq = {
  id: string;
  question: string;
  answer: string;
};

export type ServicePrice = {
  name: string;
  price: string;
};

export type RelatedServiceLink = {
  name: string;
  href: string;
};

export type ResolvedServiceProvider = Listing & {
  providerType: "individual" | "company";
  gallery: string[];
  tagline?: string;
  fullDescription: string;
  email?: string;
  website?: string;
  whatsapp?: string;
  alternatePhone?: string;
  locality?: string;
  pincode?: string;
  establishedYear?: string;
  teamSize?: string;
  experience?: string;
  jobsCompleted?: string;
  serviceArea?: string;
  serviceAreas: string[];
  languages?: string[];
  offeredServices: ServiceNamedItem[];
  serviceCategories: { id: string; name: string; items: ServiceNamedItem[] }[];
  benefits: ServiceNamedItem[];
  pricing: ServicePrice[];
  plans: ListingPlan[];
  weeklyTimings: { day: string; hours: string }[];
  warranty?: string;
  paymentMethods: string[];
  emergencyService?: boolean;
  emergencyTitle?: string;
  emergencyItems?: string[];
  hidePublicAddress?: boolean;
  reviews: ListingReview[];
  ratingBreakdown: ListingRatingBucket[];
  faqs: ServiceFaq[];
  relatedServices: RelatedServiceLink[];
};
