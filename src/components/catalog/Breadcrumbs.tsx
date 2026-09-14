import Image from "next/image";
import Link from "next/link";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export default function Breadcrumbs({
  items,
  className = "mb-6",
}: {
  items: BreadcrumbItem[];
  className?: string;
  separator?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-2 text-sm text-secondary/60">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {index > 0 ? (
                <Image
                  src="/assets/global/svg/breadcrum.svg"
                  alt=""
                  width={5}
                  height={8}
                  unoptimized
                  aria-hidden="true"
                  className="opacity-70"
                />
              ) : null}
              {isLast || !item.href ? (
                <span className="font-medium text-secondary">{item.label}</span>
              ) : (
                <Link
                  href={item.href}
                  className="transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
