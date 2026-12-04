import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/src/components/catalog/Breadcrumbs";
import CategoryListingCard from "@/src/components/catalog/CategoryListingCard";
import CategorySortSelect from "@/src/components/catalog/CategorySortSelect";
import CategorySubnav from "@/src/components/catalog/CategorySubnav";
import Container from "@/src/components/layout/Container";
import ListingFilters from "@/src/components/listings/ListingFilters";
import ListingHero from "@/src/components/listings/ListingHero";
import ListingPagination from "@/src/components/listings/ListingPagination";
import { getCategoryDirectoryFilterConfig } from "@/src/data/listing-filters";
import type { Category, Listing, ListingQuery, ListingQueryResult } from "@/src/types/catalog";

const DEFAULT_BANNER = "/assets/home/hero-chandigarh.jpg";

const SEARCH_PLACEHOLDERS: Record<string, string> = {
  "religious-places": "Search for temple, gurudwara, church...",
  "public-essential-services": "Search hospitals, banks, petrol pumps, cab services...",
  "local-services": "Search plumber, electrician, gym...",
};

type CategoryDirectoryProps = {
  category: Category;
  listings: ListingQueryResult;
  allListings: Listing[];
  query: ListingQuery;
  defaultQuery?: string;
  defaultLocation?: string;
};

export default function CategoryDirectory({
  category,
  listings,
  allListings,
  query,
  defaultQuery,
  defaultLocation,
}: CategoryDirectoryProps) {
  const searchAction = `/categories/${category.slug}`;
  const filterConfig = getCategoryDirectoryFilterConfig(category, allListings);
  const bannerSrc =
    category.imageSrc ??
    category.subcategories.find((item) => item.bannerSrc)?.bannerSrc ??
    DEFAULT_BANNER;

  return (
    <div className="w-full bg-white pb-12">
      <ListingHero
        bannerSrc={bannerSrc}
        searchAction={searchAction}
        defaultQuery={defaultQuery}
        defaultLocation={defaultLocation}
        queryPlaceholder={
          SEARCH_PLACEHOLDERS[category.slug] ?? `Search ${category.name.toLowerCase()}...`
        }
      />

      <Container className="pt-6">
        <div className="mb-3 flex flex-wrap items-center gap-3 rounded-[10px] bg-[#f8f9fa] px-4 py-3 text-sm">
          <Link
            href="/categories"
            className="inline-flex items-center gap-1.5 font-medium text-primary transition-colors hover:text-primary-hover"
          >
            <Image
              src="/assets/global/svg/back-arrow.svg"
              alt=""
              width={12}
              height={13}
              unoptimized
              aria-hidden="true"
            />
            Back
          </Link>
          <span className="h-4 w-px bg-secondary/15" aria-hidden="true" />
          <Breadcrumbs
            className="mb-0"
            separator=">"
            items={[
              { label: "Home", href: "/" },
              { label: "Chandigarh", href: "/" },
              { label: category.name },
            ]}
          />
        </div>

        <CategorySubnav category={category} />

        <div className="grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)] xl:grid-cols-[320px_minmax(0,1fr)]">
          <Suspense
            fallback={
              <div className="h-[32rem] rounded-[16px] border border-secondary/10 bg-white shadow-[0_8px_24px_rgba(6,60,56,0.08)]" />
            }
          >
            <ListingFilters config={filterConfig} />
          </Suspense>

          <div className="min-w-0">
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h1 className="text-[22px] font-bold text-secondary sm:text-[24px]">
                  All {category.name} ({listings.total})
                </h1>
              </div>
              <Suspense>
                <CategorySortSelect sort={query.sort ?? "popular"} defaultSort="popular" />
              </Suspense>
            </div>

            {listings.items.length === 0 ? (
              <p className="rounded-[16px] border border-dashed border-secondary/20 px-6 py-12 text-center text-secondary/70">
                No listings match these filters. Try clearing some filters.
              </p>
            ) : (
              <div className="mb-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {listings.items.map((listing) => (
                  <CategoryListingCard key={listing.id} listing={listing} />
                ))}
              </div>
            )}

            <ListingPagination
              page={listings.page}
              totalPages={listings.totalPages}
              pathname={searchAction}
              query={query}
            />
          </div>
        </div>
      </Container>
    </div>
  );
}
