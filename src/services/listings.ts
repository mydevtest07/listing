import { apiRequest, apiRequestRaw } from "@/src/lib/api";
import { DEITY_OPTIONS, matchFilterOptionIds, TEMPLE_TYPE_OPTIONS } from "@/src/data/listing-filters";
import type { Listing } from "@/src/types/catalog";

export type CreateListingPayload = {
  category_id: number;
  subcategory_id: number;
  name: string;
  description?: string | null;
  phone?: string | null;
  alternate_phone?: string | null;
  email?: string | null;
  website?: string | null;
  state_id: number;
  district_id?: number | null;
  city_id: number;
  area_id?: number | null;
  address?: string | null;
  pincode?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  status?: "pending" | "approved" | "rejected" | "inactive";
  is_featured?: boolean;
};

export type UpdateListingPayload = Partial<CreateListingPayload> & {
  is_verified?: boolean;
};

export type ApiListing = {
  id: number;
  name: string;
  slug: string;
  contact_person_name?: string | null;
  description?: string | null;
  phone?: string | null;
  alternate_phone?: string | null;
  email?: string | null;
  website?: string | null;
  address?: string | null;
  pincode?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  status: string;
  is_featured: boolean;
  is_verified?: boolean;
  show_reviews?: boolean;
  visibility?: string;
  details?: Record<string, unknown> & {
    services?: string[];
    opening_hours?: string;
    established_year?: string | number;
    category_data?: Record<string, unknown>;
  };
  cover_url?: string | null;
  logo_url?: string | null;
  image_urls?: string[];
  gallery?: Array<{ id: number; url: string; alt_text?: string | null }>;
  images?: Array<{
    id: number;
    url: string;
    image_type?: string;
    is_primary?: boolean;
  }>;
  category?: { id: number; name: string; slug: string } | null;
  subcategory?: { id: number; name: string; slug: string } | null;
  state?: { id: number; name: string; slug?: string } | null;
  district?: { id: number; name: string; slug?: string } | null;
  city?: { id: number; name: string; slug?: string } | null;
  area?: { id: number; name: string; slug?: string } | null;
  created_at?: string;
  updated_at?: string;
};

export type ListingsResponse = {
  success: boolean;
  data: ApiListing[];
  meta?: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
};

function asText(value: unknown): string | undefined {
  if (typeof value === "string" && value.trim()) return value.trim();
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return undefined;
}

function asBoolean(value: unknown): boolean | undefined {
  if (typeof value === "boolean") return value;
  if (value === 1 || value === "1") return true;
  if (value === 0 || value === "0") return false;
  return undefined;
}

function asStringArray(value: unknown): string[] {
  if (Array.isArray(value)) return value.map(asText).filter((item): item is string => Boolean(item));
  if (typeof value === "string") {
    return value.split(/[|;,\n]/).map((item) => item.trim()).filter(Boolean);
  }
  return [];
}

function mapGymWeeklyTimings(value: unknown): { day: string; hours: string }[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((entry) => {
    if (!entry || typeof entry !== "object") return [];
    const timing = entry as Record<string, unknown>;
    const day = asText(timing.day);
    if (!day) return [];
    const closed = asBoolean(timing.closed);
    const opening = asText(timing.opening_time);
    const closing = asText(timing.closing_time);
    const hours = closed ? "Closed" : opening && closing ? `${opening} - ${closing}` : opening || closing;
    return hours ? [{ day, hours }] : [];
  });
}

/** Map Laravel Business API payload → frontend Listing shape (no UI changes). */
export function mapApiListingToListing(item: ApiListing): Listing {
  const categorySlug = item.category?.slug ?? "";
  const subcategorySlug = item.subcategory?.slug ?? "";
  const isGym = subcategorySlug === "gym";
  const cityName =
    isGym && item.city?.name === "Chandigarh City"
      ? "Chandigarh"
      : item.city?.name ?? item.area?.name ?? (isGym ? "" : "Chandigarh");
  const tags: string[] = [];
  const details = item.details ?? {};

  if (item.is_featured) tags.push("Featured");
  if (item.is_verified) tags.push("Verified Business");

  const coverUrl = item.cover_url || item.images?.find((img) => img.image_type === "cover")?.url;
  const galleryUrls = (item.gallery?.map((g) => g.url).filter(Boolean) as string[]) ||
    (item.image_urls ?? []).filter(Boolean);
  const primaryImage =
    coverUrl ||
    item.images?.find((img) => img.is_primary)?.url ||
    galleryUrls[0] ||
    item.logo_url ||
    undefined;

  const services = Array.isArray(details.services) ? details.services.filter(Boolean) : [];
  if (services.length) {
    tags.push(...services.filter((s) => !tags.includes(s)));
  }

  const categoryData =
    typeof details.category_data === "object" && details.category_data
      ? (details.category_data as Record<string, unknown>)
      : {};
  const gymTypes = isGym
    ? asStringArray(categoryData.gym_types).length
      ? asStringArray(categoryData.gym_types)
      : services
    : [];
  const gymAmenityNames = isGym
    ? [...new Set([
        ...asStringArray(categoryData.amenities),
        ...asStringArray(categoryData.facilities),
        ...asStringArray(details.amenities),
        ...asStringArray(details.facilities),
      ])]
    : [];
  const gymAmenities = gymAmenityNames.map((name) => ({
    id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
    name,
    icon: "lock",
  }));
  const gymWeeklyTimings = isGym ? mapGymWeeklyTimings(categoryData.weekly_timings) : [];
  if (isGym) tags.push(...gymTypes, ...asStringArray(categoryData.training_options));
  const isHospital = categorySlug === "public-essential-services" && subcategorySlug === "hospitals";
  const isGurudwara = subcategorySlug === "gurudwaras";
  const isTemple = subcategorySlug === "temples";
  const hospitalData = isHospital ? categoryData : undefined;
  const emergencyAvailability = isHospital ? asText(hospitalData?.emergency_availability) : undefined;
  const openingHours = typeof details.opening_hours === "string" ? details.opening_hours : "";
  const icuBedCount = Number(asText(hospitalData?.icu_beds));
  const hospitalFeatureTags = isHospital
    ? [
        emergencyAvailability === "24×7" || emergencyAvailability === "Specified Hours" ? "Emergency" : null,
        Number.isFinite(icuBedCount) && icuBedCount > 0 ? "ICU" : null,
        emergencyAvailability === "24×7" || /24\s*[×x]\s*7/i.test(openingHours) ? "24x7" : null,
      ].filter((tag): tag is string => Boolean(tag))
    : [];
  const hospitalServices = ["services", "treatments"].flatMap((key) => {
    const entries = hospitalData?.[key];
    return Array.isArray(entries)
      ? entries.flatMap((service) => {
          if (typeof service !== "object" || service === null) return [];
          const item = service as Record<string, unknown>;
          if (item.active === false || item.active === 0 || item.active === "0") return [];
          const name = asText(item.name);
          return name ? [name] : [];
        })
      : [];
  });
  const templeTypes = matchFilterOptionIds(
    TEMPLE_TYPE_OPTIONS,
    categoryData.temple_type ?? categoryData.templeType,
  );
  const deities = matchFilterOptionIds(DEITY_OPTIONS, categoryData.deity);
  const rawTempleType =
    typeof categoryData.temple_type === "string"
      ? categoryData.temple_type
      : typeof categoryData.templeType === "string"
        ? categoryData.templeType
        : undefined;
  const rawDeity = typeof categoryData.deity === "string" ? categoryData.deity : undefined;
  const gurudwaraTypeLabels: Record<string, string> = {
    local: "Local Gurudwara",
    historic: "Historical Gurudwara",
    sahib: "Sahib / Gurdwara Sahib",
    "singh-sabha": "Singh Sabha",
    takht: "Takht",
  };
  const gurudwaraType = isGurudwara ? asText(categoryData.gurudwara_type) : undefined;
  const gurudwaraTypeLabel = gurudwaraType
    ? gurudwaraTypeLabels[gurudwaraType] ?? gurudwaraType
    : undefined;
  const gurudwaraSections = isGurudwara
    ? [
        asText(categoryData.visit_content)
          ? {
              heading: asText(categoryData.visit_heading) || "Visit the gurudwara",
              body: asText(categoryData.visit_content) as string,
            }
          : null,
        asText(categoryData.kirtan_content)
          ? {
              heading: asText(categoryData.kirtan_heading) || "Kirtan and langar",
              body: asText(categoryData.kirtan_content) as string,
            }
          : null,
        asText(categoryData.special_timings)
          ? { heading: "Special timings", body: asText(categoryData.special_timings) as string }
          : null,
        asText(categoryData.visitor_guidelines)
          ? { heading: "Visitor guidelines", body: asText(categoryData.visitor_guidelines) as string }
          : null,
        asText(categoryData.additional_info)
          ? { heading: "Additional information", body: asText(categoryData.additional_info) as string }
          : null,
      ].filter((section): section is { heading: string; body: string } => Boolean(section))
    : [];
  const openingTime = isGurudwara ? asText(categoryData.opening_time) : undefined;
  const closingTime = isGurudwara ? asText(categoryData.closing_time) : undefined;
  const gurudwaraTiming = isGurudwara
    ? asBoolean(categoryData.is_closed)
      ? "Closed"
      : asText(categoryData.best_time_to_visit) ||
        (openingTime && closingTime ? `${openingTime} – ${closingTime}` : undefined)
    : undefined;
  const donationUrl =
    isGurudwara && asBoolean(categoryData.donation_enabled) === true
      ? asText(categoryData.donation_url)
      : undefined;
  const gurudwaraQuickInfo = isGurudwara
    ? [
        { label: "Category", value: "Gurudwara" },
        ...(asText(categoryData.managed_by)
          ? [{ label: "Managed By", value: asText(categoryData.managed_by) as string }]
          : []),
        ...(gurudwaraTypeLabel ? [{ label: "Gurudwara Type", value: gurudwaraTypeLabel }] : []),
        ...(cityName ? [{ label: "City", value: cityName }] : []),
      ]
    : undefined;

  return {
    id: `api-${item.id}`,
    slug: item.slug,
    name: item.name,
    description: item.description?.trim() || (isHospital || isGurudwara || isGym || isTemple ? "" : `${item.name} in ${cityName}.`),
    address: item.address?.trim() || (isGym ? "" : [item.area?.name, cityName].filter(Boolean).join(", ")),
    city: cityName,
    district: item.district?.name ?? undefined,
    state: item.state?.name ?? undefined,
    phone: item.phone?.trim() || "",
    email: item.email ?? undefined,
    website: item.website ?? undefined,
    latitude: item.latitude ?? undefined,
    longitude: item.longitude ?? undefined,
    googleMapsUrl: isHospital
      ? asText(hospitalData?.google_maps_url)
      : isGurudwara
        ? asText(categoryData.google_maps_url)
        : undefined,
    hospitalData,
    alternatePhone: item.alternate_phone ?? undefined,
    pincode: item.pincode ?? undefined,
    emergencyPhone: isHospital ? asText(hospitalData?.emergency_phone) : undefined,
    emergencyAvailable: isHospital
      ? ["24×7", "Specified Hours"].includes(asText(hospitalData?.emergency_availability) ?? "")
      : undefined,
    ambulanceAvailable: isHospital ? asBoolean(hospitalData?.ambulance_available) : undefined,
    ownership: isHospital ? asText(hospitalData?.ownership_type) : undefined,
    establishedYear: isHospital
      ? asText(hospitalData?.established_year) ?? (details.established_year ? String(details.established_year) : undefined)
      : details.established_year
        ? String(details.established_year)
        : undefined,
    totalBeds: isHospital ? asText(hospitalData?.total_beds) : undefined,
    icuBeds: isHospital ? asText(hospitalData?.icu_beds) : undefined,
    accreditation: isHospital
      ? Array.isArray(hospitalData?.accreditation)
        ? hospitalData.accreditation.map(asText).filter((value): value is string => Boolean(value)).join(", ")
        : asText(hospitalData?.accreditation)
      : undefined,
    tagline: isHospital
      ? asText(hospitalData?.short_tagline)
      : isGurudwara
        ? asText(categoryData.tagline)
        : undefined,
    categorySlug,
    subcategorySlug,
    providerType: isGym ? "company" : undefined,
    businessType: isGym ? asText(categoryData.business_type) : undefined,
    gymTypes: gymTypes.length ? gymTypes : undefined,
    gymAmenities: gymAmenities.length ? gymAmenities : undefined,
    membershipPrice: isGym
      ? asText(categoryData.membership_price) ?? asText(categoryData.pricing) ?? asText(details.price_range)
      : undefined,
    categoryLabel: isHospital
      ? asText(hospitalData?.hospital_type) ?? item.subcategory?.name
      : isGurudwara
        ? gurudwaraTypeLabel ?? item.subcategory?.name
        : item.category?.name,
    verified: Boolean(item.is_verified),
    showReviews: item.show_reviews === true,
    locality: item.area?.name ?? undefined,
    createdAt: item.created_at ?? undefined,
    imageSrc: primaryImage,
    gallery: galleryUrls.length ? galleryUrls : primaryImage ? [primaryImage] : undefined,
    timing: isGurudwara
      ? gurudwaraTiming
      : typeof details.opening_hours === "string"
        ? details.opening_hours
        : undefined,
    weeklyTimings: gymWeeklyTimings.length ? gymWeeklyTimings : undefined,
    templeType: isGurudwara ? gurudwaraType : templeTypes[0] ?? rawTempleType,
    templeTypes: templeTypes.length ? templeTypes : undefined,
    deity: deities[0] ?? rawDeity,
    deities: deities.length ? deities : undefined,
    tags: hospitalFeatureTags.length || tags.length || hospitalServices.length
      ? [...new Set([...hospitalFeatureTags, ...tags, ...hospitalServices])]
      : undefined,
    donateUrl: donationUrl,
    about: isGurudwara
      ? {
          intro: asText(categoryData.about_intro) || asText(details.short_description),
          sections: gurudwaraSections,
        }
      : undefined,
    quickInfo: gurudwaraQuickInfo,
    reviews: isGurudwara ? [] : undefined,
    ratingBreakdown: isGurudwara ? [] : undefined,
    searchKeywords: [
      item.name,
      item.category?.name ?? "",
      item.subcategory?.name ?? "",
      cityName,
      item.area?.name ?? "",
      ...services,
    ].filter(Boolean),
  };
}

export async function fetchListings(params: Record<string, string | number | undefined> = {}) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "") search.set(key, String(value));
  });
  const query = search.toString();
  const payload = await apiRequestRaw<ApiListing[]>(`/listings${query ? `?${query}` : ""}`);
  return {
    success: payload.success ?? true,
    data: payload.data ?? [],
    meta: payload.meta as ListingsResponse["meta"],
  } satisfies ListingsResponse;
}

export async function fetchListing(id: number | string) {
  return apiRequest<ApiListing>(`/listings/${id}`);
}

export async function createListing(payload: CreateListingPayload) {
  return apiRequest<ApiListing>("/listings", {
    method: "POST",
    body: payload,
  });
}

export type CreateListingDraftPayload = {
  idempotency_key: string;
  category_id: number;
  subcategory_id?: number;
  name: string;
  contact_person_name: string;
  phone: string;
  email?: string;
  description: string;
};

export type ListingDraftResponse = {
  id: number;
  status: "draft";
};

export async function createListingDraft(payload: CreateListingDraftPayload) {
  const csrf = await apiRequest<{ token: string }>("/csrf-token", {
    credentials: "include",
  });

  return apiRequest<ListingDraftResponse>("/listings/draft", {
    method: "POST",
    body: payload,
    credentials: "include",
    headers: {
      "X-CSRF-TOKEN": csrf.token,
    },
  });
}

export async function fetchListingDraft(id: number | string) {
  return apiRequest<ApiListing>(`/listings/${id}/draft`, {
    credentials: "include",
  });
}

export async function updateListing(id: number | string, payload: UpdateListingPayload) {
  return apiRequest<ApiListing>(`/listings/${id}`, {
    method: "PATCH",
    body: payload,
  });
}

/** Load approved listings from Laravel API for the public portal. */
export async function fetchApprovedListingsFromApi(): Promise<Listing[]> {
  const pages: Listing[] = [];
  let page = 1;
  let lastPage = 1;

  do {
    const response = await fetchListings({
      status: "approved",
      per_page: 100,
      page,
    });
    pages.push(...response.data.map(mapApiListingToListing));
    lastPage = response.meta?.last_page ?? 1;
    page += 1;
  } while (page <= lastPage);

  return pages;
}
