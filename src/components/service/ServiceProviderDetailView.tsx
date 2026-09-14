import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/src/components/catalog/Breadcrumbs";
import VerifiedBadge from "@/src/components/catalog/VerifiedBadge";
import WhatsAppIcon from "@/src/components/catalog/WhatsAppIcon";
import HospitalIconGrid from "@/src/components/hospital/HospitalIconGrid";
import Container from "@/src/components/layout/Container";
import DirectoryListingCard from "@/src/components/listings/DirectoryListingCard";
import ListingGallery from "@/src/components/listings/ListingGallery";
import ShareButton from "@/src/components/listings/ShareButton";
import StarRating from "@/src/components/listings/StarRating";
import ServiceProviderSidebar from "@/src/components/service/ServiceProviderSidebar";
import ServiceReadMore from "@/src/components/service/ServiceReadMore";
import ServiceSectionNav from "@/src/components/service/ServiceSectionNav";
import ServiceServicesSection from "@/src/components/service/ServiceServicesSection";
import GymFeatureSections from "@/src/components/service/GymFeatureSections";
import { getProfession } from "@/src/data/professional-services";
import { getSubcategoryHref } from "@/src/lib/catalog";
import { whatsappHref } from "@/src/lib/service-provider-details";
import type { Category, Listing, Subcategory } from "@/src/types/catalog";
import type { ResolvedServiceProvider } from "@/src/types/service-provider";

type ServiceProviderDetailViewProps = {
  provider: ResolvedServiceProvider;
  category: Category;
  subcategory: Subcategory;
  parentSubcategory?: Subcategory;
  similar: Listing[];
};

const PROCESS_STEPS = [
  { step: "01", title: "Tell Us Your Requirement" },
  { step: "02", title: "Get a Quote" },
  { step: "03", title: "Schedule a Visit" },
  { step: "04", title: "Get the Work Done" },
];

const CAB_PROCESS_STEPS = [
  { step: "01", title: "Tell Us Your Trip" },
  { step: "02", title: "Get a Fare Quote" },
  { step: "03", title: "Confirm Your Booking" },
  { step: "04", title: "Enjoy Your Ride" },
];

const EVENT_PROCESS_STEPS = [
  { step: "01", title: "Share Your Event Idea" },
  { step: "02", title: "Get a Custom Plan" },
  { step: "03", title: "Confirm Your Booking" },
  { step: "04", title: "Celebrate Your Event" },
];

const GYM_PROCESS_STEPS = [
  { step: "01", title: "Visit or Call the Gym" },
  { step: "02", title: "Choose Your Plan" },
  { step: "03", title: "Start Training" },
  { step: "04", title: "Track Your Progress" },
];

const PETROL_PROCESS_STEPS = [
  { step: "01", title: "Locate the Pump" },
  { step: "02", title: "Check Fuels & Facilities" },
  { step: "03", title: "Visit & Refuel" },
  { step: "04", title: "Pay at Counter" },
];

export default function ServiceProviderDetailView({
  provider,
  category,
  subcategory,
  parentSubcategory,
  similar,
}: ServiceProviderDetailViewProps) {
  const backHref = getSubcategoryHref(category.slug, subcategory.slug);
  const processSteps =
    subcategory.slug === "hire-cab"
      ? CAB_PROCESS_STEPS
      : subcategory.slug === "event-organizers"
        ? EVENT_PROCESS_STEPS
        : subcategory.slug === "gym"
          ? GYM_PROCESS_STEPS
        : subcategory.slug === "petrol-pumps"
          ? PETROL_PROCESS_STEPS
        : PROCESS_STEPS;
  const typeLabel =
    subcategory.slug === "hire-cab"
      ? provider.providerType === "company"
        ? "Cab Company"
        : "Individual Driver"
      : subcategory.slug === "event-organizers"
        ? provider.providerType === "company"
          ? "Event Company"
          : "Independent Planner"
      : subcategory.slug === "real-estate"
        ? provider.providerType === "company"
          ? "Real Estate Company"
          : "Real Estate Agent"
      : subcategory.slug === "banks"
        ? "Bank Branch"
      : subcategory.slug === "education"
        ? provider.categoryLabel?.includes("College")
          ? "College"
          : "School"
      : subcategory.slug === "petrol-pumps"
        ? provider.categoryLabel ?? "Petrol Pump"
      : getProfession(subcategory.slug)
        ? provider.categoryLabel ?? getProfession(subcategory.slug)?.name ?? "Professional"
      : subcategory.slug === "gym"
        ? provider.providerType === "company"
          ? "Gym / Fitness Centre"
          : "Personal Trainer"
      : provider.providerType === "company"
        ? "Company"
        : "Individual / Freelancer";
  const mapsQuery = provider.hidePublicAddress
    ? `${provider.serviceArea}, ${provider.city}`
    : provider.address;
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`;
  const whatsapp = provider.whatsapp ?? provider.phone;
  const maxBucket = Math.max(...provider.ratingBreakdown.map((bucket) => bucket.count), 1);
  const available = provider.availableToday || provider.isOpen;
  const availabilityLabel =
    subcategory.slug === "petrol-pumps"
      ? provider.isOpen
        ? "Open Now"
        : "Closed"
      : provider.availableToday
        ? "Available Today"
        : provider.isOpen
          ? "Available Now"
          : "Currently Unavailable";

  const factItems = [
    subcategory.slug === "petrol-pumps" && provider.categoryLabel
      ? { label: "Brand", value: provider.categoryLabel }
      : null,
    subcategory.slug === "petrol-pumps"
      ? { label: "Type", value: "Petrol Pump" }
      : null,
    subcategory.slug === "petrol-pumps"
      ? {
          label: "Operating Status",
          value: available ? (provider.isOpen ? "Open Now" : "Available") : "Closed",
        }
      : null,
    subcategory.slug === "petrol-pumps" && provider.timing
      ? { label: "Operating Hours", value: provider.timing }
      : null,
    subcategory.slug === "petrol-pumps"
      ? { label: "24×7 Availability", value: provider.is24x7 ? "Yes" : "No" }
      : null,
    subcategory.slug === "petrol-pumps"
      ? { label: "Verified Status", value: provider.verified ? "Verified" : "Unverified" }
      : null,
    provider.establishedYear ? { label: "Established", value: provider.establishedYear } : null,
    provider.teamSize ? { label: "Team Size", value: provider.teamSize } : null,
    provider.experience ? { label: "Experience", value: provider.experience } : null,
    provider.jobsCompleted
      ? {
          label:
            subcategory.slug === "hire-cab"
              ? "Trips Completed"
              : subcategory.slug === "event-organizers"
                ? "Events Completed"
                : subcategory.slug === "gym"
                  ? "Members Trained"
              : provider.providerType === "company"
                ? "Projects Completed"
                : "Jobs Completed",
          value: provider.jobsCompleted,
        }
      : null,
    provider.languages?.length ? { label: "Languages", value: provider.languages.join(", ") } : null,
  ].filter((item): item is { label: string; value: string } => Boolean(item));

  const isGym = subcategory.slug === "gym";
  const gymTypes =
    provider.serviceCategories.find((group) => group.id === "gym-type")?.items ??
    provider.offeredServices.filter((item) =>
      [
        "gym",
        "fitness",
        "crossfit",
        "yoga",
        "zumba",
        "pt",
        "group",
        "cardio",
        "strength",
        "home",
        "weight-loss",
      ].includes(item.id),
    );
  const gymAmenities =
    provider.serviceCategories.find((group) => group.id === "amenities")?.items ??
    provider.offeredServices.filter((item) =>
      ["ac", "parking", "locker", "shower", "steam", "24x7"].includes(item.id),
    );

  const sections = [
    "overview",
    isGym
      ? gymTypes.length || gymAmenities.length
        ? "services"
        : null
      : provider.offeredServices.length
        ? "services"
        : null,
    provider.serviceAreas.length ? "areas" : null,
    provider.reviewCount ? "reviews" : null,
    "location",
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
              { label: "Chandigarh", href: "/" },
              { label: category.name, href: `/categories/${category.slug}` },
              ...(parentSubcategory && parentSubcategory.slug !== "fuel-energy"
                ? [
                    {
                      label: parentSubcategory.name,
                      href: getSubcategoryHref(category.slug, parentSubcategory.slug),
                    },
                  ]
                : []),
              { label: subcategory.name, href: backHref },
              { label: provider.name },
            ]}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_360px]">
          <div>
            <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(260px,0.85fr)]">
              <ListingGallery
                images={provider.gallery}
                alt={provider.name}
                showThumbnails
                seeAllLabel={`View All Photos (${provider.gallery.length})`}
                lightboxSubtitle={`Explore work by ${provider.name}`}
              />

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-[28px] font-bold leading-tight text-secondary md:text-[32px]">
                    {provider.name} in {provider.city}
                  </h1>
                  {provider.verified ? <VerifiedBadge /> : null}
                </div>
                <p className="mt-2 text-base font-medium text-[#e8893a]">{typeLabel}</p>
                
                {provider.rating != null ? (
                  <p className="mt-3 flex items-center gap-2 text-base font-semibold text-secondary">
                    {provider.rating.toFixed(1)}
                    <StarRating value={provider.rating} idPrefix={`${provider.id}-hero`} starClassName="size-4" />
                    <a href="#reviews" className="font-normal text-secondary/55 hover:text-primary">
                      ({provider.reviewCount ?? 0} Reviews)
                    </a>
                  </p>
                ) : null}
                <p className="mt-3 flex items-start gap-2 text-sm text-secondary/70">
                  <PinIcon />
                  {provider.hidePublicAddress
                    ? `Serves ${provider.serviceArea}`
                    : provider.address}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
                  <span className={`inline-flex items-center gap-1.5 font-medium ${available ? "text-[#1f8a4c]" : "text-secondary/50"}`}>
                    <span className={`size-1.5 rounded-full ${available ? "bg-[#1f8a4c]" : "bg-secondary/35"}`} />
                    {availabilityLabel}
                  </span>
                  {provider.responseTime ? (
                    <span className="text-secondary/60">{provider.responseTime}</span>
                  ) : null}
                </div>
                {provider.offeredServices.length > 0 ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {provider.offeredServices.slice(0, 6).map((item) => (
                      <span
                        key={item.id}
                        className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary"
                      >
                        {item.name}
                      </span>
                    ))}
                  </div>
                ) : null}
                <div className="mt-5 grid grid-cols-2 gap-2 lg:hidden">
                  <a
                    href={`tel:${provider.phone}`}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] border border-primary text-sm font-semibold text-primary hover:bg-primary/10"
                  >
                    <Image src="/assets/global/svg/call.svg" alt="" width={16} height={16} unoptimized aria-hidden="true" />
                    Call Now
                  </a>
                  <a
                    href={whatsappHref(whatsapp)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-1.5 rounded-[10px] bg-primary text-sm font-semibold text-white hover:bg-primary-hover"
                  >
                    <WhatsAppIcon className="size-4" />
                    WhatsApp
                  </a>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-4">
                  <a
                    href={whatsappHref(whatsapp)}
                    target="_blank"
                    rel="noreferrer"
                    className="hidden items-center gap-1.5 text-sm font-medium text-secondary/70 hover:text-primary lg:inline-flex"
                  >
                    <WhatsAppIcon className="size-4" />
                    WhatsApp
                  </a>
                  <ShareButton title={provider.name} />
                </div>
              </div>
            </div>

            <div className="mt-8">
              <ServiceSectionNav
                sections={sections}
                serviceLabel={
                  subcategory.slug === "petrol-pumps" ? "Fuels & Services" : "Services"
                }
              />
            </div>

            <section id="overview" className="scroll-mt-16">
              <h2 className="text-2xl font-bold text-secondary">
                {subcategory.slug === "hire-cab" ||
                subcategory.slug === "event-organizers" ||
                subcategory.slug === "gym"
                  ? `About ${provider.name}`
                  : subcategory.slug === "petrol-pumps"
                    ? "About this Petrol Pump"
                  : "About"}
              </h2>
              <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.8fr)]">
                <ServiceReadMore text={provider.fullDescription} />
                {factItems.length > 0 ? (
                  <div className="grid grid-cols-2 gap-3">
                    {factItems.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-[12px] border border-secondary/10 bg-[#f8f9fa] p-3 transition duration-200 hover:-translate-y-0.5 hover:border-primary/25 hover:bg-white hover:shadow-[0_8px_18px_rgba(6,60,56,0.08)]"
                      >
                        <p className="text-xs text-secondary/50">{item.label}</p>
                        <p className="mt-1 text-sm font-semibold text-secondary">{item.value}</p>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            </section>

            {isGym ? (
              <GymFeatureSections
                gymTypes={gymTypes}
                amenities={gymAmenities}
                availableToday={Boolean(provider.availableToday || provider.isOpen)}
                is24x7={Boolean(provider.is24x7)}
                hasAdvanceBooking={Boolean(provider.hasOffers ?? true)}
              />
            ) : provider.offeredServices.length > 0 ? (
              <ServiceServicesSection
                services={provider.offeredServices}
                categories={provider.serviceCategories}
                title={
                  subcategory.slug === "petrol-pumps" ? "Fuels & Services" : "Services Offered"
                }
                viewAllLabel={
                  subcategory.slug === "petrol-pumps" ? "View All Fuels & Services →" : undefined
                }
                modalTitle={subcategory.slug === "petrol-pumps" ? "Fuels & Services" : undefined}
                modalSubtitle={
                  subcategory.slug === "petrol-pumps"
                    ? "Browse fuels, services and facilities available at this petrol pump."
                    : undefined
                }
              />
            ) : null}

            {provider.serviceAreas.length > 0 ? (
              <section id="areas" className="mt-12 scroll-mt-16">
                <h2 className="text-2xl font-bold text-secondary">Areas Served</h2>
                {provider.serviceArea ? (
                  <p className="mt-2 text-sm text-secondary/65">
                    Service Area: {provider.serviceArea}
                  </p>
                ) : null}
                <div className="mt-4 flex flex-wrap gap-2">
                  {provider.serviceAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full bg-primary/8 px-3 py-1.5 text-sm font-medium text-primary"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </section>
            ) : null}

            {provider.benefits.length > 0 ? (
              <section className="mt-12">
                <h2 className="text-2xl font-bold text-secondary">Why Choose Us</h2>
                <div className="mt-4">
                  <HospitalIconGrid items={provider.benefits} />
                </div>
              </section>
            ) : null}

            <section className="mt-12">
              <h2 className="text-2xl font-bold text-secondary">How It Works</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {processSteps.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-[12px] border border-secondary/10 bg-[#f8f9fa] p-4"
                  >
                    <p className="text-xs font-semibold text-primary">Step {item.step}</p>
                    <p className="mt-1 text-sm font-semibold text-secondary">{item.title}</p>
                  </div>
                ))}
              </div>
            </section>

            {provider.reviews.length > 0 ? (
              <section id="reviews" className="mt-12 scroll-mt-16">
                <h2 className="text-2xl font-bold text-secondary">Reviews & Ratings</h2>
                <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="text-4xl font-bold text-secondary">{provider.rating != null ? provider.rating.toFixed(1) : "—"}</p>
                    <StarRating value={provider.rating ?? 0} idPrefix={`${provider.id}-summary`} className="mt-2" />
                    <p className="mt-1 text-sm text-secondary/55">{provider.reviewCount} reviews</p>
                  </div>
                  <div className="min-w-[220px] max-w-sm flex-1 space-y-1.5">
                    {provider.ratingBreakdown.map((bucket) => (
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
                  <Link
                    href="/login"
                    className="inline-flex h-11 shrink-0 items-center justify-center rounded-[10px] border border-primary px-5 text-sm font-semibold text-primary hover:bg-primary/10"
                  >
                    Write a Review
                  </Link>
                </div>
                <div className="mt-8 grid gap-4 md:grid-cols-3">
                  {provider.reviews.map((review) => (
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

            <section id="location" className="mt-12 scroll-mt-16">
              <h2 className="text-2xl font-bold text-secondary">
                {subcategory.slug === "hire-cab"
                  ? "Pickup Location"
                  : subcategory.slug === "gym"
                    ? "Gym Location"
                    : "Service Location"}
              </h2>
              <p className="mt-3 text-sm text-secondary/70">
                {provider.hidePublicAddress
                  ? `Serves ${provider.serviceArea}`
                  : provider.address}
              </p>
              <div className="mt-4 overflow-hidden rounded-[16px] border border-secondary/10">
                <iframe
                  title={`${provider.name} location`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(mapsQuery)}&z=15&output=embed`}
                  className="h-64 w-full border-0"
                  loading="lazy"
                />
              </div>
              <a
                href={mapsHref}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex h-11 items-center justify-center gap-2 rounded-[10px] border border-primary px-4 text-sm font-semibold text-primary hover:bg-primary/10"
              >
                Get Directions
              </a>
            </section>

            {provider.relatedServices.length > 0 ? (
              <section className="mt-12">
                <h2 className="text-2xl font-bold text-secondary">You may also need</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {provider.relatedServices.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-full border border-secondary/12 bg-white px-3.5 py-1.5 text-sm font-medium text-secondary hover:border-primary/30 hover:text-primary"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          <ServiceProviderSidebar provider={provider} />
        </div>

        {similar.length > 0 ? (
          <section className="mt-14">
            <div className="mb-5 flex items-end justify-between gap-3">
              <h2 className="text-2xl font-bold text-secondary">
                Similar {subcategory.name} Services in {provider.city}
              </h2>
              <Link href={backHref} className="text-sm font-semibold text-primary hover:text-primary-hover">
                View More →
              </Link>
            </div>
            <div className="space-y-4">
              {similar.slice(0, 3).map((listing) => (
                <DirectoryListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          </section>
        ) : null}
      </Container>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-secondary/10 bg-white p-3 lg:hidden">
        <div className="grid grid-cols-2 gap-2">
          <a
            href={`tel:${provider.phone}`}
            className="inline-flex h-11 items-center justify-center rounded-[10px] border border-primary text-sm font-semibold text-primary"
          >
            Call
          </a>
          <a
            href={whatsappHref(whatsapp)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-[10px] bg-primary text-sm font-semibold text-white"
          >
            <WhatsAppIcon className="size-4" />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 size-4 shrink-0 text-secondary/45" fill="none" aria-hidden="true">
      <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}
