import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import Breadcrumbs from "@/src/components/catalog/Breadcrumbs";
import HomeApplianceServicesSection from "@/src/components/catalog/HomeApplianceServicesSection";
import ProfessionalServicesSection from "@/src/components/catalog/ProfessionalServicesSection";
import Container from "@/src/components/layout/Container";
import DirectoryListingPage from "@/src/components/listings/DirectoryListingPage";
import ListingHero from "@/src/components/listings/ListingHero";
import {
  getCategories,
  getLeafSubcategories,
  getListings,
  getSubcategory,
  queryListings,
} from "@/src/lib/catalog";
import { parseListingSearchParams } from "@/src/lib/listing-query";

export const dynamic = "force-dynamic";

const DEFAULT_BANNER = "/assets/home/hero-chandigarh.jpg";

type SubcategoryPageProps = {
  params: Promise<{
    categorySlug: string;
    subcategorySlug: string;
  }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateStaticParams() {
  const categories = await getCategories();

  return categories.flatMap((category) => {
    const topLevel = category.subcategories.map((subcategory) => ({
      categorySlug: category.slug,
      subcategorySlug: subcategory.slug,
    }));
    const nested = getLeafSubcategories(category)
      .filter((item) => item.parentSlug)
      .map((subcategory) => ({
        categorySlug: category.slug,
        subcategorySlug: subcategory.slug,
      }));
    return [...topLevel, ...nested];
  });
}

export async function generateMetadata({
  params,
}: SubcategoryPageProps): Promise<Metadata> {
  const { categorySlug, subcategorySlug } = await params;
  const result = await getSubcategory(categorySlug, subcategorySlug);

  if (!result) {
    return { title: "Listings | Iinfind" };
  }

  return {
    title: `${result.subcategory.name} in Chandigarh | Iinfind`,
    description: `Find ${result.subcategory.name.toLowerCase()} listings in Chandigarh.`,
  };
}

export default async function SubcategoryPage({
  params,
  searchParams,
}: SubcategoryPageProps) {
  const { categorySlug, subcategorySlug } = await params;
  const result = await getSubcategory(categorySlug, subcategorySlug);

  if (!result) {
    notFound();
  }

  const { category, subcategory, parent } = result;

  // Fuel & Energy has a single listing leaf — open Petrol Pumps directly.
  if (subcategory.slug === "fuel-energy") {
    redirect(`/categories/${category.slug}/petrol-pumps`);
  }

  // Group hub (e.g. nested service group under a category)
  if (subcategory.children?.length) {
    const bannerSrc = subcategory.bannerSrc ?? DEFAULT_BANNER;
    const isProfessionals = subcategory.slug === "professional-services";
    return (
      <div className="w-full bg-white pb-12">
        <ListingHero
          bannerSrc={bannerSrc}
          searchAction={`/categories/${category.slug}/${subcategory.slug}`}
        />
        <Container className="pt-6">
          <div className="mb-3 flex flex-wrap items-center gap-3 rounded-[10px] bg-[#f8f9fa] px-4 py-3 text-sm">
            <Link
              href={`/categories/${category.slug}`}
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
                { label: category.name, href: `/categories/${category.slug}` },
                { label: subcategory.name },
              ]}
            />
          </div>

          {isProfessionals ? (
            <ProfessionalServicesSection
              categorySlug={category.slug}
              services={subcategory.children}
              viewAllHref={`/categories/${category.slug}`}
            />
          ) : (
            <HomeApplianceServicesSection
              categorySlug={category.slug}
              services={subcategory.children}
              viewAllHref={`/categories/${category.slug}`}
            />
          )}
        </Container>
      </div>
    );
  }

  const resolvedSearch = await searchParams;
  const parsedQuery = parseListingSearchParams(resolvedSearch);
  const query =
    subcategory.slug === "internet-telecom-services" && !parsedQuery.sort
      ? { ...parsedQuery, sort: "recommended" as const }
      : parsedQuery;
  const listings = await queryListings({
    ...query,
    categorySlug: category.slug,
    subcategorySlug: subcategory.slug,
  });
  const allListings = await getListings({
    categorySlug: category.slug,
    subcategorySlug: subcategory.slug,
  });
  const defaultQuery = Array.isArray(resolvedSearch.q)
    ? resolvedSearch.q[0]
    : resolvedSearch.q;
  const defaultLocation = Array.isArray(resolvedSearch.location)
    ? resolvedSearch.location[0]
    : resolvedSearch.location;

  return (
    <DirectoryListingPage
      category={category}
      subcategory={subcategory}
      parentSubcategory={parent}
      listings={listings}
      allListings={allListings}
      query={query}
      defaultQuery={defaultQuery}
      defaultLocation={defaultLocation}
    />
  );
}
