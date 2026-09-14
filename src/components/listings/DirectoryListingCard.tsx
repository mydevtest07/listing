import Image from "next/image";
import Link from "next/link";
import VerifiedBadge from "@/src/components/catalog/VerifiedBadge";
import StarRating from "@/src/components/listings/StarRating";
import { getListingHref } from "@/src/lib/catalog";
import type { Listing } from "@/src/types/catalog";

export default function DirectoryListingCard({ listing }: { listing: Listing }) {
  const detailsHref = getListingHref(listing);
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(listing.address)}`;

  return (
    <article className="group grid gap-4 rounded-[14px] border border-secondary/12 bg-white p-4 transition-shadow duration-200 hover:shadow-[0_10px_24px_rgba(6,60,56,0.10)] sm:grid-cols-[120px_minmax(0,1fr)] lg:grid-cols-[132px_minmax(0,1.3fr)_minmax(140px,0.7fr)_150px] lg:items-center">
      <Link
        href={detailsHref}
        className="relative aspect-square overflow-hidden rounded-[12px] bg-secondary/5 sm:aspect-auto sm:h-[120px] lg:h-[132px]"
        aria-label={`${listing.name} details`}
      >
        {listing.imageSrc ? (
          <Image
            src={listing.imageSrc}
            alt={listing.name}
            fill
            sizes="132px"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-2xl font-bold text-secondary/25">
            {listing.name.charAt(0)}
          </div>
        )}
      </Link>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-lg font-bold text-secondary">
            <Link href={detailsHref} className="transition-colors duration-200 group-hover:text-primary">
              {listing.name}
            </Link>
          </h3>
          {listing.verified ? <VerifiedBadge /> : null}
        </div>
        {listing.providerType ? (
          <p className="mt-1 text-sm font-medium text-[#e8893a]">
            {listing.categoryLabel ??
              (listing.templeType === "firm"
                ? "Professional Firm"
                : listing.templeType === "consultancy"
                  ? "Consultancy"
                  : listing.templeType === "agency"
                    ? "Agency"
                    : listing.providerType === "company"
                      ? "Company"
                      : "Individual Professional")}
          </p>
        ) : listing.categoryLabel ? (
          <p className="mt-1 text-sm font-medium text-[#e8893a]">{listing.categoryLabel}</p>
        ) : null}
        
        <p className="mt-2 flex items-start gap-1.5 text-sm text-secondary/65">
          <PinIcon />
          <span>{listing.address}</span>
        </p>
        {listing.rating != null ? (
          <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-secondary">
            {listing.rating.toFixed(1)}
            <StarRating value={listing.rating} idPrefix={listing.id} />
            <span className="font-normal text-secondary/55">
              ({listing.reviewCount ?? 0}{listing.providerType ? " reviews" : ""})
            </span>
          </p>
        ) : null}
        {listing.tags && listing.tags.length > 0 ? (
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {[...new Set(listing.tags)]
              .slice(0, listing.providerType ? 3 : undefined)
              .map((tag, index) => (
              <span
                key={`${listing.id}-tag-${index}-${tag}`}
                className="rounded-full bg-primary/8 px-2.5 py-1 text-[11px] font-medium text-primary"
              >
                {tag}
              </span>
            ))}
            {listing.providerType && [...new Set(listing.tags)].length > 3 ? (
              <span className="text-[11px] font-semibold text-primary">
                +{[...new Set(listing.tags)].length - 3} more
              </span>
            ) : null}
          </div>
        ) : null}
      </div>

      {listing.providerType ? (
        <div className="flex flex-col gap-2 border-t border-secondary/10 pt-3 text-sm lg:border-t-0 lg:border-l lg:px-5 lg:pt-0">
          {listing.availableToday || listing.isOpen ? (
            <p className="inline-flex items-center gap-1.5 font-medium text-[#1f8a4c]">
              <span className="size-1.5 rounded-full bg-[#1f8a4c]" />
              Available Today
            </p>
          ) : (
            <p className="inline-flex items-center gap-1.5 font-medium text-secondary/50">
              <span className="size-1.5 rounded-full bg-secondary/35" />
              Unavailable
            </p>
          )}
          {listing.responseTime ? (
            <p className="inline-flex items-center gap-1.5 text-secondary/65">
              <ClockIcon />
              {listing.responseTime}
            </p>
          ) : null}
        </div>
      ) : listing.timing || listing.aarti ? (
        <div className="flex flex-col gap-3 border-t border-secondary/10 pt-3 text-sm lg:border-t-0 lg:border-l lg:px-5 lg:pt-0">
          {listing.timing ? (
            <div>
              <p className="inline-flex items-center gap-1.5 font-semibold text-secondary">
                <ClockIcon />
                Timing
              </p>
              <p className="mt-1 text-secondary/70">{listing.timing}</p>
              {listing.isOpen != null ? (
                <p className={`mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium ${listing.isOpen ? "text-[#1f8a4c]" : "text-secondary/50"}`}>
                  <span className={`size-1.5 rounded-full ${listing.isOpen ? "bg-[#1f8a4c]" : "bg-secondary/35"}`} />
                  {listing.isOpen ? "Open Now" : "Closed"}
                </p>
              ) : null}
            </div>
          ) : null}
          {listing.aarti ? (
            <div>
              <p className="font-semibold text-secondary">{listing.scheduleLabel ?? "Aarti"}</p>
              <p className="mt-1 text-secondary/70">{listing.aarti}</p>
            </div>
          ) : null}
        </div>
      ) : (
        <div className="hidden lg:block" />
      )}

      <div className="flex flex-col gap-2 border-t border-secondary/10 pt-3 lg:border-t-0 lg:border-l lg:pl-4 lg:pt-0">
        <a
          href={mapsHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-9 items-center justify-center gap-2 rounded-[8px] border border-primary bg-white text-sm font-medium text-primary hover:bg-primary/8"
        >
          <Image
            src="/assets/global/svg/directions.svg"
            alt=""
            width={16}
            height={16}
            unoptimized
            aria-hidden="true"
          />
          Directions
        </a>
        <a
          href={`tel:${listing.phone}`}
          className="inline-flex h-9 items-center justify-center gap-2 rounded-[8px] border border-primary bg-white text-sm font-medium text-primary hover:bg-primary/8"
        >
          <Image
            src="/assets/global/svg/call.svg"
            alt=""
            width={16}
            height={16}
            unoptimized
            aria-hidden="true"
          />
          Call
        </a>
        <Link
          href={detailsHref}
          className="inline-flex h-11 items-center justify-center rounded-[8px] bg-primary text-sm font-semibold text-white hover:bg-primary-hover"
        >
          View Details
        </Link>
      </div>
    </article>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 text-secondary/45" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="7.25" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 8v4.2l2.4 1.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 size-4 shrink-0 text-secondary/45" fill="none" aria-hidden="true">
      <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

