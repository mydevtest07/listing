"use client";

import { useState } from "react";
import HospitalDepartmentsModal from "@/src/components/hospital/HospitalDepartmentsModal";
import HospitalIconGrid from "@/src/components/hospital/HospitalIconGrid";
import type { ServiceNamedItem } from "@/src/types/service-provider";

const PREVIEW_LIMIT = 8;

type ServiceServicesSectionProps = {
  services: ServiceNamedItem[];
  categories?: { id: string; name: string; items: ServiceNamedItem[] }[];
  title?: string;
  viewAllLabel?: string;
  modalTitle?: string;
  modalSubtitle?: string;
};

export default function ServiceServicesSection({
  services,
  categories = [],
  title = "Services Offered",
  viewAllLabel = "View All Services →",
  modalTitle = "All Services",
  modalSubtitle = "Browse the services this provider offers for homes and businesses.",
}: ServiceServicesSectionProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const showGroups = categories.length >= 2 && services.length >= 4;

  return (
    <section id="services" className="mt-12 scroll-mt-16">
      <div className="mb-4 flex items-end justify-between gap-3">
        <h2 className="text-2xl font-bold text-secondary">{title}</h2>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="text-sm font-semibold text-primary hover:text-primary-hover"
        >
          {viewAllLabel}
        </button>
      </div>

      {showGroups ? (
        <div className="space-y-8">
          {categories.map((group) =>
            group.items.length > 0 ? (
              <div key={group.id}>
                <h3 className="mb-3 text-base font-semibold text-secondary">{group.name}</h3>
                <HospitalIconGrid items={group.items} />
              </div>
            ) : null,
          )}
        </div>
      ) : (
        <HospitalIconGrid items={services} limit={PREVIEW_LIMIT} />
      )}

      {open ? (
        <HospitalDepartmentsModal
          departments={services}
          query={query}
          onQueryChange={setQuery}
          onClose={() => {
            setOpen(false);
            setQuery("");
          }}
          title={modalTitle}
          subtitle={modalSubtitle}
          searchPlaceholder="Search for a service..."
          emptyLabel="No services match your search."
        />
      ) : null}
    </section>
  );
}
