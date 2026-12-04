"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "services", label: "Services" },
  { id: "plans", label: "Plans & Packages" },
  { id: "areas", label: "Areas Served" },
  { id: "reviews", label: "Reviews" },
  { id: "location", label: "Location" },
] as const;

export default function ServiceSectionNav({
  sections,
  serviceLabel = "Services",
}: {
  sections: string[];
  serviceLabel?: string;
}) {
  const sectionKey = sections.join("|");
  const tabs = useMemo(() => {
    const enabled = sectionKey.split("|");
    return TABS.filter((tab) => enabled.includes(tab.id)).map((tab) =>
      tab.id === "services" ? { ...tab, label: serviceLabel } : tab,
    );
  }, [sectionKey, serviceLabel]);
  const [active, setActive] = useState<string>(tabs[0]?.id ?? "overview");
  const [stuck, setStuck] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = tabs
      .map((tab) => document.getElementById(tab.id))
      .filter((item): item is HTMLElement => Boolean(item));

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActive(visible.target.id);
        }
      },
      { rootMargin: "-80px 0px -55% 0px", threshold: [0.15, 0.35] },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [tabs]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setStuck(!entry.isIntersecting),
      { threshold: 0 },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={sentinelRef} className="h-px" aria-hidden="true" />
      <nav
        aria-label="Provider sections"
        className={`sticky top-0 z-30 mb-8 border-b border-secondary/10 bg-white ${
          stuck ? "shadow-[0_8px_20px_rgba(6,60,56,0.08)]" : ""
        }`}
      >
        <ul className="flex min-w-max gap-5 overflow-x-auto px-1">
          {tabs.map((tab) => (
            <li key={tab.id}>
              <a
                href={`#${tab.id}`}
                className={`inline-flex h-12 items-center border-b-2 text-sm font-medium ${
                  active === tab.id
                    ? "border-primary text-primary"
                    : "border-transparent text-secondary/60 hover:border-primary hover:text-primary"
                }`}
              >
                {tab.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
