import type { ReactNode } from "react";
import Image from "next/image";
import HeroContent from "@/src/components/home/HeroContent";
import HeroPopularTags from "@/src/components/home/HeroPopularTags";
import ListingSearchBar from "@/src/components/listings/ListingSearchBar";

type HeroProps = {
  badge?: string;
  title?: ReactNode;
  subtitle?: ReactNode;
  defaultQuery?: string;
  defaultLocation?: string;
  showContent?: boolean;
  showSubtitle?: boolean;
  showPopularTags?: boolean;
};

export default function Hero({
  badge,
  title,
  subtitle,
  defaultQuery,
  defaultLocation,
  showContent = true,
  showSubtitle = true,
  showPopularTags = true,
}: HeroProps) {
  return (
    <section
      className="relative w-full pb-2"
      aria-labelledby={showContent ? "hero-heading" : undefined}
      aria-label={showContent ? undefined : "Search categories"}
    >
      <div className="relative px-5">
        <div
          className={`relative overflow-hidden rounded-[8px] bg-[#eef6f8] ${
            showContent && badge ? "h-[200px]" : "h-[160px]"
          }`}
        >
          <Image
            src="/assets/home/hero-chandigarh.jpg"
            alt=""
            fill
            preload
            sizes="100vw"
            className="object-cover object-center"
          />
          {showContent ? (
            <div className="relative z-10 flex h-full items-top justify-center px-5 py-5">
              <HeroContent
              badge={badge}
              title={title}
              subtitle={subtitle}
              showSubtitle={showSubtitle}
            />
            </div>
          ) : null}
        </div>

        {/* <div className="relative z-10 mx-auto -mt-8 w-full max-w-[920px] sm:-mt-9">
          <ListingSearchBar
            action="/categories"
            defaultQuery={defaultQuery}
            defaultLocation={defaultLocation}
          />
          {showPopularTags ? <HeroPopularTags /> : null}
        </div> */}
      </div>
    </section>
  );
}
