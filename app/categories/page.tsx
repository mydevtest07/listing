import type { Metadata } from "next";
import { Suspense } from "react";
import CategoriesBrowse from "@/src/components/catalog/CategoriesBrowse";
import Hero from "@/src/components/home/Hero";
import Container from "@/src/components/layout/Container";
import { getCategories, getListings } from "@/src/lib/catalog";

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
  const [categories, listings] = await Promise.all([getCategories(), getListings()]);

  const listingCounts = listings.reduce<Record<string, number>>((counts, listing) => {
    const key = `${listing.categorySlug}/${listing.subcategorySlug}`;
    counts[key] = (counts[key] ?? 0) + 1;
    return counts;
  }, {});

  const sidebar = categories.map((category) => ({
    slug: category.slug,
    name: category.name,
    description: category.description,
    icon: category.subcategories[0]?.icon ?? "more",
    accent: category.subcategories[0]?.accent ?? "#0baca1",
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

      <Container className="pt-8 sm:pt-10">
        <Suspense fallback={<div className="h-[28rem] rounded-[16px] bg-white" />}>
          <CategoriesBrowse categories={sidebar} items={items} />
        </Suspense>
      </Container>
    </div>
  );
}
