"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Globe, Headset, Mail, MapPin, Phone, Siren } from "lucide-react";
import ContactInfoRow from "@/src/components/catalog/ContactInfoRow";
import type { ResolvedHospitalDetail } from "@/src/types/hospital";

type NearbyType = "pharmacy" | "lab" | "restaurant";

export default function HospitalSidebar({ hospital }: { hospital: ResolvedHospitalDetail }) {
  const [nearbyType, setNearbyType] = useState<NearbyType>("pharmacy");
  const nearby = hospital.nearbyPlaces.filter((place) => place.type === nearbyType);

  return (
    <aside className="space-y-5 lg:sticky lg:top-6 lg:self-start">
      <section className="rounded-[16px] border border-secondary/10 bg-white p-5 shadow-[0_8px_24px_rgba(6,60,56,0.08)]">
        <h2 className="text-lg font-bold text-secondary">Contact Information</h2>
        <ul className="mt-4 space-y-3.5 text-secondary">
          <ContactInfoRow icon={<Phone className="size-4" strokeWidth={1.8} />} label="Primary">
            <a href={`tel:${hospital.phone}`} className="hover:text-primary">
              {hospital.phone}
            </a>
          </ContactInfoRow>
          {hospital.helpline ? (
            <ContactInfoRow icon={<Headset className="size-4" strokeWidth={1.8} />} label="Helpline">
              <a href={`tel:${hospital.helpline}`} className="hover:text-primary">
                {hospital.helpline}
              </a>
            </ContactInfoRow>
          ) : null}
          {hospital.emergencyPhone ? (
            <ContactInfoRow
              icon={<Siren className="size-4" strokeWidth={1.8} />}
              label="Emergency 24×7"
              labelClassName="text-[#c2410c]"
              iconClassName="bg-[#fff1ee] text-[#c2410c]"
            >
              <a href={`tel:${hospital.emergencyPhone}`} className="font-semibold text-[#c2410c] hover:underline">
                {hospital.emergencyPhone}
              </a>
            </ContactInfoRow>
          ) : null}
          {hospital.email ? (
            <ContactInfoRow icon={<Mail className="size-4" strokeWidth={1.8} />} label="Email">
              <a href={`mailto:${hospital.email}`} className="break-all hover:text-primary">
                {hospital.email}
              </a>
            </ContactInfoRow>
          ) : null}
          {hospital.website ? (
            <ContactInfoRow icon={<Globe className="size-4" strokeWidth={1.8} />} label="Website">
              <a
                href={hospital.website.startsWith("http") ? hospital.website : `https://${hospital.website}`}
                target="_blank"
                rel="noreferrer"
                className="break-all hover:text-primary"
              >
                {hospital.website.replace(/^https?:\/\//, "")}
              </a>
            </ContactInfoRow>
          ) : null}
          <ContactInfoRow icon={<MapPin className="size-4" strokeWidth={1.8} />} label="Address">
            <p>{hospital.address}</p>
            {hospital.locality ? <p>{hospital.locality}</p> : null}
            {hospital.pincode ? <p>{hospital.city} - {hospital.pincode}</p> : null}
          </ContactInfoRow>
        </ul>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <a
            href={`tel:${hospital.phone}`}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-primary text-sm font-semibold text-white hover:bg-primary-hover"
          >
            Call
          </a>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hospital.address)}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] border border-primary text-sm font-semibold text-primary hover:bg-primary/10"
          >
            <Image src="/assets/global/svg/directions.svg" alt="" width={16} height={16} unoptimized aria-hidden="true" />
            Location
          </a>
        </div>
      </section>

      <section className="rounded-[16px] border border-secondary/10 bg-white p-5 shadow-[0_8px_24px_rgba(6,60,56,0.08)]">
        <h2 className="text-lg font-bold text-secondary">Need Help?</h2>
        <p className="mt-2 text-sm text-secondary/65">Our team is here to assist you.</p>
        <Link
          href={hospital.appointmentUrl || "/login"}
          target={hospital.appointmentUrl ? "_blank" : undefined}
          rel={hospital.appointmentUrl ? "noreferrer" : undefined}
          className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-[10px] bg-primary text-sm font-semibold text-white hover:bg-primary-hover"
        >
          Book Appointment
        </Link>
        {hospital.email ? (
          <Link
            href={`mailto:${hospital.email}`}
            className="mt-2 inline-flex h-11 w-full items-center justify-center rounded-[10px] border border-primary text-sm font-semibold text-primary hover:bg-primary/10"
          >
            Enquire Now
          </Link>
        ) : null}
      </section>

      {hospital.emergencyAvailable || hospital.emergencyPhone ? (
        <section className="rounded-[16px] border border-[#f2c9c0] bg-[#fff5f3] p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#c2410c]">Available around the clock</p>
          <h2 className="mt-1 text-lg font-bold text-[#9a3412]">Emergency 24×7</h2>
          <p className="mt-2 text-sm text-[#9a3412]/80">
            Trauma care, ICU support and ambulance services are available day and night.
          </p>
          {hospital.emergencyServices.length > 0 ? (
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[#9a3412]/80">
              {hospital.emergencyServices.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
          {hospital.emergencyPhone ? (
            <a
              href={`tel:${hospital.emergencyPhone}`}
              className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-[10px] bg-[#c2410c] text-sm font-semibold text-white hover:bg-[#9a3412]"
            >
              Call Emergency · {hospital.emergencyPhone}
            </a>
          ) : (
            <a
              href={`tel:${hospital.phone}`}
              className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-[10px] bg-[#c2410c] text-sm font-semibold text-white hover:bg-[#9a3412]"
            >
              Call Emergency
            </a>
          )}
        </section>
      ) : null}

      {nearby.length > 0 ? (
        <section className="rounded-[16px] border border-secondary/10 bg-white p-5 shadow-[0_8px_24px_rgba(6,60,56,0.08)]">
          <h2 className="text-lg font-bold text-secondary">Nearby Places</h2>
          <div className="mt-3 flex gap-2">
            {([
              ["pharmacy", "Pharmacies"],
              ["lab", "Labs"],
              ["restaurant", "Restaurants"],
            ] as const).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setNearbyType(id)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                  nearbyType === id ? "bg-primary text-white" : "bg-secondary/6 text-secondary/70"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <ul className="mt-4 space-y-3">
            {nearby.map((place) => (
              <li key={place.id}>
                <p className="text-sm font-semibold text-secondary">{place.name}</p>
                <p className="text-xs text-secondary/55">
                  {place.distance} | {place.area}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </aside>
  );
}
