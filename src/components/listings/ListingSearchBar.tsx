"use client";

import { useRouter } from "next/navigation";

type ListingSearchBarProps = {
  action: string;
  defaultQuery?: string;
  defaultLocation?: string;
  queryPlaceholder?: string;
  variant?: "card" | "header";
};

export default function ListingSearchBar({
  action,
  defaultQuery = "",
  defaultLocation = "",
  queryPlaceholder = "What service are you looking for?",
  variant = "card",
}: ListingSearchBarProps) {
  const router = useRouter();

  return (
    <form
      action={action}
      method="get"
      className={
        variant === "header"
          ? "flex h-11 w-full max-w-[680px] mx-auto min-w-0 items-center rounded-[8px] bg-[#F9F9FF] pl-4 pr-1 border border-[#A3E2DE]"
          : "mx-auto flex w-full max-w-[920px] flex-col gap-3 rounded-[16px] bg-white p-3 shadow-[0_12px_32px_rgba(6,60,56,0.10)] sm:flex-row sm:items-center"
      }
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        // Keep active filters (type, distance, amenities, etc.) while updating search text.
        const params = new URLSearchParams(
          variant === "header" || typeof window === "undefined" ? "" : window.location.search,
        );
        const q = String(data.get("q") ?? "").trim();
        const location = String(data.get("location") ?? "").trim();

        if (q) params.set("q", q);
        else params.delete("q");

        if (location) params.set("location", location);
        else params.delete("location");

        params.delete("page");
        const query = params.toString();
        router.push(query ? `${action}?${query}` : action);
      }}
    >
      <label className={variant === "header" ? "flex min-w-0 flex-1 items-center" : "min-w-[50%] flex h-12 flex-1 items-center gap-2.5 rounded-[10px] border border-[#e6e2ee] bg-[#f7f6fb] px-3.5"}>
        <span className="sr-only">What are you looking for?</span>
        {variant === "header" ? null : <SearchIcon />}
        <input
          name="q"
          key={`q-${defaultQuery}`}
          defaultValue={defaultQuery}
          placeholder={queryPlaceholder}
          className="w-full bg-transparent text-sm text-secondary outline-none placeholder:text-secondary/45"
        />
      </label>
      <span className={variant === "header" ? "mx-3 h-5 w-px shrink-0 bg-secondary/15" : "hidden h-8 w-px shrink-0 bg-secondary/12 sm:block"} />
      <label className={variant === "header" ? "flex min-w-0 flex-1 items-center" : "flex h-12 flex-1 items-center gap-2.5 rounded-[10px] border border-[#e6e2ee] bg-[#f7f6fb] px-3.5"}>
        <span className="sr-only">Enter your location</span>
        {variant === "header" ? null : <TargetIcon />}
        <input
          name="location"
          key={`location-${defaultLocation}`}
          defaultValue={defaultLocation}
          placeholder="Enter your location"
          className="w-full bg-transparent text-sm text-secondary outline-none placeholder:text-secondary/45"
        />
      </label>
      <button
        type="submit"
        aria-label="Search"
        className={
          variant === "header"
            ? "inline-flex size-9 shrink-0 items-center justify-center rounded-[8px] bg-primary text-white hover:bg-primary-hover"
            : "inline-flex h-12 shrink-0 items-center justify-center rounded-[10px] bg-primary px-8 text-sm font-semibold text-white hover:bg-primary-hover text-[16px]"
        }
      >
        {variant === "header" ? <SearchIcon className="size-4 text-white" /> : "Search"}
      </button>
    </form>
  );
}

function SearchIcon({ className = "size-5 shrink-0 text-secondary/40" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function TargetIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-secondary/40" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
