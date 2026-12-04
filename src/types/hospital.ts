import type { Listing, ListingRatingBucket, ListingReview } from "@/src/types/catalog";

export type HospitalNamedItem = {
  id: string;
  name: string;
  icon: string;
  description?: string;
  sortOrder?: number;
};

export type HospitalDoctorReview = {
  id: string;
  name: string;
  rating: number;
  postedAt: string;
  comment: string;
};

export type HospitalDoctorExperience = {
  role: string;
  place: string;
  period: string;
};

export type HospitalBranch = {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  helpline?: string;
  email?: string;
  href?: string;
};

export type HospitalDoctor = {
  id: string;
  name: string;
  qualification?: string;
  speciality?: string;
  designation?: string;
  experienceYears?: number;
  rating?: number;
  reviewCount?: number;
  availability?: string;
  timing?: string;
  imageSrc?: string;
  profileUrl?: string;
  appointmentUrl?: string;
  sortOrder?: number;
  bio?: string;
  quote?: string;
  slogan?: string;
  verified?: boolean;
  available?: boolean;
  phone?: string;
  languages?: string[];
  consultationFee?: string;
  education?: string[];
  memberships?: string[];
  areasOfExpertise?: string[];
  experienceHistory?: HospitalDoctorExperience[];
  reviews?: HospitalDoctorReview[];
};

export type HospitalFaq = {
  id: string;
  question: string;
  answer: string;
};

export type HospitalNearbyPlace = {
  id: string;
  name: string;
  distance: string;
  area: string;
  type: "pharmacy" | "lab" | "restaurant";
};

export type ResolvedHospitalDetail = Listing & {
  gallery: string[];
  email: string;
  website: string;
  helpline?: string;
  appointmentUrl?: string;
  staffCount?: string;
  centersOfExcellence: HospitalNamedItem[];
  treatments: HospitalNamedItem[];
  branches: HospitalBranch[];
  emergencyServices: string[];
  sourceWebsite?: string;
  tagline?: string;
  fullDescription: string;
  emergencyPhone?: string;
  emergencyHours?: string;
  googleMapsUrl?: string;
  locality?: string;
  pincode?: string;
  establishedYear?: string;
  ownership?: string;
  totalBeds?: string;
  icuBeds?: string;
  accreditation?: string;
  ambulanceAvailable?: boolean;
  emergencyAvailable?: boolean;
  highlights: string[];
  departments: HospitalNamedItem[];
  doctors: HospitalDoctor[];
  services: HospitalNamedItem[];
  facilities: HospitalNamedItem[];
  insurance: string[];
  paymentMethods: string[];
  weeklyTimings: { day: string; hours: string }[];
  serviceTimings: { label: string; hours: string }[];
  faqs: HospitalFaq[];
  nearbyPlaces: HospitalNearbyPlace[];
  reviews: ListingReview[];
  ratingBreakdown: ListingRatingBucket[];
};
