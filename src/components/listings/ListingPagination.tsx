import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { ListingQuery } from "@/src/types/catalog";

type ListingPaginationProps = {
  page: number;
  totalPages: number;
  pathname: string;
  query: ListingQuery;
};

export default function ListingPagination({
  page,
  totalPages,
  pathname,
  query,
}: ListingPaginationProps) {
  const pages = Math.max(1, totalPages);
  const current = Math.min(Math.max(1, page), pages);
  const items = getPageItems(current, pages);

  const hrefFor = (value: number) => {
    const params = toSearchParams(query);
    if (value <= 1) {
      params.delete("page");
    } else {
      params.set("page", String(value));
    }
    const search = params.toString();
    return search ? `${pathname}?${search}` : pathname;
  };

  return (
    <nav aria-label="Pagination" className="mt-auto border-t border-secondary/10 pt-5">
      <ul className="flex items-center justify-end gap-2">
        <li>
          <PageLink href={hrefFor(Math.max(1, current - 1))} disabled={current === 1} label="Previous">
            <Image
              src="/assets/global/svg/page-left.svg"
              alt=""
              width={8}
              height={13}
              unoptimized
              aria-hidden="true"
            />
          </PageLink>
        </li>
        {items.map((item, index) =>
          item === "..." ? (
            <li key={`ellipsis-${index}`}>
              <span className="inline-flex size-9 items-center justify-center rounded-full border border-secondary/15 bg-white text-sm text-secondary/60">
                …
              </span>
            </li>
          ) : (
            <li key={item}>
              <PageLink href={hrefFor(item)} active={item === current} label={`Page ${item}`}>
                {item}
              </PageLink>
            </li>
          ),
        )}
        <li>
          <PageLink
            href={hrefFor(Math.min(pages, current + 1))}
            disabled={current === pages}
            label="Next"
          >
            <Image
              src="/assets/global/svg/page-right.svg"
              alt=""
              width={8}
              height={13}
              unoptimized
              aria-hidden="true"
            />
          </PageLink>
        </li>
      </ul>
    </nav>
  );
}

function toSearchParams(query: ListingQuery) {
  const params = new URLSearchParams();

  if (query.q) params.set("q", query.q);
  if (query.location) params.set("location", query.location);
  if (query.distanceKm) params.set("distance", String(query.distanceKm));
  query.types?.forEach((type) => params.append("type", type));
  query.deities?.forEach((deity) => params.append("deity", deity));
  query.services?.forEach((service) => params.append("service", service));
  query.availability?.forEach((item) => params.append("availability", item));
  query.extras?.forEach((item) => params.append("extra", item));
  if (query.minRating) params.set("rating", String(query.minRating));
  if (query.minBudget) params.set("minBudget", String(query.minBudget));
  if (query.maxBudget) params.set("maxBudget", String(query.maxBudget));
  if (query.sort && query.sort !== "recent") params.set("sort", query.sort);

  return params;
}

function PageLink({
  href,
  children,
  active,
  disabled,
  label,
}: {
  href: string;
  children: ReactNode;
  active?: boolean;
  disabled?: boolean;
  label: string;
}) {
  const className = `inline-flex size-9 items-center justify-center rounded-full text-sm font-medium ${
    active
      ? "bg-primary text-white"
      : "border border-secondary/15 bg-white text-secondary hover:border-primary hover:text-primary"
  } ${disabled ? "pointer-events-none opacity-40" : ""}`;

  if (disabled) {
    return (
      <span className={className} aria-label={label}>
        {children}
      </span>
    );
  }

  return (
    <Link href={href} className={className} aria-label={label} aria-current={active ? "page" : undefined}>
      {children}
    </Link>
  );
}

function getPageItems(page: number, totalPages: number): Array<number | "..."> {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (page <= 2) {
    return [1, 2, "...", totalPages];
  }

  if (page >= totalPages - 1) {
    return [1, "...", totalPages - 1, totalPages];
  }

  return [1, "...", page, "...", totalPages];
}
