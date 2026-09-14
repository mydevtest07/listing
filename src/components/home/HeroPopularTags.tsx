import Link from "next/link";

const POPULAR_TAGS = [
  { label: "Doctor", href: "/categories/public-essential-services/hospitals" },
  { label: "Lawyer", href: "/categories" },
  { label: "Electrician", href: "/categories/local-services/electrician" },
  { label: "Cleaning", href: "/categories/local-services/home-cleaning" },
  { label: "AC Repair", href: "/categories/local-services/ac-repair" },
] as const;

export default function HeroPopularTags() {
  return (
    <div className="mt-4 flex w-full flex-wrap items-center gap-2 justify-center">
      <span className="text-sm font-medium text-secondary">Popular:</span>
      {POPULAR_TAGS.map((tag) => (
        <Link
          key={tag.label}
          href={tag.href}
          className="inline-flex h-8 items-center rounded-full border border-primary/25 bg-primary/8 px-3.5 text-sm font-medium text-secondary transition-colors hover:border-primary/40 hover:bg-primary/12"
        >
          {tag.label}
        </Link>
      ))}
    </div>
  );
}
