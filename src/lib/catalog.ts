import { CATEGORIES, LISTINGS, POPULAR_SERVICES } from "@/src/data/catalog";
import { LISTING_PAGE_SIZE } from "@/src/data/listing-filters";
import { matchesSearchTokens } from "@/src/lib/listing-query";
import type {
  Category,
  Listing,
  ListingQuery,
  ListingQueryResult,
  PopularService,
  Subcategory,
} from "@/src/types/catalog";

export function getCategoryHref(categorySlug: string) {
  return `/categories/${categorySlug}`;
}

export function getSubcategoryHref(
  categorySlug: string,
  subcategorySlug: string,
) {
  // Single-child Fuel & Energy hub opens the Petrol Pumps listing directly.
  if (subcategorySlug === "fuel-energy") {
    return `/categories/${categorySlug}/petrol-pumps`;
  }

  return `/categories/${categorySlug}/${subcategorySlug}`;
}

export function getListingHref(listing: Pick<Listing, "categorySlug" | "subcategorySlug" | "slug">) {
  return `/categories/${listing.categorySlug}/${listing.subcategorySlug}/${listing.slug}`;
}

export function getPopularServiceHref(service: PopularService) {
  if (service.listingSlug) {
    return getListingHref({
      categorySlug: service.categorySlug,
      subcategorySlug: service.subcategorySlug,
      slug: service.listingSlug,
    });
  }

  return getSubcategoryHref(service.categorySlug, service.subcategorySlug);
}

/** Top-level subcategories shown on category / landing cards (excludes nested children). */
export function getTopLevelSubcategories(category: Category): Subcategory[] {
  return category.subcategories;
}

/** Leaf listing subcategories, including nested Home Appliance children. */
export function getLeafSubcategories(category: Category): Subcategory[] {
  return category.subcategories.flatMap((subcategory) =>
    subcategory.children?.length ? subcategory.children : [subcategory],
  );
}

export function findSubcategoryInCategory(
  category: Category,
  subcategorySlug: string,
): { subcategory: Subcategory; parent?: Subcategory } | null {
  for (const subcategory of category.subcategories) {
    if (subcategory.slug === subcategorySlug) {
      return { subcategory };
    }

    const child = subcategory.children?.find((item) => item.slug === subcategorySlug);
    if (child) {
      return { subcategory: child, parent: subcategory };
    }
  }

  return null;
}

export async function getCategories(): Promise<Category[]> {
  return CATEGORIES;
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  return CATEGORIES.find((category) => category.slug === slug) ?? null;
}

export async function getSubcategory(
  categorySlug: string,
  subcategorySlug: string,
): Promise<{ category: Category; subcategory: Subcategory; parent?: Subcategory } | null> {
  const category = await getCategoryBySlug(categorySlug);

  if (!category) {
    return null;
  }

  const match = findSubcategoryInCategory(category, subcategorySlug);
  if (!match) {
    return null;
  }

  return { category, subcategory: match.subcategory, parent: match.parent };
}

export async function getListings(filters: {
  categorySlug?: string;
  subcategorySlug?: string;
} = {}): Promise<Listing[]> {
  return LISTINGS.filter((listing) => {
    if (filters.categorySlug && listing.categorySlug !== filters.categorySlug) {
      return false;
    }

    if (
      filters.subcategorySlug &&
      listing.subcategorySlug !== filters.subcategorySlug
    ) {
      return false;
    }

    return true;
  });
}

export async function getListingBySlug(
  categorySlug: string,
  subcategorySlug: string,
  listingSlug: string,
): Promise<Listing | null> {
  return (
    LISTINGS.find(
      (listing) =>
        listing.categorySlug === categorySlug &&
        listing.subcategorySlug === subcategorySlug &&
        listing.slug === listingSlug,
    ) ?? null
  );
}

export async function queryListings(
  query: ListingQuery,
): Promise<ListingQueryResult> {
  const page = query.page && query.page > 0 ? query.page : 1;
  const search = query.q?.trim();
  const location = query.location?.trim();

  let items = LISTINGS.filter((listing) => {
    if (query.categorySlug && listing.categorySlug !== query.categorySlug) {
      return false;
    }

    if (query.subcategorySlug && listing.subcategorySlug !== query.subcategorySlug) {
      return false;
    }

    if (search) {
      const haystack = [
        listing.name,
        listing.description,
        listing.address,
        listing.city,
        listing.categoryLabel ?? "",
        listing.subcategorySlug,
        listing.tags?.join(" ") ?? "",
        listing.searchKeywords?.join(" ") ?? "",
        listing.templeType ?? "",
      ].join(" ");
      if (!matchesSearchTokens(haystack, search)) {
        return false;
      }
    }

    if (location) {
      const locationHaystack = [listing.address, listing.city, listing.name].join(" ");
      if (!matchesSearchTokens(locationHaystack, location)) {
        return false;
      }
    }

    if (
      query.distanceKm &&
      (listing.distanceKm == null || listing.distanceKm > query.distanceKm)
    ) {
      return false;
    }

    if (query.types && query.types.length > 0) {
      if (!listingMatchesAnyType(listing, query.types)) {
        return false;
      }
    }

    if (query.deities && query.deities.length > 0) {
      if (!listing.deity || !query.deities.includes(listing.deity)) {
        return false;
      }
    }

    if (query.services && query.services.length > 0) {
      const tags = listing.tags ?? [];
      // Require every selected amenity/service (stack filters one by one).
      if (!query.services.every((service) => tags.includes(service))) {
        return false;
      }
    }

    if (query.availability?.includes("available-today") && !(listing.availableToday ?? listing.isOpen)) {
      return false;
    }

    if (query.availability?.includes("open-now") && !listing.isOpen) {
      return false;
    }

    if (query.availability?.includes("24x7") && !listing.is24x7 && !listing.timing?.toLowerCase().includes("24")) {
      return false;
    }

    if (
      query.availability?.includes("advance-booking") &&
      !(
        listing.tags?.includes("Advance Booking") ||
        listing.responseTime?.toLowerCase().includes("advance")
      )
    ) {
      return false;
    }

    if (
      query.availability?.includes("this-week") &&
      !(listing.availableToday ?? listing.isOpen ?? listing.tags?.includes("Available This Week"))
    ) {
      return false;
    }

    if (query.availability?.includes("by-appointment") && !listing.tags?.includes("By Appointment")) {
      return false;
    }

    if (
      query.availability?.includes("online-available") &&
      !(listing.tags?.includes("Online Available") || listing.tags?.includes("Online"))
    ) {
      return false;
    }

    if (query.extras?.includes("verified") && !listing.verified) {
      return false;
    }

    if (query.extras?.includes("verified-business") && !listing.tags?.includes("Verified Business")) {
      return false;
    }

    if (
      query.extras?.includes("registration-verified") &&
      !listing.tags?.includes("Registration Verified")
    ) {
      return false;
    }

    if (query.extras?.includes("featured") && !listing.tags?.includes("Featured")) {
      return false;
    }

    if (
      query.extras?.includes("events") &&
      !(
        listing.tags?.some((tag) => tag.toLowerCase().includes("event")) ||
        listing.tags?.includes("Cultural Events")
      )
    ) {
      return false;
    }

    if (
      query.extras?.includes("trusted") &&
      !(listing.tags?.includes("Trusted") || listing.tags?.includes("Recommended"))
    ) {
      return false;
    }

    if (query.extras?.includes("offers") && !listing.hasOffers) {
      return false;
    }

    if (
      query.extras?.includes("highway") &&
      !listing.tags?.includes("Highway Petrol Pumps")
    ) {
      return false;
    }

    if (query.minRating && (listing.rating == null || listing.rating < query.minRating)) {
      return false;
    }

    if (
      query.minBudget != null &&
      (listing.priceFrom == null || listing.priceFrom < query.minBudget)
    ) {
      return false;
    }

    if (
      query.maxBudget != null &&
      (listing.priceFrom == null || listing.priceFrom > query.maxBudget)
    ) {
      return false;
    }

    return true;
  });

  const sort = query.sort ?? "az";
  items = [...items].sort((a, b) => {
    if (sort === "popular") {
      return (b.reviewCount ?? 0) - (a.reviewCount ?? 0);
    }

    if (sort === "distance") {
      return (a.distanceKm ?? Number.POSITIVE_INFINITY) - (b.distanceKm ?? Number.POSITIVE_INFINITY);
    }

    if (sort === "rating") {
      return (b.rating ?? 0) - (a.rating ?? 0);
    }

    if (sort === "experienced") {
      return (b.experienceYears ?? 0) - (a.experienceYears ?? 0);
    }

    return a.name.localeCompare(b.name);
  });

  const total = items.length;
  const pageSize =
    query.pageSize && query.pageSize > 0 ? query.pageSize : LISTING_PAGE_SIZE;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * pageSize;

  return {
    items: items.slice(start, start + pageSize),
    total,
    page: currentPage,
    pageSize,
    totalPages,
  };
}

export async function getPopularServices(): Promise<PopularService[]> {
  return POPULAR_SERVICES;
}

function listingMatchesAnyType(listing: Listing, types: string[]) {
  const typeValue = listing.templeType ?? listing.providerType;
  if ((typeValue && types.includes(typeValue)) || types.includes(listing.subcategorySlug)) {
    return true;
  }

  const category = CATEGORIES.find((item) => item.slug === listing.categorySlug);
  if (!category) {
    return false;
  }

  return category.subcategories.some(
    (subcategory) =>
      types.includes(subcategory.slug) &&
      Boolean(subcategory.children?.some((child) => child.slug === listing.subcategorySlug)),
  );
}
