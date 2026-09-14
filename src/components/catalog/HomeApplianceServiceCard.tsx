import Image from "next/image";
import Link from "next/link";
import CategoryIcon from "@/src/components/catalog/CategoryIcon";
import {
  HOME_APPLIANCE_SERVICE_IMAGES,
  HOME_APPLIANCE_SERVICE_TAGS,
} from "@/src/data/home-appliance-services";
import { getProfession, PROFESSIONAL_SERVICE_IMAGE } from "@/src/data/professional-services";
import type { CategoryIconName } from "@/src/types/catalog";

type HomeApplianceServiceCardProps = {
  href: string;
  name: string;
  slug: string;
  icon: CategoryIconName;
  accent: string;
  imageSrc?: string;
};

export default function HomeApplianceServiceCard({
  href,
  name,
  slug,
  icon,
  accent,
  imageSrc,
}: HomeApplianceServiceCardProps) {
  const tags =
    HOME_APPLIANCE_SERVICE_TAGS[slug] ??
    getProfession(slug)?.tags ??
    ["Service", "Consultation"];
  const src =
    imageSrc ??
    HOME_APPLIANCE_SERVICE_IMAGES[slug] ??
    (getProfession(slug) ? PROFESSIONAL_SERVICE_IMAGE : undefined) ??
    "/assets/home/hero-professional.png";

  return (
    <Link
      href={href}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-secondary/10 bg-white shadow-[0_4px_16px_rgba(6,60,56,0.04)] outline-none transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-[0_12px_28px_rgba(6,60,56,0.1)] focus-visible:ring-2 focus-visible:ring-primary/40"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-secondary/5">
        <Image
          src={src}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="relative flex flex-1 flex-col px-4 pb-4 pt-8">
        <span
          className="absolute -top-5 left-4 flex size-11 items-center justify-center rounded-full border-[3px] border-white bg-white shadow-[0_4px_14px_rgba(6,60,56,0.12)]"
          aria-hidden="true"
        >
          <CategoryIcon name={icon} color={accent} className="size-[1.35rem]" />
        </span>

        <div className="flex flex-1 items-end justify-between gap-3">
          <div className="min-w-0 pr-1">
            <h3 className="text-[15px] font-bold leading-snug text-secondary sm:text-[16px]">
              {name}
            </h3>
            <p className="mt-1.5 line-clamp-2 text-[12px] leading-relaxed text-secondary/50 sm:text-[13px]">
              {tags.join(" | ")}
            </p>
          </div>

          <span className="mb-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-[#eef1f4] text-secondary/65 transition-colors group-hover:bg-primary/10 group-hover:text-primary">
            <svg viewBox="0 0 24 24" className="size-3.5" fill="none" aria-hidden="true">
              <path
                d="M5 12h14M13 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
