import Image from "next/image";
import Link from "next/link";
import { getListingHref } from "@/src/lib/catalog";
import type { Listing } from "@/src/types/catalog";

export default function CategoryListingCard({ listing }: { listing: Listing }) {
  const detailsHref = getListingHref(listing);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[16px] border border-secondary/10 bg-white shadow-[0_6px_18px_rgba(6,60,56,0.05)] transition-shadow hover:shadow-[0_12px_28px_rgba(6,60,56,0.1)]">
      <Link
        href={detailsHref}
        className="relative block aspect-[16/10] overflow-hidden bg-secondary/5"
        aria-label={`${listing.name} details`}
      >
        {listing.imageSrc ? (
          <Image
            src={listing.imageSrc}
            alt={listing.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-3xl font-bold text-secondary/20">
            {listing.name.charAt(0)}
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 text-[15px] font-bold leading-snug text-secondary">
          <Link href={detailsHref} className="transition-colors hover:text-primary">
            {listing.name}
          </Link>
        </h3>

        {listing.rating != null ? (
          <p className="mt-2 flex items-center gap-1.5 text-sm text-secondary">
            <svg viewBox="0 0 24 24" className="size-4 text-[#f5b301]" fill="currentColor" aria-hidden="true">
              <path d="m12 3.2 2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 15.6 6.2 18.1l.9-5.4-3.9-3.8 5.4-.8L12 3.2Z" />
            </svg>
            <span className="font-semibold">{listing.rating.toFixed(1)}</span>
            <span className="text-secondary/50">({listing.reviewCount ?? 0} reviews)</span>
          </p>
        ) : null}

        <p className="mt-2 flex items-start gap-1.5 text-sm text-secondary/60">
          <svg viewBox="0 0 24 24" className="mt-0.5 size-5 shrink-0 text-primary" fill="none" aria-hidden="true">
            <path
              d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.8" />
          </svg>
          <span className="line-clamp-2">{listing.address}</span>
        </p>

        <div className="mt-auto flex items-end justify-end gap-3 pt-4">
          <Link
            href={detailsHref}
            className="inline-flex h-9 shrink-0 items-center gap-1 rounded-[8px] border border-primary px-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/8"
          >
            View Details
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
