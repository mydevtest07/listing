import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/src/components/catalog/Breadcrumbs";
import ListingCard from "@/src/components/catalog/ListingCard";
import VerifiedBadge from "@/src/components/catalog/VerifiedBadge";
import HospitalDepartmentsSection from "@/src/components/hospital/HospitalDepartmentsSection";
import HospitalDoctorsSection from "@/src/components/hospital/HospitalDoctorsSection";
import HospitalIconGrid from "@/src/components/hospital/HospitalIconGrid";
import HospitalSectionNav from "@/src/components/hospital/HospitalSectionNav";
import HospitalSidebar from "@/src/components/hospital/HospitalSidebar";
import Container from "@/src/components/layout/Container";
import ListingGallery from "@/src/components/listings/ListingGallery";
import ShareButton from "@/src/components/listings/ShareButton";
import StarRating from "@/src/components/listings/StarRating";
import { getSubcategoryHref } from "@/src/lib/catalog";
import type { Category, Listing, Subcategory } from "@/src/types/catalog";
import type { ResolvedHospitalDetail } from "@/src/types/hospital";

type HospitalDetailViewProps = {
  hospital: ResolvedHospitalDetail;
  category: Category;
  subcategory: Subcategory;
  similar: Listing[];
};

export default function HospitalDetailView({
  hospital,
  category,
  subcategory,
  similar,
}: HospitalDetailViewProps) {
  const backHref = getSubcategoryHref(category.slug, subcategory.slug);
  const mapQuery = hospital.latitude != null && hospital.longitude != null
    ? `${hospital.latitude},${hospital.longitude}`
    : hospital.address;
  const hasMapLocation = Boolean(hospital.googleMapsUrl || mapQuery.trim());
  const hasMapEmbed = Boolean(mapQuery.trim());
  const mapsHref = hospital.googleMapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;
  const maxBucket = Math.max(...hospital.ratingBreakdown.map((bucket) => bucket.count), 1);
  const factItems = [
    hospital.establishedYear ? { label: "Established", value: hospital.establishedYear } : null,
    hospital.categoryLabel ? { label: "Hospital Type", value: hospital.categoryLabel } : null,
    hospital.ownership ? { label: "Ownership", value: hospital.ownership } : null,
    hospital.totalBeds ? { label: "Total Beds", value: hospital.totalBeds } : null,
    hospital.staffCount ? { label: "Staff", value: hospital.staffCount } : null,
    hospital.icuBeds ? { label: "ICU Beds", value: hospital.icuBeds } : null,
    hospital.accreditation ? { label: "Accreditation", value: hospital.accreditation } : null,
    hospital.emergencyAvailable
      ? { label: "Emergency", value: hospital.emergencyHours || (hospital.hospitalData?.emergency_availability === "24×7" ? "24×7" : "Available") }
      : null,
    hospital.ambulanceAvailable ? { label: "Ambulance", value: "Available" } : null,
  ].filter((item): item is { label: string; value: string } => Boolean(item));
  const hasOverview = Boolean(hospital.fullDescription || hospital.description || factItems.length);

  const sections = [
    hasOverview ? "overview" : null,
    hospital.departments.length ? "departments" : null,
    hospital.centersOfExcellence.length ? "centres" : null,
    hospital.doctors.length ? "doctors" : null,
    hospital.services.length ? "services" : null,
    hospital.treatments.length ? "treatments" : null,
    hospital.facilities.length ? "facilities" : null,
    hospital.weeklyTimings.length || hospital.serviceTimings.length ? "timings" : null,
    hospital.reviews.length ? "reviews" : null,
    hasMapLocation || hospital.address ? "location" : null,
    hospital.branches.length ? "branches" : null,
  ].filter((item): item is string => Boolean(item));

  return (
    <div className="w-full bg-white pb-20 lg:pb-14">
      <Container>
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
            items={[
              { label: "Home", href: "/" },
              { label: category.name, href: `/categories/${category.slug}` },
              { label: subcategory.name, href: backHref },
              { label: hospital.name },
            ]}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_360px]">
          <div>
            <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(260px,0.85fr)]">
              <ListingGallery
                images={hospital.gallery}
                alt={hospital.name}
                seeAllLabel={`View All Photos (${hospital.gallery.length})`}
                lightboxSubtitle={`Explore ${hospital.name}`}
              />

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-[28px] font-bold leading-tight text-secondary md:text-[32px]">
                    {hospital.name}
                  </h1>
                  {hospital.verified ? <VerifiedBadge /> : null}
                </div>
                {hospital.categoryLabel ? (
                  <p className="mt-2 text-base font-medium text-[#e8893a]">{hospital.categoryLabel}</p>
                ) : null}
                {hospital.rating != null && hospital.reviewCount != null ? (
                  <p className="mt-3 flex items-center gap-2 text-base font-semibold text-secondary">
                    {hospital.rating.toFixed(1)}
                    <StarRating value={hospital.rating} idPrefix={`${hospital.id}-hero`} starClassName="size-4" />
                    <a href="#reviews" className="font-normal text-secondary/55 hover:text-primary">
                      ({hospital.reviewCount ?? 0} Reviews)
                    </a>
                  </p>
                ) : null}
                {hospital.tagline ? (
                  <p className="mt-3 font-semibold text-secondary">{hospital.tagline}</p>
                ) : null}
                {hospital.description ? <p className="mt-2 text-sm leading-6 text-secondary/70">{hospital.description}</p> : null}
                {hospital.highlights.length > 0 ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {hospital.highlights.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                ) : null}
                <div className="mt-5">
                  <ShareButton title={hospital.name} />
                </div>
              </div>
            </div>

            <div className="mt-8">
              <HospitalSectionNav sections={sections} />
            </div>

            {hasOverview ? <section id="overview" className="scroll-mt-16">
              <h2 className="text-2xl font-bold text-secondary">About Hospital</h2>
              <div className="mt-4 flex flex-col gap-6">
                {hospital.fullDescription || hospital.description ? (
                  <p className="text-sm leading-7 text-secondary/70">{hospital.fullDescription || hospital.description}</p>
                ) : null}
                {factItems.length > 0 ? (
                  <div className="grid grid-cols-5 gap-3">
                    {factItems.map((item) => (
                      <div key={item.label} className="rounded-[12px] border border-secondary/10 bg-[#f8f9fa] p-3 transition duration-200 hover:-translate-y-0.5 hover:border-primary/25 hover:bg-white hover:shadow-[0_8px_18px_rgba(6,60,56,0.08)]">
                        <p className="text-xs text-secondary/50">{item.label}</p>
                        <p className="mt-1 text-sm font-semibold text-secondary">{item.value}</p>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            </section> : null}

            {hospital.departments.length > 0 ? (
              <HospitalDepartmentsSection departments={hospital.departments} />
            ) : null}

            {hospital.centersOfExcellence.length > 0 ? (
              <section id="centres" className="mt-12 scroll-mt-16">
                <h2 className="text-2xl font-bold text-secondary">Centres of Excellence</h2>
                <div className="mt-4">
                  <HospitalIconGrid items={hospital.centersOfExcellence} />
                </div>
              </section>
            ) : null}

            {hospital.doctors.length > 0 ? (
              <HospitalDoctorsSection
                doctors={hospital.doctors}
                hospitalName={hospital.name}
                hospitalPhone={hospital.phone}
              />
            ) : null}

            {hospital.services.length > 0 ? (
              <section id="services" className="mt-12 scroll-mt-16">
                <div className="mb-4 flex items-end justify-between gap-3">
                  <h2 className="text-2xl font-bold text-secondary">
                    {hospital.treatments.length > 0 ? "Services" : "Services & Treatments"}
                  </h2>
                </div>
                <HospitalIconGrid items={hospital.services} />
              </section>
            ) : null}

            {hospital.treatments.length > 0 ? (
              <section id="treatments" className="mt-12 scroll-mt-16">
                <h2 className="text-2xl font-bold text-secondary">Treatments</h2>
                <div className="mt-4">
                  <HospitalIconGrid items={hospital.treatments} />
                </div>
              </section>
            ) : null}

            {hospital.facilities.length > 0 ? (
              <section id="facilities" className="mt-12 scroll-mt-16">
                <div className="mb-4 flex items-end justify-between gap-3">
                  <h2 className="text-2xl font-bold text-secondary">Facilities</h2>
                </div>
                <HospitalIconGrid items={hospital.facilities} />
              </section>
            ) : null}

            {hospital.weeklyTimings.length > 0 || hospital.serviceTimings.length > 0 ? (
              <section id="timings" className="mt-12 scroll-mt-16">
                <h2 className="text-2xl font-bold text-secondary">Hospital Timings</h2>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {hospital.weeklyTimings.length > 0 ? (
                    <div className="rounded-[16px] border border-secondary/10 bg-white p-5">
                      {hospital.weeklyTimings.map((item) => (
                        <div key={item.day} className="flex items-center justify-between gap-3 border-b border-secondary/8 py-2 last:border-b-0">
                          <span className="text-sm font-medium text-secondary">{item.day}</span>
                          <span className={`text-sm ${item.hours.toLowerCase().includes("emergency") ? "font-semibold text-[#c2410c]" : "text-secondary/70"}`}>
                            {item.hours}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : null}
                  {hospital.serviceTimings.length > 0 ? (
                    <div className="rounded-[16px] border border-secondary/10 bg-white p-5">
                      {hospital.serviceTimings.map((item) => (
                        <div key={item.label} className="flex items-center justify-between gap-3 border-b border-secondary/8 py-2 last:border-b-0">
                          <span className="text-sm font-medium text-secondary">{item.label}</span>
                          <span className="text-sm text-secondary/70">{item.hours}</span>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              </section>
            ) : null}

            {hasMapLocation || hospital.address ? <section id="location" className="mt-12 scroll-mt-16">
              <h2 className="text-2xl font-bold text-secondary">Location</h2>
              <p className="mt-3 text-sm text-secondary/70">{hospital.address}</p>
              {hospital.locality ? <p className="text-sm text-secondary/55">{hospital.locality}</p> : null}
              {hasMapEmbed ? (
                <div className="mt-4 overflow-hidden rounded-[16px] border border-secondary/10">
                  <iframe
                    title={`${hospital.name} location`}
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=15&output=embed`}
                    className="h-64 w-full border-0"
                    loading="lazy"
                  />
                </div>
              ) : null}
              {hasMapLocation ? (
                <>
                  <a
                    href={mapsHref}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex h-11 items-center justify-center gap-2 rounded-[10px] border border-primary px-4 text-sm font-semibold text-primary hover:bg-primary/10"
                  >
                    Get Directions
                  </a>
                </>
              ) : null}
            </section> : null}

            {hospital.branches.length > 0 ? (
              <section id="branches" className="mt-12 scroll-mt-16">
                <h2 className="text-2xl font-bold text-secondary">Hospital Branches</h2>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {hospital.branches.map((branch) => (
                    <article
                      key={branch.id}
                      className="rounded-[16px] border border-secondary/10 bg-white p-5 shadow-[0_8px_20px_rgba(6,60,56,0.04)]"
                    >
                      <h3 className="text-lg font-semibold text-secondary">{branch.name}</h3>
                      <p className="mt-2 text-sm text-secondary/70">{branch.address}</p>
                      <p className="mt-1 text-sm text-secondary/55">{branch.city}</p>
                      <p className="mt-3 text-sm">
                        <a href={`tel:${branch.phone}`} className="font-medium text-primary hover:text-primary-hover">
                          {branch.phone}
                        </a>
                      </p>
                      {branch.helpline ? (
                        <p className="mt-1 text-sm text-secondary/70">Helpline: {branch.helpline}</p>
                      ) : null}
                      {branch.href ? (
                        <Link href={branch.href} className="mt-3 inline-flex text-sm font-semibold text-primary hover:text-primary-hover">
                          View Details →
                        </Link>
                      ) : null}
                    </article>
                  ))}
                </div>
              </section>
            ) : null}

            {hospital.reviews.length > 0 ? (
              <section id="reviews" className="mt-12 scroll-mt-16">
                <h2 className="text-2xl font-bold text-secondary">Reviews & Ratings</h2>
                <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  {hospital.rating != null ? (
                    <div>
                      <p className="text-4xl font-bold text-secondary">{hospital.rating.toFixed(1)}</p>
                      <StarRating value={hospital.rating} idPrefix={`${hospital.id}-summary`} className="mt-2" />
                      <p className="mt-1 text-sm text-secondary/55">{hospital.reviewCount ?? 0} reviews</p>
                    </div>
                  ) : null}
                  <div className="min-w-[220px] max-w-sm flex-1 space-y-1.5">
                    {hospital.ratingBreakdown.map((bucket) => (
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
                </div>
                <div className="mt-8 grid gap-4 md:grid-cols-3">
                  {hospital.reviews.map((review) => (
                    <article
                      key={review.id}
                      className="rounded-[16px] border border-secondary/10 bg-white p-4 shadow-[0_8px_20px_rgba(6,60,56,0.04)]"
                    >
                      <div className="flex items-center gap-3">
                        {review.avatarSrc ? (
                          <Image src={review.avatarSrc} alt="" width={40} height={40} className="size-10 rounded-full object-cover" />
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
                      <StarRating value={review.rating} idPrefix={review.id} className="mt-3" />
                      <p className="mt-2 text-sm leading-6 text-secondary/70">{review.comment}</p>
                    </article>
                  ))}
                </div>
              </section>
            ) : null}

          </div>

          <HospitalSidebar hospital={hospital} />
        </div>

        {similar.length > 0 ? (
          <section className="mt-14">
            <div className="mb-5 flex items-end justify-between gap-3">
              <h2 className="text-2xl font-bold text-secondary">Similar Hospitals in {hospital.city}</h2>
              <Link href={backHref} className="text-sm font-semibold text-primary hover:text-primary-hover">
                View More Hospitals →
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {similar.slice(0, 4).map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          </section>
        ) : null}
      </Container>

      {hospital.phone || hasMapLocation || hospital.appointmentUrl ? (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-secondary/10 bg-white p-3 lg:hidden">
          <div className="flex gap-2">
            {hospital.phone ? (
              <a
                href={`tel:${hospital.phone}`}
                className="inline-flex h-11 flex-1 items-center justify-center rounded-[10px] border border-primary text-sm font-semibold text-primary"
              >
                Call
              </a>
            ) : null}
            {hasMapLocation ? (
              <a
                href={mapsHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 flex-1 items-center justify-center rounded-[10px] border border-primary text-sm font-semibold text-primary"
              >
                Directions
              </a>
            ) : null}
            {hospital.appointmentUrl ? (
              <a
                href={hospital.appointmentUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 flex-1 items-center justify-center rounded-[10px] bg-primary text-sm font-semibold text-white"
              >
                Book
              </a>
            ) : hospital.phone ? (
              <a
                href={`tel:${hospital.phone}`}
                className="inline-flex h-11 flex-1 items-center justify-center rounded-[10px] bg-primary text-sm font-semibold text-white"
              >
                Call
              </a>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
