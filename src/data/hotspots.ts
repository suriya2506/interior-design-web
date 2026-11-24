export interface RoomHotspot {
  id: number;
  label: string;
  category: string;
  title: string;
  description: string;
  serviceLink: string;
  serviceTitle: string;
  // Percentage coordinates for responsive image overlay
  top: number;
  left: number;
}

export const roomHotspotsData: RoomHotspot[] = [
  {
    id: 1,
    label: "01",
    category: "Lighting Design",
    title: "Layered Indirect Lighting & Ceiling Coves",
    description: "Recessed architectural coves wash the limestone plaster ceiling with 2700K warm diffused light, avoiding harsh central downlight glare and creating intimate evening pockets.",
    serviceLink: "/services/lighting-design",
    serviceTitle: "Explore Lighting Design",
    top: 28,
    left: 32,
  },
  {
    id: 2,
    label: "02",
    category: "Material Transitions",
    title: "Walnut to Fluted Glass Partitions",
    description: "Slimline blackened aluminium profiles host reeded acoustic glass panels, allowing southern daylight to filter deeply into private reading zones while maintaining acoustic quiet.",
    serviceLink: "/services/glass-partitions",
    serviceTitle: "Explore Glass Partitions",
    top: 56,
    left: 65,
  },
  {
    id: 3,
    label: "03",
    category: "Considered Joinery",
    title: "Concealed Full-Height Perimeter Storage",
    description: "Handleless touch-latch cabinetry runs flush with structural pilasters, absorbing daily storage into the room's quiet architectural boundary.",
    serviceLink: "/services/home-interiors",
    serviceTitle: "Explore Home Interiors",
    top: 72,
    left: 22,
  },
];
