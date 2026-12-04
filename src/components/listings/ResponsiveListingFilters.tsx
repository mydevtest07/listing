"use client";

import { useEffect, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import ListingFilters from "@/src/components/listings/ListingFilters";
import type { ListingFilterConfig } from "@/src/data/listing-filters";

export default function ResponsiveListingFilters({
  config,
}: {
  config: ListingFilterConfig;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    document.body.classList.add("overflow-hidden");
    return () => document.body.classList.remove("overflow-hidden");
  }, [open]);

  return (
    <>
      <div className="hidden lg:block">
        <ListingFilters config={config} />
      </div>
      <div className="sticky top-0 z-20 bg-white py-2 lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[10px] border border-primary text-sm font-semibold text-primary hover:bg-primary/10"
        >
          <SlidersHorizontal className="size-4" aria-hidden="true" />
          Filters
        </button>
      </div>

      {open ? (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-secondary/45"
            aria-label="Close filters"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Listing filters"
            className="absolute inset-y-0 left-0 w-[min(92vw,380px)] overflow-y-auto bg-white p-4 shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-bold text-secondary">Filter Services</h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex size-9 items-center justify-center rounded-full bg-secondary/8 text-secondary"
                aria-label="Close filters"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <ListingFilters config={config} />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="sticky bottom-2 mt-4 inline-flex h-11 w-full items-center justify-center rounded-[10px] bg-primary text-sm font-semibold text-white shadow-lg hover:bg-primary-hover"
            >
              View Results
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
