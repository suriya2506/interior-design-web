/**
 * Site Configuration
 * Central single-source-of-truth for studio identity, contact placeholders,
 * and demo mode safeguards.
 */

export const siteConfig = {
  brandName: "FORMA / INTERIOR STUDIO",
  shortName: "FORMA",
  tagline: "Architectural interiors shaped around the way people live, work and gather.",
  city: "[CITY]",
  address: "[STUDIO_ADDRESS]",
  phone: "[STUDIO_PHONE]",
  email: "[STUDIO_EMAIL]",
  // Digits with country code when configured (no spaces or '+' sign).
  // Kept empty by default to prevent false routing to unverified numbers.
  whatsappNumber: "",
  whatsappMessagePrefix: "Hello FORMA Studio, I would like to discuss an interior project.",
  social: {
    instagram: "https://instagram.com/[STUDIO_INSTAGRAM]",
    pinterest: "https://pinterest.com/[STUDIO_PINTEREST]",
    linkedin: "https://linkedin.com/company/[STUDIO_LINKEDIN]",
  },
  isDemo: true,
  hours: "By appointment Monday through Saturday",
  note: "Physical studio visits should be arranged in advance.",
};

export type SiteConfig = typeof siteConfig;
