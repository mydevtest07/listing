export type Subcategory = {
  id: string;
  slug: string;
  name: string;
  icon: CategoryIconName;
  accent: string;
  description?: string;
  sortOrder?: number;
  listingCount?: number;
  bannerSrc?: string;
  landingPreview?: boolean;
  landingOrder?: number;
  /** Nested services under a group (e.g. Home Appliance). */
  children?: Subcategory[];
  /** Set on leaf services that belong to a parent group. */
  parentSlug?: string;
};

export type Category = {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon?: CategoryIconName;
  accent?: string;
  imageSrc?: string;
  status?: boolean;
  sortOrder?: number;
  listingCount?: number;
  subcategories: Subcategory[];
};

export type Listing = {
  id: string;
  slug: string;
  name: string;
  description: string;
  address: string;
  city: string;
  district?: string;
  state?: string;
  phone: string;
  rating?: number;
  reviewCount?: number;
  searchKeywords?: string[];
  helpline?: string;
  appointmentUrl?: string;
  categorySlug: string;
  subcategorySlug: string;
  imageSrc?: string;
  latitude?: number;
  longitude?: number;
  googleMapsUrl?: string;
  hospitalData?: Record<string, unknown>;
  verified?: boolean;
  showReviews?: boolean;
  categoryLabel?: string;
  gymTypes?: string[];
  gymAmenities?: { id: string; name: string; icon: string }[];
  membershipPrice?: string;
  distanceKm?: number;
  timing?: string;
  aarti?: string;
  scheduleLabel?: string;
  templeType?: string;
  /** All temple types when a listing belongs to more than one. */
  templeTypes?: string[];
  deity?: string;
  /** All deities when a listing is associated with more than one. */
  deities?: string[];
  tags?: string[];
  isOpen?: boolean;
  providerType?: "individual" | "company";
  availableToday?: boolean;
  is24x7?: boolean;
  hasOffers?: boolean;
  responseTime?: string;
  experienceYears?: number;
  priceFrom?: number;
  email?: string;
  website?: string;
  donateUrl?: string;
  gallery?: string[];
  about?: ListingAbout;
  quickInfo?: ListingQuickInfoItem[];
  reviews?: ListingReview[];
  ratingBreakdown?: ListingRatingBucket[];
  tagline?: string;
  emergencyPhone?: string;
  locality?: string;
  pincode?: string;
  establishedYear?: string;
  ownership?: string;
  totalBeds?: string;
  icuBeds?: string;
  accreditation?: string;
  ambulanceAvailable?: boolean;
  emergencyAvailable?: boolean;
  highlights?: string[];
  weeklyTimings?: { day: string; hours: string }[];
  serviceTimings?: { label: string; hours: string }[];
  providerName?: string;
  serviceType?: string;
  businessType?: string;
  connectionTypes?: string[];
  availability?: string[];
  alternatePhone?: string;
  whatsapp?: string;
  plans?: ListingPlan[];
  createdAt?: string;
};

export type ListingPlan = {
  id: string;
  name: string;
  category: string;
  price: number;
  billingLabel?: string;
  validity?: string;
  speed?: string;
  data?: string;
  calls?: string;
  sms?: string;
  benefits: string[];
  href?: string;
};

export type ListingAbout = {
  founded?: string;
  intro?: string;
  sections: {
    heading: string;
    body: string;
  }[];
};

export type ListingQuickInfoItem = {
  label: string;
  value: string;
};

export type ListingReview = {
  id: string;
  name: string;
  avatarSrc?: string;
  rating: number;
  postedAt: string;
  comment: string;
  service?: string;
};

export type ListingRatingBucket = {
  stars: number;
  count: number;
};

export type ListingSort =
  | "az"
  | "recommended"
  | "popular"
  | "distance"
  | "rating"
  | "experienced"
  | "recent";

export type ListingQuery = {
  categorySlug?: string;
  subcategorySlug?: string;
  q?: string;
  /** Area / locality text (address/city match), separate from keyword `q`. */
  location?: string;
  distanceKm?: number;
  types?: string[];
  deities?: string[];
  services?: string[];
  availability?: string[];
  extras?: string[];
  minRating?: number;
  minBudget?: number;
  maxBudget?: number;
  sort?: ListingSort;
  page?: number;
  pageSize?: number;
};

export type ListingQueryResult = {
  items: Listing[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

export type PopularService = {
  id: string;
  title: string;
  listingCount: number;
  categoryLabel: string;
  distanceKm: number;
  imageSrc: string;
  categorySlug: string;
  subcategorySlug: string;
  listingSlug?: string;
};

export type CategoryIconName =
  | "temples"
  | "gurudwaras"
  | "mosques"
  | "churches"
  | "buddhist"
  | "jain-temples"
  | "spiritual"
  | "astro-talk"
  | "trusts"
  | "government"
  | "hospitals"
  | "police"
  | "fire"
  | "banks"
  | "education"
  | "libraries"
  | "fuel-energy"
  | "petrol-pumps"
  | "telecom-internet"
  | "plumber"
  | "electrician"
  | "ac-repair"
  | "washing-machine-repair"
  | "refrigerator-repair"
  | "ro-service"
  | "lpg-gas-services"
  | "geyser-repair"
  | "home-cleaning"
  | "home-appliance"
  | "gym"
  | "pest-control"
  | "packer-mover"
  | "carpenters"
  | "cab-services"
  | "event-organizers"
  | "real-estate"
  | "restaurants"
  | "professional-services"
  | "historical-heritage"
  | "gardens-parks"
  | "lakes-nature"
  | "museums-art"
  | "architecture-landmarks"
  | "wildlife-bird-parks"
  | "shopping-markets"
  | "culture-entertainment"
  | "family-attractions"
  | "adventure-outdoor"
  | "photography-places"
  | "nearby-attractions"
  | "more"
  | "all";
