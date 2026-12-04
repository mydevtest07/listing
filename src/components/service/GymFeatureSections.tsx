import type { LucideIcon } from "lucide-react";
import {
  AirVent,
  Lock,
  RefreshCcw,
  ShowerHead,
  SquareParking,
  Waves,
} from "lucide-react";
import type { ServiceNamedItem } from "@/src/types/service-provider";

type GymFeatureSectionsProps = {
  amenities: ServiceNamedItem[];
};

const AMENITY_ICONS: Record<string, LucideIcon> = {
  ac: AirVent,
  parking: SquareParking,
  locker: Lock,
  shower: ShowerHead,
  steam: Waves,
  "24x7": RefreshCcw,
};

function FeatureCard({
  icon: Icon,
  title,
  subtitle,
  compact = false,
}: {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 rounded-[12px] border border-secondary/10 bg-white transition duration-200 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-[0_8px_18px_rgba(6,60,56,0.08)] ${
        compact ? "px-3.5 py-3" : "px-4 py-3.5"
      }`}
    >
      <span className="inline-flex size-10 shrink-0 items-center justify-center text-primary">
        <Icon className="size-6" strokeWidth={1.7} />
      </span>
      <div className="min-w-0">
        <p className={`font-semibold text-secondary ${compact ? "text-sm" : "text-base"}`}>{title}</p>
        {subtitle ? <p className="mt-0.5 text-sm text-secondary/55">{subtitle}</p> : null}
      </div>
    </div>
  );
}

export default function GymFeatureSections({
  amenities,
}: GymFeatureSectionsProps) {
  if (amenities.length === 0) {
    return null;
  }

  return (
    <div className="mt-12 space-y-10">
      {amenities.length > 0 ? (
        <section>
          <h2 className="text-2xl font-bold text-secondary">Amenities</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
            {amenities.map((item) => {
              const Icon = AMENITY_ICONS[item.id] ?? Lock;
              return (
                <FeatureCard
                  key={item.id}
                  icon={Icon}
                  title={item.name === "24x7" ? "24x7 Access" : item.name}
                  compact
                />
              );
            })}
          </div>
        </section>
      ) : null}

    </div>
  );
}
