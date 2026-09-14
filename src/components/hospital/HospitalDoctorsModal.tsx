"use client";

import { useEffect, useMemo, useState } from "react";
import { Users } from "lucide-react";
import HospitalDoctorListCard from "@/src/components/hospital/HospitalDoctorListCard";
import type { HospitalDoctor } from "@/src/types/hospital";

type HospitalDoctorsModalProps = {
  doctors: HospitalDoctor[];
  hospitalName: string;
  hospitalPhone?: string;
  onClose: () => void;
};

export default function HospitalDoctorsModal({
  doctors,
  hospitalName,
  hospitalPhone,
  onClose,
}: HospitalDoctorsModalProps) {
  const [query, setQuery] = useState("");
  const [speciality, setSpeciality] = useState("all");
  const specialities = useMemo(
    () => [...new Set(doctors.map((doctor) => doctor.speciality).filter(Boolean))].sort(),
    [doctors],
  );

  const filtered = doctors.filter((doctor) => {
    const haystack = [
      doctor.name,
      doctor.speciality,
      doctor.qualification,
      ...(doctor.areasOfExpertise ?? []),
    ]
      .join(" ")
      .toLowerCase();
    const matchesQuery = haystack.includes(query.trim().toLowerCase());
    const matchesSpeciality = speciality === "all" || doctor.speciality === speciality;
    return matchesQuery && matchesSpeciality;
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
        aria-label="Close doctors"
        className="absolute inset-0 bg-secondary/55 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="hospital-doctors-title"
        className="relative z-10 flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-[20px] bg-white shadow-[0_20px_60px_rgba(6,60,56,0.24)]"
      >
        <div className="shrink-0 border-b border-secondary/8 px-5 py-5 sm:px-7">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                <Users className="size-6" strokeWidth={1.8} />
              </span>
              <div>
                <h3 id="hospital-doctors-title" className="text-2xl font-bold text-secondary">
                  Doctors at {hospitalName}
                </h3>
                <p className="mt-1 max-w-xl text-sm text-secondary/55">
                  Meet our experienced doctors and specialists committed to your health.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary/8 text-lg text-secondary hover:bg-secondary/12"
            >
              ×
            </button>
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <label className="flex h-12 min-w-0 flex-1 items-center gap-2.5 rounded-[12px] border border-secondary/12 bg-white px-4">
              <span className="sr-only">Search doctor name, speciality or department</span>
              <SearchIcon />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search doctor name, speciality or department..."
                className="w-full bg-transparent text-sm text-secondary outline-none placeholder:text-secondary/45"
              />
            </label>
            <label className="relative sm:w-56">
              <span className="sr-only">Filter by speciality</span>
              <select
                value={speciality}
                onChange={(event) => setSpeciality(event.target.value)}
                className="h-12 w-full appearance-none rounded-[12px] border border-secondary/12 bg-white px-4 pr-10 text-sm font-medium text-secondary outline-none"
              >
                <option value="all">All Specialities</option>
                {specialities.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-secondary/40">
                ▾
              </span>
            </label>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-7">
          {filtered.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filtered.map((doctor) => (
                <HospitalDoctorListCard
                  key={doctor.id}
                  doctor={doctor}
                  hospitalName={hospitalName}
                  hospitalPhone={hospitalPhone}
                />
              ))}
            </div>
          ) : (
            <p className="py-12 text-center text-sm text-secondary/55">No doctors match your search.</p>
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
