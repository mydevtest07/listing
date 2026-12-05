import { cache } from "react";
import { CATEGORIES, LISTINGS, POPULAR_SERVICES } from "@/src/data/catalog";
import { LISTING_PAGE_SIZE, listingDeityIds, listingTypeIds } from "@/src/data/listing-filters";
import { matchesSearchTokens } from "@/src/lib/listing-query";
import {
  fetchCategories,
  fetchInactiveSubcategorySlugs,
  type ApiCategory,
  type ApiSubcategory,
} from "@/src/services/categories";
import { fetchApprovedListingsFromApi } from "@/src/services/listings";
import type {
  Category,
  CategoryIconName,
  Listing,
  ListingQuery,
  ListingQueryResult,
  PopularService,
  Subcategory,
} from "@/src/types/catalog";

const CATEGORY_ACCENTS = [
  "#0baca1",
  "#e07a3d",
  "#7c3aed",
  "#dc2626",
  "#2563eb",
  "#16a34a",
  "#d97706",
  "#c026d3",
];

const bundledSubcategories = new Map<string, Subcategory>();
for (const category of CATEGORIES) {
  for (const subcategory of category.subcategories) {
    bundledSubcategories.set(subcategory.slug, subcategory);
    for (const child of subcategory.children ?? []) {
      bundledSubcategories.set(child.slug, child);
    }
  }
}

const knownCategoryIcons = new Set<string>([
  ...CATEGORIES.flatMap((category) => [
    ...category.subcategories.map((subcategory) => subcategory.icon),
    ...category.subcategories.flatMap((subcategory) =>
      (subcategory.children ?? []).map((child) => child.icon),
    ),
  ]),
  "more",
  "all",
]);

function isCategoryIconName(value: string | null | undefined): value is CategoryIconName {
  return value !== null && value !== undefined && knownCategoryIcons.has(value);
}

function mapApiSubcategory(item: ApiSubcategory, index: number, parentSlug?: string): Subcategory {
  const bundled = bundledSubcategories.get(item.slug);

  return {
    id: String(item.id),
    slug: item.slug,
    name: item.name,
    description: item.description ?? undefined,
    icon: isCategoryIconName(item.icon) ? item.icon : bundled?.icon ?? "more",
    accent: bundled?.accent ?? CATEGORY_ACCENTS[index % CATEGORY_ACCENTS.length],
    sortOrder: item.sort_order,
    listingCount: item.listings_count,
    bannerSrc: bundled?.bannerSrc,
    landingPreview: bundled?.landingPreview,
    landingOrder: bundled?.landingOrder,
    parentSlug,
    ...(item.children?.length
      ? { children: item.children.map((child, childIndex) => mapApiSubcategory(child, childIndex, item.slug)) }
      : {}),
  };
}

function mapApiCategory(item: ApiCategory, index: number): Category {
  const subcategories = item.subcategories.map((subcategory, subcategoryIndex) =>
    mapApiSubcategory(subcategory, subcategoryIndex),
  );
  const icon = isCategoryIconName(item.icon) ? item.icon : subcategories[0]?.icon ?? "more";

  return {
    id: String(item.id),
    slug: item.slug,
    name: item.name,
    description: item.description ?? "",
    icon,
    accent: subcategories[0]?.accent ?? CATEGORY_ACCENTS[index % CATEGORY_ACCENTS.length],
    imageSrc: item.image ?? undefined,
    status: item.status === true || item.status === "active",
    sortOrder: item.sort_order,
    listingCount: item.listings_count,
    subcategories,
  };
}

/** Inactive admin subcategory slugs. Empty when the API is unavailable. */
const loadInactiveSubcategorySlugs = cache(async (): Promise<Set<string>> => {
  try {
    const slugs = await fetchInactiveSubcategorySlugs();
    return new Set(
      slugs
        .map((slug) => slug.trim().toLowerCase())
        .filter(Boolean),
    );
  } catch {
    return new Set();
  }
});

function isInactiveSubcategory(slug: string, inactive: Set<string>) {
  return inactive.has(slug.toLowerCase());
}

/** Drop inactive subcategories (and their nested children) from the public catalog. */
function applySubcategoryVisibility(categories: Category[], inactive: Set<string>): Category[] {
  if (inactive.size === 0) {
    return categories;
  }

  return categories
    .map((category) => ({
      ...category,
      subcategories: category.subcategories
        .filter((subcategory) => !isInactiveSubcategory(subcategory.slug, inactive))
        .map((subcategory) => ({
          ...subcategory,
          children: subcategory.children?.filter(
            (child) => !isInactiveSubcategory(child.slug, inactive),
          ),
        })),
    }))
    .filter((category) => category.subcategories.length > 0);
}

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
  try {
    const categories = (await fetchCategories()).map(mapApiCategory);
    return applySubcategoryVisibility(categories, await loadInactiveSubcategorySlugs());
  } catch (error) {
    console.error(
      "Unable to load categories from the API; using the bundled catalog.",
      error instanceof Error ? error.message : error,
    );
    return applySubcategoryVisibility(CATEGORIES, await loadInactiveSubcategorySlugs());
  }
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const categories = await getCategories();
  return categories.find((category) => category.slug === slug) ?? null;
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

function listingKey(listing: Pick<Listing, "categorySlug" | "subcategorySlug" | "slug">) {
  return `${listing.categorySlug}/${listing.subcategorySlug}/${listing.slug}`;
}

/**
 * Public listings: approved rows from Laravel API, merged with existing static
 * catalog data (API wins on slug conflicts). Falls back to static-only if API is down.
 */
async function loadAllListings(): Promise<Listing[]> {
  const inactive = await loadInactiveSubcategorySlugs();
  const isVisible = (listing: Listing) =>
    !isInactiveSubcategory(listing.subcategorySlug, inactive) &&
    (listing.subcategorySlug !== "gym" || listing.id.startsWith("api-")) &&
    (listing.subcategorySlug !== "temples" || listing.id.startsWith("api-"));
  const activeCategorySlugs = new Set((await getCategories()).map((category) => category.slug));

  try {
    const apiListings = await fetchApprovedListingsFromApi();
    const apiKeys = new Set(apiListings.map(listingKey));
    const staticRemainder = LISTINGS.filter(
      (listing) =>
        activeCategorySlugs.has(listing.categorySlug) &&
        !apiKeys.has(listingKey(listing)),
    );
    return [...apiListings, ...staticRemainder].filter(isVisible);
  } catch {
    return LISTINGS.filter(
      (listing) => activeCategorySlugs.has(listing.categorySlug) && isVisible(listing),
    );
  }
}

export async function getListings(filters: {
  categorySlug?: string;
  subcategorySlug?: string;
} = {}): Promise<Listing[]> {
  const all = await loadAllListings();

  return all.filter((listing) => {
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
  const all = await loadAllListings();

  return (
    all.find(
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
  const source = await loadAllListings();

  let items = source.filter((listing) => {
    if (query.categorySlug && listing.categorySlug !== query.categorySlug) {
      return false;
    }

    if (query.subcategorySlug && listing.subcategorySlug !== query.subcategorySlug) {
      return false;
    }

    if (search) {
      const category = CATEGORIES.find((item) => item.slug === listing.categorySlug);
      const subcategory = category?.subcategories.find(
        (item) => item.slug === listing.subcategorySlug,
      );
      const childSubcategory = category?.subcategories
        .flatMap((item) =>
          item.children?.map((child) => ({ child, parent: item })) ?? [],
        )
        .find(({ child }) => child.slug === listing.subcategorySlug);
      const haystack = [
        listing.name,
        listing.slug,
        listing.description,
        listing.address,
        listing.city,
        category?.name ?? "",
        subcategory?.name ?? "",
        childSubcategory?.child.name ?? "",
        childSubcategory?.parent.name ?? "",
        listing.categoryLabel ?? "",
        listing.providerName ?? "",
        listing.serviceType ?? "",
        listing.businessType ?? "",
        listing.locality ?? "",
        listing.connectionTypes?.join(" ") ?? "",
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
      const locationHaystack = [
        listing.address,
        listing.city,
        listing.district ?? "",
        listing.state ?? "",
        listing.locality ?? "",
        listing.pincode ?? "",
      ].join(" ");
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
      if (!listingDeityIds(listing).some((deity) => query.deities?.includes(deity))) {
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
      query.availability?.includes("home-service") &&
      !listing.tags?.includes("Home Service")
    ) {
      return false;
    }

    if (
      query.availability?.includes("on-site-service") &&
      !listing.tags?.includes("On-Site Service")
    ) {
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

  const sort = query.sort ?? "recent";
  items = [...items].sort((a, b) => {
    if (sort === "recommended") {
      return (
        Number(Boolean(b.verified)) - Number(Boolean(a.verified)) ||
        (b.rating ?? 0) - (a.rating ?? 0) ||
        (b.reviewCount ?? 0) - (a.reviewCount ?? 0)
      );
    }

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

    if (sort === "recent") {
      return (b.createdAt ?? "").localeCompare(a.createdAt ?? "");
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
  const inactive = await loadInactiveSubcategorySlugs();
  return POPULAR_SERVICES.filter(
    (service) => !isInactiveSubcategory(service.subcategorySlug, inactive),
  );
}

function listingMatchesAnyType(listing: Listing, types: string[]) {
  if (
    listingTypeIds(listing).some((typeId) => types.includes(typeId)) ||
    types.includes(listing.subcategorySlug)
  ) {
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
