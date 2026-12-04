import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryDirectory from "@/src/components/catalog/CategoryDirectory";
import { CATEGORY_DIRECTORY_PAGE_SIZE } from "@/src/data/listing-filters";
import {
  getCategories,
  getCategoryBySlug,
  getListings,
  queryListings,
} from "@/src/lib/catalog";
import { parseListingSearchParams } from "@/src/lib/listing-query";

export const dynamic = "force-dynamic";

type CategoryPageProps = {
  params: Promise<{
    categorySlug: string;
  }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function firstString(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export async function generateStaticParams() {
  const categories = await getCategories();

  return categories.map((category) => ({
    categorySlug: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { categorySlug } = await params;
  const category = await getCategoryBySlug(categorySlug);

  if (!category) {
    return { title: "Category | Iinfind" };
  }

  return {
    title: `${category.name} | Iinfind`,
    description: category.description,
  };
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { categorySlug } = await params;
  const category = await getCategoryBySlug(categorySlug);

  if (!category) {
    notFound();
  }

  const resolvedSearch = await searchParams;
  const defaultQuery = firstString(resolvedSearch.q);
  const defaultLocation = firstString(resolvedSearch.location);
  const query = parseListingSearchParams(resolvedSearch);
  const listings = await queryListings({
    ...query,
    categorySlug: category.slug,
    sort: query.sort ?? "popular",
    pageSize: CATEGORY_DIRECTORY_PAGE_SIZE,
  });
  const allListings = await getListings({ categorySlug: category.slug });

  return (
    <CategoryDirectory
      category={category}
      listings={listings}
      allListings={allListings}
      query={{
        ...query,
        categorySlug: category.slug,
        sort: query.sort ?? "popular",
        pageSize: CATEGORY_DIRECTORY_PAGE_SIZE,
      }}
      defaultQuery={defaultQuery}
      defaultLocation={defaultLocation}
    />
  );
}
