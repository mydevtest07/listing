"use client";

import { useState } from "react";
import HospitalDepartmentsModal from "@/src/components/hospital/HospitalDepartmentsModal";
import HospitalIconGrid from "@/src/components/hospital/HospitalIconGrid";
import type { HospitalNamedItem } from "@/src/types/hospital";

const PREVIEW_LIMIT = 8;

export default function HospitalDepartmentsSection({ departments }: { departments: HospitalNamedItem[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const hasMore = departments.length > PREVIEW_LIMIT;

  return (
    <section id="departments" className="mt-12 scroll-mt-16">
      <div className="mb-4 flex items-end justify-between gap-3">
        <h2 className="text-2xl font-bold text-secondary">Departments & Specialities</h2>
        {departments.length > 0 ? (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="text-sm font-semibold text-primary hover:text-primary-hover"
          >
            {hasMore ? "View All Departments →" : "View Departments →"}
          </button>
        ) : null}
      </div>
      <HospitalIconGrid items={departments} limit={PREVIEW_LIMIT} />

      {open ? (
        <HospitalDepartmentsModal
          departments={departments}
          query={query}
          onQueryChange={setQuery}
          onClose={() => {
            setOpen(false);
            setQuery("");
          }}
        />
      ) : null}
    </section>
  );
}
