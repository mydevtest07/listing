import type { Category, Listing } from "@/src/types/catalog";
import { getPetrolPumpFilterOverrides } from "@/src/data/petrol-pump-filters";
import { getProfessionalFilterOverrides } from "@/src/data/professional-services";
import {
  INTERNET_TELECOM_BUSINESS_OPTIONS,
  INTERNET_TELECOM_CATEGORY_OPTIONS,
  INTERNET_TELECOM_CONNECTION_OPTIONS,
  INTERNET_TELECOM_PROVIDER_OPTIONS,
  INTERNET_TELECOM_SERVICE_OPTIONS,
} from "@/src/data/internet-telecom-listings";

export const LISTING_PAGE_SIZE = 10;
export const CATEGORY_DIRECTORY_PAGE_SIZE = 9;
/** @deprecated Use CATEGORY_DIRECTORY_PAGE_SIZE */
export const RELIGIOUS_PLACES_PAGE_SIZE = CATEGORY_DIRECTORY_PAGE_SIZE;

export const DISTANCE_OPTIONS = [1, 5, 10, 20] as const;

export type ListingFilterOption = {
  id: string;
  label: string;
  count?: number;
};

export type ListingExtraFilterGroup = {
  title: string;
  param: string;
  options: ListingFilterOption[];
  preview?: number;
  placement?: "beforeRating" | "afterRating";
};

export type ListingFilterConfig = {
  showLocation: boolean;
  showRating: boolean;
  showBudget?: boolean;
  typeTitle: string;
  types: ListingFilterOption[];
  typeParam: string;
  typeSearchPlaceholder?: string;
  allTypeLabel?: string;
  typeFirst?: boolean;
  typePreview?: number;
  secondaryPreview?: number;
  secondaryTitle?: string;
  secondaryOptions?: ListingFilterOption[];
  secondaryParam: string;
  extraGroups?: ListingExtraFilterGroup[];
  locationSearchPlaceholder?: string;
  distanceCounts?: Partial<Record<number, number>>;
};

export type ListingFilterOverrides = Partial<ListingFilterConfig>;

export const TEMPLE_TYPE_OPTIONS: ListingFilterOption[] = [
  { id: "hindu-temple", label: "Hindu Temple" },
  { id: "jain-temple", label: "Jain Temple" },
  { id: "buddhist-temple", label: "Buddhist Temple" },
  { id: "iskcon-temple", label: "ISKCON Temple" },
  { id: "swaminarayan-temple", label: "Swaminarayan Temple" },
  { id: "ancient-heritage-temple", label: "Ancient / Heritage Temple" },
  { id: "cave-temple", label: "Cave Temple" },
  { id: "hill-temple", label: "Hill Temple" },
  { id: "temple-complex", label: "Temple Complex" },
  { id: "community-temple", label: "Community Temple" },
  { id: "pilgrimage-temple", label: "Pilgrimage Temple" },
];

export const DEITY_OPTIONS: ListingFilterOption[] = [
  { id: "shiva", label: "Shiva" },
  { id: "vishnu", label: "Vishnu" },
  { id: "krishna", label: "Krishna" },
  { id: "rama", label: "Rama" },
  { id: "hanuman", label: "Hanuman" },
  { id: "devi", label: "Devi" },
  { id: "kali", label: "Kali" },
  { id: "ganesha", label: "Ganesha" },
  { id: "lakshmi", label: "Lakshmi" },
  { id: "saraswati", label: "Saraswati" },
  { id: "radha-krishna", label: "Radha-Krishna" },
  { id: "sita-rama", label: "Sita-Rama" },
];

/** Match a stored temple type or deity value to a filter id (slug or label). */
export function matchFilterOptionIds(options: ListingFilterOption[], value: unknown): string[] {
  const raw = Array.isArray(value) ? value : value == null || value === "" ? [] : [value];
  const ids: string[] = [];

  for (const item of raw) {
    if (typeof item !== "string") {
      continue;
    }

    const trimmed = item.trim();
    const match = options.find(
      (option) => option.id === trimmed || option.label.toLowerCase() === trimmed.toLowerCase(),
    );

    if (match && !ids.includes(match.id)) {
      ids.push(match.id);
    }
  }

  return ids;
}

export function listingTypeIds(
  listing: Pick<Listing, "templeType" | "templeTypes" | "providerType">,
): string[] {
  return [listing.templeType, listing.providerType, ...(listing.templeTypes ?? [])].filter(
    (value): value is string => Boolean(value),
  );
}

export function listingDeityIds(listing: Pick<Listing, "deity" | "deities">): string[] {
  return [listing.deity, ...(listing.deities ?? [])].filter((value): value is string => Boolean(value));
}

/** Labels for the deities saved on a listing, in filter order. */
export function listingDeityLabel(
  listing: Pick<Listing, "deity" | "deities">,
): string | undefined {
  const labels = [...new Set(listingDeityIds(listing))].slice(0, 3).map(
    (id) => DEITY_OPTIONS.find((option) => option.id === id)?.label ?? id,
  );

  return labels.length ? labels.join(", ") : undefined;
}

export const RATING_OPTIONS = [
  { id: "4.5", value: 4.5, label: "4.5 & above", stars: 5 },
  { id: "4", value: 4, label: "4 & above", stars: 4 },
  { id: "3.5", value: 3.5, label: "3.5 & above", stars: 3.5 },
  { id: "3", value: 3, label: "3 & above", stars: 3 },
] as const;

export const SORT_OPTIONS = [
  { id: "recent", label: "Recently Added" },
  { id: "popular", label: "Most Relevant" },
  { id: "az", label: "A - Z" },
  { id: "rating", label: "Highest Rated" },
  { id: "experienced", label: "Most Experienced" },
  { id: "distance", label: "Nearest" },
] as const;

export const STANDARD_LISTING_FILTERS: ListingFilterConfig = {
  showLocation: true,
  showRating: true,
  typeTitle: "Type",
  types: [],
  typeParam: "type",
  secondaryParam: "deity",
};

const CATEGORY_FILTERS: Record<string, ListingFilterOverrides> = {
  "religious-places": {
    typeTitle: "Place Type",
    locationSearchPlaceholder: "Area / Locality",
    types: [
      { id: "temples", label: "Temples" },
      { id: "gurudwaras", label: "Gurudwaras" },
      { id: "mosques", label: "Mosques" },
      { id: "churches", label: "Churches" },
      { id: "buddhist", label: "Buddhist" },
      { id: "jain-temples", label: "Jain Temples" },
      { id: "spiritual", label: "Spiritual Centres" },
      { id: "astro-talk", label: "Astro Talk" },
      { id: "trusts", label: "Trusts" },
    ],
    extraGroups: [
      {
        title: "Amenities",
        param: "service",
        options: [
          { id: "Parking", label: "Parking" },
          { id: "Wheelchair Access", label: "Wheelchair Access" },
          { id: "Clean Washrooms", label: "Clean Washrooms" },
          { id: "Prasad / Langar", label: "Prasad / Langar" },
          { id: "Accommodation", label: "Accommodation" },
        ],
      },
      {
        title: "Other",
        param: "extra",
        placement: "afterRating",
        options: [
          { id: "verified", label: "Verified Places" },
          { id: "events", label: "Events Available" },
        ],
      },
    ],
  },
  "public-essential-services": {
    typeTitle: "Service Type",
    locationSearchPlaceholder: "Area / Locality",
    extraGroups: [
      {
        title: "Other",
        param: "extra",
        placement: "afterRating",
        options: [
          { id: "verified", label: "Verified Listings" },
          { id: "offers", label: "Offers Available" },
        ],
      },
    ],
  },
  "local-services": {
    typeTitle: "Service Type",
    locationSearchPlaceholder: "Area / Locality",
    extraGroups: [
      {
        title: "Other",
        param: "extra",
        placement: "afterRating",
        options: [
          { id: "verified", label: "Verified Providers" },
          { id: "offers", label: "Offers Available" },
        ],
      },
    ],
  },
  "places-to-visit": {
    typeTitle: "Place Type",
    locationSearchPlaceholder: "Area / Locality",
    types: [
      { id: "historical-heritage", label: "Historical & Heritage" },
      { id: "gardens-parks", label: "Gardens & Parks" },
      { id: "lakes-nature", label: "Lakes & Nature" },
      { id: "museums-art", label: "Museums & Art" },
      { id: "architecture-landmarks", label: "Architecture & Landmarks" },
      { id: "wildlife-bird-parks", label: "Wildlife & Bird Parks" },
      { id: "shopping-markets", label: "Shopping & Markets" },
      { id: "culture-entertainment", label: "Culture & Entertainment" },
      { id: "family-attractions", label: "Family Attractions" },
      { id: "adventure-outdoor", label: "Adventure & Outdoor" },
      { id: "photography-places", label: "Photography Places" },
      { id: "nearby-attractions", label: "Nearby Attractions" },
    ],
    extraGroups: [
      {
        title: "Other",
        param: "extra",
        placement: "afterRating",
        options: [
          { id: "verified", label: "Verified Places" },
        ],
      },
    ],
  },
};

const SUBCATEGORY_FILTERS: Record<string, ListingFilterOverrides> = {
  "internet-telecom-services": {
    typeTitle: "Category",
    typeFirst: true,
    typeSearchPlaceholder: "Search category...",
    allTypeLabel: "All Categories",
    locationSearchPlaceholder: "Area / Locality",
    types: INTERNET_TELECOM_CATEGORY_OPTIONS.map((option) => ({ ...option })),
    secondaryTitle: "Provider",
    secondaryParam: "deity",
    secondaryOptions: INTERNET_TELECOM_PROVIDER_OPTIONS.map((option) => ({ ...option })),
    extraGroups: [
      {
        title: "Service Type",
        param: "service",
        preview: 7,
        options: INTERNET_TELECOM_SERVICE_OPTIONS.map((label) => ({ id: label, label })),
      },
      {
        title: "Connection Type",
        param: "service",
        options: INTERNET_TELECOM_CONNECTION_OPTIONS.map((label) => ({ id: label, label })),
      },
      {
        title: "Business Type",
        param: "service",
        preview: 5,
        options: INTERNET_TELECOM_BUSINESS_OPTIONS.map((label) => ({ id: label, label })),
      },
      {
        title: "Availability",
        param: "availability",
        placement: "afterRating",
        options: [
          { id: "open-now", label: "Open Now" },
          { id: "24x7", label: "24/7 Service" },
          { id: "home-service", label: "Home Service" },
          { id: "on-site-service", label: "On-Site Service" },
        ],
      },
      {
        title: "Verified",
        param: "extra",
        placement: "afterRating",
        options: [{ id: "verified", label: "Verified Listings Only" }],
      },
    ],
  },
  temples: {
    typeTitle: "Temple Type",
    types: TEMPLE_TYPE_OPTIONS,
    typePreview: TEMPLE_TYPE_OPTIONS.length,
    secondaryTitle: "Deity",
    secondaryOptions: DEITY_OPTIONS,
    secondaryPreview: DEITY_OPTIONS.length,
  },
  gurudwaras: {
    typeTitle: "Gurudwara Type",
    types: [
      { id: "historic", label: "Historical Gurudwara" },
      { id: "sahib", label: "Sahib / Gurdwara Sahib" },
      { id: "singh-sabha", label: "Singh Sabha" },
      { id: "local", label: "Local Gurudwara" },
      { id: "takht", label: "Takht" },
    ],
  },
  mosques: {
    typeTitle: "Mosque Type",
    types: [
      { id: "jama-masjid", label: "Jama Masjid" },
      { id: "local-mosque", label: "Local Mosque" },
      { id: "eidgah", label: "Eidgah" },
      { id: "dargah", label: "Dargah" },
    ],
  },
  churches: {
    typeTitle: "Church Type",
    types: [
      { id: "catholic", label: "Catholic" },
      { id: "protestant", label: "Protestant" },
      { id: "cathedral", label: "Cathedral" },
      { id: "fellowship", label: "Fellowship" },
    ],
  },
  buddhist: {
    typeTitle: "Centre Type",
    types: [
      { id: "vihara", label: "Vihara" },
      { id: "pagoda", label: "Pagoda" },
      { id: "meditation", label: "Meditation Centre" },
      { id: "dhamma", label: "Dhamma Centre" },
    ],
  },
  spiritual: {
    typeTitle: "Centre Type",
    types: [
      { id: "ashram", label: "Ashram" },
      { id: "meditation", label: "Meditation Hall" },
      { id: "yoga", label: "Yoga Centre" },
      { id: "retreat", label: "Retreat" },
    ],
  },
  "jain-temples": {
    typeTitle: "Temple Type",
    types: [
      { id: "digambar", label: "Digambar" },
      { id: "shwetambar", label: "Shwetambar" },
      { id: "derasar", label: "Derasar" },
      { id: "sthanak", label: "Sthanak" },
    ],
  },
  "astro-talk": {
    typeTitle: "Service Type",
    types: [
      { id: "astrology", label: "Astrology" },
      { id: "jyotish", label: "Jyotish" },
      { id: "horoscope", label: "Horoscope" },
      { id: "vedic", label: "Vedic Astrology" },
      { id: "kundli", label: "Kundli" },
      { id: "consultation", label: "Consultation" },
    ],
  },
  trusts: {
    typeTitle: "Trust Type",
    types: [
      { id: "welfare", label: "Welfare Trust" },
      { id: "education", label: "Education Trust" },
      { id: "religious", label: "Religious Trust" },
      { id: "community", label: "Community Trust" },
    ],
  },
  plumber: {
    typeTitle: "Provider Type",
    typeFirst: true,
    locationSearchPlaceholder: "Area / Locality",
    types: [
      { id: "individual", label: "Individual / Freelancer" },
      { id: "company", label: "Company / Business" },
    ],
    extraGroups: [
      {
        title: "Services",
        param: "service",
        preview: 7,
        options: [
          { id: "General Plumbing", label: "General Plumbing" },
          { id: "Pipe Repair", label: "Pipe Repair" },
          { id: "Drainage Cleaning", label: "Drainage Cleaning" },
          { id: "Bathroom Fitting", label: "Bathroom Fitting" },
          { id: "Water Tank Installation", label: "Water Tank Installation" },
          { id: "Leakage Repair", label: "Leakage Repair" },
          { id: "Kitchen Plumbing", label: "Kitchen Plumbing" },
          { id: "Geyser Installation", label: "Geyser Installation" },
          { id: "Emergency Plumbing", label: "Emergency Plumbing" },
        ],
      },
      {
        title: "Availability",
        param: "availability",
        placement: "afterRating",
        options: [
          { id: "available-today", label: "Available Today" },
          { id: "24x7", label: "24x7 Service" },
        ],
      },
      {
        title: "Other",
        param: "extra",
        placement: "afterRating",
        options: [
          { id: "verified", label: "Verified Providers" },
          { id: "offers", label: "Offers Available" },
        ],
      },
    ],
  },
  electrician: {
    typeTitle: "Provider Type",
    typeFirst: true,
    locationSearchPlaceholder: "Area / Locality",
    types: [
      { id: "individual", label: "Individual / Freelancer" },
      { id: "company", label: "Company / Business" },
    ],
    extraGroups: [
      {
        title: "Services",
        param: "service",
        preview: 7,
        options: [
          { id: "Electrical Installation", label: "Electrical Installation" },
          { id: "Wiring & Rewiring", label: "Wiring & Rewiring" },
          { id: "Switch & Socket Repair", label: "Switch & Socket Repair" },
          { id: "Fan Installation", label: "Fan Installation" },
          { id: "Inverter Installation", label: "Inverter Installation" },
          { id: "Lighting", label: "Lighting" },
          { id: "MCBs & Fuse", label: "MCBs & Fuse" },
          { id: "Emergency Electrical", label: "Emergency Electrical" },
          { id: "Appliance Wiring", label: "Appliance Wiring" },
          { id: "Earthing", label: "Earthing" },
        ],
      },
      {
        title: "Availability",
        param: "availability",
        placement: "afterRating",
        options: [
          { id: "available-today", label: "Available Today" },
          { id: "24x7", label: "24x7 Service" },
        ],
      },
      {
        title: "Other",
        param: "extra",
        placement: "afterRating",
        options: [
          { id: "verified", label: "Verified Providers" },
          { id: "offers", label: "Offers Available" },
        ],
      },
    ],
  },
  "ac-repair": {
    typeTitle: "Provider Type",
    typeFirst: true,
    locationSearchPlaceholder: "Area / Locality",
    types: [
      { id: "individual", label: "Individual / Freelancer" },
      { id: "company", label: "Company / Business" },
    ],
    extraGroups: [
      {
        title: "Services",
        param: "service",
        preview: 7,
        options: [
          { id: "AC Installation", label: "AC Installation" },
          { id: "AC Gas Refill", label: "AC Gas Refill" },
          { id: "AC Servicing", label: "AC Servicing" },
          { id: "Split AC Repair", label: "Split AC Repair" },
          { id: "Window AC Repair", label: "Window AC Repair" },
          { id: "AC Deep Cleaning", label: "AC Deep Cleaning" },
          { id: "PCB Repair", label: "PCB Repair" },
          { id: "Compressor Repair", label: "Compressor Repair" },
        ],
      },
      {
        title: "Availability",
        param: "availability",
        placement: "afterRating",
        options: [
          { id: "available-today", label: "Available Today" },
          { id: "24x7", label: "24x7 Service" },
        ],
      },
      {
        title: "Other",
        param: "extra",
        placement: "afterRating",
        options: [
          { id: "verified", label: "Verified Providers" },
          { id: "offers", label: "Offers Available" },
        ],
      },
    ],
  },
  "washing-machine-repair": {
    typeTitle: "Provider Type",
    typeFirst: true,
    locationSearchPlaceholder: "Area / Locality",
    types: [
      { id: "individual", label: "Individual / Freelancer" },
      { id: "company", label: "Company / Business" },
    ],
    extraGroups: [
      {
        title: "Services",
        param: "service",
        preview: 7,
        options: [
          { id: "Washing Machine Installation", label: "Washing Machine Installation" },
          { id: "Drum Cleaning", label: "Drum Cleaning" },
          { id: "Motor Repair", label: "Motor Repair" },
          { id: "Water Inlet Repair", label: "Water Inlet Repair" },
          { id: "Spin Issue Fix", label: "Spin Issue Fix" },
          { id: "Fully Automatic Repair", label: "Fully Automatic Repair" },
          { id: "Semi Automatic Repair", label: "Semi Automatic Repair" },
          { id: "Error Code Diagnosis", label: "Error Code Diagnosis" },
        ],
      },
      {
        title: "Availability",
        param: "availability",
        placement: "afterRating",
        options: [
          { id: "available-today", label: "Available Today" },
          { id: "24x7", label: "24x7 Service" },
        ],
      },
      {
        title: "Other",
        param: "extra",
        placement: "afterRating",
        options: [
          { id: "verified", label: "Verified Providers" },
          { id: "offers", label: "Offers Available" },
        ],
      },
    ],
  },
  "refrigerator-repair": {
    typeTitle: "Provider Type",
    typeFirst: true,
    locationSearchPlaceholder: "Area / Locality",
    types: [
      { id: "individual", label: "Individual / Freelancer" },
      { id: "company", label: "Company / Business" },
    ],
    extraGroups: [
      {
        title: "Services",
        param: "service",
        preview: 7,
        options: [
          { id: "Fridge Gas Refill", label: "Fridge Gas Refill" },
          { id: "Cooling Issue", label: "Cooling Issue" },
          { id: "Thermostat Repair", label: "Thermostat Repair" },
          { id: "Compressor Repair", label: "Compressor Repair" },
          { id: "Door Seal Replacement", label: "Door Seal Replacement" },
          { id: "Defrost System Repair", label: "Defrost System Repair" },
          { id: "Fridge Installation", label: "Fridge Installation" },
          { id: "Freezer Repair", label: "Freezer Repair" },
        ],
      },
      {
        title: "Availability",
        param: "availability",
        placement: "afterRating",
        options: [
          { id: "available-today", label: "Available Today" },
          { id: "24x7", label: "24x7 Service" },
        ],
      },
      {
        title: "Other",
        param: "extra",
        placement: "afterRating",
        options: [
          { id: "verified", label: "Verified Providers" },
          { id: "offers", label: "Offers Available" },
        ],
      },
    ],
  },
  "ro-service": {
    typeTitle: "Provider Type",
    typeFirst: true,
    locationSearchPlaceholder: "Area / Locality",
    types: [
      { id: "individual", label: "Individual / Freelancer" },
      { id: "company", label: "Company / Business" },
    ],
    extraGroups: [
      {
        title: "Services",
        param: "service",
        preview: 7,
        options: [
          { id: "RO Installation", label: "RO Installation" },
          { id: "RO Filter Change", label: "RO Filter Change" },
          { id: "RO Membrane Replacement", label: "RO Membrane Replacement" },
          { id: "RO Servicing", label: "RO Servicing" },
          { id: "UV Lamp Replacement", label: "UV Lamp Replacement" },
          { id: "Water Leakage Fix", label: "Water Leakage Fix" },
          { id: "TDS Adjustment", label: "TDS Adjustment" },
          { id: "Annual AMC", label: "Annual AMC" },
        ],
      },
      {
        title: "Availability",
        param: "availability",
        placement: "afterRating",
        options: [
          { id: "available-today", label: "Available Today" },
          { id: "24x7", label: "24x7 Service" },
        ],
      },
      {
        title: "Other",
        param: "extra",
        placement: "afterRating",
        options: [
          { id: "verified", label: "Verified Providers" },
          { id: "offers", label: "Offers Available" },
        ],
      },
    ],
  },
  "lpg-gas-services": {
    typeTitle: "Provider Type",
    typeFirst: true,
    locationSearchPlaceholder: "Area / Locality",
    types: [
      { id: "individual", label: "Individual / Freelancer" },
      { id: "company", label: "Company / Business" },
    ],
    extraGroups: [
      {
        title: "Services",
        param: "service",
        preview: 7,
        options: [
          { id: "New Connection", label: "New Connection" },
          { id: "Cylinder Delivery", label: "Cylinder Delivery" },
          { id: "Gas Stove Repair", label: "Gas Stove Repair" },
          { id: "Pipeline Installation", label: "Pipeline Installation" },
          { id: "Leakage Check", label: "Leakage Check" },
          { id: "Regulator Replacement", label: "Regulator Replacement" },
          { id: "Commercial LPG", label: "Commercial LPG" },
          { id: "Safety Inspection", label: "Safety Inspection" },
        ],
      },
      {
        title: "Availability",
        param: "availability",
        placement: "afterRating",
        options: [
          { id: "available-today", label: "Available Today" },
          { id: "24x7", label: "24x7 Service" },
        ],
      },
      {
        title: "Other",
        param: "extra",
        placement: "afterRating",
        options: [
          { id: "verified", label: "Verified Providers" },
          { id: "offers", label: "Offers Available" },
        ],
      },
    ],
  },
  "geyser-repair": {
    typeTitle: "Provider Type",
    typeFirst: true,
    locationSearchPlaceholder: "Area / Locality",
    types: [
      { id: "individual", label: "Individual / Freelancer" },
      { id: "company", label: "Company / Business" },
    ],
    extraGroups: [
      {
        title: "Services",
        param: "service",
        preview: 7,
        options: [
          { id: "Geyser Installation", label: "Geyser Installation" },
          { id: "Geyser Repair", label: "Geyser Repair" },
          { id: "Heating Element Replacement", label: "Heating Element Replacement" },
          { id: "Thermostat Repair", label: "Thermostat Repair" },
          { id: "Instant Geyser Service", label: "Instant Geyser Service" },
          { id: "Storage Geyser Service", label: "Storage Geyser Service" },
          { id: "Leakage Repair", label: "Leakage Repair" },
          { id: "Scaling Cleaning", label: "Scaling Cleaning" },
        ],
      },
      {
        title: "Availability",
        param: "availability",
        placement: "afterRating",
        options: [
          { id: "available-today", label: "Available Today" },
          { id: "24x7", label: "24x7 Service" },
        ],
      },
      {
        title: "Other",
        param: "extra",
        placement: "afterRating",
        options: [
          { id: "verified", label: "Verified Providers" },
          { id: "offers", label: "Offers Available" },
        ],
      },
    ],
  },
  "home-cleaning": {
    typeTitle: "Provider Type",
    typeFirst: true,
    locationSearchPlaceholder: "Area / Locality",
    types: [
      { id: "individual", label: "Individual / Freelancer" },
      { id: "company", label: "Company / Business" },
    ],
    extraGroups: [
      {
        title: "Services",
        param: "service",
        preview: 7,
        options: [
          { id: "Home Deep Cleaning", label: "Home Deep Cleaning" },
          { id: "Sofa Cleaning", label: "Sofa Cleaning" },
          { id: "Kitchen Cleaning", label: "Kitchen Cleaning" },
          { id: "Bathroom Cleaning", label: "Bathroom Cleaning" },
          { id: "Carpet Cleaning", label: "Carpet Cleaning" },
          { id: "Office Cleaning", label: "Office Cleaning" },
          { id: "Move-in Cleaning", label: "Move-in Cleaning" },
          { id: "Disinfection", label: "Disinfection" },
        ],
      },
      {
        title: "Availability",
        param: "availability",
        placement: "afterRating",
        options: [
          { id: "available-today", label: "Available Today" },
          { id: "24x7", label: "24x7 Service" },
        ],
      },
      {
        title: "Other",
        param: "extra",
        placement: "afterRating",
        options: [
          { id: "verified", label: "Verified Providers" },
          { id: "offers", label: "Offers Available" },
        ],
      },
    ],
  },
  hospitals: {
    typeTitle: "Hospital Categories",
    typeSearchPlaceholder: "Search hospital categories...",
    allTypeLabel: "All Hospitals",
    typeFirst: true,
    types: [
      { id: "superspeciality", label: "Super Speciality Hospitals" },
      { id: "multispeciality", label: "Multispeciality Hospitals", count: 3 },
      { id: "children", label: "Children Hospitals", count: 1 },
      { id: "maternity", label: "Maternity Hospitals", count: 1 },
      { id: "ent", label: "ENT Hospitals", count: 1 },
      { id: "cardiac", label: "Heart / Cardiac Hospitals", count: 1 },
      { id: "government", label: "Government Hospitals", count: 3 },
      { id: "orthopedic", label: "Orthopedic Hospitals", count: 1 },
      { id: "eye", label: "Eye Hospitals", count: 1 },
    ],
  },
  "hire-cab": {
    typeTitle: "Provider Type",
    typeFirst: true,
    locationSearchPlaceholder: "Area / Locality",
    types: [
      { id: "individual", label: "Individual / Driver" },
      { id: "company", label: "Company / Business" },
    ],
    extraGroups: [
      {
        title: "Services",
        param: "service",
        preview: 7,
        options: [
          { id: "Local Cab", label: "Local Cab" },
          { id: "Outstation Cab", label: "Outstation Cab" },
          { id: "Airport Transfer", label: "Airport Transfer" },
          { id: "Railway Station Transfer", label: "Railway Station Transfer" },
          { id: "One Way", label: "One Way" },
          { id: "Round Trip", label: "Round Trip" },
          { id: "Corporate Cab", label: "Corporate Cab" },
          { id: "Sedan", label: "Sedan" },
          { id: "SUV", label: "SUV" },
          { id: "Hatchback", label: "Hatchback" },
          { id: "Luxury Car", label: "Luxury Car" },
          { id: "Tempo Traveller", label: "Tempo Traveller" },
        ],
      },
      {
        title: "Availability",
        param: "availability",
        placement: "afterRating",
        options: [
          { id: "available-today", label: "Available Today" },
          { id: "24x7", label: "24x7 Service" },
        ],
      },
      {
        title: "Other",
        param: "extra",
        placement: "afterRating",
        options: [
          { id: "verified", label: "Verified Providers" },
          { id: "offers", label: "Offers Available" },
        ],
      },
    ],
  },
  "event-organizers": {
    typeTitle: "Provider Type",
    typeFirst: true,
    locationSearchPlaceholder: "Area / Locality",
    types: [
      { id: "individual", label: "Individual / Freelancer" },
      { id: "company", label: "Company / Business" },
    ],
    extraGroups: [
      {
        title: "Type of Event",
        param: "service",
        preview: 7,
        options: [
          { id: "Wedding", label: "Wedding Organizers" },
          { id: "Corporate Events", label: "Corporate Event Organizers" },
          { id: "Birthday Parties", label: "Birthday Party Organizers" },
          { id: "Parties", label: "Party Organizers" },
          { id: "Seminars", label: "Seminar Organizers" },
          { id: "Stage Shows", label: "Stage Show Organizers" },
          { id: "Trade Fairs", label: "Trade Fair Organizers" },
          { id: "Exhibitions", label: "Exhibition Organizers" },
          { id: "College Events", label: "College Event Organizers" },
          { id: "Cultural Events", label: "Cultural Event Organizers" },
          { id: "Social Events", label: "Social Event Organizers" },
        ],
      },
      {
        title: "Amenities / Services",
        param: "service",
        preview: 7,
        options: [
          { id: "Venue Arrangement", label: "Venue Arrangement" },
          { id: "Catering", label: "Catering" },
          { id: "Decorations", label: "Decorations" },
          { id: "Sound & Lighting", label: "Sound & Lighting" },
          { id: "Artist Management", label: "Artist Management" },
          { id: "Photography & Videography", label: "Photography & Videography" },
          { id: "Event Planning", label: "Event Planning & Management" },
        ],
      },
      {
        title: "Availability",
        param: "availability",
        placement: "afterRating",
        options: [
          { id: "available-today", label: "Available Today" },
          { id: "advance-booking", label: "Advance Booking" },
        ],
      },
      {
        title: "Other",
        param: "extra",
        placement: "afterRating",
        options: [
          { id: "verified", label: "Verified Providers" },
          { id: "offers", label: "Offers Available" },
        ],
      },
    ],
  },
  "real-estate": {
    typeTitle: "Provider Type",
    typeFirst: true,
    locationSearchPlaceholder: "Area / Locality",
    types: [
      { id: "individual", label: "Agent" },
      { id: "company", label: "Company" },
    ],
    extraGroups: [
      {
        title: "Services",
        param: "service",
        preview: 7,
        options: [
          { id: "Buy", label: "Buy" },
          { id: "Sell", label: "Sell" },
          { id: "Rent", label: "Rent" },
          { id: "Lease", label: "Lease" },
          { id: "Residential", label: "Residential" },
          { id: "Commercial", label: "Commercial" },
          { id: "Plots", label: "Plots" },
          { id: "New Projects", label: "New Projects" },
          { id: "Resale", label: "Resale" },
          { id: "PG", label: "PG" },
        ],
      },
      {
        title: "Other",
        param: "extra",
        placement: "afterRating",
        options: [
          { id: "verified", label: "Verified" },
          { id: "offers", label: "Offers Available" },
        ],
      },
    ],
  },
  banks: {
    typeTitle: "Bank Name",
    typeFirst: true,
    typeSearchPlaceholder: "Search bank name...",
    allTypeLabel: "All Banks",
    locationSearchPlaceholder: "Area / Locality",
    types: [
      { id: "sbi", label: "State Bank of India" },
      { id: "pnb", label: "Punjab National Bank" },
      { id: "hdfc", label: "HDFC Bank" },
      { id: "icici", label: "ICICI Bank" },
      { id: "axis", label: "Axis Bank" },
      { id: "bob", label: "Bank of Baroda" },
      { id: "canara", label: "Canara Bank" },
      { id: "kotak", label: "Kotak Mahindra Bank" },
      { id: "yes-bank", label: "YES Bank" },
      { id: "cscb", label: "Chandigarh State Cooperative Bank" },
      { id: "au-sfb", label: "AU Small Finance Bank" },
      { id: "ujjivan", label: "Ujjivan Small Finance Bank" },
      { id: "paytm", label: "Paytm Payments Bank" },
      { id: "union-bank", label: "Union Bank of India" },
      { id: "indusind", label: "IndusInd Bank" },
    ],
    secondaryTitle: "Bank Type",
    secondaryOptions: [
      { id: "public", label: "Public Sector Bank" },
      { id: "private", label: "Private Sector Bank" },
      { id: "cooperative", label: "Cooperative Bank" },
      { id: "small-finance", label: "Small Finance Bank" },
      { id: "payment-bank", label: "Payments Bank" },
    ],
    extraGroups: [
      {
        title: "Services",
        param: "service",
        preview: 7,
        options: [
          { id: "Home Loan", label: "Home Loan" },
          { id: "Personal Loan", label: "Personal Loan" },
          { id: "Business Loan", label: "Business Loan" },
          { id: "Education Loan", label: "Education Loan" },
          { id: "Gold Loan", label: "Gold Loan" },
          { id: "Vehicle Loan", label: "Vehicle Loan" },
          { id: "Credit Card", label: "Credit Card" },
          { id: "ATM", label: "ATM" },
          { id: "Locker Services", label: "Locker Services" },
          { id: "Net Banking", label: "Net Banking" },
          { id: "UPI", label: "UPI / Digital Payments" },
          { id: "Demat Account", label: "Demat Account" },
          { id: "Fixed Deposit", label: "Fixed Deposit" },
          { id: "Recurring Deposit", label: "Recurring Deposit" },
          { id: "RTGS / NEFT", label: "RTGS / NEFT" },
          { id: "NRI Banking", label: "NRI Banking" },
          { id: "Pension Services", label: "Pension Services" },
          { id: "Bill Payment", label: "Bill Payment" },
        ],
      },
      {
        title: "Other",
        param: "extra",
        placement: "afterRating",
        options: [
          { id: "verified", label: "Verified Banks" },
          { id: "offers", label: "Offers Available" },
        ],
      },
    ],
  },
  education: {
    typeTitle: "Institution Type",
    typeFirst: true,
    allTypeLabel: "All Education",
    locationSearchPlaceholder: "Area / Locality",
    types: [
      { id: "school", label: "Schools" },
      { id: "college", label: "Colleges" },
    ],
    secondaryTitle: "Ownership",
    secondaryOptions: [
      { id: "government", label: "Government" },
      { id: "private", label: "Private" },
    ],
    extraGroups: [
      {
        title: "Board",
        param: "service",
        preview: 6,
        options: [
          { id: "CBSE", label: "CBSE" },
          { id: "ICSE", label: "ICSE" },
          { id: "CISCE", label: "CISCE" },
          { id: "IB", label: "IB (International Baccalaureate)" },
          { id: "Cambridge", label: "Cambridge (IGCSE / A Levels)" },
          { id: "State Board", label: "State Board" },
          { id: "PSEB", label: "PSEB (Punjab)" },
          { id: "HBSE", label: "HBSE (Haryana)" },
          { id: "HPBOSE", label: "HPBOSE (Himachal)" },
          { id: "NIOS", label: "NIOS" },
          { id: "Montessori", label: "Montessori" },
          { id: "University Affiliated", label: "University Affiliated" },
        ],
      },
      {
        title: "School Levels",
        param: "service",
        preview: 5,
        options: [
          { id: "Kids School", label: "Kids Schools" },
          { id: "Play School", label: "Play School" },
          { id: "Nursery", label: "Nursery / Kindergarten" },
          { id: "Up to 10th", label: "Up to 10th" },
          { id: "+2", label: "+2 / Senior Secondary" },
          { id: "Science", label: "Science Stream" },
          { id: "Commerce", label: "Commerce Stream" },
          { id: "Arts", label: "Arts Stream" },
        ],
      },
      {
        title: "College Courses",
        param: "service",
        preview: 7,
        options: [
          { id: "Technical", label: "Technical / Engineering" },
          { id: "BA", label: "BA" },
          { id: "MA", label: "MA" },
          { id: "MBA", label: "MBA" },
          { id: "B.Com", label: "B.Com" },
          { id: "B.Sc", label: "B.Sc" },
          { id: "B.Tech", label: "B.Tech" },
          { id: "M.Tech", label: "M.Tech" },
          { id: "BCA", label: "BCA" },
          { id: "BBA", label: "BBA" },
          { id: "Engineering", label: "Engineering" },
          { id: "Commerce", label: "Commerce" },
          { id: "Research", label: "Research Programmes" },
        ],
      },
      {
        title: "Other",
        param: "extra",
        placement: "afterRating",
        options: [
          { id: "verified", label: "Verified Institutes" },
          { id: "offers", label: "Offers / Scholarships" },
        ],
      },
    ],
  },
  gym: {
    typeTitle: "Provider Type",
    typeFirst: true,
    locationSearchPlaceholder: "Area / Locality",
    types: [
      { id: "individual", label: "Individual / Personal Trainer" },
      { id: "company", label: "Gym / Fitness Centre" },
    ],
    extraGroups: [
      {
        title: "Gym Type",
        param: "service",
        preview: 7,
        options: [
          { id: "Gym", label: "Gym" },
          { id: "Fitness Centre", label: "Fitness Centre" },
          { id: "CrossFit", label: "CrossFit" },
          { id: "Yoga", label: "Yoga" },
          { id: "Zumba", label: "Zumba" },
          { id: "Personal Trainer", label: "Personal Trainer" },
          { id: "Group Classes", label: "Group Classes" },
          { id: "Cardio", label: "Cardio" },
          { id: "Strength Training", label: "Strength Training" },
          { id: "Home Workout", label: "Home Workout" },
        ],
      },
      {
        title: "Amenities",
        param: "service",
        preview: 6,
        options: [
          { id: "AC", label: "AC" },
          { id: "Parking", label: "Parking" },
          { id: "Locker", label: "Locker" },
          { id: "Shower", label: "Shower" },
          { id: "Steam", label: "Steam" },
          { id: "24x7", label: "24x7 Access" },
        ],
      },
      {
        title: "Availability",
        param: "availability",
        placement: "afterRating",
        options: [
          { id: "available-today", label: "Available Today" },
          { id: "24x7", label: "24x7 Service" },
        ],
      },
      {
        title: "Other",
        param: "extra",
        placement: "afterRating",
        options: [
          { id: "verified", label: "Verified Providers" },
          { id: "offers", label: "Offers Available" },
        ],
      },
    ],
  },
  "packer-mover": {
    typeTitle: "Provider Type",
    typeFirst: true,
    showBudget: true,
    locationSearchPlaceholder: "Area / Locality",
    types: [
      { id: "packers-movers", label: "Packers & Movers" },
      { id: "moving-company", label: "Moving Company" },
      { id: "relocation-service", label: "Relocation Service" },
      { id: "transporter", label: "Transporter" },
      { id: "local-moving-service", label: "Local Moving Service" },
      { id: "individual", label: "Individual/Independent Mover" },
    ],
    extraGroups: [
      {
        title: "Moving Service Type",
        param: "service",
        preview: 6,
        options: [
          { id: "Local Shifting", label: "Local Shifting" },
          { id: "Domestic Shifting", label: "Domestic Shifting" },
          { id: "Intercity Moving", label: "Intercity Moving" },
          { id: "Interstate Moving", label: "Interstate Moving" },
          { id: "Office / Commercial Shifting", label: "Office / Commercial Shifting" },
          { id: "Household Shifting", label: "Household Shifting" },
          { id: "Vehicle Transportation", label: "Vehicle Transportation" },
          { id: "Warehouse / Storage", label: "Warehouse / Storage" },
          { id: "International Relocation", label: "International Relocation" },
        ],
      },
      {
        title: "Shifting Type",
        param: "service",
        preview: 6,
        options: [
          { id: "Home Shifting", label: "Home Shifting" },
          { id: "1 BHK", label: "1 BHK" },
          { id: "2 BHK", label: "2 BHK" },
          { id: "3 BHK", label: "3 BHK" },
          { id: "4+ BHK", label: "4+ BHK" },
          { id: "Office Shifting", label: "Office Shifting" },
          { id: "Shop / Commercial Shifting", label: "Shop / Commercial Shifting" },
        ],
      },
      {
        title: "Vehicle Transportation",
        param: "service",
        preview: 4,
        options: [
          { id: "Car Transportation", label: "Car Transportation" },
          { id: "Bike Transportation", label: "Bike Transportation" },
          { id: "Two-Wheeler", label: "Two-Wheeler" },
          { id: "Heavy Vehicle", label: "Heavy Vehicle" },
        ],
      },
      {
        title: "Services",
        param: "service",
        preview: 7,
        options: [
          { id: "Packing", label: "Packing" },
          { id: "Loading", label: "Loading" },
          { id: "Unloading", label: "Unloading" },
          { id: "Unpacking", label: "Unpacking" },
          { id: "Transportation", label: "Transportation" },
          { id: "Furniture Dismantling", label: "Furniture Dismantling" },
          { id: "Furniture Assembly", label: "Furniture Assembly" },
          { id: "Loading & Unloading", label: "Loading & Unloading" },
          { id: "Storage / Warehousing", label: "Storage / Warehousing" },
        ],
      },
      {
        title: "Property / Item Type",
        param: "service",
        preview: 6,
        options: [
          { id: "Household Goods", label: "Household Goods" },
          { id: "Furniture", label: "Furniture" },
          { id: "Electronics", label: "Electronics" },
          { id: "Appliances", label: "Appliances" },
          { id: "Office Equipment", label: "Office Equipment" },
          { id: "Fragile Items", label: "Fragile Items" },
          { id: "Industrial Equipment", label: "Industrial Equipment" },
        ],
      },
      {
        title: "Vehicle Type",
        param: "service",
        preview: 5,
        options: [
          { id: "Mini Truck", label: "Mini Truck" },
          { id: "Pickup Truck", label: "Pickup Truck" },
          { id: "Tata 407", label: "Tata 407" },
          { id: "Container Truck", label: "Container Truck" },
          { id: "Open Body Truck", label: "Open Body Truck" },
          { id: "Closed Body Truck", label: "Closed Body Truck" },
        ],
      },
      {
        title: "Availability",
        param: "availability",
        placement: "afterRating",
        options: [
          { id: "available-today", label: "Available Today" },
          { id: "open-now", label: "Open Now" },
          { id: "24x7", label: "24×7 Service" },
          { id: "advance-booking", label: "Advance Booking" },
        ],
      },
      {
        title: "Amenities",
        param: "service",
        placement: "afterRating",
        preview: 6,
        options: [
          { id: "Insurance Available", label: "Insurance Available" },
          { id: "GPS Tracking", label: "GPS Tracking" },
          { id: "Transit Insurance", label: "Transit Insurance" },
          { id: "Free Estimate", label: "Free Estimate" },
          { id: "Free Loading/Unloading", label: "Free Loading/Unloading" },
          { id: "Dedicated Vehicle", label: "Dedicated Vehicle" },
          { id: "Door-to-Door Service", label: "Door-to-Door Service" },
          { id: "Warehousing Available", label: "Warehousing Available" },
        ],
      },
      {
        title: "Verification",
        param: "extra",
        placement: "afterRating",
        options: [
          { id: "verified", label: "Verified Providers" },
          { id: "trusted", label: "Trusted/Recommended" },
          { id: "offers", label: "Offers Available" },
        ],
      },
    ],
  },
};

export function getListingFilterConfig(
  subcategorySlug: string,
  categorySlug?: string,
  listings: Listing[] = [],
): ListingFilterConfig {
  const professional = getProfessionalFilterOverrides(subcategorySlug);
  const petrolPump =
    subcategorySlug === "petrol-pumps" ? getPetrolPumpFilterOverrides() : undefined;
  const config = {
    ...STANDARD_LISTING_FILTERS,
    ...(categorySlug ? CATEGORY_FILTERS[categorySlug] : {}),
    ...SUBCATEGORY_FILTERS[subcategorySlug],
    ...(professional ?? {}),
    ...(petrolPump ?? {}),
  };

  if (listings.length === 0) {
    return config;
  }

  return applyFilterCounts(config, listings);
}

/** Category directory filters: use configured types, or build from top-level subcategories. */
export function getCategoryDirectoryFilterConfig(
  category: Category,
  listings: Listing[] = [],
): ListingFilterConfig {
  const configured = CATEGORY_FILTERS[category.slug] ?? {};
  const types =
    configured.types && configured.types.length > 0
      ? configured.types
      : category.subcategories.map((subcategory) => ({
          id: subcategory.slug,
          label: subcategory.name,
        }));

  const config: ListingFilterConfig = {
    ...STANDARD_LISTING_FILTERS,
    ...configured,
    typeTitle: configured.typeTitle ?? "Category",
    locationSearchPlaceholder: configured.locationSearchPlaceholder ?? "Area / Locality",
    types,
  };

  if (listings.length === 0) {
    return config;
  }

  return applyFilterCounts(config, listings, category);
}

export function applyFilterCounts(
  config: ListingFilterConfig,
  listings: Listing[],
  category?: Category,
): ListingFilterConfig {
  return {
    ...config,
    types: config.types.map((option) => ({
      ...option,
      count: listings.filter((listing) =>
        listingMatchesCategoryType(listing, option.id, category),
      ).length,
    })),
    extraGroups: config.extraGroups?.map((group) => ({
      ...group,
      options: group.options.map((option) => ({
        ...option,
        count: countExtraOption(group.param, option.id, listings),
      })),
    })),
    distanceCounts: Object.fromEntries(
      DISTANCE_OPTIONS.map((km) => [
        km,
        listings.filter((listing) => listing.distanceKm != null && listing.distanceKm <= km).length,
      ]),
    ),
  };
}

function listingMatchesCategoryType(
  listing: Listing,
  typeId: string,
  category?: Category,
) {
  if (listingTypeIds(listing).includes(typeId) || listing.subcategorySlug === typeId) {
    return true;
  }

  if (!category) {
    return false;
  }

  const group = category.subcategories.find((item) => item.slug === typeId);
  return Boolean(group?.children?.some((child) => child.slug === listing.subcategorySlug));
}

function countExtraOption(param: string, id: string, listings: Listing[]) {
  return listings.filter((listing) => {
    if (param === "service") {
      return listing.tags?.includes(id);
    }

    if (param === "availability" && id === "available-today") {
      return Boolean(listing.availableToday ?? listing.isOpen);
    }

    if (param === "availability" && id === "open-now") {
      return Boolean(listing.isOpen);
    }

    if (param === "availability" && id === "24x7") {
      return Boolean(listing.is24x7 || listing.timing?.toLowerCase().includes("24"));
    }

    if (param === "availability" && id === "home-service") {
      return Boolean(listing.tags?.includes("Home Service"));
    }

    if (param === "availability" && id === "on-site-service") {
      return Boolean(listing.tags?.includes("On-Site Service"));
    }

    if (param === "availability" && id === "advance-booking") {
      return Boolean(
        listing.tags?.includes("Advance Booking") ||
          listing.responseTime?.toLowerCase().includes("advance"),
      );
    }

    if (param === "availability" && id === "this-week") {
      return Boolean(listing.availableToday ?? listing.isOpen ?? listing.tags?.includes("Available This Week"));
    }

    if (param === "availability" && id === "by-appointment") {
      return Boolean(listing.tags?.includes("By Appointment"));
    }

    if (param === "availability" && id === "online-available") {
      return Boolean(listing.tags?.includes("Online Available") || listing.tags?.includes("Online"));
    }

    if (param === "extra" && id === "verified") {
      return Boolean(listing.verified);
    }

    if (param === "extra" && id === "verified-business") {
      return Boolean(listing.tags?.includes("Verified Business"));
    }

    if (param === "extra" && id === "registration-verified") {
      return Boolean(listing.tags?.includes("Registration Verified"));
    }

    if (param === "extra" && id === "featured") {
      return Boolean(listing.tags?.includes("Featured"));
    }

    if (param === "extra" && id === "events") {
      return Boolean(
        listing.tags?.some((tag) => tag.toLowerCase().includes("event")) ||
          listing.tags?.includes("Cultural Events"),
      );
    }

    if (param === "extra" && id === "trusted") {
      return Boolean(listing.tags?.includes("Trusted") || listing.tags?.includes("Recommended"));
    }

    if (param === "extra" && id === "offers") {
      return Boolean(listing.hasOffers);
    }

    if (param === "extra" && id === "highway") {
      return Boolean(listing.tags?.includes("Highway Petrol Pumps"));
    }

    return false;
  }).length;
}
