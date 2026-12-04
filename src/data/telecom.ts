import type { ListingPlan } from "@/src/types/catalog";
import type { TelecomCategorySlug, TelecomProvider } from "@/src/types/telecom";

const IMAGES = [
  "/assets/home/hero-professional.png",
  "/assets/home/hero-chandigarh.jpg",
  "/assets/home/popular/electrician.jpg",
];

const HOURS = [
  { day: "Monday", hours: "9:00 AM – 9:00 PM" },
  { day: "Tuesday", hours: "9:00 AM – 9:00 PM" },
  { day: "Wednesday", hours: "9:00 AM – 9:00 PM" },
  { day: "Thursday", hours: "9:00 AM – 9:00 PM" },
  { day: "Friday", hours: "9:00 AM – 9:00 PM" },
  { day: "Saturday", hours: "9:00 AM – 9:00 PM" },
  { day: "Sunday", hours: "10:00 AM – 6:00 PM" },
];

const MOBILE_PLANS: ListingPlan[] = [
  {
    id: "prepaid-299",
    name: "5G Prepaid Plan",
    category: "Prepaid",
    price: 299,
    validity: "28 Days",
    data: "1.5 GB/day",
    calls: "Unlimited Calls",
    sms: "100 SMS/day",
    benefits: ["5G access where available"],
  },
];

const FIBER_PLANS: ListingPlan[] = [
  {
    id: "fiber-699",
    name: "Home Fiber Plan",
    category: "Broadband",
    price: 699,
    billingLabel: "/month",
    speed: "100 Mbps",
    data: "Unlimited Data",
    benefits: ["Free installation subject to provider terms", "Router support"],
  },
];

type Seed = {
  slug: string;
  name: string;
  categorySlug: TelecomCategorySlug;
  provider: string;
  description: string;
  address: string;
  sector: string;
  pincode: string;
  businessType: string;
  services: string[];
  connectionTypes: string[];
  rating: number;
  reviewCount: number;
  priceFrom: number;
  city?: string;
  isOpen?: boolean;
  availability?: string[];
  plans?: ListingPlan[];
  phone?: string;
  email?: string;
  website?: string;
};

const SEEDS: Seed[] = [
  {
    slug: "airtel-store-sector-17",
    name: "Airtel Store – Sector 17",
    categorySlug: "mobile-network-providers",
    provider: "Airtel",
    description:
      "Providing mobile connections, SIM services, recharge, 4G and 5G support and customer assistance for residential and business requirements.",
    address: "SCO 123, Sector 17, Chandigarh",
    sector: "Sector 17",
    pincode: "160017",
    businessType: "Authorized Service Center",
    services: ["New SIM", "SIM Replacement", "SIM Porting", "Recharge"],
    connectionTypes: ["4G", "5G"],
    rating: 4.5,
    reviewCount: 128,
    priceFrom: 299,
    plans: MOBILE_PLANS,
    website: "https://www.airtel.in/",
  },
  {
    slug: "jio-store-sector-22",
    name: "Jio Store – Sector 22",
    categorySlug: "mobile-network-providers",
    provider: "Jio",
    description: "Mock Jio service listing for SIM connections, recharge, 5G support and fiber enquiries.",
    address: "SCO 64, Sector 22, Chandigarh",
    sector: "Sector 22",
    pincode: "160022",
    businessType: "Retailer",
    services: ["New SIM", "SIM Porting", "Recharge", "Fiber Internet"],
    connectionTypes: ["4G", "5G", "Fiber"],
    rating: 4.6,
    reviewCount: 164,
    priceFrom: 299,
    plans: MOBILE_PLANS,
    website: "https://www.jio.com/",
  },
  {
    slug: "bsnl-customer-service-center-sector-17",
    name: "BSNL Customer Service Center – Sector 17",
    categorySlug: "mobile-network-providers",
    provider: "BSNL",
    description: "Mock customer-service listing for mobile, landline, SIM and broadband assistance.",
    address: "Sector 17, Chandigarh",
    sector: "Sector 17",
    pincode: "160017",
    businessType: "Service Provider",
    services: ["New SIM", "Recharge", "Broadband"],
    connectionTypes: ["4G", "Broadband", "Fiber"],
    rating: 4,
    reviewCount: 102,
    priceFrom: 199,
    isOpen: false,
  },
  {
    slug: "vi-store-sector-35",
    name: "Vi Store – Sector 35",
    categorySlug: "mobile-network-providers",
    provider: "Vi",
    description: "Mock Vi listing for prepaid, postpaid, mobile number porting and replacement SIM support.",
    address: "SCO 315, Sector 35, Chandigarh",
    sector: "Sector 35",
    pincode: "160035",
    businessType: "Authorized Service Center",
    services: ["New SIM", "SIM Replacement", "SIM Porting", "Recharge"],
    connectionTypes: ["4G", "5G"],
    rating: 4.2,
    reviewCount: 86,
    priceFrom: 199,
  },
  {
    slug: "jiofiber-service-center-sector-34",
    name: "JioFiber Service Center – Sector 34",
    categorySlug: "broadband-fiber",
    provider: "Jio",
    description: "Mock fiber listing for home broadband, router setup, installation and service support.",
    address: "Sector 34-A, Chandigarh",
    sector: "Sector 34",
    pincode: "160034",
    businessType: "Installation Service",
    services: ["Broadband", "Fiber Internet", "Wi-Fi Installation", "Router Setup"],
    connectionTypes: ["Fiber", "Broadband", "Wireless"],
    rating: 4.5,
    reviewCount: 141,
    priceFrom: 399,
    plans: FIBER_PLANS,
  },
  {
    slug: "airtel-xstream-fiber-sector-43",
    name: "Airtel Xstream Fiber – Sector 43",
    categorySlug: "broadband-fiber",
    provider: "Airtel",
    description: "Mock broadband listing for fiber installation, Wi-Fi setup and router assistance.",
    address: "Sector 43-B, Chandigarh",
    sector: "Sector 43",
    pincode: "160043",
    businessType: "Installation Service",
    services: ["Broadband", "Fiber Internet", "Wi-Fi Installation", "Router Setup"],
    connectionTypes: ["Fiber", "Broadband", "Wireless"],
    rating: 4.4,
    reviewCount: 119,
    priceFrom: 499,
    plans: FIBER_PLANS,
  },
  {
    slug: "bsnl-broadband-services-sector-20",
    name: "BSNL Broadband Services – Sector 20",
    categorySlug: "broadband-fiber",
    provider: "BSNL",
    description: "Mock internet-provider listing for broadband and fiber connection assistance.",
    address: "Sector 20-D, Chandigarh",
    sector: "Sector 20",
    pincode: "160020",
    businessType: "Service Provider",
    services: ["Broadband", "Fiber Internet", "Router Setup"],
    connectionTypes: ["Fiber", "Broadband"],
    rating: 3.9,
    reviewCount: 74,
    priceFrom: 329,
    isOpen: false,
    plans: FIBER_PLANS,
  },
  {
    slug: "wifi-router-solutions-sector-35",
    name: "Wi-Fi & Router Solutions – Sector 35",
    categorySlug: "internet-wifi",
    provider: "Other Providers",
    description: "Home Wi-Fi installation, router configuration and internet troubleshooting services.",
    address: "Sector 35-C, Chandigarh",
    sector: "Sector 35",
    pincode: "160035",
    businessType: "Independent Service Provider",
    services: ["Wi-Fi Installation", "Router Setup"],
    connectionTypes: ["Broadband", "Wireless"],
    rating: 4.4,
    reviewCount: 72,
    priceFrom: 350,
    availability: ["Open Now", "Home Service", "On-Site Service"],
  },
  {
    slug: "chandigarh-network-solutions-industrial-area",
    name: "Chandigarh Network Solutions – Industrial Area",
    categorySlug: "networking",
    provider: "Other Providers",
    description: "LAN installation, office networking, router and switch setup and network maintenance.",
    address: "Industrial Area Phase 1, Chandigarh",
    sector: "Industrial Area",
    pincode: "160002",
    businessType: "Service Provider",
    services: ["Networking", "Router Setup"],
    connectionTypes: ["Fiber", "Wireless"],
    rating: 4.8,
    reviewCount: 84,
    priceFrom: 2500,
    availability: ["Open Now", "On-Site Service"],
  },
  {
    slug: "dth-service-center-sector-22",
    name: "DTH Service Center – Sector 22",
    categorySlug: "dth-tv",
    provider: "Dish TV",
    description: "Mock DTH installation, dish alignment, set-top box support and recharge listing.",
    address: "Sector 22-C, Chandigarh",
    sector: "Sector 22",
    pincode: "160022",
    businessType: "Installation Service",
    services: ["DTH", "Recharge"],
    connectionTypes: ["DTH"],
    rating: 4.1,
    reviewCount: 61,
    priceFrom: 300,
    availability: ["Open Now", "Home Service", "On-Site Service"],
  },
  {
    slug: "tata-play-service-center-sector-15",
    name: "Tata Play Service Center – Sector 15",
    categorySlug: "dth-tv",
    provider: "Tata Play",
    description: "Mock Tata Play listing for DTH connection, relocation, installation and recharge.",
    address: "Sector 15-D, Chandigarh",
    sector: "Sector 15",
    pincode: "160015",
    businessType: "Installation Service",
    services: ["DTH", "Recharge"],
    connectionTypes: ["DTH"],
    rating: 4.4,
    reviewCount: 93,
    priceFrom: 250,
    availability: ["Open Now", "Home Service"],
  },
  {
    slug: "home-wifi-installation-manimajra",
    name: "Home Wi-Fi Installation Services – Manimajra",
    categorySlug: "internet-wifi",
    provider: "Other Providers",
    description: "Mock home Wi-Fi setup, router installation and coverage troubleshooting service.",
    address: "Manimajra, Chandigarh",
    sector: "Manimajra",
    pincode: "160101",
    businessType: "Independent Service Provider",
    services: ["Wi-Fi Installation", "Router Setup"],
    connectionTypes: ["Broadband", "Wireless"],
    rating: 4.3,
    reviewCount: 68,
    priceFrom: 499,
    availability: ["Open Now", "24/7 Service", "Home Service"],
  },
  {
    slug: "fiber-internet-solutions-sector-44",
    name: "Fiber Internet Solutions – Sector 44",
    categorySlug: "broadband-fiber",
    provider: "Other Providers",
    description: "Mock local fiber provider for residential and business broadband installation.",
    address: "Sector 44-D, Chandigarh",
    sector: "Sector 44",
    pincode: "160047",
    businessType: "Independent Service Provider",
    services: ["Broadband", "Fiber Internet", "Wi-Fi Installation"],
    connectionTypes: ["Fiber", "Broadband"],
    rating: 4.3,
    reviewCount: 65,
    priceFrom: 599,
    plans: FIBER_PLANS,
    availability: ["Open Now", "Home Service"],
  },
  {
    slug: "network-it-services-sector-34",
    name: "Network & IT Services – Sector 34",
    categorySlug: "networking",
    provider: "Other Providers",
    description: "Mock IT networking service for LAN setup, network configuration and maintenance.",
    address: "Sector 34-C, Chandigarh",
    sector: "Sector 34",
    pincode: "160034",
    businessType: "Installation Service",
    services: ["Networking", "Router Setup"],
    connectionTypes: ["Fiber", "Broadband", "Wireless"],
    rating: 4.5,
    reviewCount: 63,
    priceFrom: 1500,
    availability: ["Open Now", "On-Site Service"],
  },
  {
    slug: "mobile-sim-service-center-sector-17",
    name: "Mobile & SIM Service Center – Sector 17",
    categorySlug: "sim-mobile-services",
    provider: "Other Providers",
    description: "Mock multi-network retailer for new SIM, replacement, porting and mobile recharge.",
    address: "Sector 17-E, Chandigarh",
    sector: "Sector 17",
    pincode: "160017",
    businessType: "Retailer",
    services: ["New SIM", "SIM Replacement", "SIM Porting", "Recharge"],
    connectionTypes: ["4G", "5G"],
    rating: 4.3,
    reviewCount: 56,
    priceFrom: 99,
  },
];

function ratingBreakdown(total: number) {
  const five = Math.round(total * 0.62);
  const four = Math.round(total * 0.23);
  const three = Math.round(total * 0.09);
  const two = Math.round(total * 0.04);
  return [
    { stars: 5, count: five },
    { stars: 4, count: four },
    { stars: 3, count: three },
    { stars: 2, count: two },
    { stars: 1, count: Math.max(0, total - five - four - three - two) },
  ];
}

export const TELECOM_PROVIDERS: TelecomProvider[] = SEEDS.map((seed, index) => ({
  ...seed,
  id: `internet-telecom-${index + 1}`,
  subcategory: seed.categorySlug.replace(/-/g, " "),
  coverImage: IMAGES[index % IMAGES.length],
  verified: false,
  phone: seed.phone ?? `0172-40${String(index + 10).padStart(2, "0")}00`,
  whatsapp: seed.phone,
  city: seed.city ?? "Chandigarh",
  isOpen: seed.isOpen ?? true,
  closingTime: "9:00 PM",
  availability: seed.availability ?? ["Open Now", "On-Site Service"],
  businessHours: HOURS,
  plans: seed.plans ?? [],
  gallery: [IMAGES[index % IMAGES.length], ...IMAGES].filter(
    (image, imageIndex, images) => images.indexOf(image) === imageIndex,
  ),
  reviews: [
    {
      id: `${seed.slug}-review-1`,
      name: "Sample User",
      rating: 5,
      postedAt: "2 weeks ago",
      comment: "Sample review for layout preview. Service details were easy to understand.",
    },
    {
      id: `${seed.slug}-review-2`,
      name: "Demo Reviewer",
      rating: 4,
      postedAt: "1 month ago",
      comment: "Mock review content for this demonstration listing.",
    },
  ],
  ratingBreakdown: ratingBreakdown(seed.reviewCount),
  createdAt: `2026-${String(9 - (index % 6)).padStart(2, "0")}-${String(
    20 - (index % 12),
  ).padStart(2, "0")}`,
}));
