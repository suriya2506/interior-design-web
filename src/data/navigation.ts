import { NavigationItem } from "@/types/content";

export const primaryNavItems: NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Studio", href: "/studio" },
  { label: "Our process", href: "/process" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];

export const startProjectCTA: NavigationItem = {
  label: "Start a project",
  href: "/contact#brief",
  isCTA: true,
};

export const footerServiceLinks = [
  { label: "Home Interiors", href: "/services/home-interiors" },
  { label: "Modular Kitchens", href: "/services/modular-kitchens" },
  { label: "Commercial Interiors", href: "/services/commercial-interiors" },
  { label: "Aluminium & Glass", href: "/services/glass-partitions" },
  { label: "Lighting Design", href: "/services/lighting-design" },
  { label: "Finishes & Ceilings", href: "/services/false-ceilings" },
];

export const allPublishedRoutes = [
  { label: "Homepage", href: "/" },
  { label: "Services Overview", href: "/services" },
  { label: "Portfolio Gallery", href: "/gallery" },
  { label: "About Studio", href: "/studio" },
  { label: "Design Process", href: "/process" },
  { label: "Design Journal", href: "/journal" },
  { label: "Contact & Brief Builder", href: "/contact" },
];
