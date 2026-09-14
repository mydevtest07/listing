"use client";

import { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { LayoutGrid } from "lucide-react";
import CategoryBrowseCard from "@/src/components/catalog/CategoryBrowseCard";
import CategoryIcon from "@/src/components/catalog/CategoryIcon";
import { getSubcategoryHref } from "@/src/lib/catalog";
import type { CategoryIconName } from "@/src/types/catalog";

export type CategorySidebarItem = {
  slug: string;
  name: string;
  description: string;
  icon: CategoryIconName;
  accent: string;
  count: number;
};

export type CategoryBrowseItem = {
  categorySlug: string;
  categoryName: string;
  subcategorySlug: string;
  name: string;
  icon: CategoryIconName;
  accent: string;
  listingCount: number;
};

type CategoriesBrowseProps = {
  categories: CategorySidebarItem[];
  items: CategoryBrowseItem[];
};

const SORT_OPTIONS = [
  { id: "popular", label: "Popular" },
  { id: "az", label: "A-Z" },
  { id: "za", label: "Z-A" },
] as const;

type CategorySort = (typeof SORT_OPTIONS)[number]["id"];

export default function CategoriesBrowse({
  categories,
  items,
}: CategoriesBrowseProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") ?? "";
  const query = searchParams.get("q")?.trim() ?? "";
  const sortValue = searchParams.get("sort");
  const sort: CategorySort =
    sortValue === "az" || sortValue === "za" || sortValue === "popular"
      ? sortValue
      : "popular";

  const selectedCategory = categories.find((category) => category.slug === activeCategory);

  const visibleItems = useMemo(() => {
    const needle = query.toLowerCase();

    const filtered = items.filter((item) => {
      if (activeCategory && item.categorySlug !== activeCategory) {
        return false;
      }

      if (!needle) {
        return true;
      }

      return (
        item.name.toLowerCase().includes(needle) ||
        item.categoryName.toLowerCase().includes(needle)
      );
    });

    return [...filtered].sort((a, b) => {
      if (sort === "az") {
        return a.name.localeCompare(b.name);
      }

      if (sort === "za") {
        return b.name.localeCompare(a.name);
      }

      return b.listingCount - a.listingCount || a.name.localeCompare(b.name);
    });
  }, [activeCategory, items, query, sort]);

  const updateParams = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });

    const nextQuery = params.toString();
    router.push(nextQuery ? `/categories?${nextQuery}` : "/categories", {
      scroll: false,
    });
  };

  const heading = selectedCategory?.name ?? (query ? `Results for “${query}”` : "All Categories");
  const description =
    selectedCategory?.description ??
    "Find exactly what you need. Browse all categories and discover businesses, services and places in Chandigarh.";

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
      <aside className="h-fit rounded-[16px] border border-secondary/10 bg-white p-3 shadow-[0_8px_24px_rgba(6,60,56,0.05)] lg:sticky lg:top-24">
        <nav aria-label="Category filters">
          <ul className="flex flex-col gap-1">
            <li>
              <SidebarButton
                label="All Categories"
                count={items.length}
                active={!activeCategory}
                onClick={() => updateParams({ category: null })}
              />
            </li>
            {categories.map((category) => (
              <li key={category.slug}>
                <SidebarButton
                  label={category.name}
                  count={category.count}
                  active={activeCategory === category.slug}
                  icon={category.icon}
                  accent={category.accent}
                  onClick={() => updateParams({ category: category.slug })}
                />
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <div>
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-[38rem]">
            <h2 className="text-[22px] font-bold text-secondary sm:text-[24px]">{heading}</h2>
            <p className="mt-1 text-sm leading-relaxed text-secondary/55">{description}</p>
          </div>
          <label className="inline-flex shrink-0 items-center gap-2 text-sm text-secondary/55">
            Sort by
            <select
              value={sort}
              onChange={(event) => {
                const value = event.target.value as CategorySort;
                updateParams({ sort: value === "popular" ? null : value });
              }}
              className="h-10 rounded-[10px] border border-secondary/15 bg-white px-3 font-medium text-secondary outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {visibleItems.length === 0 ? (
          <p className="rounded-[16px] border border-dashed border-secondary/20 bg-white px-6 py-12 text-center text-secondary/70">
            No categories match your search. Try a different keyword.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visibleItems.map((item) => (
              <CategoryBrowseCard
                key={`${item.categorySlug}-${item.subcategorySlug}`}
                href={getSubcategoryHref(item.categorySlug, item.subcategorySlug)}
                name={item.name}
                icon={item.icon}
                accent={item.accent}
                stats={`${item.listingCount}+ listings`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function SidebarButton({
  label,
  count,
  active,
  icon,
  accent,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  icon?: CategoryIconName;
  accent?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center gap-2.5 rounded-[10px] px-3 py-2.5 text-left text-sm transition-colors ${
        active
          ? "bg-primary/12 font-semibold text-primary"
          : "font-medium text-secondary hover:bg-secondary/5"
      }`}
    >
      <span
        className={`inline-flex size-8 shrink-0 items-center justify-center rounded-[8px] ${
          active ? "bg-white" : "bg-[#f4f6f6]"
        }`}
      >
        {icon && accent ? (
          <CategoryIcon name={icon} color={accent} className="size-4" />
        ) : (
          <LayoutGrid className="size-4 text-primary" strokeWidth={1.8} />
        )}
      </span>
      <span className="min-w-0 flex-1 truncate">{label}</span>
      <span
        className={`inline-flex min-w-6 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold ${
          active ? "bg-primary text-white" : "bg-secondary/8 text-secondary/60"
        }`}
      >
        {count}
      </span>
    </button>
  );
}
