import {
  DEITY_OPTIONS,
  getListingFilterConfig,
  TEMPLE_TYPE_OPTIONS,
} from "@/src/data/listing-filters";
import type {
  Listing,
  ListingAbout,
  ListingQuickInfoItem,
  ListingRatingBucket,
  ListingReview,
} from "@/src/types/catalog";

export type ResolvedListingDetail = Listing & {
  gallery: string[];
  email: string;
  website: string;
  donateUrl: string;
  about: ListingAbout;
  quickInfo: ListingQuickInfoItem[];
  reviews: ListingReview[];
  ratingBreakdown: ListingRatingBucket[];
};

const PLACE_LABELS: Record<string, { category: string; typeLabel: string }> = {
  temples: { category: "Temple", typeLabel: "Temple Type" },
  gurudwaras: { category: "Gurudwara", typeLabel: "Gurudwara Type" },
  mosques: { category: "Mosque", typeLabel: "Mosque Type" },
  churches: { category: "Church", typeLabel: "Church Type" },
  buddhist: { category: "Buddhist Centre", typeLabel: "Centre Type" },
  spiritual: { category: "Spiritual Centre", typeLabel: "Centre Type" },
  trusts: { category: "Trust", typeLabel: "Trust Type" },
};

function typeLabelFor(listing: Listing) {
  const place = PLACE_LABELS[listing.subcategorySlug] ?? PLACE_LABELS.temples;
  const filterConfig = getListingFilterConfig(listing.subcategorySlug);
  return (
    filterConfig.types.find((option) => option.id === listing.templeType)?.label ??
    TEMPLE_TYPE_OPTIONS.find((option) => option.id === listing.templeType)?.label ??
    listing.categoryLabel ??
    place.category
  );
}

function deityLabelFor(listing: Listing) {
  return DEITY_OPTIONS.find((option) => option.id === listing.deity)?.label ?? listing.deity;
}

function aboutFromListing(listing: Listing): ListingAbout {
  if (listing.about) {
    return listing.about;
  }

  return {
    intro: listing.description?.trim() || undefined,
    sections: [],
  };
}

function quickInfoFromListing(listing: Listing): ListingQuickInfoItem[] {
  if (listing.quickInfo?.length) {
    return listing.quickInfo;
  }

  const place = PLACE_LABELS[listing.subcategorySlug] ?? PLACE_LABELS.temples;
  const deityLabel = deityLabelFor(listing);
  const typeLabel = typeLabelFor(listing);

  return [
    { label: "Category", value: place.category },
    ...(deityLabel ? [{ label: "Deity", value: deityLabel }] : []),
    ...(listing.templeType || listing.categoryLabel
      ? [{ label: place.typeLabel, value: typeLabel }]
      : []),
    ...(listing.locality ? [{ label: "Area / Sector", value: listing.locality }] : []),
    ...(listing.city ? [{ label: "City", value: listing.city }] : []),
    ...(listing.state ? [{ label: "State", value: listing.state }] : []),
    ...(listing.pincode ? [{ label: "Pin code", value: listing.pincode }] : []),
    ...(listing.establishedYear ? [{ label: "Established", value: listing.establishedYear }] : []),
  ];
}

export function resolveListingDetails(listing: Listing): ResolvedListingDetail {
  return {
    ...listing,
    gallery: listing.gallery?.length
      ? listing.gallery
      : listing.imageSrc
        ? [listing.imageSrc]
        : [],
    email: listing.email ?? "",
    website: listing.website ?? "",
    donateUrl: listing.donateUrl ?? "",
    about: aboutFromListing(listing),
    quickInfo: quickInfoFromListing(listing),
    reviews: listing.showReviews === true ? listing.reviews ?? [] : [],
    ratingBreakdown: listing.showReviews === true ? listing.ratingBreakdown ?? [] : [],
  };
}
