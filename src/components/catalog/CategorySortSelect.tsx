"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SORT_OPTIONS } from "@/src/data/listing-filters";
import type { ListingSort } from "@/src/types/catalog";

type CategorySortSelectProps = {
  sort?: ListingSort;
  defaultSort?: ListingSort;
};

export default function CategorySortSelect({
  sort = "popular",
  defaultSort = "popular",
}: CategorySortSelectProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const setSort = (value: ListingSort) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === defaultSort) {
      params.delete("sort");
    } else {
      params.set("sort", value);
    }
    params.delete("page");
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  return (
    <label className="inline-flex items-center gap-2 text-sm text-secondary/55">
      <span>Sort By</span>
      <select
        value={sort}
        onChange={(event) => setSort(event.target.value as ListingSort)}
        className="h-10 rounded-[10px] border border-secondary/15 bg-white px-3 font-medium text-secondary outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.id} value={option.id}>
            {option.id === "popular" ? "Most Relevant" : option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
