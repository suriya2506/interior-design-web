export type ServiceCategory = "Spaces for living" | "Spaces for working" | "Details that finish it";

export interface Service {
  slug: string;
  title: string;
  category: ServiceCategory;
  categorySlug: string;
  shortDescription: string;
  description: string;
  image: string;
  whatIsIncluded: string[];
  relatedServiceSlugs: string[];
  featured?: boolean;
}

export type ProjectType = "Residential" | "Commercial" | "Details & Finishes";

export interface Project {
  slug: string;
  title: string;
  type: ProjectType;
  style: string;
  locationLabel: string;
  year?: string;
  summary: string;
  brief: string;
  approach: string;
  details: string;
  coverImage: string;
  galleryImages: string[];
  isIllustrative: boolean;
}

export interface Article {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  publishedAt: string;
  coverImage: string;
  body: string[];
  readingTime: string;
}

export interface MaterialSwatch {
  name: string;
  color: string;
  role: string;
}

export interface StyleDirection {
  id: "warm-minimal" | "modern-contrast" | "rooted-natural";
  label: string;
  shortDescription: string;
  description: string;
  swatches: MaterialSwatch[];
  materials: string[];
}

export interface ProcessStep {
  step: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  whatClientPrepares: string[];
}

export interface NavigationItem {
  label: string;
  href: string;
  isCTA?: boolean;
}
