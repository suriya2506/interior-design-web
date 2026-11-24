import { ProcessStep } from "@/types/content";

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    number: "Phase 01",
    title: "Listen",
    tagline: "Understanding how you inhabit space",
    description: "Every interior project begins with an unhurried conversation. We examine your daily routines, functional frustrations, storage requirements, and the natural light patterns of your floor plan.",
    whatClientPrepares: [
      "Floor plan or architectural blueprint dimensions",
      "List of functional needs and priority rooms",
      "Inspiration references and preferred materials",
      "Target timeline and investment bracket",
    ],
  },
  {
    step: "02",
    number: "Phase 02",
    title: "Explore",
    tagline: "Spatial layouts and tactile material moodboards",
    description: "We translate your brief into 2D spatial layouts, circulation studies, and physical material palettes. We test timber, stone, metal, and plaster samples under real daylight conditions.",
    whatClientPrepares: [
      "Review of 2 to 3 spatial layout variations",
      "Feedback on kitchen workflow and wardrobe storage zones",
      "Selection of core material palette (stone, veneer, paint)",
    ],
  },
  {
    step: "03",
    number: "Phase 03",
    title: "Define",
    tagline: "Detailed architectural drawings and itemized estimates",
    description: "Precision in documentation prevents ambiguity on site. We produce detailed joinery sections, electrical and plumbing schematics, ceiling cove specifications, and transparent itemized bills of quantities.",
    whatClientPrepares: [
      "Approval of detailed architectural drawing set",
      "Sign-off on hardware brands and appliance cutouts",
      "Formal agreement on construction milestones",
    ],
  },
  {
    step: "04",
    number: "Phase 04",
    title: "Create",
    tagline: "Turnkey execution, site supervision and handover",
    description: "Our site teams and trusted specialist craftsmen bring the design into physical reality. We supervise masonry, electrical rough-ins, carpentry fabrication, surface coating, and final lighting calibration.",
    whatClientPrepares: [
      "Site handover access and milestone walk-throughs",
      "Final snag list review and verification",
      "Handover of keys, manuals, and warranty documentation",
    ],
  },
];
