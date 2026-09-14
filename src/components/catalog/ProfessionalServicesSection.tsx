import Link from "next/link";
import HomeApplianceServiceCard from "@/src/components/catalog/HomeApplianceServiceCard";
import { PROFESSIONAL_SERVICE_IMAGE } from "@/src/data/professional-services";
import { getSubcategoryHref } from "@/src/lib/catalog";
import type { Subcategory } from "@/src/types/catalog";

type ProfessionalServicesSectionProps = {
  categorySlug: string;
  services: Subcategory[];
  viewAllHref: string;
};

export default function ProfessionalServicesSection({
  categorySlug,
  services,
  viewAllHref,
}: ProfessionalServicesSectionProps) {
  return (
    <section className="mt-6" aria-labelledby="all-professionals-heading">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-2xl">
          <h1
            id="all-professionals-heading"
            className="text-[24px] font-bold leading-tight text-secondary sm:text-[28px]"
          >
            All Professional Categories in Chandigarh
          </h1>
          <p className="mt-1.5 text-sm text-secondary/60 sm:text-[15px]">
            Browse every professional type available under Professional Services in Chandigarh.
          </p>
        </div>
        <Link
          href={viewAllHref}
          className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-primary transition-colors hover:text-primary-hover sm:mt-1"
        >
          View All Local Services
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {services.map((service) => (
          <HomeApplianceServiceCard
            key={service.id}
            href={getSubcategoryHref(categorySlug, service.slug)}
            name={service.name}
            slug={service.slug}
            icon={service.icon}
            accent={service.accent}
            imageSrc={service.bannerSrc ?? PROFESSIONAL_SERVICE_IMAGE}
          />
        ))}
      </div>
    </section>
  );
}
