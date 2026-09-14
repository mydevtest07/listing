import Link from "next/link";
import CategoryGroupCard from "@/src/components/catalog/CategoryGroupCard";
import GrowBusinessBanner from "@/src/components/home/GrowBusinessBanner";
import Container from "@/src/components/layout/Container";
import { getCategories } from "@/src/lib/catalog";

export default async function ExploreCategories() {
  const categories = (await getCategories()).filter((category) =>
    category.subcategories.some((subcategory) => subcategory.landingPreview),
  );

  return (
    <section className="w-full py-10 sm:py-10" aria-labelledby="categories-heading">
      <Container>
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2
            id="categories-heading"
            className="text-2xl font-bold text-secondary sm:text-[28px]"
          >
            Explore By Categories
          </h2>
          <Link
            href="/categories"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary-hover"
          >
            View All
            <svg
              viewBox="0 0 24 24"
              className="size-4"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 12h14M13 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => (
            <CategoryGroupCard key={category.id} category={category} />
          ))}
        </div>

        <GrowBusinessBanner />
      </Container>
    </section>
  );
}
