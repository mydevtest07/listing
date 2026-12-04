"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { ListingFilterConfig } from "@/src/data/listing-filters";

export default function ListingActiveFilters({
  config,
}: {
  config: ListingFilterConfig;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const filterKeys = new Set([
    "q",
    "location",
    "distance",
    config.typeParam,
    config.secondaryParam,
    "service",
    "availability",
    "extra",
    "rating",
    "minBudget",
    "maxBudget",
  ]);
  const entries = [...searchParams.entries()]
    .filter(([key]) => filterKeys.has(key))
    .map(([key, value], index) => ({
      key,
      value,
      id: `${key}-${value}-${index}`,
      label: labelFor(key, value, config),
    }));

  if (entries.length === 0) return null;

  const navigate = (params: URLSearchParams) => {
    params.delete("page");
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const remove = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const values = params.getAll(key);
    params.delete(key);
    values.filter((item) => item !== value).forEach((item) => params.append(key, item));
    navigate(params);
  };

  const clearAll = () => {
    const params = new URLSearchParams();
    const sort = searchParams.get("sort");
    if (sort) params.set("sort", sort);
    navigate(params);
  };

  return (
    <div className="mb-5 flex flex-wrap items-center gap-2" aria-label="Active filters">
      {entries.map((entry) => (
        <button
          key={entry.id}
          type="button"
          onClick={() => remove(entry.key, entry.value)}
          className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/15"
          aria-label={`Remove ${entry.label} filter`}
        >
          {entry.label}
          <span aria-hidden="true">×</span>
        </button>
      ))}
      <button
        type="button"
        onClick={clearAll}
        className="px-1 text-xs font-semibold text-secondary/55 hover:text-primary"
      >
        Clear All Filters
      </button>
    </div>
  );
}

function labelFor(key: string, value: string, config: ListingFilterConfig) {
  if (key === "q") return `"${value}"`;
  if (key === "location") return value;
  if (key === "distance") return `Within ${value} km`;
  if (key === "rating") return `${value}+ Rating`;
  if (key === "minBudget") return `From ₹${value}`;
  if (key === "maxBudget") return `Up to ₹${value}`;

  if (key === config.typeParam) {
    return config.types.find((option) => option.id === value)?.label ?? value;
  }
  if (key === config.secondaryParam) {
    return config.secondaryOptions?.find((option) => option.id === value)?.label ?? value;
  }
  return (
    config.extraGroups
      ?.flatMap((group) => group.options)
      .find((option) => option.id === value)?.label ?? value
  );
}
