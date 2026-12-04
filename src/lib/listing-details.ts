import {
  DEITY_OPTIONS,
  getListingFilterConfig,
  TEMPLE_TYPE_OPTIONS,
} from "@/src/data/listing-filters";
import type {
  Listing,
  ListingAbout,
  ListingRatingBucket,
  ListingReview,
  ListingQuickInfoItem,
} from "@/src/types/catalog";

const TEMPLE_GALLERY = [
  "/assets/categories/temples/temple-iskcon.jpg",
  "/assets/categories/temples/temple-banner.jpg",
  "/assets/categories/temples/temple-shiva.jpg",
  "/assets/categories/temples/temple-hanuman.jpg",
  "/assets/categories/temples/temple-devi.jpg",
];

const REVIEWERS = [
  { name: "Ankit Sharma", avatarSrc: "/assets/home/avatar-2.png", postedAt: "2 days ago" },
  { name: "Priya Mehta", avatarSrc: "/assets/home/avatar-1.png", postedAt: "1 week ago" },
  { name: "Rohit Singh", avatarSrc: "/assets/home/avatar-4.png", postedAt: "2 weeks ago" },
] as const;

type ListingDetailExtra = {
  email?: string;
  website?: string;
  donateUrl?: string;
  gallery?: string[];
  about?: ListingAbout;
  quickInfo?: ListingQuickInfoItem[];
  reviews?: ListingReview[];
  usePublishedDataOnly?: boolean;
};

const LISTING_DETAILS: Record<string, ListingDetailExtra> = {
  "iskcon-temple-chandigarh": {
    email: "info@iskconchandigarh.com",
    website: "www.iskconchandigarh.com",
    donateUrl: "/donate/iskcon-temple-chandigarh",
    about: {
      founded: "Founded in 1966",
      intro:
        "ISKCON, also known as the Hare Krishna movement, is a worldwide spiritual community dedicated to the teachings of Lord Krishna.",
      sections: [
        {
          heading: "Spread Krishna Consciousness",
          body: "ISKCON Temple Chandigarh is dedicated to sharing the teachings of Lord Krishna through kirtan, prasadam, festivals and community seva. Visitors come for daily darshan, Sunday programmes and major celebrations including Janmashtami and Rath Yatra.",
        },
        {
          heading: "Practice Krishna Consciousness",
          body: "The temple offers a peaceful space for prayer, meditation and cultural learning. Regular aarti, bhagavad gita classes and volunteer activities help devotees and first-time visitors experience the temple in a simple, welcoming way.",
        },
      ],
    },
    quickInfo: [
      { label: "Category", value: "Temple" },
      { label: "Deity", value: "Lord Krishna (Sri Sri Radha Madhav)" },
      { label: "Managed By", value: "ISKCON" },
      { label: "Established", value: "1997" },
      { label: "Temple Type", value: "Hare Krishna Temple" },
      { label: "Festivals", value: "Janmashtami, Guru Purnima, Rath Yatra" },
    ],
  },
  "shri-mata-mansa-devi-temple": {
    usePublishedDataOnly: true,
    email: "jaimansadevimaa@gmail.com",
    website: "www.mansadevi.org.in",
    donateUrl: "https://www.mansadevi.org.in/portal/online-donation",
    gallery: ["/assets/categories/temples/mata_mansa_devi/Mata_Mansa_Devi_Ji.jpg"],
    about: {
      founded: "Constructed during 1811-1815",
      intro:
        "Shri Mata Mansa Devi Temple is managed by the Shri Mata Mansa Devi Shrine Board, Panchkula.",
      sections: [
        {
          heading: "Shri Mata Mansa Devi Temple",
          body: "Maharaja Gopal Singh of Manimajra constructed the present main temple of Shri Mansa Devi, which is situated on the Shivalik foothills in village Bilaspur, Tehsil and District Panchkula, during the period 1811-1815.",
        },
        {
          heading: "Patiala Temple",
          body: "At a distance of 200 meters from the main temple is the Patiala temple which was got constructed by Sh. Karam Singh, the then Maharaja Patiala in the year 1840. This temple had the patronage of Manimajra State.",
        },
        {
          heading: "Mandir Timings",
          body: "Summer timings: 4 AM to 10 PM. Winter timings: 5 AM to 9 PM. Bhog time: 11 AM to 11:15 AM daily. Aarti timings (Summer): Morning 4:30 AM to 5:00 AM, Evening 7:00 PM to 7:30 PM. Aarti timings (Winter): Morning 5:30 AM to 6:00 AM, Evening 6:00 PM to 6:30 PM.",
        },
      ],
    },
    quickInfo: [
      { label: "Category", value: "Temple" },
      { label: "Deity", value: "Mata Mansa Devi" },
      { label: "Managed By", value: "Shri Mata Mansa Devi Shrine Board" },
      { label: "Established", value: "1811-1815" },
      { label: "Temple Type", value: "Devi Temple" },
      { label: "Location", value: "Village Bilaspur, Panchkula" },
      { label: "Bhog Time", value: "11:00 AM - 11:15 AM Daily" },
      { label: "Source", value: "mansadevi.org.in" },
    ],
    reviews: [],
  },
};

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

const PLACE_LABELS: Record<string, { category: string; visitHeading: string; typeLabel: string }> = {
  temples: { category: "Temple", visitHeading: "Darshan and aarti", typeLabel: "Temple Type" },
  gurudwaras: { category: "Gurudwara", visitHeading: "Kirtan and langar", typeLabel: "Gurudwara Type" },
  mosques: { category: "Mosque", visitHeading: "Prayer timings", typeLabel: "Mosque Type" },
  churches: { category: "Church", visitHeading: "Service timings", typeLabel: "Church Type" },
  buddhist: { category: "Buddhist Centre", visitHeading: "Meditation hours", typeLabel: "Centre Type" },
  spiritual: { category: "Spiritual Centre", visitHeading: "Session timings", typeLabel: "Centre Type" },
  trusts: { category: "Trust", visitHeading: "Seva and visiting hours", typeLabel: "Trust Type" },
};

export function resolveListingDetails(listing: Listing): ResolvedListingDetail {
  const extra = LISTING_DETAILS[listing.slug] ?? {};
  const publishedOnly = Boolean(extra.usePublishedDataOnly);
  const savedGurudwara = listing.id.startsWith("api-") && listing.subcategorySlug === "gurudwaras";
  const place = PLACE_LABELS[listing.subcategorySlug] ?? PLACE_LABELS.temples;
  const filterConfig = getListingFilterConfig(listing.subcategorySlug);
  const deityLabel =
    DEITY_OPTIONS.find((option) => option.id === listing.deity)?.label ?? "Deity";
  const typeLabel =
    filterConfig.types.find((option) => option.id === listing.templeType)?.label ??
    TEMPLE_TYPE_OPTIONS.find((option) => option.id === listing.templeType)?.label ??
    listing.categoryLabel ??
    place.category;
  const gallery = listing.id.startsWith("api-")
    ? listing.gallery?.length
      ? listing.gallery
      : listing.imageSrc
        ? [listing.imageSrc]
        : []
    : extra.gallery ??
      (listing.gallery?.length
        ? listing.gallery
        : publishedOnly
          ? listing.imageSrc
            ? [listing.imageSrc]
            : []
          : buildGallery(listing.imageSrc));

  return {
    ...listing,
    gallery,
    email: extra.email ?? listing.email ?? (publishedOnly || savedGurudwara ? "" : `${listing.slug.split("-")[0]}@${listing.subcategorySlug}.iinfind.com`),
    website: extra.website ?? listing.website ?? (publishedOnly || savedGurudwara ? "" : "www.iinfind.com"),
    donateUrl: extra.donateUrl ?? listing.donateUrl ?? (publishedOnly || savedGurudwara ? "" : `/donate/${listing.slug}`),
    about: extra.about ?? listing.about ?? {
      founded: publishedOnly || savedGurudwara ? undefined : `A trusted ${typeLabel.toLowerCase()} in ${listing.city}`,
      sections: [
        {
          heading: `Visit ${listing.name}`,
          body: listing.description,
        },
        ...(publishedOnly || savedGurudwara
          ? []
          : [
              {
                heading: place.visitHeading,
                body: `Best time to visit is ${listing.timing ?? "during opening hours"}. ${listing.aarti ? `${listing.scheduleLabel ?? "Schedule"} is at ${listing.aarti}.` : ""} Visitors are welcome for prayer, seva and community programmes.`,
              },
            ]),
      ],
    },
    quickInfo: extra.quickInfo ?? (listing.quickInfo?.length
      ? listing.quickInfo
      : [
      { label: "Category", value: place.category },
      ...(listing.deity ? [{ label: "Deity", value: deityLabel }] : []),
      { label: "Managed By", value: listing.verified ? "Registered Trust" : "Local Committee" },
      { label: place.typeLabel, value: typeLabel },
      { label: "City", value: listing.city },
      ...(listing.distanceKm != null ? [{ label: "Distance", value: `${listing.distanceKm} km away` }] : []),
    ]),
    reviews: extra.reviews ?? (publishedOnly || savedGurudwara ? listing.reviews ?? [] : defaultReviews(listing)),
    ratingBreakdown: publishedOnly || savedGurudwara
      ? listing.ratingBreakdown ?? []
      : extraRatingBreakdown(listing.reviewCount ?? 0),
  };
}

function buildGallery(imageSrc?: string) {
  const images = imageSrc
    ? [imageSrc, ...TEMPLE_GALLERY.filter((src) => src !== imageSrc)]
    : TEMPLE_GALLERY;
  return images.slice(0, 4);
}

function defaultReviews(listing: Listing): ListingReview[] {
  return REVIEWERS.map((reviewer, index) => ({
    id: `${listing.id}-review-${index + 1}`,
    name: reviewer.name,
    avatarSrc: reviewer.avatarSrc,
    rating: index === 2 ? 4 : 5,
    postedAt: reviewer.postedAt,
    comment:
      "A peaceful visit and well maintained premises. The staff were helpful throughout and the atmosphere was welcoming.",
  }));
}

function extraRatingBreakdown(total: number): ListingRatingBucket[] {
  const five = Math.round(total * 0.72);
  const four = Math.round(total * 0.18);
  const three = Math.round(total * 0.06);
  const two = Math.round(total * 0.03);
  const one = Math.max(total - five - four - three - two, 0);

  return [
    { stars: 5, count: five },
    { stars: 4, count: four },
    { stars: 3, count: three },
    { stars: 2, count: two },
    { stars: 1, count: one },
  ];
}
