import { getHospitalIcon } from "@/src/components/hospital/hospital-icons";
import type { HospitalNamedItem } from "@/src/types/hospital";

type HospitalIconGridProps = {
  items: HospitalNamedItem[];
  limit?: number;
};

export default function HospitalIconGrid({ items, limit = 12 }: HospitalIconGridProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
      {items.slice(0, limit).map((item) => {
        const Icon = getHospitalIcon(item.icon);
        return (
          <div
            key={item.id}
            className="flex flex-col items-center gap-2 rounded-[14px] border border-secondary/10 bg-white px-3 py-4 text-center transition duration-200 hover:-translate-y-1 hover:border-primary/25 hover:bg-primary/5 hover:shadow-[0_10px_22px_rgba(6,60,56,0.08)]"
          >
            <span className="inline-flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Icon className="size-5" strokeWidth={1.7} />
            </span>
            <p className="text-sm font-medium text-secondary">{item.name}</p>
            {item.description ? <p className="text-xs leading-5 text-secondary/60">{item.description}</p> : null}
          </div>
        );
      })}
    </div>
  );
}
