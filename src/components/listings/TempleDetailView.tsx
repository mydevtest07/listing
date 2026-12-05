import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "@/src/components/catalog/Breadcrumbs";
import ContactInfoRow from "@/src/components/catalog/ContactInfoRow";
import Container from "@/src/components/layout/Container";
import { listingDeityLabel } from "@/src/data/listing-filters";
import CategoryListingCard from "@/src/components/catalog/CategoryListingCard";
import ListingGallery from "@/src/components/listings/ListingGallery";
import StarRating from "@/src/components/listings/StarRating";
import { getSubcategoryHref } from "@/src/lib/catalog";
import type { ResolvedListingDetail } from "@/src/lib/listing-details";
import type { Category, Listing, Subcategory } from "@/src/types/catalog";

type TempleDetailViewProps = {
  listing: ResolvedListingDetail;
  category: Category;
  subcategory: Subcategory;
  similar?: Listing[];
};

export default function TempleDetailView({
  listing,
  category,
  subcategory,
  similar = [],
}: TempleDetailViewProps) {
  const deityLabel = listingDeityLabel(listing);
  const mapsHref = listing.googleMapsUrl
    ? listing.googleMapsUrl
    : listing.latitude != null && listing.longitude != null
      ? `https://www.google.com/maps/search/?api=1&query=${listing.latitude},${listing.longitude}`
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(listing.address)}`;
  const websiteHref = listing.website
    ? listing.website.startsWith("http")
      ? listing.website
      : `https://${listing.website}`
    : "";
  const maxBucket = Math.max(...listing.ratingBreakdown.map((bucket) => bucket.count), 1);
  const showReviews =
    listing.showReviews === true &&
    (listing.reviews.length > 0 || listing.rating != null || subcategory.slug === "gurudwaras");
  const backHref = getSubcategoryHref(category.slug, subcategory.slug);

  return (
    <div className="w-full bg-white pb-14">
      <Container className="">
        <div className="mb-6 flex flex-wrap items-center gap-3 rounded-[10px] bg-[#f8f9fa] px-4 py-3 text-sm">
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 font-medium text-primary transition-colors hover:text-primary-hover"
          >
            <Image
              src="/assets/global/svg/back-arrow.svg"
              alt=""
              width={12}
              height={13}
              unoptimized
              aria-hidden="true"
            />
            Back
          </Link>
          <span className="h-4 w-px bg-secondary/15" aria-hidden="true" />
          <Breadcrumbs
            className="mb-0"
            separator=">"
            items={[
              { label: "Home", href: "/" },
              { label: "Chandigarh", href: "/" },
              { label: subcategory.name, href: backHref },
              { label: listing.name },
            ]}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_360px]">
          <div>
            <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(260px,0.85fr)]">
              {listing.gallery.length > 0 ? (
              <ListingGallery
                images={listing.gallery}
                alt={listing.name}
                seeAllLabel={`View All Photos (${listing.gallery.length})`}
              />
              ) : null}

              <div>
                <h1 className="text-[28px] font-bold leading-tight text-secondary md:text-[32px]">
                  {listing.name}
                </h1>
                {deityLabel || listing.categoryLabel ? (
                  <p className="mt-2 text-base font-medium text-[#e8893a]">
                    {deityLabel ?? listing.categoryLabel}
                  </p>
                ) : null}
                <p className="mt-3 flex items-start gap-2 text-sm text-secondary/70">
                  <PinIcon />
                  {listing.address}
                </p>
                {listing.showReviews === true && listing.rating != null ? (
                  <p className="mt-3 flex items-center gap-2 text-base font-semibold text-secondary">
                    {listing.rating.toFixed(1)}
                    <StarRating
                      value={listing.rating}
                      idPrefix={`${listing.id}-hero`}
                      starClassName="size-4"
                    />
                    <span className="font-normal text-secondary/55">
                      ({listing.reviewCount ?? 0})
                    </span>
                  </p>
                ) : null}

                {listing.timing ? (
                <div className="mt-5 grid grid-cols-1 gap-5 border-t border-secondary/10 pt-4 text-sm">
                  <div>
                    <p className="font-semibold text-secondary">Best to visit</p>
                    <p className="mt-1 text-secondary/70">{listing.timing}</p>
                  </div>
                </div>
                ) : null}

              </div>
            </div>

            {listing.about.founded || listing.about.intro || listing.about.sections.length > 0 ? (
            <section className="mt-10">
              <h2 className="text-2xl font-bold text-secondary">
                About {listing.name}
              </h2>
              {listing.about.founded ? (
                <p className="mt-4 font-semibold text-secondary">
                  {listing.about.founded}
                </p>
              ) : null}
              {listing.about.intro ? (
                <p className="mt-3 text-sm leading-7 text-secondary/70">
                  {listing.about.intro}
                </p>
              ) : null}
              <div className="mt-5 space-y-5">
                {listing.about.sections.map((section) => (
                  <div key={section.heading}>
                    <h3 className="font-semibold text-secondary">{section.heading}</h3>
                    <p className="mt-2 text-sm leading-7 text-secondary/70">
                      {section.body}
                    </p>
                  </div>
                ))}
              </div>
            </section>
            ) : null}

            {showReviews ? (
            <section className="mt-12" id="reviews">
              <h2 className="text-2xl font-bold text-secondary">What Visitor Say</h2>
              <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-4xl font-bold text-secondary">
                    {listing.rating != null ? listing.rating.toFixed(1) : "—"}
                  </p>
                  <StarRating
                    value={listing.rating ?? 0}
                    idPrefix={`${listing.id}-summary`}
                    starClassName="size-4"
                    className="mt-2"
                  />
                  <p className="mt-1 text-sm text-secondary/55">
                    {listing.reviewCount ?? 0} reviews
                  </p>
                </div>

                {listing.ratingBreakdown.length > 0 ? (
                <div className="min-w-[220px] max-w-sm flex-1 space-y-1.5">
                  {listing.ratingBreakdown.map((bucket) => (
                    <div key={bucket.stars} className="flex items-center gap-2 text-xs text-secondary/60">
                      <span className="w-3">{bucket.stars}</span>
                      <span className="h-2 flex-1 overflow-hidden rounded-full bg-secondary/10">
                        <span
                          className="block h-full rounded-full bg-[#f5b942]"
                          style={{ width: `${(bucket.count / maxBucket) * 100}%` }}
                        />
                      </span>
                    </div>
                  ))}
                </div>
                ) : null}

                <Link
                  href="/login"
                  className="inline-flex h-11 shrink-0 items-center justify-center rounded-[10px] border border-primary px-5 text-sm font-semibold text-primary hover:bg-primary/10"
                >
                  Write a Review
                </Link>
              </div>

              {listing.reviews.length > 0 ? (
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {listing.reviews.map((review) => (
                  <article
                    key={review.id}
                    className="rounded-[16px] border border-secondary/10 bg-white p-4 shadow-[0_8px_20px_rgba(6,60,56,0.04)]"
                  >
                    <div className="flex items-center gap-3">
                      {review.avatarSrc ? (
                        <Image
                          src={review.avatarSrc}
                          alt=""
                          width={40}
                          height={40}
                          className="size-10 rounded-full object-cover"
                        />
                      ) : (
                        <span className="flex size-10 items-center justify-center rounded-full bg-secondary/10 font-semibold text-secondary">
                          {review.name.charAt(0)}
                        </span>
                      )}
                      <div>
                        <p className="text-sm font-semibold text-secondary">{review.name}</p>
                        <p className="text-xs text-secondary/50">{review.postedAt}</p>
                      </div>
                    </div>
                    <StarRating
                      value={review.rating}
                      idPrefix={review.id}
                      className="mt-3"
                    />
                    <p className="mt-2 text-sm leading-6 text-secondary/70">
                      {review.comment}
                    </p>
                  </article>
                ))}
              </div>
              ) : null}
            </section>
            ) : null}
          </div>

          <aside className="space-y-5 lg:sticky lg:top-6 lg:self-start">
            <section className="rounded-[16px] border border-secondary/10 bg-white p-5 shadow-[0_8px_24px_rgba(6,60,56,0.08)]">
              <h2 className="text-lg font-bold text-secondary">Contact Information</h2>
              <ul className="mt-4 space-y-3.5 text-secondary">
                {listing.phone ? (
                <ContactInfoRow icon={<PhoneIcon />} label="Phone">
                  <a href={`tel:${listing.phone}`} className="hover:text-primary">
                    {listing.phone}
                  </a>
                </ContactInfoRow>
                ) : null}
                {listing.email ? (
                  <ContactInfoRow icon={<MailIcon />} label="Email">
                    <a href={`mailto:${listing.email}`} className="break-all hover:text-primary">
                      {listing.email}
                    </a>
                  </ContactInfoRow>
                ) : null}
                {listing.website ? (
                  <ContactInfoRow icon={<GlobeIcon />} label="Website">
                    <a href={websiteHref} target="_blank" rel="noreferrer" className="hover:text-primary">
                      {listing.website}
                    </a>
                  </ContactInfoRow>
                ) : null}
              </ul>
              <a
                href={mapsHref}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[10px] bg-primary text-sm font-semibold text-white hover:bg-primary-hover"
              >
                <PinIcon className="text-white" />
                Get Directions
              </a>
              {listing.phone ? (
              <a
                href={`tel:${listing.phone}`}
                className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[10px] border border-primary text-sm font-semibold text-primary hover:bg-primary/10"
              >
                <PhoneIcon />
                Call Now
              </a>
              ) : null}
            </section>

            <section className="rounded-[16px] border border-secondary/10 bg-white p-5 shadow-[0_8px_24px_rgba(6,60,56,0.08)]">
              <h2 className="text-lg font-bold text-secondary">Quick Information</h2>
              <dl className="mt-4 space-y-3">
                {listing.quickInfo.map((item) => (
                  <div key={item.label} className="grid grid-cols-[104px_minmax(0,1fr)] gap-3 text-sm">
                    <dt className="text-secondary/55">{item.label}</dt>
                    <dd className="font-medium text-secondary">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </aside>
        </div>

        {similar.length > 0 ? (
          <section className="mt-14">
            <div className="mb-5 flex items-end justify-between gap-3">
              <h2 className="text-2xl font-bold text-secondary">
                {listing.city
                  ? `See more ${subcategory.name.toLowerCase()} nearby in ${listing.city}`
                  : `See more ${subcategory.name.toLowerCase()} nearby`}
              </h2>
              <Link href={backHref} className="shrink-0 text-sm font-semibold text-primary hover:text-primary-hover">
                View more →
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {similar.slice(0, 4).map((item) => (
                <CategoryListingCard key={item.id} listing={item} />
              ))}
            </div>
          </section>
        ) : null}
      </Container>
    </div>
  );
}

function PinIcon({ className = "text-primary" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`size-4 shrink-0 ${className}`} fill="none" aria-hidden="true">
      <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-primary" fill="none" aria-hidden="true">
      <path
        d="M7.5 3.5h3L11.5 7l-2 1.5a12 12 0 0 0 6 6L17 12.5l3.5 1v3A2.5 2.5 0 0 1 18 19 15.5 15.5 0 0 1 5 6a2.5 2.5 0 0 1 2.5-2.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-primary" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-primary" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.7" />
      <path d="M4 12h16M12 4c2.5 2.8 3.8 5.8 3.8 8S14.5 17.2 12 20c-2.5-2.8-3.8-5.8-3.8-8S9.5 6.8 12 4Z" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}
