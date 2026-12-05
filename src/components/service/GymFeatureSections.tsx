import type { LucideIcon } from "lucide-react";
import {
  Activity,
  AirVent,
  ClipboardList,
  Dumbbell,
  Heart,
  Lock,
  RefreshCcw,
  ShowerHead,
  Sparkles,
  SquareParking,
  UserRound,
  Waves,
} from "lucide-react";
import type { ServiceNamedItem } from "@/src/types/service-provider";

type GymFeatureSectionsProps = {
  services?: ServiceNamedItem[];
  amenities: ServiceNamedItem[];
};

const SERVICE_ICONS: Record<string, LucideIcon> = {
  gym: Dumbbell,
  fitness: Sparkles,
  strength: Dumbbell,
  pt: UserRound,
  yoga: Heart,
  bhangra: Activity,
  spinning: Activity,
  bollywood: Sparkles,
  aerobics: Heart,
  salsa: Sparkles,
  spa: Heart,
  nutrition: ClipboardList,
  "weight-loss": ClipboardList,
  cardio: Activity,
  group: UserRound,
};

const AMENITY_ICONS: Record<string, LucideIcon> = {
  ac: AirVent,
  parking: SquareParking,
  locker: Lock,
  shower: ShowerHead,
  steam: Waves,
  sauna: Waves,
  towels: Sparkles,
  "24x7": RefreshCcw,
};

export default function GymFeatureSections({
  services = [],
  amenities,
}: GymFeatureSectionsProps) {
  if (services.length === 0 && amenities.length === 0) {
    return null;
  }

  return (
    <div className="mt-12 space-y-10">
      {services.length > 0 ? (
        <section id="services" className="scroll-mt-16">
          <h2 className="text-2xl font-bold text-secondary">Services</h2>
          <p className="mt-1 text-sm text-secondary/60">What members can train and recover with on-site.</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {services.map((item) => {
              const Icon = SERVICE_ICONS[item.id] ?? Activity;
              return (
                <article
                  key={item.id}
                  className="flex gap-3 rounded-[16px] border border-secondary/10 bg-white p-4 transition duration-200 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-[0_8px_18px_rgba(6,60,56,0.08)]"
                >
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="size-5" strokeWidth={1.8} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-secondary">{item.name}</h3>
                    {item.description ? (
                      <p className="mt-1 text-sm leading-6 text-secondary/60">{item.description}</p>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ) : null}

      {amenities.length > 0 ? (
        <section>
          <h2 className="text-2xl font-bold text-secondary">Amenities</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {amenities.map((item) => {
              const Icon = AMENITY_ICONS[item.id] ?? Lock;
              return (
                <div
                  key={item.id}
                  className="flex items-center gap-3 rounded-[12px] border border-secondary/10 bg-[#f8f9fa] px-3.5 py-3"
                >
                  <span className="inline-flex size-9 shrink-0 items-center justify-center text-primary">
                    <Icon className="size-5" strokeWidth={1.7} />
                  </span>
                  <p className="text-sm font-semibold text-secondary">
                    {item.name === "24x7" ? "24x7 Access" : item.name}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}
    </div>
  );
}
