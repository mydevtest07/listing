"use client";

import { useEffect } from "react";
import { Building2, ChevronRight, HeartPulse, Plus, Stethoscope } from "lucide-react";
import { getDepartmentTone, getHospitalIcon } from "@/src/components/hospital/hospital-icons";
import type { HospitalNamedItem } from "@/src/types/hospital";

type HospitalDepartmentsModalProps = {
  departments: HospitalNamedItem[];
  query: string;
  onQueryChange: (value: string) => void;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  searchPlaceholder?: string;
  emptyLabel?: string;
};

export default function HospitalDepartmentsModal({
  departments,
  query,
  onQueryChange,
  onClose,
  title = "All Departments & Specialities",
  subtitle = "Explore our wide range of medical departments and specialised care services.",
  searchPlaceholder = "Search for a department, speciality or treatment...",
  emptyLabel = "No departments match your search.",
}: HospitalDepartmentsModalProps) {
  const filtered = departments.filter((item) => {
    const haystack = `${item.name} ${item.description ?? ""}`.toLowerCase();
    return haystack.includes(query.trim().toLowerCase());
  });

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center px-3 py-5 sm:px-6">
      <button
        type="button"
        aria-label="Close departments"
        className="absolute inset-0 bg-secondary/55 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="hospital-departments-title"
        className="relative z-10 flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-[20px] bg-white shadow-[0_20px_60px_rgba(6,60,56,0.24)]"
      >
        <div className="relative shrink-0 overflow-hidden border-b border-secondary/8 px-5 py-5 sm:px-7">
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[280px] sm:block" aria-hidden="true">
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,1)_0%,rgba(232,247,246,0.9)_40%,rgba(219,242,240,0.95)_100%)]" />
            <Stethoscope className="absolute top-6 right-20 size-14 rotate-[-18deg] text-primary/25" strokeWidth={1.2} />
            <HeartPulse className="absolute right-8 bottom-5 size-12 text-primary/30" strokeWidth={1.2} />
            <Plus className="absolute top-4 right-10 size-5 text-primary/35" />
            <Plus className="absolute top-14 right-28 size-4 text-primary/25" />
            <Plus className="absolute bottom-8 right-16 size-3 text-primary/30" />
          </div>

          <div className="relative flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                <Building2 className="size-6" strokeWidth={1.8} />
              </span>
              <div>
                <h3 id="hospital-departments-title" className="text-2xl font-bold text-secondary">
                  {title}
                </h3>
                <p className="mt-1 max-w-xl text-sm text-secondary/55">
                  {subtitle}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-white/80 text-lg text-secondary shadow-sm hover:bg-secondary/8"
            >
              ×
            </button>
          </div>

          <label className="relative mt-5 flex h-12 items-center gap-2.5 rounded-[12px] border border-secondary/12 bg-white px-4">
            <span className="sr-only">Search for a department, speciality or treatment</span>
            <SearchIcon />
            <input
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder={searchPlaceholder}
              className="w-full bg-transparent text-sm text-secondary outline-none placeholder:text-secondary/45"
            />
          </label>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-7">
          {filtered.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {filtered.map((item) => {
                const Icon = getHospitalIcon(item.icon);
                return (
                  <article
                    key={item.id}
                    className="flex items-center gap-3 rounded-[14px] border border-secondary/10 bg-white px-3.5 py-3.5 transition duration-200 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-[0_10px_22px_rgba(6,60,56,0.08)]"
                  >
                    <span className={`inline-flex size-11 shrink-0 items-center justify-center rounded-full ${getDepartmentTone(item.icon)}`}>
                      <Icon className="size-5" strokeWidth={1.7} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-secondary">{item.name}</p>
                      {item.description ? (
                        <p className="mt-0.5 truncate text-xs text-secondary/50">{item.description}</p>
                      ) : null}
                    </div>
                    <ChevronRight className="size-4 shrink-0 text-secondary/30" strokeWidth={1.8} />
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="py-12 text-center text-sm text-secondary/55">{emptyLabel}</p>
          )}
        </div>
      </div>
    </div>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-secondary/40" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
