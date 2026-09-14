import type {
  ListingExtraFilterGroup,
  ListingFilterOption,
  ListingFilterOverrides,
} from "@/src/data/listing-filters";

export const PETROL_PUMP_BRANDS: ListingFilterOption[] = [
  { id: "indianoil", label: "IndianOil" },
  { id: "bpcl", label: "Bharat Petroleum" },
  { id: "hpcl", label: "Hindustan Petroleum" },
  { id: "nayara", label: "Nayara Energy" },
  { id: "reliance", label: "Reliance" },
  { id: "shell", label: "Shell" },
  { id: "jio-bp", label: "Jio-bp" },
  { id: "other", label: "Other" },
];

const PETROL_EXTRA_GROUPS: ListingExtraFilterGroup[] = [
  {
    title: "Fuel Type",
    param: "service",
    preview: 4,
    options: [
      { id: "Petrol", label: "Petrol" },
      { id: "Diesel", label: "Diesel" },
      { id: "Premium Petrol", label: "Premium Petrol" },
      { id: "CNG", label: "CNG" },
    ],
  },
  {
    title: "Facilities",
    param: "service",
    preview: 6,
    options: [
      { id: "Air / Tyre Inflation", label: "Air / Tyre Inflation" },
      { id: "PUC Centre", label: "PUC Centre" },
      { id: "Car Wash", label: "Car Wash" },
      { id: "ATM", label: "ATM" },
      { id: "Convenience Store", label: "Convenience Store" },
      { id: "Restroom", label: "Restroom" },
      { id: "Drinking Water", label: "Drinking Water" },
      { id: "Nitrogen", label: "Nitrogen" },
      { id: "Lubricants", label: "Lubricants" },
      { id: "EV Charging", label: "EV Charging" },
    ],
  },
  {
    title: "Payment Options",
    param: "service",
    preview: 4,
    options: [
      { id: "Cash", label: "Cash" },
      { id: "UPI", label: "UPI" },
      { id: "Credit / Debit Card", label: "Credit / Debit Card" },
      { id: "Fuel Card", label: "Fuel Card" },
    ],
  },
  {
    title: "Availability",
    param: "availability",
    placement: "afterRating",
    options: [
      { id: "open-now", label: "Open Now" },
      { id: "24x7", label: "24×7" },
    ],
  },
  {
    title: "Other",
    param: "extra",
    placement: "afterRating",
    options: [
      { id: "verified", label: "Verified Providers" },
      { id: "offers", label: "Offers Available" },
      { id: "highway", label: "Highway Petrol Pumps" },
    ],
  },
];

export function getPetrolPumpFilterOverrides(): ListingFilterOverrides {
  return {
    typeTitle: "Brand / Company",
    typeFirst: true,
    typeSearchPlaceholder: "Search brand...",
    allTypeLabel: "All Brands",
    locationSearchPlaceholder: "Area / Name / Locality",
    types: PETROL_PUMP_BRANDS,
    extraGroups: PETROL_EXTRA_GROUPS,
  };
}
