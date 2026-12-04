import { TELECOM_PROVIDERS } from "@/src/data/telecom";
import type { Listing } from "@/src/types/catalog";
import type { TelecomCategorySlug, TelecomProvider } from "@/src/types/telecom";

export const INTERNET_TELECOM_CATEGORY_OPTIONS = [
  { id: "internet-service-providers", label: "Internet Service Providers" },
  { id: "broadband-fiber", label: "Broadband & Fiber" },
  { id: "mobile-network-services", label: "Mobile Network Services" },
  { id: "sim-mobile-services", label: "SIM & Mobile Services" },
  { id: "wifi-router-services", label: "Wi-Fi & Router Services" },
  { id: "dth-tv-services", label: "DTH & TV Services" },
  { id: "network-it-services", label: "Network & IT Services" },
] as const;

export const INTERNET_TELECOM_PROVIDER_OPTIONS = [
  { id: "airtel", label: "Airtel" },
  { id: "jio", label: "Jio" },
  { id: "bsnl", label: "BSNL" },
  { id: "vi", label: "Vi" },
  { id: "tata-play", label: "Tata Play" },
  { id: "dish-tv", label: "Dish TV" },
  { id: "d2h", label: "d2h" },
  { id: "other-providers", label: "Other Providers" },
] as const;

export const INTERNET_TELECOM_SERVICE_OPTIONS = [
  "Broadband",
  "Fiber Internet",
  "Mobile Network",
  "5G",
  "4G",
  "New SIM",
  "SIM Replacement",
  "SIM Porting",
  "Recharge",
  "Wi-Fi Installation",
  "Router Setup",
  "DTH Installation",
  "DTH Recharge",
  "LAN Installation",
  "Network Maintenance",
] as const;

export const INTERNET_TELECOM_CONNECTION_OPTIONS = [
  "4G",
  "5G",
  "Fiber",
  "Broadband",
  "Wireless",
  "DTH",
] as const;

export const INTERNET_TELECOM_BUSINESS_OPTIONS = [
  "Authorized Service Center",
  "Service Provider",
  "Retailer",
  "Distributor",
  "Installation Service",
  "Independent Service Provider",
] as const;

export const INTERNET_TELECOM_SORT_OPTIONS = [
  { id: "recommended", label: "Recommended" },
  { id: "rating", label: "Rating" },
  { id: "popular", label: "Most Reviewed" },
  { id: "az", label: "A-Z" },
  { id: "recent", label: "Recently Added" },
] as const;

function serviceCategory(provider: TelecomProvider) {
  if (
    provider.slug === "bsnl-broadband-services-sector-20" ||
    provider.slug === "fiber-internet-solutions-sector-44"
  ) {
    return {
      id: "internet-service-providers",
      label: "Internet Service Providers",
    };
  }

  const mapping: Record<TelecomCategorySlug, { id: string; label: string }> = {
    "mobile-network-providers": {
      id: "mobile-network-services",
      label: "Mobile Network Services",
    },
    "broadband-fiber": { id: "broadband-fiber", label: "Broadband & Fiber" },
    "dth-tv": { id: "dth-tv-services", label: "DTH & TV Services" },
    "sim-mobile-services": {
      id: "sim-mobile-services",
      label: "SIM & Mobile Services",
    },
    "internet-wifi": {
      id: "wifi-router-services",
      label: "Wi-Fi & Router Services",
    },
    networking: { id: "network-it-services", label: "Network & IT Services" },
  };
  return mapping[provider.categorySlug];
}

function providerIdentity(provider: TelecomProvider) {
  if (provider.provider === "Tata Play") return { id: "tata-play", label: "Tata Play" };
  if (provider.provider === "Dish TV") return { id: "dish-tv", label: "Dish TV" };
  if (provider.provider === "Other Providers") {
    return { id: "other-providers", label: "Other Providers" };
  }
  return { id: provider.provider.toLowerCase(), label: provider.provider };
}

function listingServices(provider: TelecomProvider) {
  const services = provider.services.flatMap((service) => {
    if (service === "DTH") return ["DTH Installation"];
    if (service === "Recharge" && provider.categorySlug === "dth-tv") {
      return ["DTH Recharge"];
    }
    if (service === "Networking") {
      return ["LAN Installation", "Network Maintenance"];
    }
    return [service];
  });

  if (provider.categorySlug === "mobile-network-providers") {
    services.push("Mobile Network");
  }
  return [...new Set(services)];
}

export const INTERNET_TELECOM_LISTINGS: Listing[] = TELECOM_PROVIDERS.map(
  (provider, index) => {
  const category = serviceCategory(provider);
  const networkProvider = providerIdentity(provider);
  const services = listingServices(provider);
  const availability = provider.availability;

  return {
    id: `sub-internet-telecom-services-${index + 1}`,
    slug: provider.slug,
    name: provider.name,
    description: provider.description,
    address: provider.address,
    city: provider.city,
    phone: provider.phone,
    alternatePhone: provider.alternatePhone,
    whatsapp: provider.whatsapp,
    email: provider.email,
    website: provider.website,
    rating: provider.rating,
    reviewCount: provider.reviewCount,
    categorySlug: "local-services",
    subcategorySlug: "internet-telecom-services",
    imageSrc: provider.coverImage,
    gallery: provider.gallery,
    // These entries are fictional mock data, so none are claimed as verified.
    verified: false,
    categoryLabel: category.label,
    templeType: category.id,
    deity: networkProvider.id,
    providerName: networkProvider.label,
    serviceType: category.label,
    providerType: "company",
    businessType: provider.businessType,
    connectionTypes: provider.connectionTypes,
    availability,
    tags: [
      ...services,
      ...provider.connectionTypes,
      provider.businessType,
      ...(availability.includes("Home Service") ? ["Home Service"] : []),
      ...(availability.includes("On-Site Service") ? ["On-Site Service"] : []),
    ],
    isOpen: provider.isOpen,
    availableToday: provider.isOpen,
    is24x7: availability.includes("24/7 Service"),
    responseTime: provider.isOpen
      ? `Open Now${provider.closingTime ? ` · Closes ${provider.closingTime}` : ""}`
      : "Closed Now",
    priceFrom: provider.priceFrom,
    timing: provider.businessHours[0]?.hours,
    weeklyTimings: provider.businessHours,
    locality: provider.sector,
    pincode: provider.pincode,
    establishedYear: provider.establishedYear,
    plans: provider.plans,
    reviews: provider.reviews,
    ratingBreakdown: provider.ratingBreakdown,
    createdAt: provider.createdAt,
    distanceKm: Number((1.1 + index * 0.55).toFixed(1)),
    searchKeywords: [
      networkProvider.label,
      category.label,
      provider.sector,
      provider.city,
      ...services,
      ...provider.connectionTypes,
    ],
    };
  },
);
