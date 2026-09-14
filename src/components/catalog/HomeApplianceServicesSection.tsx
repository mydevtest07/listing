import Link from "next/link";
import HomeApplianceServiceCard from "@/src/components/catalog/HomeApplianceServiceCard";
import { getSubcategoryHref } from "@/src/lib/catalog";
import type { Subcategory } from "@/src/types/catalog";

type HomeApplianceServicesSectionProps = {
  categorySlug: string;
  services: Subcategory[];
  viewAllHref: string;
  heading?: string;
  description?: string;
  viewAllLabel?: string;
};

export default function HomeApplianceServicesSection({
  categorySlug,
  services,
  viewAllHref,
  heading = "Popular Home Services in Chandigarh",
  description = "Choose a service to find trusted and verified local professionals near you.",
  viewAllLabel = "View All Services",
}: HomeApplianceServicesSectionProps) {
  return (
    <section className="mt-6" aria-labelledby="popular-home-services-heading">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-2xl">
          <h1
            id="popular-home-services-heading"
            className="text-[24px] font-bold leading-tight text-secondary sm:text-[28px]"
          >
            {heading}
          </h1>
          <p className="mt-1.5 text-sm text-secondary/60 sm:text-[15px]">
            {description}
          </p>
        </div>
        <Link
          href={viewAllHref}
          className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-primary transition-colors hover:text-primary-hover sm:mt-1"
        >
          {viewAllLabel}
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      {/* Desktop: 4 cards on first row, remaining on second row. */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {services.map((service) => (
          <HomeApplianceServiceCard
            key={service.id}
            href={getSubcategoryHref(categorySlug, service.slug)}
            name={service.name}
            slug={service.slug}
            icon={service.icon}
            accent={service.accent}
            imageSrc={service.bannerSrc}
          />
        ))}
      </div>
    </section>
  );
}
