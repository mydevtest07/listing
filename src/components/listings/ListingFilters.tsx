"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import StarRating from "@/src/components/listings/StarRating";
import {
  DISTANCE_OPTIONS,
  RATING_OPTIONS,
  type ListingFilterConfig,
} from "@/src/data/listing-filters";

const TYPE_PREVIEW = 4;
const SECONDARY_PREVIEW = 5;
const LOCALITY_DEBOUNCE_MS = 350;

export default function ListingFilters({ config }: { config: ListingFilterConfig }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [showAllTypes, setShowAllTypes] = useState(false);
  const [showAllSecondary, setShowAllSecondary] = useState(false);
  const [typeQuery, setTypeQuery] = useState("");
  const [open, setOpen] = useState<Record<string, boolean>>({
    location: true,
    type: true,
    secondary: true,
    rating: true,
  });
  const [showAllExtra, setShowAllExtra] = useState<Record<string, boolean>>({});

  const typeParam = config.typeParam;
  const secondaryParam = config.secondaryParam;
  const selectedDistance = searchParams.get("distance");
  const selectedTypes = searchParams.getAll(typeParam);
  const selectedSecondary = searchParams.getAll(secondaryParam);
  const selectedRating = searchParams.get("rating");
  const locality = searchParams.get("location") ?? "";
  const minBudget = searchParams.get("minBudget") ?? "";
  const maxBudget = searchParams.get("maxBudget") ?? "";
  const typeOptions = config.types;
  const secondaryOptions = config.secondaryOptions ?? [];
  const [localityDraft, setLocalityDraft] = useState(locality);

  const updateParams = (mutate: (params: URLSearchParams) => void) => {
    const params = new URLSearchParams(searchParams.toString());
    mutate(params);
    params.delete("page");
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const clearAll = () => {
    router.push(pathname, { scroll: false });
  };

  useEffect(() => {
    setLocalityDraft(locality);
  }, [locality]);

  useEffect(() => {
    const next = localityDraft.trim();
    const current = locality.trim();
    if (next === current) {
      return;
    }

    const timer = window.setTimeout(() => {
      updateParams((params) => {
        if (next) params.set("location", next);
        else params.delete("location");
      });
    }, LOCALITY_DEBOUNCE_MS);

    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [localityDraft]);

  const filteredTypes = useMemo(() => {
    const needle = typeQuery.trim().toLowerCase();
    if (!needle) {
      return typeOptions;
    }

    return typeOptions.filter((option) => option.label.toLowerCase().includes(needle));
  }, [typeOptions, typeQuery]);

  const typePreviewLimit =
    config.typePreview ?? (typeOptions.length <= 9 ? typeOptions.length : TYPE_PREVIEW);

  const visibleTypes = useMemo(
    () => (showAllTypes ? filteredTypes : filteredTypes.slice(0, typePreviewLimit)),
    [filteredTypes, showAllTypes, typePreviewLimit],
  );
  const secondaryPreviewLimit = config.secondaryPreview ?? SECONDARY_PREVIEW;
  const visibleSecondary = useMemo(
    () =>
      showAllSecondary ? secondaryOptions : secondaryOptions.slice(0, secondaryPreviewLimit),
    [showAllSecondary, secondaryOptions, secondaryPreviewLimit],
  );

  const typeSection =
    typeOptions.length > 0 ? (
      <FilterSection
        title={config.typeTitle}
        open={open.type !== false}
        onToggle={() => setOpen((state) => ({ ...state, type: !state.type }))}
        extra={
          filteredTypes.length > typePreviewLimit ? (
            <button
              type="button"
              onClick={() => setShowAllTypes((value) => !value)}
              className="text-sm font-medium text-primary"
            >
              {showAllTypes ? "View less" : "View All"}
            </button>
          ) : null
        }
      >
        {config.typeSearchPlaceholder ? (
          <label className="mb-4 flex h-11 items-center gap-2 rounded-lg border border-secondary/15 px-3">
            <SearchIcon />
            <input
              value={typeQuery}
              onChange={(event) => {
                setTypeQuery(event.target.value);
                setShowAllTypes(true);
              }}
              placeholder={config.typeSearchPlaceholder}
              className="w-full bg-transparent text-sm outline-none placeholder:text-secondary/40"
            />
          </label>
        ) : null}
        <div className="flex flex-col gap-3">
          {config.allTypeLabel ? (
            <label className="flex cursor-pointer items-center gap-3 text-sm text-secondary">
              <input
                type="checkbox"
                checked={selectedTypes.length === 0}
                onChange={() =>
                  updateParams((params) => {
                    params.delete(typeParam);
                  })
                }
                className="peer sr-only"
              />
              <CheckboxMark checked={selectedTypes.length === 0} />
              <span className="min-w-0 flex-1">{config.allTypeLabel}</span>
            </label>
          ) : null}
          {visibleTypes.map((option) => {
            const checked = selectedTypes.includes(option.id);
            return (
              <label key={option.id} className="flex cursor-pointer items-center gap-3 text-sm text-secondary">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() =>
                    updateParams((params) => {
                      toggleMulti(params, typeParam, option.id);
                    })
                  }
                  className="peer sr-only"
                />
                <CheckboxMark checked={checked} />
                <span className="min-w-0 flex-1">{option.label}</span>
                {option.count != null ? (
                  <span className="text-xs text-secondary/45">({option.count})</span>
                ) : null}
              </label>
            );
          })}
        </div>
      </FilterSection>
    ) : null;

  const extraGroups = config.extraGroups ?? [];
  const beforeRatingGroups = extraGroups.filter((group) => group.placement !== "afterRating");
  const afterRatingGroups = extraGroups.filter((group) => group.placement === "afterRating");

  const renderExtraGroups = (placement: "beforeRating" | "afterRating") => {
    const groups = placement === "afterRating" ? afterRatingGroups : beforeRatingGroups;

    return groups.map((group, index) => {
      const groupKey = `${placement}:${group.param}:${group.title}:${index}`;
      const selected = searchParams.getAll(group.param);
      const preview = group.preview ?? 5;
      const expanded = showAllExtra[groupKey];
      const visible = expanded ? group.options : group.options.slice(0, preview);
      const isLast = placement === "afterRating" && index === groups.length - 1;

      return (
        <FilterSection
          key={groupKey}
          title={group.title}
          open={open[groupKey] !== false}
          onToggle={() => setOpen((state) => ({ ...state, [groupKey]: state[groupKey] === false }))}
          last={isLast}
          extra={
            group.options.length > preview ? (
              <button
                type="button"
                onClick={() =>
                  setShowAllExtra((state) => ({ ...state, [groupKey]: !state[groupKey] }))
                }
                className="text-sm font-medium text-primary"
              >
                {expanded ? "View less" : group.title === "Services" ? "More Services" : "View All"}
              </button>
            ) : null
          }
        >
          <div className="flex flex-col gap-3">
            {visible.map((option) => {
              const checked = selected.includes(option.id);
              return (
                <label key={option.id} className="flex cursor-pointer items-center gap-3 text-sm text-secondary">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      updateParams((params) => {
                        toggleMulti(params, group.param, option.id);
                      })
                    }
                    className="peer sr-only"
                  />
                  <CheckboxMark checked={checked} />
                  <span className="min-w-0 flex-1">{option.label}</span>
                  {option.count != null ? (
                    <span className="text-xs text-secondary/45">({option.count})</span>
                  ) : null}
                </label>
              );
            })}
          </div>
        </FilterSection>
      );
    });
  };

  return (
    <aside className="h-fit w-full rounded-[16px] border border-secondary/10 bg-white p-5 shadow-[0_8px_24px_rgba(6,60,56,0.08)]">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-secondary">Filters</h2>
        <button
          type="button"
          onClick={clearAll}
          className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-hover"
        >
          Clear All
          <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden="true">
            <path
              d="M4 4v6h6M20 20v-6h-6"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M20.49 9A9 9 0 0 0 5.64 5.64L4 10M3.51 15a9 9 0 0 0 14.85 3.36L20 14"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {config.typeFirst ? typeSection : null}

      {config.showLocation ? (
        <FilterSection
          title="Location"
          open={open.location !== false}
          onToggle={() => setOpen((state) => ({ ...state, location: !state.location }))}
        >
          <label className="mb-4 flex h-11 items-center gap-2 rounded-lg border border-secondary/15 px-3">
            <SearchIcon />
            <input
              value={localityDraft}
              placeholder={config.locationSearchPlaceholder ?? "Area / Name / Locality"}
              className="w-full bg-transparent text-sm outline-none placeholder:text-secondary/40"
              onChange={(event) => setLocalityDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  const value = event.currentTarget.value.trim();
                  updateParams((params) => {
                    if (value) params.set("location", value);
                    else params.delete("location");
                  });
                }
              }}
            />
          </label>
          <div className="flex flex-col gap-3">
            {DISTANCE_OPTIONS.map((km) => {
              const checked = selectedDistance === String(km);
              const count = config.distanceCounts?.[km];
              return (
                <label key={km} className="flex cursor-pointer items-center gap-3 text-sm text-secondary">
                  <input
                    type="radio"
                    name="distance"
                    checked={checked}
                    onChange={() =>
                      updateParams((params) => {
                        params.set("distance", String(km));
                      })
                    }
                    onClick={() => {
                      if (checked) {
                        updateParams((params) => {
                          params.delete("distance");
                        });
                      }
                    }}
                    className="peer sr-only"
                  />
                  <RadioMark checked={checked} />
                  <span className="min-w-0 flex-1">Within {km} km</span>
                  {count != null ? <span className="text-xs text-secondary/45">({count})</span> : null}
                </label>
              );
            })}
          </div>
        </FilterSection>
      ) : null}

      {config.typeFirst ? null : typeSection}

      {secondaryOptions.length > 0 ? (
        <FilterSection
          title={config.secondaryTitle ?? "More"}
          open={open.secondary !== false}
          onToggle={() => setOpen((state) => ({ ...state, secondary: !state.secondary }))}
          extra={
            secondaryOptions.length > secondaryPreviewLimit ? (
              <button
                type="button"
                onClick={() => setShowAllSecondary((value) => !value)}
                className="text-sm font-medium text-primary"
              >
                {showAllSecondary ? "View less" : "View All"}
              </button>
            ) : null
          }
        >
          <div className="flex flex-col gap-3">
            {visibleSecondary.map((option) => {
              const checked = selectedSecondary.includes(option.id);
              return (
                <label key={option.id} className="flex cursor-pointer items-center gap-3 text-sm text-secondary">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      updateParams((params) => {
                        toggleMulti(params, secondaryParam, option.id);
                      })
                    }
                    className="peer sr-only"
                  />
                  <CheckboxMark checked={checked} />
                  {option.label}
                </label>
              );
            })}
          </div>
        </FilterSection>
      ) : null}

      {renderExtraGroups("beforeRating")}

      {config.showBudget ? (
        <FilterSection
          title="Price / Budget"
          open={open.budget !== false}
          onToggle={() => setOpen((state) => ({ ...state, budget: !state.budget }))}
        >
          <div className="grid grid-cols-2 gap-3">
            <label className="flex h-11 items-center gap-1.5 rounded-lg border border-secondary/15 px-3">
              <span className="text-sm text-secondary/45">₹</span>
              <input
                key={`min-${minBudget}`}
                type="number"
                min={0}
                inputMode="numeric"
                defaultValue={minBudget}
                placeholder="Min Budget"
                className="w-full bg-transparent text-sm outline-none placeholder:text-secondary/40"
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    const value = event.currentTarget.value.trim();
                    updateParams((params) => {
                      if (value) params.set("minBudget", value);
                      else params.delete("minBudget");
                    });
                  }
                }}
                onBlur={(event) => {
                  const value = event.currentTarget.value.trim();
                  updateParams((params) => {
                    if (value) params.set("minBudget", value);
                    else params.delete("minBudget");
                  });
                }}
              />
            </label>
            <label className="flex h-11 items-center gap-1.5 rounded-lg border border-secondary/15 px-3">
              <span className="text-sm text-secondary/45">₹</span>
              <input
                key={`max-${maxBudget}`}
                type="number"
                min={0}
                inputMode="numeric"
                defaultValue={maxBudget}
                placeholder="Max Budget"
                className="w-full bg-transparent text-sm outline-none placeholder:text-secondary/40"
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    const value = event.currentTarget.value.trim();
                    updateParams((params) => {
                      if (value) params.set("maxBudget", value);
                      else params.delete("maxBudget");
                    });
                  }
                }}
                onBlur={(event) => {
                  const value = event.currentTarget.value.trim();
                  updateParams((params) => {
                    if (value) params.set("maxBudget", value);
                    else params.delete("maxBudget");
                  });
                }}
              />
            </label>
          </div>
        </FilterSection>
      ) : null}

      {config.showRating ? (
        <FilterSection
          title="Rating"
          open={open.rating !== false}
          onToggle={() => setOpen((state) => ({ ...state, rating: !state.rating }))}
          last={!afterRatingGroups.length}
        >
          <div className="flex flex-col gap-3">
            {RATING_OPTIONS.map((option) => {
              const checked = selectedRating === option.id;
              return (
                <label key={option.id} className="flex cursor-pointer items-center gap-3 text-sm text-secondary">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      updateParams((params) => {
                        if (selectedRating === option.id) {
                          params.delete("rating");
                        } else {
                          params.set("rating", option.id);
                        }
                      })
                    }
                    className="peer sr-only"
                  />
                  <CheckboxMark checked={checked} />
                  <StarRating value={option.stars} />
                  {option.label}
                </label>
              );
            })}
          </div>
        </FilterSection>
      ) : null}

      {renderExtraGroups("afterRating")}
    </aside>
  );
}

function toggleMulti(params: URLSearchParams, key: string, value: string) {
  const current = params.getAll(key);
  params.delete(key);
  const next = current.includes(value)
    ? current.filter((item) => item !== value)
    : [...current, value];
  next.forEach((item) => params.append(key, item));
}

function FilterSection({
  title,
  open,
  onToggle,
  extra,
  last,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  extra?: ReactNode;
  last?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={last ? "pt-4" : "border-b border-secondary/10 py-4"}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-[15px] font-semibold text-secondary">{title}</p>
        <div className="flex items-center gap-3">
          {extra}
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={open}
            aria-label={`${open ? "Collapse" : "Expand"} ${title}`}
            className="text-secondary/50"
          >
            <Chevron up={open} />
          </button>
        </div>
      </div>
      {open ? children : null}
    </div>
  );
}

function Chevron({ up }: { up: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`size-4 text-secondary/50 transition-transform ${up ? "rotate-180" : ""}`}
      fill="none"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function RadioMark({ checked }: { checked: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex size-[18px] shrink-0 items-center justify-center rounded-full border ${
        checked ? "border-primary" : "border-secondary/30"
      }`}
    >
      {checked ? <span className="size-2 rounded-full bg-primary" /> : null}
    </span>
  );
}

function CheckboxMark({ checked }: { checked: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex size-[18px] shrink-0 items-center justify-center rounded-[4px] border ${
        checked ? "border-primary bg-primary" : "border-secondary/30 bg-white"
      }`}
    >
      {checked ? (
        <svg viewBox="0 0 24 24" className="size-3 text-white" fill="none">
          <path d="M5 12.5 9.5 17 19 7.5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : null}
    </span>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-secondary/40" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
