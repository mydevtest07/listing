/** Marketing tags shown on Home Appliance hub cards. */
export const HOME_APPLIANCE_SERVICE_TAGS: Record<string, string[]> = {
  "ac-repair": ["Service", "Repair", "Installation"],
  "washing-machine-repair": ["Service", "Repair", "Installation"],
  "refrigerator-repair": ["Service", "Repair", "Installation"],
  "ro-service": ["Service", "Repair", "Installation"],
  "lpg-gas-services": ["Repair", "Installation", "Safety Check"],
  "geyser-repair": ["Service", "Repair", "Installation"],
  "home-cleaning": ["Deep Cleaning", "Regular Cleaning"],
  plumber: ["Repair", "Installation", "Maintenance"],
  electrician: ["Wiring", "Repair", "Installation"],
};

export const HOME_APPLIANCE_SERVICE_IMAGES: Record<string, string> = {
  "ac-repair": "/assets/home/popular/ac.jpg",
  "washing-machine-repair": "/assets/home/popular/electrician.jpg",
  "refrigerator-repair": "/assets/home/popular/ac.jpg",
  "ro-service": "/assets/home/popular/plumbing.jpg",
  "lpg-gas-services": "/assets/home/popular/plumbing.jpg",
  "geyser-repair": "/assets/home/popular/plumbing.jpg",
  "home-cleaning": "/assets/home/popular/cleaning.jpg",
  plumber: "/assets/home/popular/plumbing.jpg",
  electrician: "/assets/home/popular/electrician.jpg",
};

/** Soft tint for icon badge from accent hex. */
export function accentTint(hex: string, alpha = 0.14): string {
  const raw = hex.replace("#", "");
  const full =
    raw.length === 3
      ? raw
          .split("")
          .map((c) => c + c)
          .join("")
      : raw;
  const n = Number.parseInt(full, 16);
  if (Number.isNaN(n)) return `rgba(11, 172, 161, ${alpha})`;
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
