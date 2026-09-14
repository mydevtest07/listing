import type { ReactNode } from "react";

type HeroContentProps = {
  badge?: string;
  title?: ReactNode;
  subtitle?: ReactNode;
  showSubtitle?: boolean;
};

export default function HeroContent({
  badge,
  title,
  subtitle,
  showSubtitle = true,
}: HeroContentProps) {
  return (
    <div className="relative z-10 mx-auto max-w-[46rem] text-center">
      {badge ? (
        <span className="mb-1 inline-flex h-6 items-center rounded-full bg-primary/15 px-3 text-[11px] font-semibold tracking-wide text-primary">
          {badge}
        </span>
      ) : null}
      <h1
        id="hero-heading"
        className="text-[22px] font-bold leading-[1.2] tracking-tight text-secondary sm:text-[26px] md:text-[35px]"
      >
        {title ?? (
          <>
            Everything You Need,{" "}
            <span className="text-primary">Right Around You</span>
          </>
        )}
      </h1>
      {showSubtitle ? (
        <p className="mt-2 text-sm leading-relaxed text-secondary/70 sm:text-base">
          {subtitle ?? (
            <>
              Search businesses, services, places and more in{" "}
              <span className="font-semibold text-secondary">Chandigarh.</span>
            </>
          )}
        </p>
      ) : null}
    </div>
  );
}
