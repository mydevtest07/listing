import Image from "next/image";
import Link from "next/link";
import { Building2, Globe, Mail, MapPin, Phone, User } from "lucide-react";
import ContactInfoRow from "@/src/components/catalog/ContactInfoRow";
import WhatsAppIcon from "@/src/components/catalog/WhatsAppIcon";
import { whatsappHref } from "@/src/lib/service-provider-details";
import type { ResolvedServiceProvider } from "@/src/types/service-provider";

export default function ServiceProviderSidebar({
  provider,
}: {
  provider: ResolvedServiceProvider;
}) {
  const databaseGym = provider.subcategorySlug === "gym" && provider.id.startsWith("api-");
  const mapsQuery = provider.hidePublicAddress
    ? `${provider.serviceArea}, ${provider.city}`
    : provider.address;
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`;
  const whatsapp = provider.whatsapp ?? provider.phone;

  return (
    <aside className="space-y-5 lg:sticky lg:top-6 lg:self-start">
      <section className="rounded-[16px] border border-secondary/10 bg-white p-5 shadow-[0_8px_24px_rgba(6,60,56,0.08)]">
        <h2 className="text-lg font-bold text-secondary">Contact Information</h2>
        <ul className="mt-4 space-y-3.5 text-secondary">
          <ContactInfoRow
            icon={provider.providerType === "company" ? <Building2 className="size-4" strokeWidth={1.8} /> : <User className="size-4" strokeWidth={1.8} />}
            label={provider.providerType === "company" ? "Business Name" : "Name"}
          >
            {provider.name}
          </ContactInfoRow>
          {provider.phone ? <ContactInfoRow icon={<Phone className="size-4" strokeWidth={1.8} />} label="Phone">
            <a href={`tel:${provider.phone}`} className="hover:text-primary">
              {provider.phone}
            </a>
          </ContactInfoRow> : null}
          {provider.alternatePhone ? (
            <ContactInfoRow
              icon={<Phone className="size-4" strokeWidth={1.8} />}
              label="Alternate Phone"
            >
              <a href={`tel:${provider.alternatePhone}`} className="hover:text-primary">
                {provider.alternatePhone}
              </a>
            </ContactInfoRow>
          ) : null}
          {whatsapp ? (
            <ContactInfoRow icon={<WhatsAppIcon className="size-4" />} label="WhatsApp">
              <a href={whatsappHref(whatsapp)} target="_blank" rel="noreferrer" className="hover:text-primary">
                {whatsapp}
              </a>
            </ContactInfoRow>
          ) : null}
          {provider.email ? (
            <ContactInfoRow icon={<Mail className="size-4" strokeWidth={1.8} />} label="Email">
              <a href={`mailto:${provider.email}`} className="break-all hover:text-primary">
                {provider.email}
              </a>
            </ContactInfoRow>
          ) : null}
          {provider.website ? (
            <ContactInfoRow icon={<Globe className="size-4" strokeWidth={1.8} />} label="Website">
              <a
                href={provider.website.startsWith("http") ? provider.website : `https://${provider.website}`}
                target="_blank"
                rel="noreferrer"
                className="break-all hover:text-primary"
              >
                {provider.website}
              </a>
            </ContactInfoRow>
          ) : null}
          {provider.address ? <ContactInfoRow
            icon={<MapPin className="size-4" strokeWidth={1.8} />}
            label={provider.hidePublicAddress ? "Service Area" : "Address"}
          >
            <p>
              {provider.hidePublicAddress
                ? `Serves ${provider.serviceArea}`
                : provider.address}
            </p>
            {!provider.hidePublicAddress && provider.pincode ? (
              <p>{provider.city} - {provider.pincode}</p>
            ) : null}
          </ContactInfoRow> : null}
        </ul>
        <div className="mt-5 grid grid-cols-2 gap-2">
          {provider.phone ? <>
          <a
            href={`tel:${provider.phone}`}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-primary text-sm font-semibold text-white hover:bg-primary-hover"
          >
            Call
          </a>
          <a
            href={whatsappHref(whatsapp)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-[10px] border border-primary text-sm font-semibold text-primary hover:bg-primary/10"
          >
            <WhatsAppIcon className="size-4" />
            WhatsApp
          </a>
          </> : null}
          {provider.email ? (
            <a
              href={`mailto:${provider.email}`}
              className="inline-flex h-11 items-center justify-center rounded-[10px] border border-primary text-sm font-semibold text-primary hover:bg-primary/10"
            >
              Email
            </a>
          ) : null}
          {provider.website ? (
            <a
              href={
                provider.website.startsWith("http")
                  ? provider.website
                  : `https://${provider.website}`
              }
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-[10px] border border-primary text-sm font-semibold text-primary hover:bg-primary/10"
            >
              Visit Website
            </a>
          ) : null}
        </div>
      </section>

      {provider.weeklyTimings.length > 0 || (databaseGym && provider.timing) ? (
        <section className="rounded-[16px] border border-secondary/10 bg-white p-5 shadow-[0_8px_24px_rgba(6,60,56,0.08)]">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-secondary">{databaseGym ? "Opening Hours" : "Working Hours"}</h2>
            {provider.isOpen ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1f8a4c]">
                <span className="size-1.5 rounded-full bg-[#1f8a4c]" />
                Open Now
              </span>
            ) : null}
          </div>
          {provider.weeklyTimings.length > 0 ? (
            <ul className="mt-4 space-y-2">
              {provider.weeklyTimings.map((item) => (
                <li key={item.day} className="flex items-center justify-between gap-3 text-sm">
                  <span className="font-medium text-secondary">{item.day}</span>
                  <span className="text-secondary/65">{item.hours}</span>
                </li>
              ))}
            </ul>
          ) : provider.timing ? (
            <p className="mt-4 text-sm text-secondary/65">{provider.timing}</p>
          ) : null}
        </section>
      ) : null}

      {provider.warranty ? (
        <section className="rounded-[16px] border border-secondary/10 bg-white p-5 shadow-[0_8px_24px_rgba(6,60,56,0.08)]">
          <h2 className="text-lg font-bold text-secondary">Service Warranty</h2>
          <p className="mt-2 text-sm text-secondary/70">{provider.warranty}</p>
        </section>
      ) : null}

      {provider.emergencyService ? (
        <section className="rounded-[16px] border border-[#f2c9c0] bg-[#fff5f3] p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#c2410c]">Available around the clock</p>
          <h2 className="mt-1 text-lg font-bold text-[#9a3412]">
            {provider.emergencyTitle ?? "24×7 Emergency Service"}
          </h2>
          <p className="mt-2 text-sm text-[#9a3412]/80">
            Emergency services available for:
          </p>
          {provider.emergencyItems && provider.emergencyItems.length > 0 ? (
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[#9a3412]/80">
              {provider.emergencyItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
          <a
            href={`tel:${provider.phone}`}
            className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-[10px] bg-[#c2410c] text-sm font-semibold text-white hover:bg-[#9a3412]"
          >
            Call Emergency
          </a>
        </section>
      ) : null}

      {!databaseGym ? <section className="rounded-[16px] border border-secondary/10 bg-white p-5 shadow-[0_8px_24px_rgba(6,60,56,0.08)]">
        <h2 className="text-lg font-bold text-secondary">
          {provider.subcategorySlug === "electrician" ? "Need Electrical Support?" : "Need Help?"}
        </h2>
        <p className="mt-2 text-sm text-secondary/65">Tell us what you need and get a quote.</p>
        <Link
          href="/login"
          className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-[10px] bg-primary text-sm font-semibold text-white hover:bg-primary-hover"
        >
          Get Quote
        </Link>
        <a
          href={mapsHref}
          target="_blank"
          rel="noreferrer"
          className="mt-2 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[10px] border border-primary text-sm font-semibold text-primary hover:bg-primary/10"
        >
          <Image src="/assets/global/svg/directions.svg" alt="" width={16} height={16} unoptimized aria-hidden="true" />
          Get Directions
        </a>
      </section> : null}
    </aside>
  );
}
