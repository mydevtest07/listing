import Image from "next/image";
import Link from "next/link";
import CategoryIcon from "@/src/components/catalog/CategoryIcon";
import type { CategoryIconName } from "@/src/types/catalog";

type CategoryBrowseCardProps = {
  href: string;
  name: string;
  icon: CategoryIconName;
  accent: string;
  stats: string;
};

export default function CategoryBrowseCard({
  href,
  name,
  icon,
  accent,
  stats,
}: CategoryBrowseCardProps) {
  return (
    <Link
      href={href}
      className="group relative flex min-h-[132px] flex-col rounded-2xl border border-secondary/10 bg-white p-5 pr-16 shadow-[0_6px_20px_rgba(6,60,56,0.04)] transition-shadow duration-200 hover:shadow-[0_10px_24px_rgba(6,60,56,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
    >
      <span
        className="flex size-12 items-center justify-center rounded-xl"
        style={{ backgroundColor: `${accent}1a` }}
      >
        <CategoryIcon name={icon} color={accent} className="size-6" />
      </span>
      <h3 className="mt-3 text-[15px] font-bold leading-tight text-secondary transition-colors group-hover:text-primary">
        {name}
      </h3>
      <p className="mt-1 text-[13px] text-secondary/50">{stats}</p>
      <span className="absolute right-5 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-full border border-secondary/15 text-secondary/60 transition-colors group-hover:border-primary/40 group-hover:text-primary">
        <Image
          src="/assets/global/svg/page-right.svg"
          alt=""
          width={8}
          height={13}
          unoptimized
          aria-hidden="true"
        />
        <span className="sr-only">View {name}</span>
      </span>
    </Link>
  );
}
