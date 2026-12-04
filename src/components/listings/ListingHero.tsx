import Image from "next/image";
import ListingSearchBar from "@/src/components/listings/ListingSearchBar";

type ListingHeroProps = {
  bannerSrc: string;
  searchAction: string;
  defaultQuery?: string;
  defaultLocation?: string;
  queryPlaceholder?: string;
};

export default function ListingHero({
  bannerSrc,
  searchAction,
  defaultQuery,
  defaultLocation,
  queryPlaceholder,
}: ListingHeroProps) {
  return (
    <div className="relative isolate">
      <div className="px-5">
        <div className="relative h-[100px] overflow-hidden rounded-[8px] bg-[#eef6f8]">
          <Image
            key={bannerSrc}
            src={bannerSrc}
            alt=""
            fill
            preload
            unoptimized
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      </div>
      {/* <div className="relative z-10 mx-auto -mt-8 w-full max-w-[920px] px-5 sm:-mt-9">
        <ListingSearchBar
          action={searchAction}
          defaultQuery={defaultQuery}
          defaultLocation={defaultLocation}
          queryPlaceholder={queryPlaceholder}
        />
      </div> */}
    </div>
  );
}
