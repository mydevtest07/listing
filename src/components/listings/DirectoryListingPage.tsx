import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import Breadcrumbs from "@/src/components/catalog/Breadcrumbs";
import Container from "@/src/components/layout/Container";
import DirectoryListingCard from "@/src/components/listings/DirectoryListingCard";
import ListingActiveFilters from "@/src/components/listings/ListingActiveFilters";
import ListingFilters from "@/src/components/listings/ListingFilters";
import ListingHero from "@/src/components/listings/ListingHero";
import ListingPagination from "@/src/components/listings/ListingPagination";
import ListingSortBar from "@/src/components/listings/ListingSortBar";
import ResponsiveListingFilters from "@/src/components/listings/ResponsiveListingFilters";
import { INTERNET_TELECOM_SORT_OPTIONS } from "@/src/data/internet-telecom-listings";
import { getListingFilterConfig } from "@/src/data/listing-filters";
import { getProfession } from "@/src/data/professional-services";
import type { Category, Listing, ListingQuery, ListingQueryResult, Subcategory } from "@/src/types/catalog";

const DEFAULT_BANNER = "/assets/home/hero-chandigarh.jpg";

type DirectoryListingPageProps = {
  category: Category;
  subcategory: Subcategory;
  parentSubcategory?: Subcategory;
  listings: ListingQueryResult;
  allListings?: Listing[];
  query: ListingQuery;
  defaultQuery?: string;
  defaultLocation?: string;
};

export default function DirectoryListingPage({
  category,
  subcategory,
  parentSubcategory,
  listings,
  allListings,
  query,
  defaultQuery,
  defaultLocation,
}: DirectoryListingPageProps) {
  const searchAction = `/categories/${category.slug}/${subcategory.slug}`;
  const filterConfig = getListingFilterConfig(subcategory.slug, category.slug, allListings);
  const pageTitle =
    category.slug === "religious-places"
      ? `${subcategory.name} Places in Chandigarh`
      : `${subcategory.name} in Chandigarh`;
  // Single-child hubs (e.g. Fuel & Energy) should not loop back to the same listing.
  const skipParentNav = parentSubcategory?.slug === "fuel-energy";
  const backHref = parentSubcategory && !skipParentNav
    ? `/categories/${category.slug}/${parentSubcategory.slug}`
    : `/categories/${category.slug}`;
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    ...(subcategory.slug === "internet-telecom-services"
      ? []
      : [{ label: "Chandigarh", href: "/" }]),
    { label: category.name, href: `/categories/${category.slug}` },
    ...(parentSubcategory && !skipParentNav
      ? [{ label: parentSubcategory.name, href: `/categories/${category.slug}/${parentSubcategory.slug}` }]
      : []),
    { label: subcategory.name },
  ];

  return (
    <div className="w-full bg-white pb-12">
      <ListingHero
        bannerSrc={subcategory.bannerSrc ?? DEFAULT_BANNER}
        searchAction={searchAction}
        defaultQuery={defaultQuery}
        defaultLocation={defaultLocation}
        queryPlaceholder={
          subcategory.slug === "hospitals"
            ? "Search hospitals..."
            : subcategory.slug === "plumber"
              ? "Search plumbers..."
              : subcategory.slug === "electrician"
                ? "Search electricians..."
                : subcategory.slug === "ac-repair"
                  ? "Search AC repair..."
                  : subcategory.slug === "washing-machine-repair"
                    ? "Search washing machine repair..."
                    : subcategory.slug === "refrigerator-repair"
                      ? "Search refrigerator repair..."
                      : subcategory.slug === "ro-service"
                        ? "Search RO service..."
                        : subcategory.slug === "lpg-gas-services"
                          ? "Search LPG gas services..."
                          : subcategory.slug === "geyser-repair"
                            ? "Search geyser repair..."
                            : subcategory.slug === "home-cleaning"
                              ? "Search home cleaning..."
                              : subcategory.slug === "hire-cab"
                                ? "Search cab services..."
                                : subcategory.slug === "event-organizers"
                                  ? "Search event organizer, wedding planner..."
                                  : subcategory.slug === "real-estate"
                                    ? "Search agents, companies, property..."
                                  : subcategory.slug === "banks"
                                    ? "Search banks, branches, ATM..."
                                  : subcategory.slug === "education"
                                    ? "Search schools, colleges, courses..."
                                  : subcategory.slug === "gym"
                                    ? "Search gyms, fitness centres..."
                                    : subcategory.slug === "packer-mover"
                                      ? "Search packers & movers..."
                                      : subcategory.slug === "petrol-pumps"
                                        ? "Search petrol pumps, brand, area..."
                                      : subcategory.slug === "internet-telecom-services"
                                        ? "Search internet, telecom or service provider"
                                      : getProfession(subcategory.slug)
                                        ? `Search ${getProfession(subcategory.slug)?.name.toLowerCase()}...`
                                      : undefined
        }
      />

      <Container className="pt-6">
        <div className="mb-3 flex flex-wrap items-center gap-3 rounded-[10px] bg-[#f8f9fa] px-4 py-3 text-sm">
          <Link
            href={backHref}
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
            items={breadcrumbItems}
          />
        </div>

        <h1 className="text-[28px] font-bold leading-tight text-secondary">
          {pageTitle}
        </h1>
        {subcategory.slug === "internet-telecom-services" ? (
          <>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-secondary/65 sm:text-[15px]">
              Find internet providers, broadband and fiber services, mobile network services,
              SIM services, Wi-Fi installation, DTH providers and networking services in
              Chandigarh.
            </p>
            <p className="mt-3 text-sm font-semibold text-primary">120+ Services Found</p>
          </>
        ) : null}

        <div className="mt-6 grid gap-6 lg:grid-cols-[340px_minmax(0,1fr)]">
          <Suspense fallback={<div className="h-[32rem] rounded-[16px] border border-secondary/10 bg-white shadow-[0_8px_24px_rgba(6,60,56,0.08)]" />}>
            {subcategory.slug === "internet-telecom-services" ? (
              <ResponsiveListingFilters config={filterConfig} />
            ) : (
              <ListingFilters config={filterConfig} />
            )}
          </Suspense>

          <div className="flex min-h-full flex-col rounded-[16px] border border-secondary/10 bg-white p-4 shadow-[0_8px_24px_rgba(6,60,56,0.08)] sm:p-5">
            <Suspense>
              <ListingSortBar
                total={listings.total}
                noun={subcategory.name}
                sort={
                  query.sort ??
                  (subcategory.slug === "internet-telecom-services" ? "recommended" : "recent")
                }
                defaultSort={
                  subcategory.slug === "internet-telecom-services" ? "recommended" : "recent"
                }
                options={
                  subcategory.slug === "internet-telecom-services"
                    ? INTERNET_TELECOM_SORT_OPTIONS
                    : undefined
                }
              />
            </Suspense>
            {subcategory.slug === "internet-telecom-services" ? (
              <Suspense>
                <ListingActiveFilters config={filterConfig} />
              </Suspense>
            ) : null}

            {listings.items.length === 0 ? (
              subcategory.slug === "internet-telecom-services" ? (
                <div className="rounded-[16px] border border-dashed border-secondary/20 px-6 py-12 text-center">
                  <h2 className="text-xl font-bold text-secondary">No services found</h2>
                  <p className="mt-2 text-sm text-secondary/65">
                    Try changing your search or filters to find more Internet & Telecom services.
                  </p>
                  <Link
                    href={searchAction}
                    className="mt-5 inline-flex h-10 items-center justify-center rounded-[9px] bg-primary px-4 text-sm font-semibold text-white hover:bg-primary-hover"
                  >
                    Clear All Filters
                  </Link>
                </div>
              ) : (
                <p className="rounded-[16px] border border-dashed border-secondary/20 px-6 py-12 text-center text-secondary/70">
                  {subcategory.slug === "petrol-pumps"
                    ? "No petrol pumps match these filters. Try clearing some filters."
                    : "No listings match these filters. Try clearing some filters."}
                </p>
              )
            ) : (
              <div className="mb-6 flex flex-col gap-4">
                {listings.items.map((listing) => (
                  <DirectoryListingCard key={listing.id} listing={listing} />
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
