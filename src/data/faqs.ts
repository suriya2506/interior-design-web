import { siteConfig } from "@/config/site";

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const homeFAQs: FAQItem[] = [
  {
    id: "faq-location",
    question: "Where is the studio located?",
    answer: `Our design studio is based in ${siteConfig.city}. Because our principals and site architects are frequently on active project sites, all studio visits and material archive reviews should be arranged in advance through our consultation calendar.`,
  },
  {
    id: "faq-single-room",
    question: "Can I discuss a single room?",
    answer: "Yes. While our primary focus is complete home and commercial interiors, we regularly undertake focused single-room scopes—such as bespoke modular kitchens, living room joinery transformations, or specialized lighting design—subject to studio scheduling.",
  },
  {
    id: "faq-quotation",
    question: "What should I share for an initial quotation?",
    answer: "To prepare a meaningful preliminary estimate, we require your property location, a floor plan or approximate room dimensions, the specific scope of work (e.g. fixed joinery, ceilings, civil modifications), your target timeline, and any material or style preferences.",
  },
  {
    id: "faq-pricing-fixed",
    question: "Are prices and completion dates fixed online?",
    answer: "No online estimate is legally binding. Interior architecture costs vary significantly based on site substrate condition, plumbing/electrical runs, hardware specifications (e.g. Blum soft-close systems), and material choices (e.g. sintered stone vs. quartz). A fixed written quotation is issued only after site inspection and drawing sign-off.",
  },
];
