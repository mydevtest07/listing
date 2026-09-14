import type { Listing } from "@/src/types/catalog";
import type { HospitalNamedItem } from "@/src/types/hospital";

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[().]/g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function named(name: string, icon: string, description?: string): HospitalNamedItem {
  return { id: slugify(name), name, icon, description };
}

export const PGIMER_SOURCE = {
  website: "https://pgimer.edu.in/PGIMER_PORTAL/PGIMERPORTAL/home.jsp",
  sourceName: "PGIMER Chandigarh",
  lastChecked: "2026-09-13",
} as const;

export const PGIMER_IMAGES = [
  "/assets/hospitals/pgimer-chandigarh/pgimer-chandigarh-1.jpg",
  "/assets/hospitals/pgimer-chandigarh/pgimer-chandigarh-2.jpg",
] as const;

/** Limited clinical departments published for patient care on pgimer.edu.in */
export const PGIMER_DEPARTMENTS: HospitalNamedItem[] = [
  named("Internal Medicine", "stethoscope"),
  named("General Surgery", "scissors"),
  named("Cardiology", "heart"),
  named("Cardiothoracic & Vascular Surgery", "heart"),
  named("Neurology", "brain"),
  named("Neurosurgery", "brain"),
  named("Orthopaedics", "bone"),
  named("Ophthalmology", "eye"),
  named("ENT", "ear"),
  named("Obstetrics & Gynaecology", "flower"),
  named("Paediatrics", "baby"),
  named("Paediatric Surgery", "baby"),
  named("Nephrology", "droplet"),
  named("Urology", "droplet"),
  named("Gastroenterology", "activity"),
  named("Pulmonary Medicine", "activity"),
  named("Dermatology", "sparkles"),
  named("Psychiatry", "brain"),
  named("Radiodiagnosis & Imaging", "scan"),
  named("Radiotherapy & Oncology", "shield"),
  named("Anaesthesia", "stethoscope"),
  named("Emergency & Trauma", "siren"),
  named("Transfusion Medicine (Blood Bank)", "droplet"),
  named("Nuclear Medicine", "flask"),
];

export const PGIMER_CENTRES: HospitalNamedItem[] = [
  named("Nehru Hospital", "building", "Main inpatient hospital campus"),
  named("Advanced Cardiac Centre", "heart", "Round-the-clock cardiac care"),
  named("Advanced Eye Centre", "eye", "Specialised ophthalmology services"),
  named("Advanced Pediatric Centre", "baby", "Paediatric and neonatal care"),
  named("Advanced Trauma Centre", "siren", "Round-the-clock trauma care"),
  named("New OPD", "clipboard", "Outpatient registration and clinics"),
];

export const PGIMER_SERVICES: HospitalNamedItem[] = [
  named("Emergency Care", "siren", "Round-the-clock emergency reception"),
  named("OPD Services", "clipboard", "General OPD registration Mon–Sat"),
  named("ICU & Critical Care", "activity"),
  named("Diagnostic Imaging", "scan", "CT, MRI, ultrasound and X-ray"),
  named("Laboratory Services", "flask"),
  named("Blood Bank", "droplet"),
  named("Pharmacy", "clipboard"),
  named("Ambulance Support", "truck"),
];

export const PGIMER_FACILITIES: HospitalNamedItem[] = [
  named("Nehru Hospital Wards", "building"),
  named("Private Wards", "bed"),
  named("ICU", "activity"),
  named("Operation Theatres", "scissors"),
  named("Advanced Cardiac Centre", "heart"),
  named("Advanced Trauma Centre", "siren"),
  named("Advanced Eye Centre", "eye"),
  named("Advanced Pediatric Centre", "baby"),
  named("Blood Bank", "droplet"),
  named("Diagnostic Laboratory", "flask"),
];

export const PGIMER_LISTING: Listing = {
  id: "sub-hospitals-12",
  slug: "pgimer-chandigarh",
  name: "PGIMER Chandigarh",
  description:
    "Postgraduate Institute of Medical Education and Research (PGIMER), Chandigarh is a premier tertiary care institute of national importance providing specialty and superspecialty patient care, medical education and research.",
  address: "Sector-12, Chandigarh, PIN-160012",
  city: "Chandigarh",
  phone: "0172-2747585",
  rating: 4.6,
  reviewCount: 512,
  categorySlug: "public-essential-services",
  subcategorySlug: "hospitals",
  imageSrc: PGIMER_IMAGES[0],
  gallery: [...PGIMER_IMAGES],
  verified: true,
  categoryLabel: "Government Hospitals",
  distanceKm: 2.2,
  timing: "24 hours",
  templeType: "government",
  tags: ["Emergency", "ICU", "24x7", "Trauma", "OPD"],
  isOpen: true,
  email: "pgimer-chd@nic.in",
  website: "https://pgimer.edu.in/",
  helpline: "0172-2756565",
  emergencyPhone: "0172-2756565",
  locality: "Sector 12",
  pincode: "160012",
  establishedYear: "1962",
  ownership: "Government",
  totalBeds: "1400",
  accreditation: "Institute of National Importance",
  emergencyAvailable: true,
  ambulanceAvailable: true,
  tagline: "Institute of National Importance · Tertiary Care",
  highlights: ["24×7 Emergency", "1400 Beds", "Advanced Trauma Centre", "Advanced Cardiac Centre"],
  searchKeywords: [
    "PGIMER",
    "PGI Chandigarh",
    "Postgraduate Institute of Medical Education and Research",
    "Nehru Hospital",
    "Sector 12",
    "Government Hospital",
  ],
};
