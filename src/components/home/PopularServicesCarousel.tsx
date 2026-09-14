"use client";

import { useRef, type ReactNode } from "react";
import Image from "next/image";

export default function PopularServicesCarousel({ children }: { children: ReactNode }) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: -1 | 1) => {
    const node = scrollerRef.current;
    if (!node) {
      return;
    }

    const card = node.querySelector("a");
    const delta = card ? card.getBoundingClientRect().width + 20 : 280;
    node.scrollBy({ left: direction * delta, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Previous services"
        onClick={() => scrollByCard(-1)}
        className="absolute top-1/2 left-0 z-10 hidden size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-black/5 bg-[#f2f2f2] text-secondary shadow-[0_6px_16px_rgba(0,0,0,0.08)] transition duration-200 hover:scale-105 hover:bg-white hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 md:inline-flex"
      >
        <PageArrow direction="left" />
      </button>

      <div
        ref={scrollerRef}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>

      <button
        type="button"
        aria-label="Next services"
        onClick={() => scrollByCard(1)}
        className="absolute top-1/2 right-0 z-10 hidden size-11 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-black/5 bg-[#f2f2f2] text-secondary shadow-[0_6px_16px_rgba(0,0,0,0.08)] transition duration-200 hover:scale-105 hover:bg-white hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 md:inline-flex"
      >
        <PageArrow direction="right" />
      </button>
    </div>
  );
}

function PageArrow({ direction }: { direction: "left" | "right" }) {
  return (
    <Image
      src={direction === "left" ? "/assets/global/svg/page-left.svg" : "/assets/global/svg/page-right.svg"}
      alt=""
      width={8}
      height={13}
      unoptimized
      aria-hidden="true"
    />
  );
}
