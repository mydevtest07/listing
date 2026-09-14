import type { LucideIcon } from "lucide-react";
import {
  AirVent,
  CalendarCheck,
  Clock3,
  Dumbbell,
  Flower2,
  Lock,
  Music2,
  PersonStanding,
  RefreshCcw,
  ShowerHead,
  SquareParking,
  TimerReset,
  UserRound,
  Users,
  Waves,
  Weight,
} from "lucide-react";
import type { ServiceNamedItem } from "@/src/types/service-provider";

type GymFeatureSectionsProps = {
  gymTypes: ServiceNamedItem[];
  amenities: ServiceNamedItem[];
  availableToday?: boolean;
  is24x7?: boolean;
  hasAdvanceBooking?: boolean;
};

const GYM_TYPE_ICONS: Record<string, LucideIcon> = {
  gym: Dumbbell,
  fitness: PersonStanding,
  crossfit: Weight,
  yoga: Flower2,
  zumba: Music2,
  pt: UserRound,
  group: Users,
  cardio: PersonStanding,
  strength: Dumbbell,
  home: PersonStanding,
  "weight-loss": TimerReset,
};

const AMENITY_ICONS: Record<string, LucideIcon> = {
  ac: AirVent,
  parking: SquareParking,
  locker: Lock,
  shower: ShowerHead,
  steam: Waves,
  "24x7": RefreshCcw,
};

const AVAILABILITY_ICONS: Record<string, LucideIcon> = {
  today: Clock3,
  booking: CalendarCheck,
  always: RefreshCcw,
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
  gymTypes,
  amenities,
  availableToday,
  is24x7,
  hasAdvanceBooking = true,
}: GymFeatureSectionsProps) {
  const availability = [
    availableToday
      ? {
          id: "today",
          title: "Available Today",
          subtitle: "Walk-ins welcome",
          icon: AVAILABILITY_ICONS.today,
        }
      : null,
    hasAdvanceBooking
      ? {
          id: "booking",
          title: "Advance Booking",
          subtitle: "Book your slot",
          icon: AVAILABILITY_ICONS.booking,
        }
      : null,
    is24x7
      ? {
          id: "always",
          title: "24x7 Service",
          subtitle: "Open all days",
          icon: AVAILABILITY_ICONS.always,
        }
      : null,
  ].filter((item): item is { id: string; title: string; subtitle: string; icon: LucideIcon } => Boolean(item));

  if (gymTypes.length === 0 && amenities.length === 0 && availability.length === 0) {
    return null;
  }

  return (
    <div className="mt-12 space-y-10">
      {gymTypes.length > 0 ? (
        <section id="services" className="scroll-mt-16">
          <h2 className="text-2xl font-bold text-secondary">Gym Type</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {gymTypes.map((item) => {
              const Icon = GYM_TYPE_ICONS[item.id] ?? Dumbbell;
              return (
                <FeatureCard
                  key={item.id}
                  icon={Icon}
                  title={item.name}
                  subtitle={item.description}
                />
              );
            })}
          </div>
        </section>
      ) : null}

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

      {availability.length > 0 ? (
        <section>
          <h2 className="text-2xl font-bold text-secondary">Availability</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {availability.map((item) => (
              <FeatureCard
                key={item.id}
                icon={item.icon}
                title={item.title}
                subtitle={item.subtitle}
              />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
