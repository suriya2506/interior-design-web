import { StyleDirection } from "@/types/content";

export const styleDirections: StyleDirection[] = [
  {
    id: "warm-minimal",
    label: "Warm Minimal",
    shortDescription: "Quiet limestone surfaces, oiled European walnut, bone travertine, and unbleached boucle.",
    description: "Designed for those who seek visual stillness. This aesthetic prioritizes seamless storage, gentle daylight diffusion, and architectural textures over high-gloss embellishments.",
    swatches: [
      { name: "Oiled Walnut", color: "#80674F", role: "Custom Millwork & Doors" },
      { name: "Bone Travertine", color: "#D7C6AE", role: "Counters & Vanity Tops" },
      { name: "Warm Linen", color: "#EFE8DD", role: "Tactile Upholstery & Sheers" },
    ],
    materials: ["European Oak", "Limestone Plaster", "Brushed Brass", "Reeded Glass"],
  },
  {
    id: "modern-contrast",
    label: "Modern Contrast",
    shortDescription: "Blackened aluminium frames, smoked oak, crisp quartz surfaces, and architectural linear lighting.",
    description: "A disciplined, contemporary aesthetic defined by graphic black accents, monolithic stone blocks, and dramatic shadow lines.",
    swatches: [
      { name: "Smoked Oak", color: "#242722", role: "Cabinetry & Slatted Accents" },
      { name: "Crisp Quartz", color: "#FBFAF7", role: "Solid Island Surfaces" },
      { name: "Charcoal Wool", color: "#52544F", role: "Acoustic Wall Panels & Rugs" },
    ],
    materials: ["Matte Black Aluminium", "Microcement", "Smoked Glass", "Engineered Quartz"],
  },
  {
    id: "rooted-natural",
    label: "Rooted & Natural",
    shortDescription: "Botanical sage accents, terracotta stone tiles, unvarnished solid teak, and woven jute.",
    description: "Grounded and earth-centric. Draws upon indigenous craft traditions, natural pigments, open-grained timber, and breathable natural lime washes.",
    swatches: [
      { name: "Weathered Sage", color: "#879080", role: "Feature Wall & Finishes" },
      { name: "Terracotta Stone", color: "#D7C6AE", role: "Flooring & Planters" },
      { name: "Natural Teak", color: "#80674F", role: "Bespoke Dining & Joinery" },
    ],
    materials: ["Solid Reclaimed Teak", "Handmade Terracotta", "Woven Rattan", "Mineral Lime Wash"],
  },
];
