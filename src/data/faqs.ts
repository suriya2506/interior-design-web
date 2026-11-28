import { siteConfig } from "@/config/site";

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const homeFAQs: FAQItem[] = [
  {
    id: "faq-single-room",
    question: "Can I discuss a single room?",
    answer: "Yes. You can discuss a single room, a modular kitchen or a specific interior requirement. We will confirm the scope and next steps after understanding your needs.",
  },
  {
    id: "faq-pricing-fixed",
    question: "Are prices and completion dates fixed?",
    answer: "No. We confirm the final quote after a site visit and agreed scope. Timelines are planned with the material choices and project scope in mind.",
  },
  {
    id: "faq-site-visit",
    question: "How do I book a site visit?",
    answer: "Contact us through the consultation form or phone to share your location and project requirements. We will arrange a suitable visit time after the initial discussion.",
  },
  {
    id: "faq-service-areas",
    question: "What areas do you serve?",
    answer: `We serve ${siteConfig.city}, Pondicherry and Cuddalore, subject to project scope and travel requirements.`,
  },
  {
    id: "faq-project-duration",
    question: "How long does a typical home project take?",
    answer: "The duration depends on the size of the home, design scope and material lead times. We provide a practical schedule after reviewing the site and final requirements.",
  },
  {
    id: "faq-payment",
    question: "What is the payment process?",
    answer: "Payments are linked to clearly agreed stages, such as design approval, procurement and execution milestones. We explain the payment schedule before work begins.",
  },
];
