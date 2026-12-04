"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import HospitalDoctorProfileModal from "@/src/components/hospital/HospitalDoctorProfileModal";
import StarRating from "@/src/components/listings/StarRating";
import type { HospitalDoctor } from "@/src/types/hospital";

type HospitalDoctorCardProps = {
  doctor: HospitalDoctor;
  hospitalName: string;
  hospitalPhone?: string;
};

export default function HospitalDoctorCard({
  doctor,
  hospitalName,
  hospitalPhone,
}: HospitalDoctorCardProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.stopImmediatePropagation();
      setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <article className="flex h-full flex-col rounded-[16px] border border-secondary/10 bg-white p-4 shadow-[0_8px_20px_rgba(6,60,56,0.04)] transition duration-200 hover:-translate-y-1 hover:border-primary/25 hover:shadow-[0_12px_28px_rgba(6,60,56,0.10)]">
        <div className="flex items-start gap-3">
          {doctor.imageSrc ? (
            <Image
              src={doctor.imageSrc}
              alt={doctor.name}
              width={56}
              height={56}
              unoptimized
              className="size-14 rounded-full object-cover"
            />
          ) : (
            <span className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-lg font-semibold text-primary">
              {doctor.name.replace("Dr. ", "").charAt(0)}
            </span>
          )}
          <div className="min-w-0">
            <h3 className="font-bold text-secondary">{doctor.name}</h3>
            <p className="mt-0.5 text-xs text-secondary/55">{doctor.qualification}</p>
            <p className="mt-1 text-sm font-medium text-primary">{doctor.speciality}</p>
          </div>
        </div>
        {doctor.experienceYears != null ? (
          <p className="mt-3 text-sm text-secondary/70">{doctor.experienceYears} Years Experience</p>
        ) : null}
        {doctor.rating != null ? (
          <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-secondary">
            {doctor.rating.toFixed(1)}
            <StarRating value={doctor.rating} idPrefix={doctor.id} />
            <span className="font-normal text-secondary/50">({doctor.reviewCount ?? 0})</span>
          </p>
        ) : null}
        {doctor.availability || doctor.timing ? (
          <p className="mt-2 text-sm text-secondary/60">
            {[doctor.availability, doctor.timing].filter(Boolean).join(" · ")}
          </p>
        ) : null}
        <div className="mt-auto flex flex-col gap-2 pt-4">
          {doctor.profileUrl ? (
            <a href={doctor.profileUrl} target="_blank" rel="noreferrer" className="text-left text-sm font-semibold text-primary hover:text-primary-hover">
              Doctor Profile
            </a>
          ) : (
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="text-left text-sm font-semibold text-primary hover:text-primary-hover"
            >
              View Profile
            </button>
          )}
          {doctor.appointmentUrl ? (
            <a href={doctor.appointmentUrl} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center justify-center rounded-[10px] bg-primary text-sm font-semibold text-white hover:bg-primary-hover">
              Book Appointment
            </a>
          ) : hospitalPhone ? (
            <a href={`tel:${hospitalPhone}`} className="inline-flex h-10 items-center justify-center rounded-[10px] bg-primary text-sm font-semibold text-white hover:bg-primary-hover">
              Call Hospital
            </a>
          ) : null}
        </div>
      </article>

      {open ? (
        <HospitalDoctorProfileModal
          doctor={doctor}
          hospitalName={hospitalName}
          hospitalPhone={hospitalPhone}
          onClose={() => setOpen(false)}
        />
      ) : null}
    </>
  );
}
