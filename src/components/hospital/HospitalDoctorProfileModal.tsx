"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Award,
  Briefcase,
  Building2,
  CalendarDays,
  Clock,
  GraduationCap,
  HeartPulse,
  Languages,
  Phone,
  Trophy,
} from "lucide-react";
import VerifiedBadge from "@/src/components/catalog/VerifiedBadge";
import StarRating from "@/src/components/listings/StarRating";
import type { HospitalDoctor } from "@/src/types/hospital";

type TabId = "overview" | "education" | "experience" | "specialities" | "reviews";

type HospitalDoctorProfileModalProps = {
  doctor: HospitalDoctor;
  hospitalName: string;
  hospitalPhone?: string;
  onClose: () => void;
};

export default function HospitalDoctorProfileModal({
  doctor,
  hospitalName,
  hospitalPhone,
  onClose,
}: HospitalDoctorProfileModalProps) {
  const [tab, setTab] = useState<TabId>("overview");
  const callHref = doctor.phone || hospitalPhone ? `tel:${doctor.phone ?? hospitalPhone}` : undefined;
  const tabs = [
    { id: "overview", label: "Overview" },
    doctor.education?.length ? { id: "education", label: "Education" } : null,
    doctor.experienceHistory?.length ? { id: "experience", label: "Experience" } : null,
    doctor.areasOfExpertise?.length ? { id: "specialities", label: "Specialities" } : null,
    doctor.reviews?.length ? { id: "reviews", label: "Reviews" } : null,
  ].filter((item): item is { id: TabId; label: string } => Boolean(item));

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center px-3 py-5 sm:px-6">
      <button
        type="button"
        aria-label="Close doctor profile"
        className="absolute inset-0 bg-secondary/55 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${doctor.id}-profile-title`}
        className="relative z-10 flex max-h-[90vh] w-full max-w-5xl flex-col overflow-y-auto rounded-[16px] bg-white shadow-[0_20px_60px_rgba(6,60,56,0.24)] lg:h-[min(90vh,820px)] lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:overflow-hidden"
      >
        <aside className="shrink-0 overflow-y-auto border-b border-secondary/10 bg-white p-5 lg:border-r lg:border-b-0">
          <div className="relative overflow-hidden rounded-[14px] bg-secondary/5">
            {doctor.imageSrc ? (
              <Image
                src={doctor.imageSrc}
                alt={doctor.name}
                width={320}
                height={320}
                unoptimized
                className="aspect-square w-full object-cover"
              />
            ) : (
              <div className="flex aspect-square items-center justify-center text-4xl font-bold text-primary">
                {doctor.name.replace("Dr. ", "").charAt(0)}
              </div>
            )}
            {doctor.available === true ? (
              <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold text-white">
                <HeartPulse className="size-3.5" strokeWidth={2} />
                Available
              </span>
            ) : null}
          </div>

          <ul className="mt-5 space-y-3 text-sm">
            {doctor.experienceYears != null ? (
              <SidebarFact icon={Trophy} label="Experience" value={`${doctor.experienceYears} Years`} />
            ) : null}
            <SidebarFact icon={Building2} label="Hospital" value={hospitalName} />
            {doctor.languages?.length ? (
              <SidebarFact icon={Languages} label="Languages" value={doctor.languages.join(", ")} />
            ) : null}
          </ul>

          <div className="mt-5 space-y-2">
            {doctor.appointmentUrl ? (
              <a
                href={doctor.appointmentUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[10px] bg-primary text-sm font-semibold text-white hover:bg-primary-hover"
              >
                <CalendarDays className="size-4" strokeWidth={1.8} />
                Book Appointment
              </a>
            ) : null}
            {callHref ? (
              <a
                href={callHref}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[10px] border border-primary text-sm font-semibold text-primary hover:bg-primary/10"
              >
                <Phone className="size-4" strokeWidth={1.8} />
                Call Doctor
              </a>
            ) : null}
            {doctor.profileUrl ? (
              <a
                href={doctor.profileUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 w-full items-center justify-center rounded-[10px] border border-secondary/15 text-sm font-semibold text-secondary hover:bg-secondary/5"
              >
                View Doctor Profile
              </a>
            ) : null}
          </div>
        </aside>

        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
          <div className="shrink-0 border-b border-secondary/10 px-5 pt-5 sm:px-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 id={`${doctor.id}-profile-title`} className="text-2xl font-bold text-secondary">
                    {doctor.name}
                  </h3>
                  {doctor.verified ? <VerifiedBadge /> : null}
                </div>
                <p className="mt-1 text-sm text-secondary/55">{doctor.qualification}</p>
                <p className="mt-1 text-sm font-medium text-primary">{doctor.speciality}</p>
                <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-secondary/65">
                  <Building2 className="size-4 text-primary" strokeWidth={1.8} />
                  {hospitalName}
                </p>
                {doctor.rating != null ? (
                  <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-secondary">
                    {doctor.rating.toFixed(1)}
                    <StarRating value={doctor.rating} idPrefix={`${doctor.id}-popup`} starClassName="size-4" />
                    <span className="font-normal text-secondary/50">({doctor.reviewCount ?? 0} reviews)</span>
                  </p>
                ) : null}
                {doctor.bio ? <p className="mt-3 max-w-2xl text-sm leading-6 text-secondary/70">{doctor.bio}</p> : null}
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

            <div className="mt-5 overflow-x-auto">
              <div className="flex min-w-max gap-5">
                {tabs.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={`h-11 border-b-2 text-sm font-semibold ${
                      tab === item.id
                        ? "border-primary text-primary"
                        : "border-transparent text-secondary/55 hover:text-primary"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-6">
            {tab === "overview" ? <OverviewTab doctor={doctor} /> : null}
            {tab === "education" ? <ListTab items={doctor.education} icon={GraduationCap} /> : null}
            {tab === "experience" ? (
              <div className="space-y-3">
                {doctor.experienceHistory?.map((item) => (
                  <div key={`${item.role}-${item.period}`} className="rounded-[12px] border border-secondary/10 p-4">
                    <p className="font-semibold text-secondary">{item.role}</p>
                    <p className="mt-1 text-sm text-primary">{item.place}</p>
                    {item.period ? <p className="mt-1 text-sm text-secondary/55">{item.period}</p> : null}
                  </div>
                ))}
              </div>
            ) : null}
            {tab === "specialities" ? (
              <div className="flex flex-wrap gap-2">
                {doctor.areasOfExpertise?.map((item) => (
                  <span key={item} className="rounded-full border border-primary/20 bg-primary/8 px-3 py-1.5 text-sm font-medium text-primary">
                    {item}
                  </span>
                ))}
              </div>
            ) : null}
            {tab === "reviews" ? (
              <div className="space-y-3">
                {doctor.reviews?.map((review) => (
                  <article key={review.id} className="rounded-[12px] border border-secondary/10 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-semibold text-secondary">{review.name}</p>
                      <p className="text-xs text-secondary/50">{review.postedAt}</p>
                    </div>
                    <StarRating value={review.rating} idPrefix={review.id} className="mt-2" />
                    <p className="mt-2 text-sm leading-6 text-secondary/70">{review.comment}</p>
                  </article>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

function OverviewTab({ doctor }: { doctor: HospitalDoctor }) {
  const facts = [
    doctor.experienceYears != null ? { label: "Experience", value: `${doctor.experienceYears} Years`, icon: Briefcase } : null,
    doctor.availability ? { label: "Availability", value: doctor.availability, icon: Clock } : null,
    doctor.timing ? { label: "Timings", value: doctor.timing, icon: CalendarDays } : null,
  ].filter((item): item is { label: string; value: string; icon: typeof Briefcase } => Boolean(item));

  return (
    <div className="pb-2">
      {facts.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {facts.map((item) => (
            <div key={item.label} className="flex items-center gap-3 rounded-[12px] border border-secondary/10 bg-[#f8f9fa] p-3">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-primary/10 text-primary">
                <item.icon className="size-5" strokeWidth={1.8} />
              </span>
              <div>
                <p className="text-xs text-secondary/50">{item.label}</p>
                <p className="text-sm font-semibold text-secondary">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {doctor.bio ? (
        <section className="mt-6">
          <h4 className="font-semibold text-secondary">About Doctor</h4>
          <p className="mt-2 text-sm leading-7 text-secondary/70">{doctor.bio}</p>
        </section>
      ) : null}

      {doctor.areasOfExpertise?.length ? (
        <section className="mt-6">
          <h4 className="font-semibold text-secondary">Areas of Expertise</h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {doctor.areasOfExpertise.map((item) => (
              <span key={item} className="rounded-full border border-primary/20 bg-primary/8 px-3 py-1.5 text-sm font-medium text-primary">
                {item}
              </span>
            ))}
          </div>
        </section>
      ) : null}

      {doctor.education?.length || doctor.memberships?.length ? (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {doctor.education?.length ? (
            <section>
              <h4 className="flex items-center gap-2 font-semibold text-secondary">
                <GraduationCap className="size-4 text-primary" strokeWidth={1.8} />
                Education
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-secondary/70">
                {doctor.education.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          {doctor.memberships?.length ? (
            <section>
              <h4 className="flex items-center gap-2 font-semibold text-secondary">
                <Award className="size-4 text-primary" strokeWidth={1.8} />
                Memberships
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-secondary/70">
                {doctor.memberships.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function ListTab({ items, icon: Icon }: { items?: string[]; icon: typeof GraduationCap }) {
  if (!items?.length) return null;

  return (
    <ul className="space-y-3 pb-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 rounded-[12px] border border-secondary/10 p-4">
          <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Icon className="size-4" strokeWidth={1.8} />
          </span>
          <p className="text-sm leading-6 text-secondary/75">{item}</p>
        </li>
      ))}
    </ul>
  );
}

function SidebarFact({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Trophy;
  label: string;
  value: string;
}) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
        <Icon className="size-4" strokeWidth={1.8} />
      </span>
      <div>
        <p className="text-xs text-secondary/50">{label}</p>
        <p className="font-medium text-secondary">{value}</p>
      </div>
    </li>
  );
}
