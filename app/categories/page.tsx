import type { Metadata } from "next";
import { Suspense } from "react";
import CategoriesBrowse from "@/src/components/catalog/CategoriesBrowse";
import CategoryListingCard from "@/src/components/catalog/CategoryListingCard";
import Hero from "@/src/components/home/Hero";
import Container from "@/src/components/layout/Container";
import ListingPagination from "@/src/components/listings/ListingPagination";
import { LISTING_PAGE_SIZE } from "@/src/data/listing-filters";
import { getCategories, getListings, queryListings } from "@/src/lib/catalog";
import { parseListingSearchParams } from "@/src/lib/listing-query";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "All Categories | Iinfind",
  description:
    "Find exactly what you need. Browse all categories and discover businesses, services and places in Chandigarh.",
};

type CategoriesPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function firstString(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function CategoriesPage({ searchParams }: CategoriesPageProps) {
  const resolvedSearch = await searchParams;
  const query = parseListingSearchParams(resolvedSearch);
  const hasSearch = Boolean(query.q || query.location);
  const categories = await getCategories();
  const [listings, searchResults] = await Promise.all([
    hasSearch ? Promise.resolve([]) : getListings(),
    hasSearch
      ? queryListings({ ...query, pageSize: LISTING_PAGE_SIZE })
      : Promise.resolve(undefined),
  ]);

  const listingCounts = listings.reduce<Record<string, number>>((counts, listing) => {
    const key = `${listing.categorySlug}/${listing.subcategorySlug}`;
    counts[key] = (counts[key] ?? 0) + 1;
    return counts;
  }, {});

  const sidebar = categories.map((category) => ({
    slug: category.slug,
    name: category.name,
    description: category.description,
    icon: category.icon ?? category.subcategories[0]?.icon ?? "more",
    accent: category.accent ?? category.subcategories[0]?.accent ?? "#0baca1",
    count: category.subcategories.length,
  }));

  const items = categories.flatMap((category) =>
    category.subcategories.map((subcategory) => ({
      categorySlug: category.slug,
      categoryName: category.name,
      subcategorySlug: subcategory.slug,
      name: subcategory.name,
      icon: subcategory.icon,
      accent: subcategory.accent,
      listingCount: listingCounts[`${category.slug}/${subcategory.slug}`] ?? 0,
    })),
  );

  return (
    <div className="w-full bg-[#f8f9fa] pb-12">
      <div className="bg-white pb-2">
        <Hero
          title="All Categories"
          showSubtitle={false}
          showPopularTags={false}
          defaultQuery={firstString(resolvedSearch.q)}
          defaultLocation={firstString(resolvedSearch.location)}
        />
      </div>

      {searchResults ? (
        <Container className="pt-8 sm:pt-10">
          <section aria-labelledby="search-results-heading">
            <div className="mb-5">
              <h1
                id="search-results-heading"
                className="text-[22px] font-bold text-secondary sm:text-[24px]"
              >
                Search results ({searchResults.total})
              </h1>
              <p className="mt-1 text-sm text-secondary/65">
                {[
                  query.q ? `For “${query.q}”` : "",
                  query.location ? `in ${query.location}` : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              </p>
            </div>

            {searchResults.items.length ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {searchResults.items.map((listing) => (
                  <CategoryListingCard key={listing.id} listing={listing} />
                ))}
              </div>
            ) : (
              <p className="rounded-[16px] border border-dashed border-secondary/20 px-6 py-12 text-center text-secondary/70">
                No listings match your search. Try a different search term or location.
              </p>
            )}

            <ListingPagination
              page={searchResults.page}
              totalPages={searchResults.totalPages}
              pathname="/categories"
              query={query}
            />
          </section>
        </Container>
      ) : (
        <Container className="pt-8 sm:pt-10">
          <Suspense fallback={<div className="h-[28rem] rounded-[16px] bg-white" />}>
            <CategoriesBrowse categories={sidebar} items={items} />
          </Suspense>
        </Container>
      )}
    </div>
  );
}
