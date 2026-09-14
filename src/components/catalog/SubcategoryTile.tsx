import Link from "next/link";
import CategoryIcon from "@/src/components/catalog/CategoryIcon";
import type { CategoryIconName } from "@/src/types/catalog";

type SubcategoryTileProps = {
  href: string;
  name: string;
  icon: CategoryIconName;
  accent: string;
};

export default function SubcategoryTile({
  href,
  name,
  icon,
  accent,
}: SubcategoryTileProps) {
  return (
    <Link
      href={href}
      className="group flex flex-col items-center text-center outline-none"
    >
      <span className="flex size-[4.25rem] items-center justify-center rounded-[14px] border border-secondary/10 bg-white shadow-[0_2px_10px_rgba(6,60,56,0.06)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-primary/30 group-hover:shadow-[0_8px_18px_rgba(6,60,56,0.1)] group-focus-visible:ring-2 group-focus-visible:ring-primary/40">
        <CategoryIcon name={icon} color={accent} />
      </span>
      <span className="mt-2 max-w-[6.5rem] text-[14px] font-medium leading-tight text-secondary">
        {name}
      </span>
    </Link>
  );
}
