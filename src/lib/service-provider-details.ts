import type { Listing, ListingRatingBucket, ListingReview } from "@/src/types/catalog";
import type {
  RelatedServiceLink,
  ResolvedServiceProvider,
  ServiceFaq,
  ServiceNamedItem,
} from "@/src/types/service-provider";

const GALLERY = [
  "/assets/home/popular/plumbing.jpg",
  "/assets/home/popular/cleaning.jpg",
  "/assets/home/popular/electrician.jpg",
  "/assets/home/popular/carpenter.jpg",
  "/assets/home/hero-chandigarh.jpg",
];

const ELECTRICAL_CATALOG: ServiceNamedItem[] = [
  { id: "install", name: "Electrical Installation", icon: "zap", description: "New points, fittings and complete installation" },
  { id: "wiring", name: "Wiring & Rewiring", icon: "zap", description: "Safe and reliable home or shop wiring" },
  { id: "switch", name: "Switch & Socket Repair", icon: "scan", description: "Faulty switches, sockets and boards" },
  { id: "fan", name: "Fan Installation", icon: "activity", description: "Ceiling and exhaust fan fitting" },
  { id: "inverter", name: "Inverter Installation", icon: "zap", description: "Inverter setup, wiring and battery points" },
  { id: "lighting", name: "Lighting", icon: "sparkles", description: "Indoor, outdoor and decorative lighting" },
  { id: "mcb", name: "MCBs & Fuse", icon: "shield", description: "MCB, fuse and distribution board work" },
  { id: "emergency-e", name: "Emergency Electrical", icon: "activity", description: "Short circuit and power-failure support" },
  { id: "appliance", name: "Appliance Wiring", icon: "scan", description: "Safe wiring for home appliances" },
  { id: "earthing", name: "Earthing", icon: "shield", description: "Earthing and electrical safety checks" },
];

const CAB_CATALOG: ServiceNamedItem[] = [
  { id: "local", name: "Local Cab", icon: "car", description: "Within City" },
  { id: "outstation", name: "Outstation Cab", icon: "truck", description: "One Way & Round Trip" },
  { id: "airport", name: "Airport Transfer", icon: "scan", description: "Chandigarh Airport" },
  { id: "railway", name: "Railway Station Transfer", icon: "building", description: "Station pickups and drops" },
  { id: "corporate", name: "Corporate Cab Services", icon: "clipboard", description: "Office and employee travel" },
  { id: "tempo", name: "Tempo Traveller", icon: "truck", description: "For Groups" },
  { id: "luxury", name: "Luxury Car", icon: "sparkles", description: "For Special Occasions" },
  { id: "one-way", name: "One Way Cab Services", icon: "activity", description: "Point to point trips" },
  { id: "round-trip", name: "Round Trip", icon: "arrow", description: "Return journeys" },
  { id: "sedan", name: "Sedan", icon: "car", description: "Comfortable & spacious" },
  { id: "suv", name: "SUV", icon: "car", description: "Perfect for families" },
  { id: "hatchback", name: "Hatchback", icon: "car", description: "Ideal for city travel" },
];

const EVENT_CATALOG: ServiceNamedItem[] = [
  { id: "wedding", name: "Wedding", icon: "sparkles", description: "Wedding planning & management" },
  { id: "corporate-events", name: "Corporate Events", icon: "clipboard", description: "Conferences and office events" },
  { id: "birthday", name: "Birthday Parties", icon: "baby", description: "Birthday celebrations" },
  { id: "parties", name: "Parties", icon: "coffee", description: "Private and theme parties" },
  { id: "stage", name: "Stage Shows", icon: "activity", description: "Live entertainment shows" },
  { id: "exhibitions", name: "Exhibitions", icon: "building", description: "Exhibitions and trade fairs" },
  { id: "trade-fairs", name: "Trade Fairs", icon: "building", description: "Brand and trade expos" },
  { id: "seminars", name: "Seminars", icon: "clipboard", description: "Seminars and conferences" },
  { id: "college", name: "College Events", icon: "person", description: "Campus and college programmes" },
  { id: "cultural", name: "Cultural Events", icon: "flower", description: "Cultural celebrations" },
  { id: "social", name: "Social Events", icon: "heart", description: "Social gatherings" },
  { id: "theme", name: "Theme Parties", icon: "sparkles", description: "Custom theme celebrations" },
  { id: "venue", name: "Venue Arrangement", icon: "building", description: "Venue selection and setup" },
  { id: "catering", name: "Catering", icon: "coffee", description: "Food and catering coordination" },
  { id: "decor", name: "Decorations", icon: "flower", description: "Theme decor and styling" },
  { id: "sound", name: "Sound & Lighting", icon: "zap", description: "Sound and lighting setup" },
  { id: "artist", name: "Artist Management", icon: "person", description: "Artist and performer booking" },
  { id: "photo", name: "Photography & Videography", icon: "scan", description: "Photo and video coverage" },
  { id: "planning", name: "Event Planning", icon: "clipboard", description: "End-to-end event management" },
];

const GYM_CATALOG: ServiceNamedItem[] = [
  { id: "gym", name: "Gym", icon: "activity", description: "Modern gym setup" },
  { id: "fitness", name: "Fitness Centre", icon: "sparkles", description: "Complete fitness solutions" },
  { id: "crossfit", name: "CrossFit", icon: "zap", description: "High intensity training" },
  { id: "yoga", name: "Yoga", icon: "heart", description: "Mind & body wellness" },
  { id: "zumba", name: "Zumba", icon: "activity", description: "Fun group classes" },
  { id: "pt", name: "Personal Trainer", icon: "person", description: "One to one training" },
  { id: "group", name: "Group Classes", icon: "person", description: "Stay fit together" },
  { id: "cardio", name: "Cardio", icon: "activity", description: "Cardio machines and workouts" },
  { id: "strength", name: "Strength Training", icon: "shield", description: "Weights and strength zone" },
  { id: "home", name: "Home Workout", icon: "building", description: "Home workout guidance" },
  { id: "weight-loss", name: "Weight Loss", icon: "clipboard", description: "Weight loss programmes" },
  { id: "bhangra", name: "Bhangra Classes", icon: "activity", description: "Group bhangra sessions in Chandigarh" },
  { id: "spinning", name: "Spinning Classes", icon: "zap", description: "Dedicated spinning studio" },
  { id: "bollywood", name: "Bollywood Dance", icon: "sparkles", description: "Dance fitness classes" },
  { id: "aerobics", name: "Aerobics", icon: "heart", description: "Aerobics classes for all levels" },
  { id: "salsa", name: "Salsa / Bachata", icon: "sparkles", description: "Weekend salsa and bachata sessions" },
  { id: "spa", name: "Spa & Sports Massage", icon: "heart", description: "Recovery spa and sports massage" },
  { id: "sauna", name: "Sauna", icon: "coffee", description: "Sauna for post-workout recovery" },
  { id: "nutrition", name: "Nutrition Consultation", icon: "clipboard", description: "In-house nutrition specialist" },
  { id: "physio", name: "Physiotherapy", icon: "shield", description: "On-site physiotherapist support" },
  { id: "ac", name: "AC", icon: "sparkles", description: "Air-conditioned floor" },
  { id: "parking", name: "Parking", icon: "car", description: "Covered CCTV parking and valet" },
  { id: "locker", name: "Locker", icon: "shield", description: "Secure lockers" },
  { id: "shower", name: "Shower", icon: "droplet", description: "Shower facilities" },
  { id: "steam", name: "Steam", icon: "coffee", description: "Steam room access" },
  { id: "towels", name: "Towels", icon: "sparkles", description: "Complimentary towels" },
  { id: "24x7", name: "24x7", icon: "scan", description: "24x7 access" },
];

const GYM_TYPE_IDS = new Set([
  "gym",
  "fitness",
  "crossfit",
  "yoga",
  "zumba",
  "pt",
  "group",
  "cardio",
  "strength",
  "home",
  "weight-loss",
  "bhangra",
  "spinning",
  "bollywood",
  "aerobics",
  "salsa",
  "spa",
  "sauna",
  "nutrition",
  "physio",
]);

const GYM_AMENITY_IDS = new Set(["ac", "parking", "locker", "shower", "steam", "sauna", "towels", "24x7"]);

const REAL_ESTATE_CATALOG: ServiceNamedItem[] = [
  { id: "buy", name: "Buy", icon: "building", description: "Property purchase assistance" },
  { id: "sell", name: "Sell", icon: "clipboard", description: "Property sale and listing support" },
  { id: "rent", name: "Rent", icon: "home", description: "Rental homes and flats" },
  { id: "lease", name: "Lease", icon: "clipboard", description: "Residential and commercial lease" },
  { id: "residential", name: "Residential", icon: "home", description: "Homes, flats and villas" },
  { id: "commercial", name: "Commercial", icon: "building", description: "Offices, shops and SCO" },
  { id: "plots", name: "Plots", icon: "scan", description: "Residential and investment plots" },
  { id: "new-projects", name: "New Projects", icon: "sparkles", description: "Upcoming and under-construction projects" },
  { id: "resale", name: "Resale", icon: "arrow", description: "Resale property deals" },
  { id: "pg", name: "PG", icon: "person", description: "Paying guest and shared housing" },
  { id: "apartment", name: "Apartment", icon: "building", description: "Apartment search and booking" },
  { id: "villa", name: "Villa", icon: "home", description: "Independent villas and floors" },
  { id: "valuation", name: "Valuation", icon: "clipboard", description: "Property valuation guidance" },
  { id: "legal", name: "Legal Assistance", icon: "shield", description: "Documentation and legal checks" },
  { id: "property-mgmt", name: "Property Management", icon: "activity", description: "Rental and property management" },
  { id: "warehouse", name: "Warehouse", icon: "truck", description: "Warehouse and industrial space" },
  { id: "retail", name: "Retail", icon: "coffee", description: "Retail and showroom spaces" },
  { id: "office", name: "Office Space", icon: "building", description: "Office leasing and purchase" },
  { id: "sco", name: "SCO", icon: "building", description: "SCO and commercial plots" },
  { id: "shop", name: "Shop", icon: "coffee", description: "Shop sale and lease" },
  { id: "builder-floor", name: "Builder Floor", icon: "home", description: "Builder floors and independent units" },
  { id: "farmhouse", name: "Farmhouse", icon: "flower", description: "Farmhouses and countryside plots" },
  { id: "investment", name: "Investment", icon: "sparkles", description: "Investment property advisory" },
  { id: "family-homes", name: "Family Homes", icon: "heart", description: "Family-friendly residential options" },
  { id: "consultation", name: "Consultation", icon: "person", description: "Buying and rental consultation" },
  { id: "luxury", name: "Luxury", icon: "sparkles", description: "Premium and luxury properties" },
];

const BANK_CATALOG: ServiceNamedItem[] = [
  { id: "home-loan", name: "Home Loan", icon: "home", description: "Home and housing loans" },
  { id: "personal-loan", name: "Personal Loan", icon: "person", description: "Personal and instant loans" },
  { id: "business-loan", name: "Business Loan", icon: "clipboard", description: "MSME and business credit" },
  { id: "education-loan", name: "Education Loan", icon: "clipboard", description: "Education financing" },
  { id: "gold-loan", name: "Gold Loan", icon: "sparkles", description: "Gold loan against jewellery" },
  { id: "vehicle-loan", name: "Vehicle Loan", icon: "car", description: "Car and two-wheeler loans" },
  { id: "credit-card", name: "Credit Card", icon: "scan", description: "Credit cards and limits" },
  { id: "atm", name: "ATM", icon: "building", description: "On-site ATM facility" },
  { id: "locker", name: "Locker Services", icon: "shield", description: "Safe deposit locker facility" },
  { id: "net-banking", name: "Net Banking", icon: "wifi", description: "Internet and mobile banking" },
  { id: "upi", name: "UPI", icon: "zap", description: "UPI and digital payments" },
  { id: "demat", name: "Demat Account", icon: "clipboard", description: "Demat and trading support" },
  { id: "fd", name: "Fixed Deposit", icon: "clipboard", description: "Fixed deposit schemes" },
  { id: "rd", name: "Recurring Deposit", icon: "clipboard", description: "Recurring deposit schemes" },
  { id: "rtgs", name: "RTGS / NEFT", icon: "activity", description: "Fund transfer services" },
  { id: "nri", name: "NRI Banking", icon: "person", description: "NRI accounts and remittance" },
  { id: "pension", name: "Pension Services", icon: "heart", description: "Pension and senior citizen services" },
  { id: "bill", name: "Bill Payment", icon: "activity", description: "Utility and bill payments" },
];

const PETROL_CATALOG: ServiceNamedItem[] = [
  { id: "petrol", name: "Petrol", icon: "car", description: "Regular petrol" },
  { id: "diesel", name: "Diesel", icon: "truck", description: "Diesel fuel" },
  { id: "premium-petrol", name: "Premium Petrol", icon: "sparkles", description: "Premium / high-octane petrol" },
  { id: "cng", name: "CNG", icon: "zap", description: "Compressed natural gas" },
  { id: "lubricants", name: "Lubricants", icon: "droplet", description: "Engine oils and lubricants" },
  { id: "air", name: "Air / Tyre Inflation", icon: "activity", description: "Free or paid air facility" },
  { id: "nitrogen", name: "Nitrogen", icon: "sparkles", description: "Nitrogen tyre filling" },
  { id: "puc", name: "PUC Centre", icon: "clipboard", description: "Pollution under control centre" },
  { id: "ev", name: "EV Charging", icon: "zap", description: "Electric vehicle charging" },
  { id: "car-wash", name: "Car Wash", icon: "droplet", description: "Car wash facility" },
  { id: "atm", name: "ATM", icon: "building", description: "On-site ATM" },
  { id: "store", name: "Convenience Store", icon: "coffee", description: "Convenience / retail store" },
  { id: "restroom", name: "Restroom", icon: "home", description: "Restroom facilities" },
  { id: "water", name: "Drinking Water", icon: "droplet", description: "Drinking water" },
  { id: "cash", name: "Cash", icon: "clipboard", description: "Cash payments" },
  { id: "upi-pay", name: "UPI", icon: "zap", description: "UPI payments" },
  { id: "card", name: "Credit / Debit Card", icon: "scan", description: "Card payments" },
  { id: "fuel-card", name: "Fuel Card", icon: "shield", description: "Fleet / fuel card" },
];

const PETROL_FUEL_NAMES = new Set([
  "Petrol",
  "Diesel",
  "Premium Petrol",
  "CNG",
  "Lubricants",
  "Air / Tyre Inflation",
  "Nitrogen",
  "PUC Centre",
  "EV Charging",
]);

const PETROL_FACILITY_NAMES = new Set([
  "ATM",
  "Restroom",
  "Drinking Water",
  "Convenience Store",
  "Car Wash",
  "Air / Tyre Inflation",
  "Nitrogen",
  "PUC Centre",
  "EV Charging",
]);

const PETROL_PAYMENT_NAMES = new Set([
  "Cash",
  "UPI",
  "Credit / Debit Card",
  "Fuel Card",
]);

const EDUCATION_CATALOG: ServiceNamedItem[] = [
  { id: "cbse", name: "CBSE", icon: "shield", description: "Central Board of Secondary Education" },
  { id: "icse", name: "ICSE", icon: "shield", description: "Indian Certificate of Secondary Education" },
  { id: "cisce", name: "CISCE", icon: "shield", description: "Council for the Indian School Certificate Examinations" },
  { id: "ib", name: "IB", icon: "sparkles", description: "International Baccalaureate" },
  { id: "cambridge", name: "Cambridge", icon: "sparkles", description: "Cambridge IGCSE / A Levels" },
  { id: "state-board", name: "State Board", icon: "clipboard", description: "State education board" },
  { id: "pseb", name: "PSEB", icon: "clipboard", description: "Punjab School Education Board" },
  { id: "hbse", name: "HBSE", icon: "clipboard", description: "Haryana Board of School Education" },
  { id: "hpbose", name: "HPBOSE", icon: "clipboard", description: "Himachal Pradesh Board of School Education" },
  { id: "nios", name: "NIOS", icon: "clipboard", description: "National Institute of Open Schooling" },
  { id: "montessori", name: "Montessori", icon: "baby", description: "Montessori early education" },
  { id: "university-affiliated", name: "University Affiliated", icon: "building", description: "University affiliated programmes" },
  { id: "kids", name: "Kids School", icon: "baby", description: "Early childhood education" },
  { id: "play", name: "Play School", icon: "baby", description: "Play-based preschool learning" },
  { id: "nursery", name: "Nursery", icon: "baby", description: "Nursery and kindergarten" },
  { id: "kindergarten", name: "Kindergarten", icon: "baby", description: "Kindergarten programmes" },
  { id: "daycare", name: "Daycare", icon: "heart", description: "Daycare support for kids" },
  { id: "upto10", name: "Up to 10th", icon: "clipboard", description: "Schooling up to class 10" },
  { id: "plus2", name: "+2", icon: "clipboard", description: "Senior secondary / +2" },
  { id: "science", name: "Science", icon: "flask", description: "Science stream" },
  { id: "commerce-stream", name: "Commerce", icon: "clipboard", description: "Commerce stream / courses" },
  { id: "arts", name: "Arts", icon: "sparkles", description: "Arts and humanities" },
  { id: "sports", name: "Sports", icon: "activity", description: "Sports and physical education" },
  { id: "activity", name: "Activity Based", icon: "sparkles", description: "Activity-based learning" },
  { id: "technical", name: "Technical", icon: "zap", description: "Technical and engineering programmes" },
  { id: "ba", name: "BA", icon: "clipboard", description: "Bachelor of Arts" },
  { id: "ma", name: "MA", icon: "clipboard", description: "Master of Arts" },
  { id: "mba", name: "MBA", icon: "building", description: "Master of Business Administration" },
  { id: "bcom", name: "B.Com", icon: "clipboard", description: "Bachelor of Commerce" },
  { id: "bsc", name: "B.Sc", icon: "flask", description: "Bachelor of Science" },
  { id: "btech", name: "B.Tech", icon: "zap", description: "Bachelor of Technology" },
  { id: "mtech", name: "M.Tech", icon: "zap", description: "Master of Technology" },
  { id: "bca", name: "BCA", icon: "scan", description: "Bachelor of Computer Applications" },
  { id: "bba", name: "BBA", icon: "building", description: "Bachelor of Business Administration" },
  { id: "engineering", name: "Engineering", icon: "activity", description: "Engineering programmes" },
  { id: "research", name: "Research", icon: "flask", description: "Research programmes" },
];

const SERVICE_CATALOG: ServiceNamedItem[] = [
  { id: "general", name: "General Plumbing", icon: "wrench", description: "Everyday plumbing repairs and maintenance" },
  { id: "bathroom", name: "Bathroom Fitting", icon: "droplet", description: "Bathroom fixtures, taps and fittings" },
  { id: "leakage", name: "Leakage Repair", icon: "droplet", description: "Fixing leaks in pipes, taps and fixtures" },
  { id: "drainage", name: "Drainage Cleaning", icon: "activity", description: "Blocked drains and sewer line clearing" },
  { id: "tank", name: "Water Tank Installation", icon: "droplet", description: "New tanks, cleaning and connections" },
  { id: "kitchen", name: "Kitchen Plumbing", icon: "coffee", description: "Kitchen sink, tap and pipe work" },
  { id: "pipe", name: "Pipe Repair", icon: "activity", description: "Pipe replacement and burst-pipe repair" },
  { id: "tap", name: "Tap Installation", icon: "droplet", description: "Tap fitting, replacement and repair" },
  { id: "heater", name: "Water Heater Repair", icon: "activity", description: "Geyser and water heater service" },
  { id: "geyser", name: "Geyser Installation", icon: "activity", description: "New geyser fitting and replacement" },
  { id: "toilet", name: "Toilet Repair", icon: "droplet", description: "Flush, cistern and toilet fitting" },
  { id: "pump", name: "Water Pump Repair", icon: "activity", description: "Motor and pump installation or repair" },
  { id: "sewer", name: "Sewer Line Repair", icon: "activity", description: "Sewer line inspection and repair" },
  { id: "emergency", name: "Emergency Plumbing", icon: "activity", description: "Urgent leak and burst-pipe support" },
  { id: "electrical", name: "Electrical Work", icon: "scan", description: "Minor electrical and home repair support" },
  { id: "home", name: "Home Repair", icon: "wrench", description: "General home maintenance jobs" },
];

const INTERNET_TELECOM_CATALOG: ServiceNamedItem[] = [
  { id: "broadband", name: "Broadband", icon: "wifi" },
  { id: "fiber", name: "Fiber Internet", icon: "activity" },
  { id: "mobile-network", name: "Mobile Network", icon: "phone" },
  { id: "5g", name: "5G", icon: "activity" },
  { id: "4g", name: "4G", icon: "activity" },
  { id: "new-sim", name: "New SIM", icon: "phone" },
  { id: "sim-replacement", name: "SIM Replacement", icon: "phone" },
  { id: "sim-porting", name: "SIM Porting", icon: "phone" },
  { id: "recharge", name: "Recharge", icon: "zap" },
  { id: "wifi-installation", name: "Wi-Fi Installation", icon: "wifi" },
  { id: "router-setup", name: "Router Setup", icon: "activity" },
  { id: "dth-installation", name: "DTH Installation", icon: "building" },
  { id: "dth-recharge", name: "DTH Recharge", icon: "zap" },
  { id: "lan-installation", name: "LAN Installation", icon: "activity" },
  { id: "network-maintenance", name: "Network Maintenance", icon: "wrench" },
];

const RELATED_SERVICES: RelatedServiceLink[] = [
  { name: "Electricians", href: "/categories/local-services/electrician" },
  { name: "Carpenters", href: "/categories/local-services/carpenters" },
  { name: "AC Repair", href: "/categories/local-services/ac-repair" },
  { name: "Home Cleaning", href: "/categories/local-services/home-cleaning" },
  { name: "Pest Control", href: "/categories/local-services/pest-control" },
];

const WEEKLY_TIMINGS = [
  { day: "Monday", hours: "8:00 AM - 8:00 PM" },
  { day: "Tuesday", hours: "8:00 AM - 8:00 PM" },
  { day: "Wednesday", hours: "8:00 AM - 8:00 PM" },
  { day: "Thursday", hours: "8:00 AM - 8:00 PM" },
  { day: "Friday", hours: "8:00 AM - 8:00 PM" },
  { day: "Saturday", hours: "8:00 AM - 8:00 PM" },
  { day: "Sunday", hours: "9:00 AM - 5:00 PM" },
];

const ALWAYS_OPEN = [
  { day: "Monday", hours: "24 hours" },
  { day: "Tuesday", hours: "24 hours" },
  { day: "Wednesday", hours: "24 hours" },
  { day: "Thursday", hours: "24 hours" },
  { day: "Friday", hours: "24 hours" },
  { day: "Saturday", hours: "24 hours" },
  { day: "Sunday", hours: "24 hours" },
];

type ProviderExtra = Partial<
  Pick<
    ResolvedServiceProvider,
    | "tagline"
    | "fullDescription"
    | "email"
    | "website"
    | "whatsapp"
    | "locality"
    | "pincode"
    | "establishedYear"
    | "teamSize"
    | "experience"
    | "jobsCompleted"
    | "serviceArea"
    | "serviceAreas"
    | "languages"
    | "offeredServices"
    | "serviceCategories"
    | "benefits"
    | "pricing"
    | "warranty"
    | "paymentMethods"
    | "emergencyService"
    | "emergencyTitle"
    | "emergencyItems"
    | "hidePublicAddress"
    | "relatedServices"
    | "gallery"
    | "weeklyTimings"
    | "faqs"
    | "reviews"
  >
> & {
  phone?: string;
  address?: string;
  timing?: string;
};

const PROVIDER_EXTRAS: Record<string, ProviderExtra> = {
  "body-zone-fitness-spa": {
    tagline: "Premium gym & spa in Sector 9C, Chandigarh since 2003",
    fullDescription:
      "Bodyzone Fitness & Spa is a premium gym in Sector 9C, Chandigarh, open since 2003. Across 14,000 sq ft it offers certified trainers, group classes, spa recovery, sauna and steam — with the motto “positive vibes only”.\n\nFormerly Ozone Fitness, it is known for personal training, high hygiene, zero-impact treadmills, a spinning studio, and complimentary recovery amenities for members.",
    website: "https://www.bodyzonegym.in/",
    phone: "1800-911-6669",
    address: "S.C.O. 180-187, Second Floor, Madhya Marg, Sector 9 C, Chandigarh, 160009",
    locality: "Sector 9C",
    pincode: "160009",
    establishedYear: "2003",
    teamSize: "15+ certified trainers",
    experience: "14,000 sq ft",
    timing: "Mon–Sat 6:00 AM – 10:00 PM · Sunday 6:00 AM – 2:00 PM",
    weeklyTimings: [
      { day: "Monday", hours: "6:00 AM - 10:00 PM" },
      { day: "Tuesday", hours: "6:00 AM - 10:00 PM" },
      { day: "Wednesday", hours: "6:00 AM - 10:00 PM" },
      { day: "Thursday", hours: "6:00 AM - 10:00 PM" },
      { day: "Friday", hours: "6:00 AM - 10:00 PM" },
      { day: "Saturday", hours: "6:00 AM - 10:00 PM" },
      { day: "Sunday", hours: "6:00 AM - 2:00 PM" },
    ],
    offeredServices: GYM_CATALOG.filter((item) =>
      ["gym", "strength", "pt", "yoga", "bhangra", "spinning", "bollywood", "aerobics", "salsa", "spa", "nutrition", "weight-loss"].includes(item.id),
    ),
    serviceCategories: [
      {
        id: "gym-type",
        name: "Services",
        items: GYM_CATALOG.filter((item) =>
          ["gym", "strength", "pt", "yoga", "bhangra", "spinning", "bollywood", "aerobics", "salsa", "spa", "nutrition", "weight-loss"].includes(item.id),
        ),
      },
      {
        id: "amenities",
        name: "Amenities",
        items: GYM_CATALOG.filter((item) =>
          ["parking", "locker", "shower", "steam", "sauna", "towels"].includes(item.id),
        ),
      },
    ],
    gallery: [
      "/assets/categories/gym/bodyzone.webp",
      "/assets/categories/gym/bodyzone-2.webp",
    ],
    hidePublicAddress: false,
  },
  "amit-plumbing-services": {
    tagline: "Professional Plumbing Solutions for Homes & Businesses",
    fullDescription:
      "Amit Plumbing Services is a trusted plumbing service provider in Chandigarh offering reliable plumbing solutions for residential, commercial and industrial spaces. Our experienced team handles everything from pipe repairs and leakage fixing to bathroom fitting, water tank installation and complete plumbing solutions.",
    email: "info@amitplumbingservices.com",
    website: "www.amitplumbingservices.com",
    locality: "Sector 22",
    pincode: "160022",
    establishedYear: "2018",
    teamSize: "10+ Professionals",
    experience: "8+ Years",
    jobsCompleted: "500+",
    serviceArea: "Chandigarh & Nearby",
    serviceAreas: ["Sector 9", "Sector 10", "Sector 15", "Sector 22", "Sector 32", "Manimajra", "Zirakpur", "Panchkula", "Mohali", "Nearby Areas"],
    offeredServices: SERVICE_CATALOG.filter((item) =>
      ["general", "bathroom", "leakage", "drainage", "tank", "kitchen", "pipe", "tap", "heater", "toilet"].includes(item.id),
    ),
    serviceCategories: [
      {
        id: "plumbing",
        name: "Plumbing Services",
        items: SERVICE_CATALOG.filter((item) => ["general", "pipe", "leakage", "tap"].includes(item.id)),
      },
      {
        id: "bathroom",
        name: "Bathroom Services",
        items: SERVICE_CATALOG.filter((item) => ["bathroom", "toilet", "heater"].includes(item.id)),
      },
      {
        id: "water",
        name: "Water Services",
        items: SERVICE_CATALOG.filter((item) => ["tank", "drainage"].includes(item.id)),
      },
      {
        id: "home",
        name: "Home Maintenance",
        items: SERVICE_CATALOG.filter((item) => ["kitchen"].includes(item.id)),
      },
    ],
    benefits: companyBenefits(),
    pricing: [
      { name: "Tap Repair", price: "Starting ₹199" },
      { name: "Leakage Repair", price: "Starting ₹299" },
      { name: "Bathroom Fitting", price: "Starting ₹999" },
      { name: "Water Tank Installation", price: "Starting ₹1,499" },
    ],
    warranty: "30-Day Service Warranty",
    paymentMethods: ["Cash", "UPI", "Credit/Debit Card", "Bank Transfer"],
    emergencyService: true,
    hidePublicAddress: false,
    reviews: [
      {
        id: "amit-rev-1",
        name: "Rohit Mehta",
        avatarSrc: "/assets/home/avatar-2.png",
        rating: 5,
        postedAt: "2 weeks ago",
        comment: "Excellent service! They fixed our pipeline leakage quickly and at a reasonable price.",
        service: "Leakage Repair",
      },
      {
        id: "amit-rev-2",
        name: "Sneha Kapoor",
        avatarSrc: "/assets/home/avatar-1.png",
        rating: 5,
        postedAt: "1 month ago",
        comment: "Very professional team. Came on time and completed the work neatly.",
        service: "Bathroom Fitting",
      },
      {
        id: "amit-rev-3",
        name: "Aman Gill",
        rating: 4,
        postedAt: "2 months ago",
        comment: "Good workmanship and clear pricing. Would call again for bathroom fittings.",
        service: "Bathroom Fitting",
      },
    ],
  },
  "rapid-fix-plumbing": {
    tagline: "Plumber • Leakage Repair • Emergency Support",
    fullDescription:
      "Rapid Fix Plumbing is an experienced plumbing professional serving customers across Chandigarh. He specialises in leakage repair, pipe work, emergency plumbing and everyday household jobs with a quick response time.",
    locality: "Sector 35",
    experience: "7+ Years",
    jobsCompleted: "250+",
    serviceArea: "Chandigarh",
    serviceAreas: ["Sector 15", "Sector 22", "Sector 35", "Sector 40", "Nearby Areas"],
    languages: ["Hindi", "English", "Punjabi"],
    offeredServices: SERVICE_CATALOG.filter((item) =>
      ["general", "leakage", "pipe", "tap", "emergency"].includes(item.id),
    ),
    benefits: individualBenefits(),
    hidePublicAddress: true,
    paymentMethods: ["Cash", "UPI"],
  },
  "24x7-plumber-hub": {
    tagline: "Round-the-clock emergency plumbing for homes and businesses",
    fullDescription:
      "24x7 Plumber Hub provides emergency plumbing support across Chandigarh for burst pipes, blocked drains and sudden water-supply problems. The team is available day and night for urgent jobs.",
    establishedYear: "2016",
    teamSize: "12+ Professionals",
    experience: "9+ Years",
    jobsCompleted: "800+",
    serviceArea: "Chandigarh & Nearby",
    serviceAreas: ["Industrial Area", "Sector 22", "Sector 35", "Manimajra", "Nearby Areas"],
    offeredServices: SERVICE_CATALOG.filter((item) =>
      ["emergency", "drainage", "pipe", "leakage", "general"].includes(item.id),
    ),
    benefits: companyBenefits(),
    emergencyService: true,
    weeklyTimings: ALWAYS_OPEN,
    paymentMethods: ["Cash", "UPI", "Credit/Debit Card"],
    hidePublicAddress: false,
  },
  "manoj-home-plumber": {
    tagline: "Plumber • Bathroom Fitting • Home Repair",
    fullDescription:
      "Manoj Home Plumber is an experienced plumbing and home-repair professional serving customers across Chandigarh. He specialises in plumbing repairs, bathroom fittings and everyday household jobs.",
    experience: "6+ Years",
    jobsCompleted: "180+",
    serviceArea: "Chandigarh",
    serviceAreas: ["Sector 32", "Sector 38", "Sector 40", "Nearby Areas"],
    languages: ["Hindi", "Punjabi"],
    offeredServices: SERVICE_CATALOG.filter((item) =>
      ["general", "bathroom", "kitchen", "home"].includes(item.id),
    ),
    benefits: individualBenefits(),
    hidePublicAddress: true,
    paymentMethods: ["Cash", "UPI"],
  },
  "sharma-electrical-solutions": {
    tagline: "Safe Connections, Brighter Spaces",
    fullDescription:
      "Sharma Electrical Solutions is a trusted electrical service provider in Chandigarh offering safe wiring, installation and repair work for homes and businesses. The team handles new electrical points, rewiring, lighting, inverter setup and everyday electrical repairs.",
    email: "info@sharmaelectricals.com",
    website: "www.sharmaelectricals.com",
    locality: "Sector 22",
    pincode: "160022",
    establishedYear: "2018",
    teamSize: "10+ Professionals",
    experience: "8+ Years",
    jobsCompleted: "500+",
    serviceArea: "Chandigarh & Nearby",
    serviceAreas: ["Sector 9", "Sector 10", "Sector 17", "Sector 22", "Sector 35", "Manimajra", "Zirakpur", "Mohali", "Nearby Areas"],
    offeredServices: ELECTRICAL_CATALOG,
    benefits: companyBenefits(),
    warranty: "30-Day Service Warranty",
    emergencyService: true,
    hidePublicAddress: false,
    reviews: [
      {
        id: "sharma-rev-1",
        name: "Rohit Mehta",
        avatarSrc: "/assets/home/avatar-2.png",
        rating: 5,
        postedAt: "2 weeks ago",
        comment: "Excellent work. They repaired our wiring quickly and explained the issue clearly.",
        service: "Wiring Repair",
      },
      {
        id: "sharma-rev-2",
        name: "Sneha Kapoor",
        avatarSrc: "/assets/home/avatar-1.png",
        rating: 5,
        postedAt: "1 month ago",
        comment: "Very professional team. Came on time and completed the fan and lighting work neatly.",
        service: "Fan Installation",
      },
      {
        id: "sharma-rev-3",
        name: "Aman Gill",
        rating: 4,
        postedAt: "2 months ago",
        comment: "Good workmanship and clear pricing. Would call again for inverter installation.",
        service: "Inverter Installation",
      },
    ],
  },
  "homewire-services": {
    tagline: "Electrician • Lighting • Home Repair",
    fullDescription:
      "HomeWire Services is an experienced electrician serving customers across Chandigarh. He specialises in switch repairs, fan installation, lighting and everyday electrical jobs with a quick response time.",
    locality: "Sector 35",
    experience: "7+ Years",
    jobsCompleted: "220+",
    serviceArea: "Chandigarh",
    serviceAreas: ["Sector 15", "Sector 22", "Sector 35", "Sector 40", "Nearby Areas"],
    languages: ["Hindi", "English", "Punjabi"],
    offeredServices: ELECTRICAL_CATALOG.filter((item) =>
      ["switch", "fan", "lighting", "emergency-e"].includes(item.id),
    ),
    benefits: individualBenefits(),
    hidePublicAddress: true,
  },
  "city-light-electricians": {
    tagline: "Round-the-clock emergency electrical support",
    fullDescription:
      "City Light Electricians provides 24×7 electrical support across Chandigarh for short circuits, power failure, sparking points and urgent wiring problems.",
    establishedYear: "2016",
    teamSize: "12+ Professionals",
    experience: "9+ Years",
    jobsCompleted: "700+",
    serviceArea: "Chandigarh & Nearby",
    serviceAreas: ["Industrial Area", "Sector 17", "Sector 22", "Manimajra", "Nearby Areas"],
    offeredServices: ELECTRICAL_CATALOG.filter((item) =>
      ["emergency-e", "install", "wiring", "mcb"].includes(item.id),
    ),
    benefits: companyBenefits(),
    emergencyService: true,
    weeklyTimings: ALWAYS_OPEN,
    hidePublicAddress: false,
  },
  "city-pipe-experts": {
    tagline: "Drainage, water tanks and bathroom fittings",
    fullDescription:
      "City Pipe Experts is a Chandigarh plumbing company focused on drainage cleaning, water tank installation and bathroom fittings for homes and commercial spaces.",
    establishedYear: "2015",
    teamSize: "8+ Professionals",
    experience: "10+ Years",
    jobsCompleted: "420+",
    serviceArea: "Chandigarh & Nearby",
    serviceAreas: ["Sector 8", "Sector 9", "Sector 17", "Sector 22", "Mohali"],
    offeredServices: SERVICE_CATALOG.filter((item) =>
      ["drainage", "tank", "bathroom", "general"].includes(item.id),
    ),
    benefits: companyBenefits(),
    pricing: [
      { name: "Drainage Cleaning", price: "Starting ₹399" },
      { name: "Water Tank Installation", price: "Starting ₹1,499" },
    ],
    warranty: "90-Day Workmanship Warranty",
    paymentMethods: ["Cash", "UPI", "Bank Transfer"],
  },
  "chandigarh-city-cabs": {
    tagline: "Reliable local, airport and outstation cab bookings across Chandigarh",
    fullDescription:
      "Chandigarh City Cabs provides trusted cab services for local rides, airport transfers, railway station pickups and outstation trips. The fleet includes hatchbacks, sedans, SUVs, luxury cars and tempo travellers, with professional drivers for comfortable travel across the Tricity.",
    email: "bookings@chandigarhcitycabs.com",
    website: "www.chandigarhcitycabs.com",
    locality: "Sector 17",
    pincode: "160017",
    establishedYear: "2015",
    teamSize: "25+ Drivers",
    experience: "10+ Years",
    jobsCompleted: "5,000+",
    serviceArea: "Chandigarh & Nearby",
    serviceAreas: [
      "Chandigarh",
      "Mohali",
      "Panchkula",
      "Zirakpur",
      "Kharar",
      "New Chandigarh",
      "Airport Road",
      "All Nearby Areas",
    ],
    offeredServices: CAB_CATALOG.filter((item) =>
      ["local", "outstation", "airport", "railway", "corporate", "tempo", "luxury", "one-way"].includes(item.id),
    ),
    serviceCategories: [
      {
        id: "trip-types",
        name: "Trip Types",
        items: CAB_CATALOG.filter((item) =>
          ["local", "outstation", "airport", "railway", "corporate", "one-way"].includes(item.id),
        ),
      },
      {
        id: "vehicles",
        name: "Vehicle Options",
        items: CAB_CATALOG.filter((item) =>
          ["hatchback", "sedan", "suv", "tempo", "luxury"].includes(item.id),
        ),
      },
    ],
    benefits: cabBenefits(),
    pricing: [
      { name: "Local Cab", price: "Starting ₹299" },
      { name: "Airport Transfer", price: "Starting ₹499" },
      { name: "Outstation Cab", price: "Starting ₹2,499" },
      { name: "Tempo Traveller", price: "Starting ₹3,999" },
    ],
    paymentMethods: ["Cash", "UPI", "Credit/Debit Card", "Bank Transfer"],
    emergencyService: true,
    emergencyTitle: "24×7 Cab Support",
    emergencyItems: ["Airport Pickup", "Late Night Drop", "Emergency Travel", "Railway Station Pickup", "Outstation Booking"],
    weeklyTimings: ALWAYS_OPEN,
    hidePublicAddress: false,
    gallery: [
      "/assets/home/popular/cab.jpg",
      "/assets/home/hero-chandigarh.jpg",
      "/assets/home/popular/cleaning.jpg",
      "/assets/home/popular/carpenter.jpg",
      "/assets/home/popular/ac.jpg",
    ],
    relatedServices: [
      { name: "Car Rentals", href: "/categories/public-essential-services/hire-cab" },
      { name: "Packers & Movers", href: "/categories/local-services/packer-mover" },
      { name: "Hotels", href: "/categories" },
      { name: "Travel Agencies", href: "/categories" },
    ],
    reviews: [
      {
        id: "cab-rev-1",
        name: "Rohit Sharma",
        avatarSrc: "/assets/home/avatar-2.png",
        rating: 5,
        postedAt: "2 weeks ago",
        comment: "Booked an airport cab early morning. Driver arrived on time and the car was clean and comfortable.",
        service: "Airport Transfer",
      },
      {
        id: "cab-rev-2",
        name: "Neha Kapoor",
        avatarSrc: "/assets/home/avatar-1.png",
        rating: 5,
        postedAt: "1 month ago",
        comment: "Used their outstation SUV for a family trip. Smooth booking and polite driver.",
        service: "Outstation Cab",
      },
      {
        id: "cab-rev-3",
        name: "Aman Gill",
        rating: 4,
        postedAt: "2 months ago",
        comment: "Good local cab service in Sector 17. Fair fare and quick response.",
        service: "Local Cab",
      },
    ],
  },
  "tricity-outstation-cabs": {
    tagline: "One-way and round-trip outstation cabs for Tricity travel",
    fullDescription:
      "Tricity Outstation Cabs specialises in outstation and round-trip bookings from Chandigarh to nearby cities. Sedan and SUV options are available for family and group travel.",
    locality: "Sector 35",
    establishedYear: "2017",
    teamSize: "15+ Drivers",
    experience: "8+ Years",
    jobsCompleted: "2,200+",
    serviceArea: "Chandigarh, Mohali & Zirakpur",
    serviceAreas: ["Chandigarh", "Mohali", "Zirakpur", "Panchkula", "Nearby Areas"],
    offeredServices: CAB_CATALOG.filter((item) =>
      ["outstation", "one-way", "round-trip", "suv", "sedan"].includes(item.id),
    ),
    benefits: cabBenefits(),
    paymentMethods: ["Cash", "UPI", "Credit/Debit Card"],
    hidePublicAddress: false,
  },
  "airport-ride-chandigarh": {
    tagline: "On-time airport and railway station transfers",
    fullDescription:
      "Airport Ride Chandigarh focuses on airport and railway station transfers with reliable pickup support for early morning and late-night flights.",
    locality: "Sector 43",
    experience: "7+ Years",
    jobsCompleted: "1,800+",
    serviceArea: "Chandigarh Airport & Nearby",
    serviceAreas: ["Airport Road", "Sector 17", "Sector 35", "Sector 43", "Mohali"],
    offeredServices: CAB_CATALOG.filter((item) =>
      ["airport", "railway", "local", "sedan"].includes(item.id),
    ),
    benefits: cabBenefits(),
    emergencyService: true,
    weeklyTimings: ALWAYS_OPEN,
    hidePublicAddress: false,
  },
  "luxury-ride-chandigarh": {
    tagline: "Premium sedan and luxury car hire for special travel",
    fullDescription:
      "Luxury Ride Chandigarh offers premium sedan and luxury car bookings for airport transfers, corporate travel and special occasions across the Tricity.",
    locality: "Sector 9",
    establishedYear: "2018",
    teamSize: "12+ Drivers",
    experience: "7+ Years",
    jobsCompleted: "1,200+",
    serviceArea: "Chandigarh & Nearby",
    serviceAreas: ["Sector 8", "Sector 9", "Sector 17", "Mohali", "Panchkula"],
    offeredServices: CAB_CATALOG.filter((item) =>
      ["luxury", "sedan", "airport", "corporate"].includes(item.id),
    ),
    benefits: cabBenefits(),
    emergencyService: true,
    weeklyTimings: ALWAYS_OPEN,
    hidePublicAddress: false,
  },
  "dreamz-events-and-weddings": {
    tagline: "Leading event management for weddings, corporate events and celebrations in Chandigarh",
    fullDescription:
      "Dreamz Events & Weddings is a trusted event organizer in Chandigarh offering end-to-end planning for weddings, corporate events, birthday parties, stage shows and exhibitions. The team handles creative concepts, vendor coordination, decor, entertainment and on-ground execution so every celebration feels memorable.",
    email: "hello@dreamzevents.com",
    website: "www.dreamzevents.com",
    locality: "Sector 17",
    pincode: "160017",
    establishedYear: "2014",
    teamSize: "20+ Professionals",
    experience: "10+ Years",
    jobsCompleted: "500+",
    serviceArea: "Chandigarh & Nearby",
    serviceAreas: [
      "Chandigarh",
      "Mohali",
      "Panchkula",
      "Zirakpur",
      "Kharar",
      "New Chandigarh",
      "All Nearby Areas",
    ],
    offeredServices: [
      { id: "wedding-plan", name: "Wedding Planning & Management", icon: "sparkles" },
      { id: "corporate-events", name: "Corporate Events", icon: "clipboard" },
      { id: "birthday", name: "Birthday Parties", icon: "baby" },
      { id: "stage", name: "Stage Shows", icon: "activity" },
      { id: "exhibitions", name: "Exhibitions & Trade Fairs", icon: "building" },
      { id: "theme", name: "Theme Parties", icon: "sparkles" },
      { id: "social-cultural", name: "Social & Cultural Events", icon: "flower" },
      { id: "college", name: "College Events", icon: "person" },
    ],
    benefits: eventBenefits(),
    pricing: [
      { name: "Birthday Party Planning", price: "Starting ₹9,999" },
      { name: "Corporate Event", price: "Starting ₹24,999" },
      { name: "Wedding Planning", price: "Custom Quote" },
    ],
    paymentMethods: ["Cash", "UPI", "Credit/Debit Card", "Bank Transfer"],
    hidePublicAddress: false,
    gallery: [
      "/assets/home/hero-professional.png",
      "/assets/home/hero-chandigarh.jpg",
      "/assets/categories/spiritual/spiritual-banner.jpg",
      "/assets/home/popular/cleaning.jpg",
      "/assets/home/popular/carpenter.jpg",
    ],
    relatedServices: [
      { name: "Hire Cab", href: "/categories/public-essential-services/hire-cab" },
      { name: "Photographers", href: "/categories" },
      { name: "Caterers", href: "/categories" },
      { name: "Decorators", href: "/categories" },
    ],
    reviews: [
      {
        id: "event-rev-1",
        name: "Ritika Sharma",
        avatarSrc: "/assets/home/avatar-1.png",
        rating: 5,
        postedAt: "12 Aug 2023",
        comment: "They planned our wedding beautifully. Decor, coordination and guest management were all excellent.",
        service: "Wedding",
      },
      {
        id: "event-rev-2",
        name: "Aman Verma",
        avatarSrc: "/assets/home/avatar-2.png",
        rating: 5,
        postedAt: "1 month ago",
        comment: "Very professional corporate event setup. Everything was on time and well organised.",
        service: "Corporate Events",
      },
      {
        id: "event-rev-3",
        name: "Neha Kapoor",
        rating: 4,
        postedAt: "2 months ago",
        comment: "Great birthday party planning. Creative theme and smooth execution.",
        service: "Birthday Parties",
      },
    ],
  },
  "royal-wedding-planners": {
    tagline: "End-to-end wedding planning with decor, photography and artist management",
    fullDescription:
      "Royal Wedding Planners specialises in complete wedding planning across Chandigarh, from venue and decor to photography and guest coordination.",
    locality: "Sector 22",
    establishedYear: "2016",
    teamSize: "15+ Professionals",
    experience: "9+ Years",
    jobsCompleted: "350+",
    serviceArea: "Chandigarh & Nearby",
    serviceAreas: ["Chandigarh", "Mohali", "Panchkula", "Zirakpur"],
    offeredServices: EVENT_CATALOG.filter((item) =>
      ["wedding", "decor", "photo", "artist", "catering", "planning"].includes(item.id),
    ),
    benefits: eventBenefits(),
    hidePublicAddress: false,
  },
  "corporate-connect-events": {
    tagline: "Corporate seminars, conferences and exhibition management",
    fullDescription:
      "Corporate Connect Events manages seminars, conferences and exhibition programmes for brands and offices across the Tricity.",
    locality: "Industrial Area Phase 1",
    experience: "8+ Years",
    jobsCompleted: "280+",
    serviceArea: "Chandigarh & Nearby",
    serviceAreas: ["Chandigarh", "Mohali", "Industrial Area", "Zirakpur"],
    offeredServices: EVENT_CATALOG.filter((item) =>
      ["corporate-events", "seminars", "exhibitions", "trade-fairs", "venue", "planning"].includes(item.id),
    ),
    benefits: eventBenefits(),
    hidePublicAddress: false,
  },
  "celebration-hub-chandigarh": {
    tagline: "Birthday parties and celebration planning across Chandigarh",
    fullDescription:
      "Celebration Hub Chandigarh organises birthday parties and private celebrations with decor, catering coordination and entertainment support.",
    locality: "Sector 35",
    experience: "6+ Years",
    jobsCompleted: "220+",
    serviceArea: "Chandigarh",
    serviceAreas: ["Sector 17", "Sector 22", "Sector 35", "Mohali", "Nearby Areas"],
    offeredServices: EVENT_CATALOG.filter((item) =>
      ["birthday", "parties", "decor", "sound", "catering"].includes(item.id),
    ),
    benefits: eventBenefits(),
    hidePublicAddress: false,
  },
  "fitzone-gym-sector-17": {
    tagline: "Modern gym & fitness centre with certified trainers in Sector 17, Chandigarh",
    fullDescription:
      "FitZone Gym & Fitness Centre is a trusted fitness destination in Sector 17, Chandigarh offering modern equipment, certified trainers and flexible membership plans. Members can train for strength, cardio, weight loss and overall fitness in a clean, safe and motivating environment with personalised coaching support.",
    email: "hello@fitzonegym.com",
    website: "www.fitzonegym.com",
    locality: "Sector 17",
    pincode: "160017",
    establishedYear: "2015",
    teamSize: "15+ Trainers",
    experience: "10+ Years",
    jobsCompleted: "2,500+",
    serviceArea: "Chandigarh & Nearby",
    serviceAreas: [
      "Sector 17",
      "Sector 18",
      "Sector 22",
      "Sector 35",
      "Mohali",
      "Panchkula",
      "Zirakpur",
      "Nearby Areas",
    ],
    offeredServices: GYM_CATALOG.filter((item) =>
      ["gym", "fitness", "crossfit", "yoga", "zumba", "pt", "group", "cardio", "strength", "weight-loss"].includes(item.id),
    ),
    serviceCategories: [
      {
        id: "gym-type",
        name: "Gym Type",
        items: GYM_CATALOG.filter((item) =>
          ["gym", "fitness", "crossfit", "yoga", "zumba", "pt", "group"].includes(item.id),
        ),
      },
      {
        id: "amenities",
        name: "Amenities",
        items: GYM_CATALOG.filter((item) =>
          ["ac", "parking", "locker", "shower", "steam"].includes(item.id),
        ),
      },
    ],
    benefits: gymBenefits(),
    pricing: [
      { name: "Monthly Membership", price: "Starting ₹1,499" },
      { name: "Personal Training (Session)", price: "Starting ₹499" },
      { name: "Quarterly Plan", price: "Starting ₹3,999" },
    ],
    paymentMethods: ["Cash", "UPI", "Credit/Debit Card", "Bank Transfer"],
    weeklyTimings: [
      { day: "Monday", hours: "6:00 AM - 11:00 PM" },
      { day: "Tuesday", hours: "6:00 AM - 11:00 PM" },
      { day: "Wednesday", hours: "6:00 AM - 11:00 PM" },
      { day: "Thursday", hours: "6:00 AM - 11:00 PM" },
      { day: "Friday", hours: "6:00 AM - 11:00 PM" },
      { day: "Saturday", hours: "6:00 AM - 11:00 PM" },
      { day: "Sunday", hours: "7:00 AM - 10:00 PM" },
    ],
    hidePublicAddress: false,
    gallery: [
      "/assets/home/hero-professional.png",
      "/assets/home/hero-chandigarh.jpg",
      "/assets/home/popular/cleaning.jpg",
      "/assets/home/popular/carpenter.jpg",
      "/assets/home/popular/ac.jpg",
    ],
    relatedServices: [
      { name: "Yoga", href: "/categories/local-services/gym" },
      { name: "Hire Cab", href: "/categories/public-essential-services/hire-cab" },
      { name: "Hospitals", href: "/categories/public-essential-services/hospitals" },
      { name: "Cleaning", href: "/categories/local-services/home-cleaning" },
    ],
    reviews: [
      {
        id: "gym-rev-1",
        name: "Rohit Mehta",
        avatarSrc: "/assets/home/avatar-2.png",
        rating: 5,
        postedAt: "2 weeks ago",
        comment: "Excellent gym with modern equipment and helpful trainers. Clean floors and good vibe.",
        service: "Gym",
      },
      {
        id: "gym-rev-2",
        name: "Sneha Kapoor",
        avatarSrc: "/assets/home/avatar-1.png",
        rating: 5,
        postedAt: "1 month ago",
        comment: "Personal training sessions helped me a lot. Flexible membership and friendly staff.",
        service: "Personal Trainer",
      },
      {
        id: "gym-rev-3",
        name: "Aman Gill",
        rating: 4,
        postedAt: "2 months ago",
        comment: "Great cardio and strength zones. Parking and lockers make it convenient.",
        service: "Strength Training",
      },
    ],
  },
  "powerhouse-fitness-sector-35": {
    tagline: "Strength-focused fitness centre with coaching support in Sector 35",
    fullDescription:
      "PowerHouse Fitness is a strength-focused gym in Sector 35 offering free weights, machines and personal coaching for serious training goals.",
    locality: "Sector 35",
    establishedYear: "2017",
    teamSize: "10+ Trainers",
    experience: "8+ Years",
    jobsCompleted: "1,800+",
    serviceArea: "Chandigarh",
    serviceAreas: ["Sector 35", "Sector 22", "Sector 17", "Mohali", "Nearby Areas"],
    offeredServices: GYM_CATALOG.filter((item) =>
      ["gym", "strength", "pt", "parking", "shower"].includes(item.id),
    ),
    benefits: gymBenefits(),
    hidePublicAddress: false,
  },
  "anytime-fitness-hub": {
    tagline: "24x7 gym access with cardio zones and guided workout plans",
    fullDescription:
      "Anytime Fitness Hub provides round-the-clock gym access with cardio zones, lockers and guided plans for members who prefer flexible training hours.",
    locality: "Sector 22",
    experience: "6+ Years",
    jobsCompleted: "2,100+",
    serviceArea: "Chandigarh & Nearby",
    serviceAreas: ["Sector 22", "Sector 17", "Sector 35", "Panchkula", "Nearby Areas"],
    offeredServices: GYM_CATALOG.filter((item) =>
      ["gym", "cardio", "24x7", "locker", "ac", "parking"].includes(item.id),
    ),
    benefits: gymBenefits(),
    weeklyTimings: ALWAYS_OPEN,
    emergencyService: true,
    hidePublicAddress: false,
  },
  "yoga-and-fit-studio": {
    tagline: "Yoga, zumba and group fitness classes in Sector 8",
    fullDescription:
      "Yoga & Fit Studio offers yoga, zumba and light fitness classes for beginners and regular members in a calm, supportive studio environment.",
    locality: "Sector 8",
    experience: "5+ Years",
    jobsCompleted: "900+",
    serviceArea: "Chandigarh",
    serviceAreas: ["Sector 8", "Sector 9", "Sector 17", "Nearby Areas"],
    offeredServices: GYM_CATALOG.filter((item) =>
      ["yoga", "zumba", "group", "fitness", "ac"].includes(item.id),
    ),
    benefits: gymBenefits(),
    hidePublicAddress: false,
  },
  "crossfit-tricity": {
    tagline: "CrossFit box with functional training and group WODs",
    fullDescription:
      "CrossFit Tricity is a functional training box offering CrossFit workouts, conditioning and group WODs for athletes across Chandigarh.",
    locality: "Industrial Area Phase 1",
    experience: "7+ Years",
    jobsCompleted: "1,200+",
    serviceArea: "Chandigarh & Nearby",
    serviceAreas: ["Industrial Area", "Sector 22", "Mohali", "Zirakpur", "Nearby Areas"],
    offeredServices: GYM_CATALOG.filter((item) =>
      ["crossfit", "gym", "group", "strength", "pt"].includes(item.id),
    ),
    benefits: gymBenefits(),
    hidePublicAddress: false,
  },
};

function companyBenefits(): ServiceNamedItem[] {
  return [
    { id: "verified", name: "Verified Business", icon: "shield" },
    { id: "team", name: "Trained Team", icon: "person" },
    { id: "fast", name: "Fast Response", icon: "activity" },
    { id: "price", name: "Transparent Pricing", icon: "clipboard" },
    { id: "quality", name: "Quality Materials", icon: "sparkles" },
    { id: "time", name: "On-Time Service", icon: "scan" },
  ];
}

function individualBenefits(): ServiceNamedItem[] {
  return [
    { id: "verified", name: "Verified Provider", icon: "shield" },
    { id: "exp", name: "Experienced Professional", icon: "person" },
    { id: "fast", name: "Quick Response", icon: "activity" },
    { id: "price", name: "Affordable Pricing", icon: "clipboard" },
    { id: "quality", name: "Quality Work", icon: "sparkles" },
    { id: "trust", name: "Trusted by Customers", icon: "heart" },
  ];
}

function cabBenefits(): ServiceNamedItem[] {
  return [
    { id: "fleet", name: "Wide Range of Vehicles", icon: "car" },
    { id: "verified", name: "Verified Business", icon: "shield" },
    { id: "drivers", name: "Professional Drivers", icon: "person" },
    { id: "247", name: "24/7 Availability", icon: "activity" },
    { id: "safe", name: "Safe & Comfortable Travel", icon: "sparkles" },
    { id: "support", name: "Easy Booking Support", icon: "clipboard" },
  ];
}

function eventBenefits(): ServiceNamedItem[] {
  return [
    { id: "creative", name: "Creative & Customized Planning", icon: "sparkles" },
    { id: "endtoend", name: "End-to-End Event Management", icon: "clipboard" },
    { id: "ontime", name: "On-Time & Within Budget", icon: "activity" },
    { id: "team", name: "Experienced & Professional Team", icon: "person" },
    { id: "vendors", name: "Quality Vendors & Resources", icon: "shield" },
    { id: "memory", name: "Memorable Experiences", icon: "heart" },
  ];
}

function gymBenefits(): ServiceNamedItem[] {
  return [
    { id: "equipment", name: "Modern Equipment", icon: "activity" },
    { id: "trainers", name: "Certified Trainers", icon: "person" },
    { id: "personal", name: "Personalized Training", icon: "clipboard" },
    { id: "clean", name: "Clean & Safe Environment", icon: "shield" },
    { id: "flex", name: "Flexible Membership", icon: "sparkles" },
    { id: "space", name: "Spacious & Fully Equipped Gym", icon: "building" },
  ];
}

function realEstateBenefits(): ServiceNamedItem[] {
  return [
    { id: "verified-listings", name: "Verified Listings", icon: "shield" },
    { id: "local-expertise", name: "Local Market Expertise", icon: "building" },
    { id: "site-visits", name: "Assisted Site Visits", icon: "person" },
    { id: "documentation", name: "Documentation Support", icon: "clipboard" },
    { id: "negotiation", name: "Transparent Negotiation", icon: "sparkles" },
    { id: "endtoend", name: "End-to-End Deal Support", icon: "activity" },
  ];
}

function bankBenefits(): ServiceNamedItem[] {
  return [
    { id: "secure", name: "Secure Banking", icon: "shield" },
    { id: "digital", name: "Digital Banking Support", icon: "wifi" },
    { id: "loans", name: "Loan & Credit Options", icon: "clipboard" },
    { id: "atm", name: "ATM & Cash Services", icon: "building" },
    { id: "customer", name: "Customer Support Desk", icon: "person" },
    { id: "transparent", name: "Transparent Charges", icon: "sparkles" },
  ];
}

function petrolBenefits(): ServiceNamedItem[] {
  return [
    { id: "fuels", name: "Multiple Fuel Options", icon: "car" },
    { id: "verified", name: "Verified Fuel Station", icon: "shield" },
    { id: "facilities", name: "Useful On-site Facilities", icon: "building" },
    { id: "payments", name: "Digital & Card Payments", icon: "zap" },
    { id: "location", name: "Easy to Locate", icon: "activity" },
    { id: "hours", name: "Convenient Operating Hours", icon: "sparkles" },
  ];
}

function educationBenefits(): ServiceNamedItem[] {
  return [
    { id: "faculty", name: "Experienced Faculty", icon: "person" },
    { id: "curriculum", name: "Structured Curriculum", icon: "clipboard" },
    { id: "infra", name: "Modern Infrastructure", icon: "building" },
    { id: "activities", name: "Co-curricular Activities", icon: "sparkles" },
    { id: "safe", name: "Safe Learning Environment", icon: "shield" },
    { id: "career", name: "Career Guidance Support", icon: "activity" },
  ];
}

function catalogFor(listing: Listing): ServiceNamedItem[] {
  if (listing.subcategorySlug === "internet-telecom-services") {
    return INTERNET_TELECOM_CATALOG;
  }

  if (listing.subcategorySlug === "electrician") {
    return ELECTRICAL_CATALOG;
  }

  if (listing.subcategorySlug === "hire-cab") {
    return CAB_CATALOG;
  }

  if (listing.subcategorySlug === "event-organizers") {
    return EVENT_CATALOG;
  }

  if (listing.subcategorySlug === "gym") {
    return GYM_CATALOG;
  }

  if (listing.subcategorySlug === "real-estate") {
    return REAL_ESTATE_CATALOG;
  }

  if (listing.subcategorySlug === "banks") {
    return BANK_CATALOG;
  }

  if (listing.subcategorySlug === "petrol-pumps") {
    return PETROL_CATALOG;
  }

  if (listing.subcategorySlug === "education") {
    return EDUCATION_CATALOG;
  }

  return SERVICE_CATALOG;
}

function tradeLabel(listing: Listing) {
  if (listing.subcategorySlug === "internet-telecom-services") {
    return "internet and telecom";
  }

  if (listing.subcategorySlug === "electrician") {
    return "electrical";
  }

  if (listing.subcategorySlug === "hire-cab") {
    return "cab";
  }

  if (listing.subcategorySlug === "event-organizers") {
    return "event management";
  }

  if (listing.subcategorySlug === "gym") {
    return "gym & fitness";
  }

  if (listing.subcategorySlug === "real-estate") {
    return "real estate";
  }

  if (listing.subcategorySlug === "banks") {
    return "banking";
  }

  if (listing.subcategorySlug === "petrol-pumps") {
    return "petrol pump";
  }

  if (listing.subcategorySlug === "education") {
    return listing.templeType === "college" ? "higher education" : "school education";
  }

  const profession = listing.subcategorySlug;
  if (
    profession === "doctors" ||
    profession === "lawyers" ||
    profession === "chartered-accountants" ||
    profession === "architects" ||
    profession === "it-consultants" ||
    profession === "career-consultants" ||
    profession === "fitness-trainers" ||
    profession === "wedding-planners"
  ) {
    return profession.replace(/-/g, " ");
  }

  if (listing.subcategorySlug === "ac-repair") {
    return "AC repair";
  }

  if (listing.subcategorySlug === "washing-machine-repair") {
    return "washing machine repair";
  }

  if (listing.subcategorySlug === "refrigerator-repair") {
    return "refrigerator repair";
  }

  if (listing.subcategorySlug === "ro-service") {
    return "RO service";
  }

  if (listing.subcategorySlug === "lpg-gas-services") {
    return "LPG gas";
  }

  if (listing.subcategorySlug === "geyser-repair") {
    return "geyser repair";
  }

  if (listing.subcategorySlug === "home-cleaning") {
    return "home cleaning";
  }

  if (listing.subcategorySlug === "packer-mover") {
    return "packing & moving";
  }

  return "plumbing";
}

function relatedServicesFor(listing: Listing): RelatedServiceLink[] {
  if (listing.subcategorySlug === "internet-telecom-services") {
    return [
      { name: "Electricians", href: "/categories/local-services/electrician" },
      { name: "Plumbers", href: "/categories/local-services/plumber" },
      { name: "Carpenters", href: "/categories/local-services/carpenters" },
      { name: "Home Appliance Repair", href: "/categories/local-services/home-appliance" },
      { name: "Pest Control", href: "/categories/local-services/pest-control" },
      {
        name: "Internet & Telecom Services",
        href: "/categories/local-services/internet-telecom-services",
      },
    ];
  }

  if (listing.subcategorySlug === "electrician") {
    return [
      { name: "Plumbers", href: "/categories/local-services/plumber" },
      { name: "Carpenters", href: "/categories/local-services/carpenters" },
      { name: "AC Repair", href: "/categories/local-services/ac-repair" },
      { name: "Home Cleaning", href: "/categories/local-services/home-cleaning" },
      { name: "Pest Control", href: "/categories/local-services/pest-control" },
    ];
  }

  if (listing.subcategorySlug === "hire-cab") {
    return [
      { name: "Packers & Movers", href: "/categories/local-services/packer-mover" },
      { name: "Carpenters", href: "/categories/local-services/carpenters" },
      { name: "AC Repair", href: "/categories/local-services/ac-repair" },
      { name: "Cleaning", href: "/categories/local-services/home-cleaning" },
    ];
  }

  if (listing.subcategorySlug === "event-organizers") {
    return [
      { name: "Hire Cab", href: "/categories/public-essential-services/hire-cab" },
      { name: "Packers & Movers", href: "/categories/local-services/packer-mover" },
      { name: "Cleaning", href: "/categories/local-services/home-cleaning" },
      { name: "Electricians", href: "/categories/local-services/electrician" },
    ];
  }

  if (listing.subcategorySlug === "gym") {
    return [
      { name: "Yoga Studios", href: "/categories/local-services/gym" },
      { name: "Hire Cab", href: "/categories/public-essential-services/hire-cab" },
      { name: "Hospitals", href: "/categories/public-essential-services/hospitals" },
      { name: "Home Cleaning", href: "/categories/local-services/home-cleaning" },
    ];
  }

  if (listing.subcategorySlug === "real-estate") {
    return [
      { name: "Hire Cab", href: "/categories/public-essential-services/hire-cab" },
      { name: "Packers & Movers", href: "/categories/local-services/packer-mover" },
      { name: "Home Cleaning", href: "/categories/local-services/home-cleaning" },
      { name: "Event Organizers", href: "/categories/public-essential-services/event-organizers" },
    ];
  }

  if (listing.subcategorySlug === "banks") {
    return [
      { name: "Real Estate", href: "/categories/public-essential-services/real-estate" },
      { name: "Hospitals", href: "/categories/public-essential-services/hospitals" },
      { name: "Hire Cab", href: "/categories/public-essential-services/hire-cab" },
      { name: "Packers & Movers", href: "/categories/local-services/packer-mover" },
    ];
  }

  if (listing.subcategorySlug === "petrol-pumps") {
    return [
      { name: "Hire Cab", href: "/categories/public-essential-services/hire-cab" },
      { name: "Banks", href: "/categories/public-essential-services/banks" },
      { name: "Hospitals", href: "/categories/public-essential-services/hospitals" },
      { name: "Packers & Movers", href: "/categories/local-services/packer-mover" },
    ];
  }

  if (listing.subcategorySlug === "education") {
    return [
      { name: "Libraries", href: "/categories/public-essential-services/libraries" },
      { name: "Banks", href: "/categories/public-essential-services/banks" },
      { name: "Hire Cab", href: "/categories/public-essential-services/hire-cab" },
      { name: "Gym", href: "/categories/local-services/gym" },
    ];
  }

  return RELATED_SERVICES;
}

function emergencyCopy(listing: Listing) {
  if (listing.subcategorySlug === "electrician") {
    return {
      title: "24×7 Emergency Electrical",
      items: ["Short Circuit", "Power Failure", "Sparking Points", "Fuse Repair", "Wiring Emergency"],
    };
  }

  if (listing.subcategorySlug === "hire-cab") {
    return {
      title: "24×7 Cab Support",
      items: ["Airport Pickup", "Late Night Drop", "Emergency Travel", "Railway Station Pickup", "Outstation Booking"],
    };
  }

  if (listing.subcategorySlug === "event-organizers") {
    return {
      title: "Event Support",
      items: ["Last-minute Decor Support", "Vendor Coordination", "On-ground Assistance", "Sound & Lighting Help"],
    };
  }

  if (listing.subcategorySlug === "gym") {
    return {
      title: "Gym Availability",
      items: ["Walk-ins Welcome", "Advance Booking", "Membership Plans", "Personal Training Slots", "24x7 Access"],
    };
  }

  if (listing.subcategorySlug === "real-estate") {
    return {
      title: "Property Support",
      items: ["Site Visit Scheduling", "Rental Negotiations", "Documentation Help", "Buyer Consultation", "Seller Listing Support"],
    };
  }

  if (listing.subcategorySlug === "banks") {
    return {
      title: "Banking Support",
      items: ["Account Opening Help", "Loan Enquiry", "ATM Assistance", "Locker Enquiry", "Digital Banking Support"],
    };
  }

  if (listing.subcategorySlug === "petrol-pumps") {
    return {
      title: "Pump Support",
      items: ["Fuel Availability", "Air / Tyre Help", "PUC Guidance", "Payment Support", "Directions Help"],
    };
  }

  if (listing.subcategorySlug === "education") {
    return {
      title: "Admission Support",
      items: ["Admission Enquiry", "Course Counselling", "Fee Structure Help", "Campus Visit", "Scholarship Information"],
    };
  }

  return {
    title: "24×7 Emergency Plumbing",
    items: ["Burst Pipes", "Major Leakage", "Water Supply Problems", "Blocked Drains", "Water Heater Failure"],
  };
}

function galleryFor(listing: Listing, extraGallery?: string[]) {
  if (listing.id.startsWith("api-")) {
    const existing = listing.gallery?.length
      ? listing.gallery
      : listing.imageSrc
        ? [listing.imageSrc]
        : [];
    if (existing.length >= 2 || !extraGallery?.length) {
      return existing;
    }
    return [...existing, ...extraGallery.filter((src) => !existing.includes(src))];
  }

  if (listing.gallery?.length) {
    return listing.gallery;
  }

  if (extraGallery?.length) {
    return extraGallery;
  }

  const images =
    listing.subcategorySlug === "electrician"
      ? [
          "/assets/home/popular/electrician.jpg",
          "/assets/home/popular/plumbing.jpg",
          "/assets/home/popular/cleaning.jpg",
          "/assets/home/popular/carpenter.jpg",
          "/assets/home/hero-chandigarh.jpg",
        ]
      : listing.subcategorySlug === "hire-cab"
        ? [
            "/assets/home/popular/cab.jpg",
            "/assets/home/hero-chandigarh.jpg",
            "/assets/home/popular/cleaning.jpg",
            "/assets/home/popular/carpenter.jpg",
            "/assets/home/popular/ac.jpg",
          ]
      : listing.subcategorySlug === "event-organizers"
        ? [
            "/assets/home/hero-professional.png",
            "/assets/home/hero-chandigarh.jpg",
            "/assets/categories/spiritual/spiritual-banner.jpg",
            "/assets/home/popular/cleaning.jpg",
            "/assets/home/popular/carpenter.jpg",
          ]
      : listing.subcategorySlug === "gym"
        ? [
            "/assets/home/hero-professional.png",
            "/assets/home/hero-chandigarh.jpg",
            "/assets/home/popular/cleaning.jpg",
            "/assets/home/popular/carpenter.jpg",
            "/assets/home/popular/ac.jpg",
          ]
      : listing.subcategorySlug === "real-estate"
        ? [
            "/assets/home/hero-professional.png",
            "/assets/home/hero-chandigarh.jpg",
            "/assets/home/popular/carpenter.jpg",
            "/assets/home/popular/cleaning.jpg",
            "/assets/home/popular/ac.jpg",
          ]
      : listing.subcategorySlug === "banks"
        ? [
            "/assets/home/hero-professional.png",
            "/assets/home/hero-chandigarh.jpg",
            "/assets/home/popular/doctor.jpg",
            "/assets/home/popular/cleaning.jpg",
            "/assets/home/popular/electrician.jpg",
          ]
      : listing.subcategorySlug === "education"
        ? [
            "/assets/home/hero-professional.png",
            "/assets/home/hero-chandigarh.jpg",
            "/assets/home/popular/doctor.jpg",
            "/assets/home/popular/carpenter.jpg",
            "/assets/home/popular/cleaning.jpg",
          ]
      : GALLERY;

  return listing.imageSrc ? [listing.imageSrc, ...images.filter((src) => src !== listing.imageSrc)] : images;
}

function servicesFromTags(listing: Listing, includeFallbacks = true): ServiceNamedItem[] {
  const catalog = catalogFor(listing);
  const tags = (listing.tags ?? []).filter(
    (tag) => tag !== "Featured" && tag !== "Verified Business",
  );
  const matched = catalog.filter((item) => tags.includes(item.name));
  if (matched.length > 0) {
    return matched;
  }

  if (tags.length > 0) {
    return tags.map((tag, index) => ({
      id: `tag-${index + 1}`,
      name: tag,
      icon: "wrench" as const,
    }));
  }

  return includeFallbacks ? catalog.slice(0, 6) : [];
}

function gymCategoriesFromServices(services: ServiceNamedItem[]) {
  const gymTypes = services.filter((item) => GYM_TYPE_IDS.has(item.id));
  const amenities = services.filter((item) => GYM_AMENITY_IDS.has(item.id));

  return [
    gymTypes.length
      ? { id: "gym-type", name: "Gym Type", items: gymTypes }
      : null,
    amenities.length
      ? { id: "amenities", name: "Amenities", items: amenities }
      : null,
  ].filter((item): item is { id: string; name: string; items: ServiceNamedItem[] } => Boolean(item));
}

function petrolCategoriesFromServices(services: ServiceNamedItem[]) {
  const fuels = services.filter((item) => PETROL_FUEL_NAMES.has(item.name));
  const facilities = services.filter((item) => PETROL_FACILITY_NAMES.has(item.name));
  const payments = services.filter((item) => PETROL_PAYMENT_NAMES.has(item.name));

  return [
    fuels.length ? { id: "fuels", name: "Fuels & Services", items: fuels } : null,
    facilities.length ? { id: "facilities", name: "Facilities", items: facilities } : null,
    payments.length ? { id: "payments", name: "Payment Options", items: payments } : null,
  ].filter((item): item is { id: string; name: string; items: ServiceNamedItem[] } => Boolean(item));
}

function defaultFaqs(name: string, listing: Listing, emergency?: boolean): ServiceFaq[] {
  if (listing.subcategorySlug === "hire-cab") {
    return [
      {
        id: "faq-1",
        question: "How can I book a cab in Chandigarh?",
        answer: `Call ${name} or use the Book Cab option to share your pickup, drop and timing details.`,
      },
      {
        id: "faq-2",
        question: "Do you provide airport transfers?",
        answer: "Airport transfer is listed under Services when the provider offers it.",
      },
      {
        id: "faq-3",
        question: "Are outstation cabs available?",
        answer: "Outstation and round-trip options are shown in the services list when available.",
      },
      {
        id: "faq-4",
        question: "What vehicle options can I choose?",
        answer: "Providers may offer hatchback, sedan, SUV, luxury car or tempo traveller options based on availability.",
      },
      {
        id: "faq-5",
        question: "Is 24×7 cab service available?",
        answer: emergency
          ? `${name} offers round-the-clock cab support. Call the number on this page for urgent travel.`
          : "24×7 support depends on the provider. Check availability on this profile.",
      },
      {
        id: "faq-6",
        question: "Can I get a fare quote before booking?",
        answer: `Yes. ${name} can share an estimated fare after you share trip details.`,
      },
      {
        id: "faq-7",
        question: "Do you accept UPI?",
        answer: "Most cab providers accept cash and UPI. Confirm other payment options when you call.",
      },
      {
        id: "faq-8",
        question: "How quickly can a cab arrive?",
        answer: "Response time is listed on the profile. Many providers can arrange a cab the same day.",
      },
    ];
  }

  if (listing.subcategorySlug === "event-organizers") {
    return [
      {
        id: "faq-1",
        question: "How can I book an event organizer in Chandigarh?",
        answer: `Call ${name} or message on WhatsApp to share your event date, venue and requirements.`,
      },
      {
        id: "faq-2",
        question: "Do you plan weddings and corporate events?",
        answer: "Wedding, corporate and party planning options are listed under Services when available.",
      },
      {
        id: "faq-3",
        question: "Can you handle decor, catering and entertainment?",
        answer: "Amenities like decorations, catering coordination, sound & lighting and artist management are shown in the services list.",
      },
      {
        id: "faq-4",
        question: "Do you provide a custom plan and quote?",
        answer: `Yes. ${name} can share a custom plan and estimated quote after understanding your event details.`,
      },
      {
        id: "faq-5",
        question: "How far in advance should I book?",
        answer: "Advance booking is recommended for weddings and large events. Check availability on this profile.",
      },
      {
        id: "faq-6",
        question: "Which areas do you cover?",
        answer: "Service areas are listed on this page. Most organizers cover Chandigarh and nearby Tricity locations.",
      },
      {
        id: "faq-7",
        question: "Do you accept UPI?",
        answer: "Most organizers accept cash and UPI. Confirm other payment options when you call.",
      },
    ];
  }

  if (listing.subcategorySlug === "gym") {
    return [
      {
        id: "faq-1",
        question: "How can I join this gym in Chandigarh?",
        answer: `Call ${name} or visit the gym to choose a membership plan that fits your schedule.`,
      },
      {
        id: "faq-2",
        question: "Do you offer personal training?",
        answer: "Personal trainer and coaching options are listed under Services when available.",
      },
      {
        id: "faq-3",
        question: "What facilities and amenities are available?",
        answer: "Gym type, cardio, strength and amenities like AC, parking, locker and shower are shown on this profile.",
      },
      {
        id: "faq-4",
        question: "Are trial sessions or walk-ins allowed?",
        answer: "Many gyms welcome walk-ins and trial visits. Confirm timing and availability when you call.",
      },
      {
        id: "faq-5",
        question: "Is 24×7 access available?",
        answer: emergency
          ? `${name} offers extended or round-the-clock access. Check the hours on this page.`
          : "24×7 access depends on the gym. Check availability and timings on this profile.",
      },
      {
        id: "faq-6",
        question: "What membership plans do you offer?",
        answer: `Pricing and plan starting amounts are listed on this page when ${name} has shared them.`,
      },
      {
        id: "faq-7",
        question: "Do you accept UPI?",
        answer: "Most gyms accept cash and UPI. Confirm other payment options when you call.",
      },
    ];
  }

  if (listing.subcategorySlug === "real-estate") {
    return [
      {
        id: "faq-1",
        question: "How can I find a property with this agent or company?",
        answer: `Call ${name} or message on WhatsApp to share your budget, locality and buy/rent preference.`,
      },
      {
        id: "faq-2",
        question: "Do you help with both buying and renting?",
        answer: "Buy, sell, rent and lease options are listed under Services when available.",
      },
      {
        id: "faq-3",
        question: "Can you arrange a site visit?",
        answer: "Yes. Most agents and companies schedule site visits after a short discussion of your requirements.",
      },
      {
        id: "faq-4",
        question: "Do you handle commercial properties as well?",
        answer: "Commercial, office, shop and warehouse options appear in the services list when offered.",
      },
      {
        id: "faq-5",
        question: "Is documentation support available?",
        answer: "Documentation and legal assistance are available with selected providers. Check services on this profile.",
      },
      {
        id: "faq-6",
        question: "Which areas do you cover?",
        answer: "Service areas are listed on this page. Many providers cover Chandigarh, Mohali and Panchkula.",
      },
      {
        id: "faq-7",
        question: "Are listings verified?",
        answer: "Verified providers are marked on their profile. Always confirm property details during the visit.",
      },
    ];
  }

  if (listing.subcategorySlug === "banks") {
    return [
      {
        id: "faq-1",
        question: "What are the branch working hours?",
        answer: `Timing is listed on this profile. ${name} usually follows standard banking hours unless noted otherwise.`,
      },
      {
        id: "faq-2",
        question: "Does this branch have an ATM?",
        answer: "ATM facility is shown under Services when available at this branch.",
      },
      {
        id: "faq-3",
        question: "Can I enquire about loans and locker services here?",
        answer: "Loan products and locker services are listed under Services on this profile. Carry KYC documents when you visit.",
      },
      {
        id: "faq-4",
        question: "Are home loans and personal loans available?",
        answer: "Loan products offered by the branch appear in the services list on this page.",
      },
      {
        id: "faq-5",
        question: "Is locker facility available?",
        answer: "Locker Services availability is shown under Services when offered at this branch.",
      },
      {
        id: "faq-6",
        question: "Do you support net banking and UPI?",
        answer: "Digital banking options such as Net Banking and UPI are listed when the branch supports them.",
      },
      {
        id: "faq-7",
        question: "How can I contact the branch?",
        answer: `Use the phone number on this page or visit ${name} during working hours.`,
      },
    ];
  }

  if (listing.subcategorySlug === "petrol-pumps") {
    return [
      {
        id: "faq-1",
        question: "Which fuels are available here?",
        answer: "Available fuels such as petrol, diesel, premium petrol and CNG are listed under Fuels & Services on this profile.",
      },
      {
        id: "faq-2",
        question: "Is this petrol pump open 24×7?",
        answer: listing.is24x7
          ? `${name} is listed as a 24×7 petrol pump.`
          : "Operating hours are shown on this profile. 24×7 availability depends on the outlet.",
      },
      {
        id: "faq-3",
        question: "Does the pump have air, PUC or EV charging?",
        answer: "Facilities such as air, PUC centre and EV charging appear under Fuels & Services when available.",
      },
      {
        id: "faq-4",
        question: "What payment options are accepted?",
        answer: "Cash, UPI, cards and fuel cards are listed when the outlet supports them.",
      },
      {
        id: "faq-5",
        question: "Can I get directions to this petrol pump?",
        answer: "Use Get Directions on this page to open the location in maps.",
      },
      {
        id: "faq-6",
        question: "Does iinfind sell or book fuel?",
        answer: "iinfind is an information directory. Contact or visit the petrol pump directly for fuel and services.",
      },
    ];
  }

  if (listing.subcategorySlug === "doctors") {
    return [
      {
        id: "faq-1",
        question: "How can I consult this doctor?",
        answer: `Call ${name} or visit during clinic hours. Consultation modes are listed under Services.`,
      },
      {
        id: "faq-2",
        question: "What is the doctor’s specialization?",
        answer: "Specialization and qualifications are shown on this profile.",
      },
      {
        id: "faq-3",
        question: "Is online consultation available?",
        answer: "Online consultation appears under Services when offered.",
      },
      {
        id: "faq-4",
        question: "Does iinfind book appointments?",
        answer: "iinfind is a directory. Contact the doctor directly using the details on this page.",
      },
    ];
  }

  if (listing.subcategorySlug === "lawyers") {
    return [
      {
        id: "faq-1",
        question: "How can I discuss my case?",
        answer: `Call ${name} or visit the office. Practice areas are listed on this profile.`,
      },
      {
        id: "faq-2",
        question: "Which courts does this lawyer appear in?",
        answer: "Court experience is listed under Services when available.",
      },
      {
        id: "faq-3",
        question: "Does iinfind provide legal filing?",
        answer: "iinfind is an information directory. Contact the lawyer directly for legal work.",
      },
    ];
  }

  if (
    listing.subcategorySlug === "chartered-accountants" ||
    listing.subcategorySlug === "architects" ||
    listing.subcategorySlug === "it-consultants" ||
    listing.subcategorySlug === "career-consultants" ||
    listing.subcategorySlug === "fitness-trainers" ||
    listing.subcategorySlug === "wedding-planners"
  ) {
    return [
      {
        id: "faq-1",
        question: "How can I contact this professional?",
        answer: `Use the phone number on this page or visit ${name} during working hours.`,
      },
      {
        id: "faq-2",
        question: "What services are offered?",
        answer: "Services and specializations are listed on this profile.",
      },
      {
        id: "faq-3",
        question: "Does iinfind take bookings or payments?",
        answer: "iinfind is a professional directory. Contact the provider directly for engagements.",
      },
    ];
  }

  if (listing.subcategorySlug === "education") {
    return [
      {
        id: "faq-1",
        question: "How can I enquire about admissions?",
        answer: `Call ${name} or visit the campus during office hours to discuss admissions and eligibility.`,
      },
      {
        id: "faq-2",
        question: "Is this a school or a college?",
        answer: "Institution type and ownership (government/private) are shown on this profile.",
      },
      {
        id: "faq-3",
        question: "Which classes or courses are offered?",
        answer: "School levels and college courses are listed under Services on this page.",
      },
      {
        id: "faq-4",
        question: "Do you offer +2 / senior secondary?",
        answer: "+2 and other school levels appear in the services list when available.",
      },
      {
        id: "faq-5",
        question: "Are BA, MA, MBA or technical courses available?",
        answer: "Undergraduate, postgraduate and technical programmes are shown under College Courses when offered.",
      },
      {
        id: "faq-6",
        question: "Can I visit the campus for counselling?",
        answer: "Yes. Most institutes allow campus visits and counselling during working hours.",
      },
      {
        id: "faq-7",
        question: "How can I contact the institute?",
        answer: `Use the phone number on this page or visit ${name} during the listed timings.`,
      },
    ];
  }

  return [
    {
      id: "faq-1",
      question: "How much does a plumber charge in Chandigarh?",
      answer: "Charges depend on the job. Ask for a quote before work starts. Starting prices are shown on this page when the provider has shared them.",
    },
    {
      id: "faq-2",
      question: "Do plumbers provide emergency services?",
      answer: emergency
        ? `${name} offers emergency plumbing support. Call the emergency number on this page for urgent jobs.`
        : "Emergency support is available with selected providers. Check the profile for a 24×7 or emergency label.",
    },
    {
      id: "faq-3",
      question: "Can I get a quote before the work starts?",
      answer: `Yes. ${name} can share an estimated quote after you describe the job or after a short visit.`,
    },
    {
      id: "faq-4",
      question: "Does the plumber provide bathroom fitting services?",
      answer: "Bathroom fitting is listed under Services when the provider offers it.",
    },
    {
      id: "faq-5",
      question: "Can the plumber repair water leakage?",
      answer: "Most plumbing providers handle leakage repair. Confirm the service on this page or when you call.",
    },
    {
      id: "faq-6",
      question: "Do they provide water tank installation?",
      answer: "Water tank installation is shown in the services list when available.",
    },
    {
      id: "faq-7",
      question: "Is there a service warranty?",
      answer: "Warranty is shown when the provider offers one. Ask before the work begins if it is not listed.",
    },
    {
      id: "faq-8",
      question: "How quickly can the plumber visit?",
      answer: "Response time is listed on the profile. Many providers can visit the same day.",
    },
    {
      id: "faq-9",
      question: "Do they accept UPI?",
      answer: "Most providers accept cash and UPI. Confirm other payment options when you call.",
    },
  ];
}

function defaultReviews(listing: Listing): ListingReview[] {
  return [
    {
      id: `${listing.id}-rev-1`,
      name: "Rohit Mehta",
      avatarSrc: "/assets/home/avatar-2.png",
      rating: 5,
      postedAt: "2 weeks ago",
      comment:
        listing.subcategorySlug === "hire-cab"
          ? "Excellent cab service. The driver arrived on time and the ride was comfortable."
          : listing.subcategorySlug === "event-organizers"
            ? "Excellent event planning. Everything was well organised and on time."
          : listing.subcategorySlug === "gym"
            ? "Excellent gym with modern equipment and helpful trainers. Clean and motivating space."
          : listing.subcategorySlug === "real-estate"
            ? "Very helpful realtor. Found a good property quickly and guided us through the paperwork."
          : listing.subcategorySlug === "banks"
            ? "Smooth account opening experience. Staff was helpful and the ATM facility was convenient."
          : listing.subcategorySlug === "petrol-pumps"
            ? "Clean petrol pump with quick service and helpful staff. Fuels and facilities matched the listing."
          : listing.subcategorySlug === "education"
            ? "Good academics and supportive teachers. Admission counselling was clear and helpful."
          : listing.subcategorySlug === "electrician"
            ? "Excellent service! They fixed our wiring issue quickly and at a reasonable price."
            : "Excellent service! They fixed our pipeline leakage quickly and at a reasonable price.",
      service: listing.tags?.[0],
    },
    {
      id: `${listing.id}-rev-2`,
      name: "Sneha Kapoor",
      avatarSrc: "/assets/home/avatar-1.png",
      rating: 5,
      postedAt: "1 month ago",
      comment:
        listing.subcategorySlug === "hire-cab"
          ? "Very professional booking experience. Clean car and polite driver."
          : listing.subcategorySlug === "event-organizers"
            ? "Creative decor and smooth coordination. Highly recommended."
          : listing.subcategorySlug === "gym"
            ? "Personal training helped a lot. Flexible membership and friendly staff."
          : listing.subcategorySlug === "real-estate"
            ? "Transparent communication and honest pricing. Site visits were well organised."
          : listing.subcategorySlug === "banks"
            ? "Clear guidance on loan options and digital banking. Waiting time was reasonable."
          : listing.subcategorySlug === "petrol-pumps"
            ? "Easy to locate and well maintained. UPI payment worked smoothly."
          : listing.subcategorySlug === "education"
            ? "Clean campus and organised classes. Course options matched what we needed."
          : "Very professional team. Came on time and completed the work neatly.",
      service: listing.tags?.[1],
    },
    {
      id: `${listing.id}-rev-3`,
      name: "Aman Gill",
      rating: 4,
      postedAt: "2 months ago",
      comment:
        listing.subcategorySlug === "hire-cab"
          ? "Good local cab option with fair fare. Would book again."
          : listing.subcategorySlug === "event-organizers"
            ? "Good planning support and clear communication throughout the event."
          : listing.subcategorySlug === "gym"
            ? "Good cardio and strength zones. Convenient parking and lockers."
          : listing.subcategorySlug === "real-estate"
            ? "Good local knowledge of sectors and rental options. Would recommend."
          : listing.subcategorySlug === "banks"
            ? "Good branch services and helpful counters. Parking nearby is a plus."
          : listing.subcategorySlug === "petrol-pumps"
            ? "Good air facility and clear signage. Would stop here again while travelling."
          : listing.subcategorySlug === "education"
            ? "Decent facilities and approachable staff. Would recommend for local admissions."
          : "Good workmanship and clear pricing. Would call again for similar work.",
    },
  ];
}

function ratingBreakdown(listing: Listing): ListingRatingBucket[] {
  const total = listing.reviewCount ?? 0;
  return [
    { stars: 5, count: Math.round(total * 0.62) },
    { stars: 4, count: Math.round(total * 0.24) },
    { stars: 3, count: Math.round(total * 0.08) },
    { stars: 2, count: Math.round(total * 0.04) },
    { stars: 1, count: Math.max(0, total - Math.round(total * 0.98)) },
  ];
}

function extractLocality(address: string) {
  const parts = address.split(",").map((part) => part.trim()).filter(Boolean);
  if (parts.length >= 2) {
    return parts[parts.length - 2] ?? parts[0];
  }
  return parts[0] ?? address;
}

function defaultPetrolAreas(listing: Listing) {
  const locality = extractLocality(listing.address);
  if (listing.city === "Mohali") {
    return {
      area: "Mohali & Nearby",
      areas: [locality, "Phase 7", "Phase 5", "Kharar Road", "Airport Road"].filter(
        (item, index, arr) => arr.indexOf(item) === index,
      ),
    };
  }
  if (listing.city === "Panchkula") {
    return {
      area: "Panchkula & Nearby",
      areas: [locality, "Sector 5", "Sector 11", "Sector 20", "Pinjore Road"].filter(
        (item, index, arr) => arr.indexOf(item) === index,
      ),
    };
  }
  return {
    area: `${listing.city} & Nearby`,
    areas: [locality, "Sector 17", "Sector 22", "Sector 34", "Industrial Area"].filter(
      (item, index, arr) => arr.indexOf(item) === index,
    ),
  };
}

export function resolveServiceProviderDetails(listing: Listing): ResolvedServiceProvider {
  const databaseGym = listing.subcategorySlug === "gym" && listing.id.startsWith("api-");
  const extra: ProviderExtra = PROVIDER_EXTRAS[listing.slug] ?? {};
  const providerType = listing.providerType ?? "individual";
  const offeredServices = (
    extra.offeredServices ?? servicesFromTags(listing, !databaseGym)
  ).filter((item) => item.name !== "Highway Petrol Pumps");
  const emergencyService = extra.emergencyService ?? listing.is24x7;
  const emergency = emergencyCopy(listing);
  const trade = tradeLabel(listing);
  const serviceCategories =
    extra.serviceCategories ??
    (listing.subcategorySlug === "gym"
      ? gymCategoriesFromServices(offeredServices)
      : listing.subcategorySlug === "petrol-pumps"
        ? petrolCategoriesFromServices(offeredServices)
        : []);
  const paymentFromTags =
    listing.tags?.filter((tag) => PETROL_PAYMENT_NAMES.has(tag)) ?? [];
  const petrolAreas =
    listing.subcategorySlug === "petrol-pumps"
      ? defaultPetrolAreas(listing)
      : null;

  return {
    ...listing,
    phone: listing.phone || extra.phone || "",
    address: listing.address || extra.address || "",
    timing: extra.timing ?? listing.timing,
    providerType,
    gallery: extra.gallery?.length ? extra.gallery : galleryFor(listing, extra.gallery),
    tagline: extra.tagline ?? listing.description,
    fullDescription:
      extra.fullDescription ??
      (databaseGym
        ? listing.description
        : listing.subcategorySlug === "internet-telecom-services"
        ? listing.description
        : listing.subcategorySlug === "petrol-pumps"
        ? `${listing.name} is a ${listing.categoryLabel ?? "fuel"} petrol pump in ${listing.city}. Find fuels, facilities, timings and contact details on this directory listing.`
        : `${listing.name} is a trusted ${
            providerType === "company" ? `${trade} company` : `${trade} professional`
          } in Chandigarh offering reliable local service.`),
    email: extra.email ?? listing.email,
    website: extra.website ?? listing.website,
    whatsapp: extra.whatsapp ?? listing.whatsapp ?? listing.phone,
    alternatePhone: listing.alternatePhone,
    locality: extra.locality ?? listing.locality ?? (databaseGym ? undefined : extractLocality(listing.address)),
    pincode: extra.pincode ?? listing.pincode,
    establishedYear: extra.establishedYear ?? listing.establishedYear,
    teamSize: extra.teamSize,
    experience: extra.experience,
    jobsCompleted: extra.jobsCompleted,
    serviceArea: extra.serviceArea ?? petrolAreas?.area ?? (databaseGym ? "" : "Chandigarh & Nearby"),
    serviceAreas: extra.serviceAreas ?? petrolAreas?.areas ?? (databaseGym ? [] : ["Nearby Areas"]),
    languages: extra.languages,
    offeredServices,
    serviceCategories,
    benefits:
      databaseGym
        ? []
        : extra.benefits ??
      (listing.subcategorySlug === "hire-cab"
        ? cabBenefits()
        : listing.subcategorySlug === "event-organizers"
          ? eventBenefits()
          : listing.subcategorySlug === "gym"
            ? gymBenefits()
          : listing.subcategorySlug === "real-estate"
            ? realEstateBenefits()
          : listing.subcategorySlug === "banks"
            ? bankBenefits()
          : listing.subcategorySlug === "petrol-pumps"
            ? petrolBenefits()
          : listing.subcategorySlug === "education"
            ? educationBenefits()
        : providerType === "company"
          ? companyBenefits()
          : individualBenefits()),
    pricing: extra.pricing ?? [],
    plans: listing.plans ?? [],
    weeklyTimings: extra.weeklyTimings ?? listing.weeklyTimings ?? (databaseGym ? [] : listing.is24x7 ? ALWAYS_OPEN : WEEKLY_TIMINGS),
    warranty: extra.warranty,
    paymentMethods: databaseGym
      ? []
      : extra.paymentMethods ??
        (paymentFromTags.length > 0 ? paymentFromTags : ["Cash", "UPI"]),
    emergencyService: databaseGym
      ? false
      : listing.subcategorySlug === "petrol-pumps" ||
      listing.subcategorySlug === "internet-telecom-services"
        ? false
        : emergencyService,
    emergencyTitle: extra.emergencyTitle ?? emergency.title,
    emergencyItems: extra.emergencyItems ?? emergency.items,
    hidePublicAddress: databaseGym
      ? false
      : extra.hidePublicAddress ??
      (listing.subcategorySlug === "petrol-pumps" ||
      listing.subcategorySlug === "internet-telecom-services"
        ? false
        : providerType === "individual"),
    reviews:
      listing.showReviews !== true
        ? []
        : databaseGym
          ? listing.reviews ?? []
          : extra.reviews ?? listing.reviews ?? defaultReviews(listing),
    ratingBreakdown: databaseGym ? listing.ratingBreakdown ?? [] : listing.ratingBreakdown ?? ratingBreakdown(listing),
    faqs: databaseGym ? [] : extra.faqs ?? defaultFaqs(listing.name, listing, emergencyService),
    relatedServices: extra.relatedServices ?? (databaseGym ? [] : relatedServicesFor(listing)),
  };
}

export function whatsappHref(phone: string) {
  const digits = phone.replace(/\D/g, "");
  const intl = digits.startsWith("91") ? digits : `91${digits.replace(/^0/, "")}`;
  return `https://wa.me/${intl}`;
}
