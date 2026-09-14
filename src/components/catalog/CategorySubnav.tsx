"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import CategoryIcon from "@/src/components/catalog/CategoryIcon";
import { getSubcategoryHref } from "@/src/lib/catalog";
import type { Category, CategoryIconName } from "@/src/types/catalog";

type CategorySubnavProps = {
  category: Category;
  activeSlug?: string | null;
};

function accentTint(hex: string, alpha = 0.14): string {
  const raw = hex.replace("#", "");
  const full =
    raw.length === 3
      ? raw
          .split("")
          .map((c) => c + c)
          .join("")
      : raw;
  const n = Number.parseInt(full, 16);
  if (Number.isNaN(n)) return `rgba(11, 172, 161, ${alpha})`;
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default function CategorySubnav({ category, activeSlug = null }: CategorySubnavProps) {
  const scrollerRef = useRef<HTMLUListElement>(null);
  const firstItemRef = useRef<HTMLLIElement>(null);
  const lastItemRef = useRef<HTMLLIElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);

  const items: Array<{
    slug: string | null;
    name: string;
    icon: CategoryIconName;
    accent: string;
    href: string;
  }> = [
    {
      slug: null,
      name: "All",
      icon: "all",
      accent: "#0baca1",
      href: `/categories/${category.slug}`,
    },
    ...category.subcategories.map((subcategory) => ({
      slug: subcategory.slug,
      name: subcategory.name,
      icon: subcategory.icon,
      accent: subcategory.accent,
      href: getSubcategoryHref(category.slug, subcategory.slug),
    })),
  ];

  const syncArrowsFromEdges = useCallback(() => {
    const scroller = scrollerRef.current;
    const first = firstItemRef.current;
    const last = lastItemRef.current;
    if (!scroller || !first || !last) {
      setShowLeftArrow(false);
      setShowRightArrow(false);
      return;
    }

    const scrollerRect = scroller.getBoundingClientRect();
    const firstRect = first.getBoundingClientRect();
    const lastRect = last.getBoundingClientRect();

    // Left arrow only if the first item is clipped on the left.
    setShowLeftArrow(firstRect.left < scrollerRect.left - 2);
    // Right arrow only if the last item is clipped on the right.
    setShowRightArrow(lastRect.right > scrollerRect.right + 2);
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) {
      return;
    }

    syncArrowsFromEdges();

    const onScroll = () => syncArrowsFromEdges();
    const onResize = () => syncArrowsFromEdges();
    scroller.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => syncArrowsFromEdges()) : null;
    resizeObserver?.observe(scroller);

    const frame = window.requestAnimationFrame(() => syncArrowsFromEdges());
    const timeout = window.setTimeout(syncArrowsFromEdges, 100);

    return () => {
      scroller.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      resizeObserver?.disconnect();
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
    };
  }, [syncArrowsFromEdges, items.length, category.slug]);

  const scrollByCard = (direction: -1 | 1) => {
    const node = scrollerRef.current;
    if (!node) {
      return;
    }

    const card = node.querySelector("a");
    const delta = card ? card.getBoundingClientRect().width + 12 : 124;
    node.scrollBy({ left: direction * delta * 2, behavior: "smooth" });
    window.setTimeout(syncArrowsFromEdges, 350);
  };

  return (
    <nav aria-label={`${category.name} types`} className="relative mb-6">
      {showLeftArrow ? (
        <button
          type="button"
          aria-label="Scroll categories left"
          onClick={() => scrollByCard(-1)}
          className="absolute top-1/2 left-0 z-10 inline-flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-secondary/10 bg-white text-secondary shadow-[0_4px_12px_rgba(6,60,56,0.1)] transition hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 sm:size-10"
        >
          <Image
            src="/assets/global/svg/page-left.svg"
            alt=""
            width={8}
            height={13}
            unoptimized
            aria-hidden="true"
          />
        </button>
      ) : null}

      <ul
        ref={scrollerRef}
        className="flex gap-3 overflow-x-auto scroll-smooth px-1 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, index) => {
          const active = activeSlug === item.slug || (item.slug == null && !activeSlug);
          const isFirst = index === 0;
          const isLast = index === items.length - 1;

          return (
            <li
              key={item.slug ?? "all"}
              ref={isFirst ? firstItemRef : isLast ? lastItemRef : undefined}
              className="shrink-0"
            >
              <Link
                href={item.href}
                className={`flex w-[8rem] flex-col items-center rounded-[14px] border bg-white px-2 py-3 text-center transition-all ${
                  active
                    ? "border-primary shadow-[0_0_0_1px_rgba(11,172,161,0.2)]"
                    : "border-secondary/10 hover:border-primary/30"
                }`}
              >
                <span
                  className="inline-flex size-12 items-center justify-center rounded-[8px]"
                  style={{ backgroundColor: accentTint(item.accent, 0.14) }}
                >
                  <CategoryIcon name={item.icon} color={item.accent} className="size-7" />
                </span>
                <span
                  className={`mt-2 line-clamp-2 text-[14px] font-medium leading-tight ${
                    active ? "text-primary" : "text-secondary"
                  }`}
                >
                  {item.name}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      {showRightArrow ? (
        <button
          type="button"
          aria-label="Scroll categories right"
          onClick={() => scrollByCard(1)}
          className="absolute top-1/2 right-0 z-10 inline-flex size-9 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-secondary/10 bg-white text-secondary shadow-[0_4px_12px_rgba(6,60,56,0.1)] transition hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 sm:size-10"
        >
          <Image
            src="/assets/global/svg/page-right.svg"
            alt=""
            width={8}
            height={13}
            unoptimized
            aria-hidden="true"
          />
        </button>
      ) : null}
    </nav>
  );
}
