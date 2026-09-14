"use client";

import { useState } from "react";
import HospitalDoctorCard from "@/src/components/hospital/HospitalDoctorCard";
import HospitalDoctorsModal from "@/src/components/hospital/HospitalDoctorsModal";
import type { HospitalDoctor } from "@/src/types/hospital";

const PREVIEW_LIMIT = 4;

type HospitalDoctorsSectionProps = {
  doctors: HospitalDoctor[];
  hospitalName: string;
  hospitalPhone?: string;
};

export default function HospitalDoctorsSection({
  doctors,
  hospitalName,
  hospitalPhone,
}: HospitalDoctorsSectionProps) {
  const [open, setOpen] = useState(false);

  return (
    <section id="doctors" className="mt-12 scroll-mt-16">
      <div className="mb-4 flex items-end justify-between gap-3">
        <h2 className="text-2xl font-bold text-secondary">Our Doctors</h2>
        {doctors.length > 0 ? (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="text-sm font-semibold text-primary hover:text-primary-hover"
          >
            View All Doctors →
          </button>
        ) : null}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {doctors.slice(0, PREVIEW_LIMIT).map((doctor) => (
          <HospitalDoctorCard
            key={doctor.id}
            doctor={doctor}
            hospitalName={hospitalName}
            hospitalPhone={hospitalPhone}
          />
        ))}
      </div>

      {open ? (
        <HospitalDoctorsModal
          doctors={doctors}
          hospitalName={hospitalName}
          hospitalPhone={hospitalPhone}
          onClose={() => setOpen(false)}
        />
      ) : null}
    </section>
  );
}
