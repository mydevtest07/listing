import type {
  ListingPlan,
  ListingRatingBucket,
  ListingReview,
} from "@/src/types/catalog";

export type TelecomCategorySlug =
  | "mobile-network-providers"
  | "broadband-fiber"
  | "dth-tv"
  | "sim-mobile-services"
  | "internet-wifi"
  | "networking";

export type TelecomProvider = {
  id: string;
  slug: string;
  name: string;
  coverImage: string;
  categorySlug: TelecomCategorySlug;
  subcategory: string;
  provider: string;
  description: string;
  rating: number;
  reviewCount: number;
  verified: boolean;
  phone: string;
  alternatePhone?: string;
  whatsapp?: string;
  email?: string;
  website?: string;
  address: string;
  sector: string;
  city: string;
  pincode?: string;
  businessType: string;
  services: string[];
  connectionTypes: string[];
  availability: string[];
  isOpen: boolean;
  closingTime?: string;
  establishedYear?: string;
  priceFrom?: number;
  businessHours: { day: string; hours: string }[];
  plans: ListingPlan[];
  gallery: string[];
  reviews: ListingReview[];
  ratingBreakdown: ListingRatingBucket[];
  createdAt: string;
};
