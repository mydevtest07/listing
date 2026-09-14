import ListingCard from "@/src/components/catalog/ListingCard";
import type { Listing } from "@/src/types/catalog";

export default function ListingGrid({ listings }: { listings: Listing[] }) {
  if (listings.length === 0) {
    return (
      <p className="rounded-[18px] border border-dashed border-secondary/20 px-6 py-12 text-center text-secondary/70">
        No listings found yet. Check back soon.
      </p>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {listings.map((listing) => (
        <ListingCard key={listing.id} listing={listing} />
      ))}
    </div>
  );
}
