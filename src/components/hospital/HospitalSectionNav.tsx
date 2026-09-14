"use client";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "departments", label: "Departments" },
  { id: "centres", label: "Centres of Excellence" },
  { id: "doctors", label: "Doctors" },
  { id: "services", label: "Services" },
  { id: "treatments", label: "Treatments" },
  { id: "facilities", label: "Facilities" },
  { id: "timings", label: "Timings" },
  { id: "reviews", label: "Reviews" },
  { id: "location", label: "Location" },
  { id: "branches", label: "Branches" },
] as const;

export default function HospitalSectionNav({ sections }: { sections: string[] }) {
  const tabs = TABS.filter((tab) => sections.includes(tab.id));

  return (
    <nav
      aria-label="Hospital sections"
      className="sticky top-0 z-20 -mx-1 mb-8 overflow-x-auto border-b border-secondary/10 bg-white px-1"
    >
      <ul className="flex min-w-max gap-5">
        {tabs.map((tab) => (
          <li key={tab.id}>
            <a
              href={`#${tab.id}`}
              className="inline-flex h-12 items-center border-b-2 border-transparent text-sm font-medium text-secondary/60 hover:border-primary hover:text-primary"
            >
              {tab.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
