/**
 * Site Configuration
 * Central single-source-of-truth for studio identity, contact placeholders,
 * and demo mode safeguards.
 */

export const siteConfig = {
    brandName: "FORMA / INTERIOR STUDIO",
    shortName: "FORMA",
    tagline: "Architectural interiors shaped around the way people live, work and gather.",
    city: "Villupuram", // REPLACE BEFORE DELIVERY
    address: "Main Road, Villupuram, Tamil Nadu 605602", // REPLACE BEFORE DELIVERY
    phone: "+91 98765 43210", // REPLACE BEFORE DELIVERY
    email: "hello@example.com", // REPLACE BEFORE DELIVERY
    // Digits with country code when configured (no spaces or '+' sign).
    // Kept empty by default to prevent false routing to unverified numbers.
    whatsappNumber: "",
    whatsappMessagePrefix: "Hello FORMA Studio, I would like to discuss an interior project.",
    social: {
        instagram: "", // REPLACE BEFORE DELIVERY
        pinterest: "", // REPLACE BEFORE DELIVERY
        linkedin: "", // REPLACE BEFORE DELIVERY
    },
    isDemo: true,
    hours: "By appointment Monday through Saturday",
    note: "Physical studio visits should be arranged in advance.",
};

export type SiteConfig = typeof siteConfig;
