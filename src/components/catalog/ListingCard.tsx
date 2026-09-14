import Link from "next/link";
import { getListingHref } from "@/src/lib/catalog";
import type { Listing } from "@/src/types/catalog";

export default function ListingCard({ listing }: { listing: Listing }) {
  return (
    <article className="flex h-full flex-col rounded-[18px] border border-secondary/10 bg-white p-5 shadow-[0_8px_24px_rgba(6,60,56,0.05)] transition-shadow hover:shadow-[0_12px_28px_rgba(6,60,56,0.08)]">
      <div className="mb-4 flex h-28 items-end rounded-[14px] bg-[linear-gradient(to_bottom_right,rgba(11,172,161,0.16),rgba(6,60,56,0.1))] px-4 py-3">
        <span className="text-2xl font-bold text-secondary/30">
          {listing.name.charAt(0)}
        </span>
      </div>
      <h3 className="text-lg font-semibold text-secondary">{listing.name}</h3>
      <p className="mt-1 text-sm text-secondary/65">{listing.address}</p>
      {listing.rating != null ? (
        <p className="mt-3 text-sm text-secondary/80">
          {listing.rating.toFixed(1)} · {listing.reviewCount ?? 0} reviews
        </p>
      ) : null}
      <Link
        href={getListingHref(listing)}
        className="mt-auto pt-4 text-sm font-semibold text-primary hover:text-primary-hover"
      >
        View details
      </Link>
    </article>
  );
}
