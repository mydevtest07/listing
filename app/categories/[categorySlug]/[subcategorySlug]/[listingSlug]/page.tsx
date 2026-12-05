import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/src/components/catalog/Breadcrumbs";
import ListingGrid from "@/src/components/catalog/ListingGrid";
import Container from "@/src/components/layout/Container";
import HospitalDetailView from "@/src/components/hospital/HospitalDetailView";
import TempleDetailView from "@/src/components/listings/TempleDetailView";
import ServiceProviderDetailView from "@/src/components/service/ServiceProviderDetailView";
import {
  getListingBySlug,
  getListings,
  getSubcategory,
  getSubcategoryHref,
} from "@/src/lib/catalog";
import { resolveHospitalDetails } from "@/src/lib/hospital-details";
import { resolveListingDetails } from "@/src/lib/listing-details";
import { resolveServiceProviderDetails } from "@/src/lib/service-provider-details";
import { getImplementedProfessionSlugs, getProfession } from "@/src/data/professional-services";

export const dynamic = "force-dynamic";

const PROFESSIONAL_SLUGS = new Set(getImplementedProfessionSlugs());

type ListingPageProps = {
  params: Promise<{
    categorySlug: string;
    subcategorySlug: string;
    listingSlug: string;
  }>;
};

export async function generateStaticParams() {
  const listings = await getListings();

  return listings.map((listing) => ({
    categorySlug: listing.categorySlug,
    subcategorySlug: listing.subcategorySlug,
    listingSlug: listing.slug,
  }));
}

export async function generateMetadata({
  params,
}: ListingPageProps): Promise<Metadata> {
  const { categorySlug, subcategorySlug, listingSlug } = await params;
  const listing = await getListingBySlug(
    categorySlug,
    subcategorySlug,
    listingSlug,
  );

  if (!listing) {
    return { title: "Listing | Iinfind" };
  }

  const serviceTitle =
    listing.subcategorySlug === "plumber" ||
    listing.subcategorySlug === "electrician" ||
    listing.subcategorySlug === "ac-repair" ||
    listing.subcategorySlug === "washing-machine-repair" ||
    listing.subcategorySlug === "refrigerator-repair" ||
    listing.subcategorySlug === "ro-service" ||
    listing.subcategorySlug === "lpg-gas-services" ||
    listing.subcategorySlug === "geyser-repair" ||
    listing.subcategorySlug === "home-cleaning" ||
    listing.subcategorySlug === "hire-cab" ||
    listing.subcategorySlug === "event-organizers" ||
    listing.subcategorySlug === "real-estate" ||
    listing.subcategorySlug === "banks" ||
    listing.subcategorySlug === "education" ||
    listing.subcategorySlug === "gym" ||
    listing.subcategorySlug === "packer-mover" ||
    listing.subcategorySlug === "petrol-pumps" ||
    listing.subcategorySlug === "internet-telecom-services" ||
    PROFESSIONAL_SLUGS.has(listing.subcategorySlug)
      ? listing.providerType === "individual"
        ? `${listing.name} - ${
            getProfession(listing.subcategorySlug)?.name ??
            (listing.subcategorySlug === "electrician"
              ? "Electrician"
              : listing.subcategorySlug === "hire-cab"
                ? "Cab Service"
                : listing.subcategorySlug === "event-organizers"
                  ? "Event Organizer"
                  : listing.subcategorySlug === "real-estate"
                    ? "Real Estate Agent"
                  : listing.subcategorySlug === "gym"
                    ? "Personal Trainer"
                    : listing.subcategorySlug === "packer-mover"
                      ? "Packer & Mover"
                      : listing.subcategorySlug === "ac-repair"
                        ? "AC Technician"
                        : listing.subcategorySlug === "washing-machine-repair"
                          ? "Washing Machine Technician"
                          : listing.subcategorySlug === "refrigerator-repair"
                            ? "Refrigerator Technician"
                            : listing.subcategorySlug === "ro-service"
                              ? "RO Technician"
                              : listing.subcategorySlug === "lpg-gas-services"
                                ? "LPG Gas Service"
                                : listing.subcategorySlug === "geyser-repair"
                                  ? "Geyser Technician"
                                  : listing.subcategorySlug === "home-cleaning"
                                    ? "Home Cleaner"
                                    : "Plumber")
          } in ${listing.city} | Iinfind`
        : `${listing.name} in ${listing.city} | Iinfind`
      : `${listing.name} | Iinfind`;

  return {
    title: serviceTitle,
    description: listing.description,
  };
}

export default async function ListingDetailPage({ params }: ListingPageProps) {
  const { categorySlug, subcategorySlug, listingSlug } = await params;
  const listing = await getListingBySlug(
    categorySlug,
    subcategorySlug,
    listingSlug,
  );
  const result = await getSubcategory(categorySlug, subcategorySlug);

  if (!listing || !result) {
    notFound();
  }

  const { category, subcategory, parent } = result;

  if (category.slug === "religious-places") {
    const similar = (await getListings({
      categorySlug,
      subcategorySlug,
    })).filter((item) => {
      if (item.id === listing.id) {
        return false;
      }
      if (listing.id.startsWith("api-") && !item.id.startsWith("api-")) {
        return false;
      }
      return true;
    });
    const nearby = similar.filter((item) => !listing.city || item.city === listing.city);

    return (
      <TempleDetailView
        listing={resolveListingDetails(listing)}
        category={category}
        subcategory={subcategory}
        similar={nearby.length ? nearby : similar}
      />
    );
  }

  if (subcategory.slug === "hospitals") {
    const similar = (await getListings({
      categorySlug,
      subcategorySlug,
    })).filter((item) =>
      item.id !== listing.id &&
      item.city === listing.city &&
      (!listing.id.startsWith("api-") || item.id.startsWith("api-"))
    );

    return (
      <HospitalDetailView
        hospital={resolveHospitalDetails(listing)}
        category={category}
        subcategory={subcategory}
        similar={similar}
      />
    );
  }

  if (
    subcategory.slug === "plumber" ||
    subcategory.slug === "electrician" ||
    subcategory.slug === "ac-repair" ||
    subcategory.slug === "washing-machine-repair" ||
    subcategory.slug === "refrigerator-repair" ||
    subcategory.slug === "ro-service" ||
    subcategory.slug === "lpg-gas-services" ||
    subcategory.slug === "geyser-repair" ||
    subcategory.slug === "home-cleaning" ||
    subcategory.slug === "hire-cab" ||
    subcategory.slug === "event-organizers" ||
    subcategory.slug === "real-estate" ||
    subcategory.slug === "banks" ||
    subcategory.slug === "education" ||
    subcategory.slug === "gym" ||
    subcategory.slug === "packer-mover" ||
    subcategory.slug === "petrol-pumps" ||
    subcategory.slug === "internet-telecom-services" ||
    PROFESSIONAL_SLUGS.has(subcategory.slug)
  ) {
    const similar = (await getListings({
      categorySlug,
      subcategorySlug,
    })).filter((item) => item.id !== listing.id);

    return (
      <ServiceProviderDetailView
        provider={resolveServiceProviderDetails(listing)}
        category={category}
        subcategory={subcategory}
        parentSubcategory={parent}
        similar={similar}
      />
    );
  }

  const related = (await getListings({
    categorySlug,
    subcategorySlug,
  })).filter((item) => item.id !== listing.id);

  return (
    <section className="w-full py-10 sm:py-12">
      <Container>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Categories", href: "/categories" },
            { label: category.name, href: `/categories/${category.slug}` },
            {
              label: subcategory.name,
              href: getSubcategoryHref(category.slug, subcategory.slug),
            },
            { label: listing.name },
          ]}
        />

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(18rem,0.8fr)]">
          <div>
            <p className="text-sm font-medium text-primary">{subcategory.name}</p>
            <h1 className="mt-2 text-3xl font-bold text-secondary">
              {listing.name}
            </h1>
            <p className="mt-3 text-secondary/70">{listing.description}</p>
            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-secondary/10 bg-white p-4">
                <dt className="text-sm text-secondary/55">Address</dt>
                <dd className="mt-1 font-medium text-secondary">
                  {listing.address}
                </dd>
              </div>
              <div className="rounded-2xl border border-secondary/10 bg-white p-4">
                <dt className="text-sm text-secondary/55">Phone</dt>
                <dd className="mt-1 font-medium text-secondary">
                  <a href={`tel:${listing.phone}`} className="hover:text-primary">
                    {listing.phone}
                  </a>
                </dd>
              </div>
              <div className="rounded-2xl border border-secondary/10 bg-white p-4">
                <dt className="text-sm text-secondary/55">City</dt>
                <dd className="mt-1 font-medium text-secondary">{listing.city}</dd>
              </div>
              {listing.rating != null ? (
                <div className="rounded-2xl border border-secondary/10 bg-white p-4">
                  <dt className="text-sm text-secondary/55">Rating</dt>
                  <dd className="mt-1 font-medium text-secondary">
                    {listing.rating.toFixed(1)} ({listing.reviewCount ?? 0} reviews)
                  </dd>
                </div>
              ) : null}
            </dl>
          </div>

          <aside className="h-fit rounded-[20px] border border-secondary/10 bg-white p-6 shadow-[0_8px_24px_rgba(6,60,56,0.05)]">
            <h2 className="text-lg font-semibold text-secondary">Contact</h2>
            <p className="mt-2 text-sm text-secondary/70">
              Call or visit this listing for more information.
            </p>
            <a
              href={`tel:${listing.phone}`}
              className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-[10px] bg-primary text-sm font-medium text-white hover:bg-primary-hover"
            >
              Call now
            </a>
            <Link
              href={getSubcategoryHref(category.slug, subcategory.slug)}
              className="mt-3 inline-flex h-11 w-full items-center justify-center rounded-[10px] border border-primary text-sm font-medium text-primary hover:bg-primary/10"
            >
              More {subcategory.name}
            </Link>
          </aside>
        </div>

        {related.length > 0 ? (
          <div className="mt-12">
            <h2 className="mb-5 text-xl font-semibold text-secondary">
              More {subcategory.name.toLowerCase()} nearby
            </h2>
            <ListingGrid listings={related} />
          </div>
        ) : null}
      </Container>
    </section>
  );
}
