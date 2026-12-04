import { LISTING_PAGE_SIZE } from "@/src/data/listing-filters";
import type { ListingQuery, ListingSort } from "@/src/types/catalog";

function firstString(value: string | string[] | undefined) {
  if (Array.isArray(value)) {
    return value[0];
  }

  return value;
}

function toArray(value: string | string[] | undefined) {
  if (!value) {
    return [];
  }

  const raw = Array.isArray(value) ? value : value.split(",");
  return raw.map((item) => item.trim()).filter(Boolean);
}

export function parseListingSearchParams(
  searchParams: Record<string, string | string[] | undefined>,
): Omit<ListingQuery, "categorySlug" | "subcategorySlug"> {
  const sortValue = firstString(searchParams.sort);
  const sort: ListingSort | undefined =
    sortValue === "az" ||
    sortValue === "recommended" ||
    sortValue === "popular" ||
    sortValue === "distance" ||
    sortValue === "rating" ||
    sortValue === "experienced" ||
    sortValue === "recent"
      ? sortValue
      : undefined;

  const pageValue = Number(firstString(searchParams.page));
  const distanceValue = Number(firstString(searchParams.distance));
  const ratingValue = Number(firstString(searchParams.rating));
  const minBudgetValue = Number(firstString(searchParams.minBudget));
  const maxBudgetValue = Number(firstString(searchParams.maxBudget));
  const q = firstString(searchParams.q)?.trim() || undefined;
  const location = firstString(searchParams.location)?.trim() || undefined;

  return {
    q,
    location,
    distanceKm: Number.isFinite(distanceValue) && distanceValue > 0 ? distanceValue : undefined,
    types: toArray(searchParams.type),
    deities: toArray(searchParams.deity),
    services: toArray(searchParams.service),
    availability: toArray(searchParams.availability),
    extras: toArray(searchParams.extra),
    minRating: Number.isFinite(ratingValue) && ratingValue > 0 ? ratingValue : undefined,
    minBudget: Number.isFinite(minBudgetValue) && minBudgetValue > 0 ? minBudgetValue : undefined,
    maxBudget: Number.isFinite(maxBudgetValue) && maxBudgetValue > 0 ? maxBudgetValue : undefined,
    sort,
    page: Number.isInteger(pageValue) && pageValue > 0 ? pageValue : 1,
  };
}

export function getPageSize() {
  return LISTING_PAGE_SIZE;
}

/** Every whitespace-separated token must appear somewhere in the haystack. */
export function matchesSearchTokens(haystack: string, query?: string) {
  const needle = query?.trim().toLowerCase();
  if (!needle) {
    return true;
  }

  const hay = haystack.toLowerCase();
  return needle.split(/\s+/).every((token) => token.length > 0 && hay.includes(token));
}
