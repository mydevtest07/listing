"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SORT_OPTIONS } from "@/src/data/listing-filters";
import type { ListingSort } from "@/src/types/catalog";

type ListingSortBarProps = {
  total: number;
  noun: string;
  sort?: ListingSort;
  defaultSort?: ListingSort;
  options?: readonly { id: ListingSort; label: string }[];
};

export default function ListingSortBar({
  total,
  noun,
  sort = "recent",
  defaultSort = "recent",
  options = SORT_OPTIONS,
}: ListingSortBarProps) {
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
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-[18px] text-sm font-semibold text-secondary">
        {total} {noun} found
      </p>
      <label className="inline-flex items-center gap-2 text-sm text-secondary/55">
        <span>Sort By:</span>
        <span className="relative inline-flex">
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as ListingSort)}
            aria-label="Sort listings"
            className="h-10 appearance-none rounded-[10px] border border-secondary/15 bg-white py-2 pl-3 pr-9 font-medium text-secondary outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            {options.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
          <svg
            viewBox="0 0 24 24"
            className="pointer-events-none absolute right-2.5 top-1/2 size-3.5 -translate-y-1/2 text-secondary/55"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="m6 9 6 6 6-6"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </label>
    </div>
  );
}
