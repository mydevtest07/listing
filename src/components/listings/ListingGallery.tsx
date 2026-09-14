"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import ShareButton from "@/src/components/listings/ShareButton";

export default function ListingGallery({
  images,
  alt,
  seeAllLabel,
  lightboxSubtitle,
  showThumbnails = true,
  variant = "hero",
}: {
  images: string[];
  alt: string;
  seeAllLabel?: string;
  lightboxSubtitle?: string;
  showThumbnails?: boolean;
  variant?: "hero" | "grid";
}) {
  const photoLabel = seeAllLabel ?? `View All Photos (${images.length})`;
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [direction, setDirection] = useState<1 | -1>(1);
  const current = images[index] ?? images[0];
  const slideClass = direction === 1 ? "slider-in-next" : "slider-in-prev";

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
      if (event.key === "ArrowLeft") {
        go(-1);
      }
      if (event.key === "ArrowRight") {
        go(1);
      }
    };

    document.body.classList.add("overflow-hidden");
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.classList.remove("overflow-hidden");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, images.length]);

  if (!current) {
    return (
      <div className="flex aspect-[16/11] items-center justify-center rounded-[16px] bg-secondary/5 text-3xl font-bold text-secondary/20">
        {alt.charAt(0)}
      </div>
    );
  }

  const go = (nextDirection: -1 | 1) => {
    setDirection(nextDirection);
    setIndex((value) => (value + nextDirection + images.length) % images.length);
  };

  const showImage = (nextIndex: number) => {
    setDirection(nextIndex > index ? 1 : -1);
    setIndex(nextIndex);
  };

  const lightbox = open ? (
    <div className="fixed inset-0 z-[80] flex items-center justify-center px-4 py-10 sm:px-8 sm:py-14">
      <button
        type="button"
        aria-label="Close photos"
        className="absolute inset-0 bg-secondary/55 backdrop-blur-sm"
        onClick={() => setOpen(false)}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${alt} Photos`}
        className="relative z-10 flex w-full max-w-4xl flex-col rounded-[16px] bg-white p-5 shadow-[0_20px_60px_rgba(6,60,56,0.24)] sm:p-6"
      >
        <div className="mb-4 flex shrink-0 items-start justify-between gap-4">
          <div>
            <p className="text-lg font-bold text-secondary">
              {alt} Photos
              <span className="ml-2 text-sm font-normal text-secondary/45">
                {index + 1} / {images.length}
              </span>
            </p>
            <p className="mt-1 text-sm text-secondary/55">
              {lightboxSubtitle ?? `Explore the divine beauty of ${alt}`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary/8 text-lg text-secondary hover:bg-secondary/12"
          >
            ×
          </button>
        </div>

        <div className="relative w-full overflow-hidden rounded-[12px] bg-secondary/5">
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <Image
              key={`lightbox-${current}-${index}`}
              src={current}
              alt={`${alt} ${index + 1}`}
              fill
              sizes="90vw"
              className={`object-cover ${slideClass}`}
            />
          </div>
          {images.length > 1 ? (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() => go(-1)}
                className="absolute top-1/2 left-3 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-secondary shadow-md transition duration-200 hover:scale-105"
              >
                <PageArrow direction="left" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => go(1)}
                className="absolute top-1/2 right-3 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-secondary shadow-md transition duration-200 hover:scale-105"
              >
                <PageArrow direction="right" />
              </button>
            </>
          ) : null}
        </div>

        <div className="mt-4 flex items-end justify-between gap-4">
          <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto pb-1">
            {images.map((src, imageIndex) => {
              const selected = imageIndex === index;
              return (
                <button
                  key={`${src}-${imageIndex}`}
                  type="button"
                  onClick={() => showImage(imageIndex)}
                  aria-label={`Show photo ${imageIndex + 1}`}
                  aria-current={selected}
                  className={`relative h-14 w-[76px] shrink-0 overflow-hidden rounded-[8px] border-2 transition duration-200 ${
                    selected ? "border-primary" : "border-transparent opacity-75 hover:opacity-100"
                  }`}
                >
                  <Image src={src} alt="" fill sizes="76px" className="object-cover" />
                </button>
              );
            })}
          </div>
          <ShareButton title={alt} variant="stacked" />
        </div>
      </div>
    </div>
  ) : null;

  if (variant === "grid") {
    return (
      <>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {images.slice(0, 6).map((src, imageIndex) => (
            <button
              key={`${src}-${imageIndex}`}
              type="button"
              onClick={() => {
                showImage(imageIndex);
                setOpen(true);
              }}
              className="relative aspect-[4/3] overflow-hidden rounded-[12px] bg-secondary/5"
              aria-label={`Open photo ${imageIndex + 1}`}
            >
              <Image src={src} alt={`${alt} ${imageIndex + 1}`} fill sizes="280px" className="object-cover" />
            </button>
          ))}
        </div>
        {images.length > 0 ? (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="mt-3 text-sm font-semibold text-primary hover:text-primary-hover"
          >
            {seeAllLabel ?? `View All Photos (${images.length}) →`}
          </button>
        ) : null}
        {lightbox}
      </>
    );
  }

  const thumbs = images.slice(0, 4);
  const extraCount = images.length - thumbs.length;

  return (
    <>
      <div>
        <div className="relative overflow-hidden rounded-[14px] bg-secondary/5 shadow-[0_8px_24px_rgba(6,60,56,0.08)]">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="relative block aspect-[16/11] w-full overflow-hidden"
            aria-label="See all photos"
          >
            <Image
              key={`hero-${current}-${index}`}
              src={current}
              alt={alt}
              fill
              preload
              sizes="(max-width: 1024px) 100vw, 40vw"
              className={`object-cover ${slideClass}`}
            />
          </button>
          {images.length > 1 ? (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() => go(-1)}
                className="absolute top-1/2 left-3 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-secondary shadow-[0_6px_16px_rgba(6,60,56,0.16)] transition duration-200 hover:scale-105 hover:bg-white"
              >
                <PageArrow direction="left" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => go(1)}
                className="absolute top-1/2 right-3 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-secondary shadow-[0_6px_16px_rgba(6,60,56,0.16)] transition duration-200 hover:scale-105 hover:bg-white"
              >
                <PageArrow direction="right" />
              </button>
            </>
          ) : null}
          {images.length > 1 ? (
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="absolute right-3 bottom-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-secondary shadow-[0_6px_16px_rgba(6,60,56,0.16)] hover:text-primary"
            >
              <GridIcon />
              {photoLabel}
            </button>
          ) : null}
        </div>

        {showThumbnails && images.length > 1 ? (
          <div className="mt-3 grid w-1/2 grid-cols-4 gap-2">
            {thumbs.map((src, imageIndex) => {
              const isLast = imageIndex === thumbs.length - 1 && extraCount > 0;
              const selected = !isLast && imageIndex === index;
              return (
                <button
                  key={`${src}-thumb-${imageIndex}`}
                  type="button"
                  onClick={() => {
                    if (isLast) {
                      setOpen(true);
                      return;
                    }
                    showImage(imageIndex);
                  }}
                  className={`relative aspect-[4/3] overflow-hidden rounded-[4px] bg-secondary/5 ring-2 ${
                    selected ? "ring-primary" : "ring-transparent"
                  }`}
                  aria-label={isLast ? `View all ${images.length} photos` : `Show photo ${imageIndex + 1}`}
                >
                  <Image src={src} alt="" fill sizes="140px" className="object-cover" />
                  {isLast ? (
                    <span className="absolute inset-0 flex items-center justify-center bg-secondary/55 text-sm font-semibold text-white">
                      +{extraCount}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>
      {lightbox}
    </>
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

function GridIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5" fill="none" aria-hidden="true">
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.2" stroke="currentColor" strokeWidth="1.7" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.2" stroke="currentColor" strokeWidth="1.7" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.2" stroke="currentColor" strokeWidth="1.7" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.2" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}
