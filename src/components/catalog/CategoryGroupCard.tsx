import Link from "next/link";
import SubcategoryTile from "@/src/components/catalog/SubcategoryTile";
import {
  getCategoryHref,
  getSubcategoryHref,
} from "@/src/lib/catalog";
import type { Category } from "@/src/types/catalog";

type CategoryGroupCardProps = {
  category: Category;
};

const PREVIEW_COUNT = 7;

function getLandingPreview(category: Category) {
  const landingItems = category.subcategories
    .filter((subcategory) => subcategory.landingPreview)
    .sort((a, b) => (a.landingOrder ?? 99) - (b.landingOrder ?? 99));

  return landingItems.length > 0 ? landingItems : category.subcategories;
}

export default function CategoryGroupCard({ category }: CategoryGroupCardProps) {
  const preview = getLandingPreview(category).slice(0, PREVIEW_COUNT);
  const hasMore =
    category.subcategories.length > preview.length ||
    category.slug === "religious-places" ||
    category.slug === "local-services";
  const categoryHref = getCategoryHref(category.slug);

  return (
    <article className="rounded-[20px] border border-secondary/10 bg-white p-5 shadow-[0_8px_24px_rgba(6,60,56,0.05)] sm:p-6">
      <h3 className="mb-5 text-lg font-semibold text-secondary">
        <Link
          href={categoryHref}
          className="transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        >
          {category.name}
        </Link>
      </h3>

      <div className="grid grid-cols-4 gap-x-2 gap-y-5">
        {preview.map((subcategory) => (
          <SubcategoryTile
            key={subcategory.id}
            href={getSubcategoryHref(category.slug, subcategory.slug)}
            name={subcategory.name}
            icon={subcategory.icon}
            accent={subcategory.accent}
          />
        ))}
        {hasMore ? (
          <SubcategoryTile
            href={categoryHref}
            name="More"
            icon="more"
            accent="#063c38"
          />
        ) : null}
      </div>
    </article>
  );
}
