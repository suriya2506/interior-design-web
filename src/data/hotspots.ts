export interface RoomHotspot {
  id: number;
  label: string;
  category: string;
  title: string;
  description: string;
  serviceLink: string;
  serviceTitle: string;
  pinX: number;
  pinY: number;
  highlightLabel: string;
  highlight: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

export const roomHotspotsData: RoomHotspot[] = [
  {
    id: 1,
    label: "01",
    category: "Lighting Design",
    title: "Ceiling cove lighting",
    description: "Warm concealed lighting follows the ceiling perimeter, creating a soft ambient glow that defines the room without harsh glare.",
    serviceLink: "/services/lighting-design",
    serviceTitle: "Explore Lighting Design",
    pinX: 50,
    pinY: 12,
    highlightLabel: "Ceiling cove lighting",
    highlight: { x: 5, y: 2, width: 90, height: 15 },
  },
  {
    id: 2,
    label: "02",
    category: "Material Transitions",
    title: "Wood and glass partition",
    description: "A warm wood panel meets a dark-framed glass partition, separating spaces while preserving a sense of openness and filtered daylight.",
    serviceLink: "/services/glass-partitions",
    serviceTitle: "Explore Glass Partitions",
    pinX: 68,
    pinY: 50,
    highlightLabel: "Wood and glass partition",
    highlight: { x: 57, y: 13, width: 35, height: 62 },
  },
  {
    id: 3,
    label: "03",
    category: "Considered Joinery",
    title: "Built-in storage wall",
    description: "Full-height flush cabinetry keeps everyday storage out of sight and gives the living room a calm, uncluttered backdrop.",
    serviceLink: "/services/home-interiors",
    serviceTitle: "Explore Home Interiors",
    pinX: 18,
    pinY: 45,
    highlightLabel: "Built-in storage wall",
    highlight: { x: 7, y: 13, width: 44, height: 66 },
  },
];
