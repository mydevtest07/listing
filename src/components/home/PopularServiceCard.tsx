import Image from "next/image";
import Link from "next/link";
import { getPopularServiceHref } from "@/src/lib/catalog";
import type { PopularService } from "@/src/types/catalog";

export default function PopularServiceCard({ service }: { service: PopularService }) {
  const distance = Number.isInteger(service.distanceKm)
    ? `${service.distanceKm} km away`
    : `${service.distanceKm.toFixed(1)} km away`;

  return (
    <Link
      href={getPopularServiceHref(service)}
      className="block w-[min(15.5rem,78vw)] shrink-0 snap-start outline-none sm:w-[16rem]"
    >
      <article className="overflow-hidden rounded-[18px] border border-secondary/10 bg-white shadow-[0_8px_24px_rgba(6,60,56,0.06)] transition-shadow hover:shadow-[0_12px_28px_rgba(6,60,56,0.1)]">
        <div className="relative aspect-[4/3] overflow-hidden bg-secondary/5">
          <Image
            src={service.imageSrc}
            alt={service.title}
            fill
            sizes="270px"
            className="object-cover"
          />
        </div>
        <div className="px-4 py-3">
          <h3 className="truncate text-[15px] font-bold text-secondary">
            {service.title}{" "}
            <span className="font-semibold">({service.listingCount})</span>
          </h3>
          <p className="mt-1 text-sm font-medium text-[#e8893a]">
            {service.categoryLabel}
          </p>
          <p className="mt-1 inline-flex items-center gap-1 text-sm text-secondary/50">
            <svg
              viewBox="0 0 24 24"
              className="size-3.5 shrink-0"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.8" />
            </svg>
            {distance}
          </p>
        </div>
      </article>
    </Link>
  );
}
