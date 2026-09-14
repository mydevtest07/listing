import type { CategoryIconName } from "@/src/types/catalog";
import type {
  ListingExtraFilterGroup,
  ListingFilterOption,
  ListingFilterOverrides,
} from "@/src/data/listing-filters";

export type ProfessionGroupId =
  | "healthcare"
  | "legal"
  | "finance"
  | "business"
  | "property"
  | "it"
  | "education"
  | "beauty"
  | "events"
  | "home-repair"
  | "travel";

export type ProfessionConfig = {
  slug: string;
  name: string;
  groupId: ProfessionGroupId;
  icon: CategoryIconName;
  accent: string;
  description: string;
  tags: string[];
  /** Fully implemented listing + filters + detail extras */
  implemented?: boolean;
  popular?: boolean;
  filters?: ListingExtraFilterGroup[];
  detailTabs?: string[];
};

export type ProfessionGroup = {
  id: ProfessionGroupId;
  name: string;
  description: string;
  icon: CategoryIconName;
  accent: string;
};

export const PROFESSIONAL_GROUPS: ProfessionGroup[] = [
  { id: "healthcare", name: "Healthcare", description: "Doctors, dentists, therapists and wellness experts in Chandigarh", icon: "hospitals", accent: "#dc2626" },
  { id: "legal", name: "Legal", description: "Lawyers, advocates and legal consultants in Chandigarh", icon: "professional-services", accent: "#1d4ed8" },
  { id: "finance", name: "Finance & Tax", description: "CAs, accountants and tax advisors in Chandigarh", icon: "banks", accent: "#0f766e" },
  { id: "business", name: "Business & Management", description: "Business, HR and marketing consultants in Chandigarh", icon: "event-organizers", accent: "#7c3aed" },
  { id: "property", name: "Property & Construction", description: "Architects, designers and engineers in Chandigarh", icon: "real-estate", accent: "#b45309" },
  { id: "it", name: "IT & Technology", description: "Developers, IT and digital experts in Chandigarh", icon: "electrician", accent: "#2563eb" },
  { id: "education", name: "Education & Career", description: "Tutors, trainers and career consultants in Chandigarh", icon: "education", accent: "#7c3aed" },
  { id: "beauty", name: "Beauty & Lifestyle", description: "Stylists, trainers and wellness coaches in Chandigarh", icon: "gym", accent: "#db2777" },
  { id: "events", name: "Events & Wedding", description: "Planners, photographers and artists in Chandigarh", icon: "event-organizers", accent: "#c026d3" },
  { id: "home-repair", name: "Home & Repair", description: "Electricians, plumbers and technicians in Chandigarh", icon: "home-appliance", accent: "#0baca1" },
  { id: "travel", name: "Travel & Immigration", description: "Visa, travel and immigration consultants in Chandigarh", icon: "cab-services", accent: "#0891b2" },
];

const COMMON_PROVIDER_TYPES: ListingFilterOption[] = [
  { id: "individual", label: "Individual Professional" },
  { id: "firm", label: "Professional Firm" },
  { id: "consultancy", label: "Consultancy" },
  { id: "agency", label: "Agency" },
  { id: "company", label: "Company" },
];

function commonProfessionalExtras(specific: ListingExtraFilterGroup[]): ListingExtraFilterGroup[] {
  return [
    ...specific,
    {
      title: "Experience",
      param: "service",
      preview: 5,
      options: [
        { id: "1-3 Years", label: "1–3 Years" },
        { id: "3-5 Years", label: "3–5 Years" },
        { id: "5-10 Years", label: "5–10 Years" },
        { id: "10-15 Years", label: "10–15 Years" },
        { id: "15+ Years", label: "15+ Years" },
      ],
    },
    {
      title: "Service Mode",
      param: "service",
      preview: 4,
      options: [
        { id: "At Office", label: "At Office" },
        { id: "At Client Location", label: "At Client Location" },
        { id: "Online", label: "Online" },
        { id: "Home Visit", label: "Home Visit" },
      ],
    },
    {
      title: "Availability",
      param: "availability",
      placement: "afterRating",
      options: [
        { id: "available-today", label: "Available Today" },
        { id: "this-week", label: "Available This Week" },
        { id: "by-appointment", label: "By Appointment" },
        { id: "online-available", label: "Online Available" },
      ],
    },
    {
      title: "Verification",
      param: "extra",
      placement: "afterRating",
      options: [
        { id: "verified", label: "Verified Professional" },
        { id: "verified-business", label: "Verified Business" },
        { id: "registration-verified", label: "Registration Verified" },
      ],
    },
    {
      title: "Other",
      param: "extra",
      placement: "afterRating",
      options: [
        { id: "featured", label: "Featured Providers" },
        { id: "offers", label: "Offers Available" },
      ],
    },
  ];
}

export const PROFESSIONS: ProfessionConfig[] = [
  {
    slug: "doctors",
    name: "Doctors",
    groupId: "healthcare",
    icon: "hospitals",
    accent: "#dc2626",
    description: "Find trusted doctors and medical specialists in Chandigarh.",
    tags: ["Clinic", "Consultation", "Specialists"],
    implemented: true,
    popular: true,
    detailTabs: ["overview", "services", "qualifications", "experience", "areas", "reviews", "location"],
    filters: [
      {
        title: "Specialization",
        param: "service",
        preview: 7,
        options: [
          { id: "General Physician", label: "General Physician" },
          { id: "Cardiologist", label: "Cardiologist" },
          { id: "Dermatologist", label: "Dermatologist" },
          { id: "Pediatrician", label: "Pediatrician" },
          { id: "Gynecologist", label: "Gynecologist" },
          { id: "Orthopedic", label: "Orthopedic" },
          { id: "ENT Specialist", label: "ENT Specialist" },
          { id: "Neurologist", label: "Neurologist" },
          { id: "Psychiatrist", label: "Psychiatrist" },
          { id: "Ophthalmologist", label: "Ophthalmologist" },
          { id: "Urologist", label: "Urologist" },
          { id: "Gastroenterologist", label: "Gastroenterologist" },
          { id: "Dentist", label: "Dentist" },
        ],
      },
      {
        title: "Gender",
        param: "service",
        options: [
          { id: "Male", label: "Male" },
          { id: "Female", label: "Female" },
        ],
      },
      {
        title: "Qualification",
        param: "service",
        preview: 5,
        options: [
          { id: "MBBS", label: "MBBS" },
          { id: "MD", label: "MD" },
          { id: "MS", label: "MS" },
          { id: "BDS", label: "BDS" },
          { id: "MDS", label: "MDS" },
        ],
      },
      {
        title: "Consultation",
        param: "service",
        options: [
          { id: "Clinic", label: "Clinic" },
          { id: "Hospital", label: "Hospital" },
          { id: "Online", label: "Online" },
          { id: "Home Visit", label: "Home Visit" },
        ],
      },
    ],
  },
  {
    slug: "lawyers",
    name: "Lawyers",
    groupId: "legal",
    icon: "professional-services",
    accent: "#1d4ed8",
    description: "Find advocates and legal professionals for your case in Chandigarh.",
    tags: ["Legal Advice", "Court", "Documentation"],
    implemented: true,
    popular: true,
    detailTabs: ["overview", "practice-areas", "experience", "qualifications", "areas", "reviews", "location"],
    filters: [
      {
        title: "Practice Area",
        param: "service",
        preview: 7,
        options: [
          { id: "Criminal", label: "Criminal" },
          { id: "Civil", label: "Civil" },
          { id: "Family", label: "Family" },
          { id: "Divorce", label: "Divorce" },
          { id: "Property", label: "Property" },
          { id: "Corporate", label: "Corporate" },
          { id: "Tax", label: "Tax" },
          { id: "Consumer", label: "Consumer" },
          { id: "Cyber Crime", label: "Cyber Crime" },
          { id: "Immigration", label: "Immigration" },
          { id: "Intellectual Property", label: "Intellectual Property" },
        ],
      },
      {
        title: "Court",
        param: "service",
        options: [
          { id: "District Court", label: "District Court" },
          { id: "High Court", label: "High Court" },
          { id: "Supreme Court", label: "Supreme Court" },
          { id: "Consumer Court", label: "Consumer Court" },
          { id: "Tribunal", label: "Tribunal" },
        ],
      },
    ],
  },
  {
    slug: "chartered-accountants",
    name: "Chartered Accountants",
    groupId: "finance",
    icon: "banks",
    accent: "#0f766e",
    description: "Find CAs for tax, audit and business advisory in Chandigarh.",
    tags: ["GST", "Income Tax", "Audit"],
    implemented: true,
    popular: true,
    detailTabs: ["overview", "services", "experience", "qualifications", "areas", "reviews", "location"],
    filters: [
      {
        title: "Services",
        param: "service",
        preview: 7,
        options: [
          { id: "Income Tax", label: "Income Tax" },
          { id: "GST", label: "GST" },
          { id: "Accounting", label: "Accounting" },
          { id: "Audit", label: "Audit" },
          { id: "Tax Planning", label: "Tax Planning" },
          { id: "Company Registration", label: "Company Registration" },
          { id: "Business Advisory", label: "Business Advisory" },
          { id: "Payroll", label: "Payroll" },
          { id: "Financial Planning", label: "Financial Planning" },
        ],
      },
      {
        title: "Client Type",
        param: "service",
        options: [
          { id: "Individual Client", label: "Individual" },
          { id: "Startup", label: "Startup" },
          { id: "SME", label: "SME" },
          { id: "Corporate", label: "Corporate" },
        ],
      },
    ],
  },
  {
    slug: "architects",
    name: "Architects",
    groupId: "property",
    icon: "real-estate",
    accent: "#b45309",
    description: "Find architects and design professionals in Chandigarh.",
    tags: ["Residential", "Commercial", "Interior"],
    implemented: true,
    popular: true,
    detailTabs: ["overview", "services", "projects", "experience", "areas", "reviews", "location"],
    filters: [
      {
        title: "Specialization",
        param: "service",
        preview: 6,
        options: [
          { id: "Residential", label: "Residential" },
          { id: "Commercial", label: "Commercial" },
          { id: "Interior", label: "Interior" },
          { id: "Landscape", label: "Landscape" },
          { id: "Industrial", label: "Industrial" },
          { id: "Urban Planning", label: "Urban Planning" },
        ],
      },
      {
        title: "Project Type",
        param: "service",
        preview: 6,
        options: [
          { id: "House", label: "House" },
          { id: "Apartment", label: "Apartment" },
          { id: "Office", label: "Office" },
          { id: "Retail", label: "Retail" },
          { id: "Hospitality", label: "Hospitality" },
          { id: "Institutional", label: "Institutional" },
        ],
      },
      {
        title: "Services",
        param: "service",
        preview: 5,
        options: [
          { id: "Architecture Design", label: "Architecture Design" },
          { id: "Interior Design", label: "Interior Design" },
          { id: "3D Visualization", label: "3D Visualization" },
          { id: "Construction Planning", label: "Construction Planning" },
          { id: "Project Management", label: "Project Management" },
        ],
      },
    ],
  },
  {
    slug: "it-consultants",
    name: "IT Consultants",
    groupId: "it",
    icon: "electrician",
    accent: "#2563eb",
    description: "Find IT consultants and technology experts in Chandigarh.",
    tags: ["Software", "Cloud", "Digital"],
    implemented: true,
    popular: true,
    detailTabs: ["overview", "expertise", "technologies", "projects", "experience", "areas", "reviews", "location"],
    filters: [
      {
        title: "Specialization",
        param: "service",
        preview: 7,
        options: [
          { id: "Web Development", label: "Web Development" },
          { id: "App Development", label: "App Development" },
          { id: "Software Development", label: "Software Development" },
          { id: "SEO", label: "SEO" },
          { id: "Digital Marketing", label: "Digital Marketing" },
          { id: "Cybersecurity", label: "Cybersecurity" },
          { id: "Cloud", label: "Cloud" },
          { id: "AI / ML", label: "AI / ML" },
          { id: "Data Analytics", label: "Data Analytics" },
        ],
      },
      {
        title: "Technology",
        param: "service",
        preview: 7,
        options: [
          { id: "React", label: "React" },
          { id: "Next.js", label: "Next.js" },
          { id: "Node.js", label: "Node.js" },
          { id: "Python", label: "Python" },
          { id: "Java", label: "Java" },
          { id: "PHP", label: "PHP" },
          { id: ".NET", label: ".NET" },
        ],
      },
    ],
  },
  {
    slug: "career-consultants",
    name: "Career Consultants",
    groupId: "education",
    icon: "education",
    accent: "#7c3aed",
    description: "Career guidance, education consulting and skill training in Chandigarh.",
    tags: ["Counseling", "IELTS", "Training"],
    implemented: true,
    popular: true,
    detailTabs: ["overview", "services", "experience", "qualifications", "areas", "reviews", "location"],
    filters: [
      {
        title: "Specialization",
        param: "service",
        preview: 7,
        options: [
          { id: "Career Counseling", label: "Career Counseling" },
          { id: "Education Consulting", label: "Education Consulting" },
          { id: "IELTS", label: "IELTS" },
          { id: "Spoken English", label: "Spoken English" },
          { id: "Coding", label: "Coding" },
          { id: "Competitive Exams", label: "Competitive Exams" },
          { id: "Study Abroad", label: "Study Abroad" },
          { id: "Skill Training", label: "Skill Training" },
        ],
      },
      {
        title: "Session Mode",
        param: "service",
        options: [
          { id: "Offline", label: "Offline" },
          { id: "Online", label: "Online" },
          { id: "Home", label: "Home" },
        ],
      },
    ],
  },
  {
    slug: "fitness-trainers",
    name: "Fitness Trainers",
    groupId: "beauty",
    icon: "gym",
    accent: "#db2777",
    description: "Personal trainers, yoga instructors and fitness coaches in Chandigarh.",
    tags: ["Personal Training", "Yoga", "Nutrition"],
    implemented: true,
    popular: true,
    detailTabs: ["overview", "services", "experience", "qualifications", "areas", "reviews", "location"],
    filters: [
      {
        title: "Specialization",
        param: "service",
        preview: 7,
        options: [
          { id: "Personal Trainer", label: "Personal Trainer" },
          { id: "Weight Loss", label: "Weight Loss" },
          { id: "Strength Training", label: "Strength Training" },
          { id: "Yoga", label: "Yoga" },
          { id: "CrossFit", label: "CrossFit" },
          { id: "Sports Training", label: "Sports Training" },
          { id: "Nutrition", label: "Nutrition" },
        ],
      },
      {
        title: "Training Mode",
        param: "service",
        options: [
          { id: "Gym", label: "Gym" },
          { id: "Home", label: "Home" },
          { id: "Online", label: "Online" },
          { id: "Outdoor", label: "Outdoor" },
        ],
      },
    ],
  },
  {
    slug: "wedding-planners",
    name: "Wedding Planners",
    groupId: "events",
    icon: "event-organizers",
    accent: "#c026d3",
    description: "Wedding planners and event professionals in Chandigarh.",
    tags: ["Wedding", "Decor", "Coordination"],
    implemented: true,
    popular: true,
    detailTabs: ["overview", "services", "experience", "areas", "reviews", "location"],
    filters: [
      {
        title: "Services",
        param: "service",
        preview: 7,
        options: [
          { id: "Wedding Planning", label: "Wedding Planning" },
          { id: "Photography", label: "Photography" },
          { id: "Videography", label: "Videography" },
          { id: "Decorations", label: "Decorations" },
          { id: "Makeup", label: "Makeup" },
          { id: "Mehndi", label: "Mehndi" },
          { id: "DJ", label: "DJ" },
          { id: "Choreography", label: "Choreography" },
          { id: "Event Hosting", label: "Event Hosting" },
        ],
      },
      {
        title: "Event Type",
        param: "service",
        preview: 6,
        options: [
          { id: "Wedding", label: "Wedding" },
          { id: "Birthday", label: "Birthday" },
          { id: "Corporate", label: "Corporate" },
          { id: "Engagement", label: "Engagement" },
          { id: "Anniversary", label: "Anniversary" },
          { id: "Party", label: "Party" },
        ],
      },
    ],
  },
  // Additional discoverable professions (hub cards / future listings)
  { slug: "dentists", name: "Dentists", groupId: "healthcare", icon: "hospitals", accent: "#e11d48", description: "Dental clinics and specialists.", tags: ["Dental", "Clinic"], popular: false },
  { slug: "physiotherapists", name: "Physiotherapists", groupId: "healthcare", icon: "hospitals", accent: "#f43f5e", description: "Physio and rehab experts.", tags: ["Rehab", "Therapy"] },
  { slug: "advocates", name: "Advocates", groupId: "legal", icon: "professional-services", accent: "#2563eb", description: "Practicing advocates in Chandigarh.", tags: ["Court", "Legal"] },
  { slug: "accountants", name: "Accountants", groupId: "finance", icon: "banks", accent: "#0d9488", description: "Accounting and bookkeeping professionals.", tags: ["Accounts", "Tax"], popular: true },
  { slug: "interior-designers", name: "Interior Designers", groupId: "property", icon: "real-estate", accent: "#d97706", description: "Home and office interior designers.", tags: ["Interior", "Design"] },
  { slug: "software-developers", name: "Software Developers", groupId: "it", icon: "electrician", accent: "#0284c7", description: "Software and product developers.", tags: ["Software", "Apps"] },
  { slug: "tutors", name: "Tutors", groupId: "education", icon: "education", accent: "#8b5cf6", description: "Home and online tutors.", tags: ["Tuition", "Coaching"] },
  { slug: "makeup-artists", name: "Makeup Artists", groupId: "beauty", icon: "gym", accent: "#ec4899", description: "Bridal and party makeup artists.", tags: ["Makeup", "Bridal"] },
  { slug: "visa-consultants", name: "Visa Consultants", groupId: "travel", icon: "cab-services", accent: "#0ea5e9", description: "Visa and immigration consultants.", tags: ["Visa", "Travel"] },
];

export function getProfession(slug: string) {
  return PROFESSIONS.find((item) => item.slug === slug);
}

export function getProfessionsByGroup(groupId: ProfessionGroupId) {
  return PROFESSIONS.filter((item) => item.groupId === groupId);
}

export function getPopularProfessions() {
  return PROFESSIONS.filter((item) => item.popular);
}

export function getImplementedProfessionSlugs() {
  return PROFESSIONS.filter((item) => item.implemented).map((item) => item.slug);
}

export function getProfessionalFilterOverrides(slug: string): ListingFilterOverrides | null {
  const profession = getProfession(slug);
  if (!profession?.implemented) {
    return null;
  }

  return {
    typeTitle: "Provider Type",
    typeFirst: true,
    locationSearchPlaceholder: "Area / Locality",
    types: COMMON_PROVIDER_TYPES,
    extraGroups: commonProfessionalExtras(profession.filters ?? []),
  };
}

export const PROFESSIONAL_SERVICE_IMAGE = "/assets/home/hero-professional.png";
