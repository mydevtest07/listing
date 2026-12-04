"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Briefcase, CalendarDays, Clock } from "lucide-react";
import HospitalDoctorProfileModal from "@/src/components/hospital/HospitalDoctorProfileModal";
import type { HospitalDoctor } from "@/src/types/hospital";

type HospitalDoctorListCardProps = {
  doctor: HospitalDoctor;
  hospitalName: string;
  hospitalPhone?: string;
};

export default function HospitalDoctorListCard({
  doctor,
  hospitalName,
  hospitalPhone,
}: HospitalDoctorListCardProps) {
  const [open, setOpen] = useState(false);
  const schedule = [doctor.availability, doctor.timing].filter(Boolean).join(" : ");

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.stopImmediatePropagation();
      setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <article className="flex h-full flex-col rounded-[16px] border border-secondary/10 bg-white p-4 transition duration-200 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-[0_12px_28px_rgba(6,60,56,0.08)]">
        <div className="flex items-start gap-3">
          {doctor.imageSrc ? (
            <Image
              src={doctor.imageSrc}
              alt={doctor.name}
              width={72}
              height={72}
              unoptimized
              className="size-[72px] shrink-0 rounded-[12px] object-cover"
            />
          ) : (
            <span className="flex size-[72px] shrink-0 items-center justify-center rounded-[12px] bg-primary/10 text-xl font-semibold text-primary">
              {doctor.name.replace("Dr. ", "").charAt(0)}
            </span>
          )}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-bold text-secondary">{doctor.name}</h3>
              {doctor.available === false ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#fff1e4] px-2 py-0.5 text-[11px] font-semibold text-[#d97706]">
                  Limited Slots
                </span>
              ) : doctor.available === true ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/12 px-2 py-0.5 text-[11px] font-semibold text-primary">
                  <svg viewBox="0 0 24 24" className="size-3.5" fill="none" aria-hidden="true">
                    <path
                      d="M5 12.5 9.5 17 19 7.5"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Available
                </span>
              ) : null}
            </div>
            <p className="mt-1 text-xs text-secondary/55">{doctor.qualification}</p>
            <p className="mt-1 text-sm font-semibold text-primary">{doctor.speciality}</p>
          </div>
        </div>

        <ul className="mt-4 space-y-2 text-sm text-secondary/70">
          {doctor.rating != null ? (
            <li className="flex items-center gap-2">
              <span className="text-[#f5b942]">★</span>
              <span className="font-semibold text-secondary">{doctor.rating.toFixed(1)}</span>
              <span className="text-secondary/50">({doctor.reviewCount ?? 0} reviews)</span>
            </li>
          ) : null}
          {doctor.experienceYears != null ? (
            <li className="flex items-center gap-2">
              <Briefcase className="size-4 shrink-0 text-primary" strokeWidth={1.8} />
              {doctor.experienceYears} Years Experience
            </li>
          ) : null}
          {schedule ? (
            <li className="flex items-center gap-2">
              <Clock className="size-4 shrink-0 text-primary" strokeWidth={1.8} />
              {schedule}
            </li>
          ) : null}
        </ul>

        <div className={`mt-auto grid ${doctor.appointmentUrl || doctor.phone || hospitalPhone ? "grid-cols-2" : "grid-cols-1"} gap-2 pt-4`}>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex h-10 items-center justify-center rounded-[10px] border border-primary text-sm font-semibold text-primary hover:bg-primary/10"
          >
            View Profile
          </button>
          {doctor.appointmentUrl ? (
            <a
              href={doctor.appointmentUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-[10px] bg-primary text-sm font-semibold text-white hover:bg-primary-hover"
            >
              <CalendarDays className="size-4" strokeWidth={1.8} />
              Book Appointment
            </a>
          ) : doctor.phone || hospitalPhone ? (
            <a
              href={`tel:${doctor.phone || hospitalPhone}`}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-[10px] bg-primary text-sm font-semibold text-white hover:bg-primary-hover"
            >
              <CalendarDays className="size-4" strokeWidth={1.8} />
              Call to Book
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
