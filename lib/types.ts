// Shared content types. See PORTFOLIO_PLAN.md, section 6.

export type ProjectCategory =
  | "web-apps"
  | "dashboards"
  | "mobile"
  | "apis"
  | "open-source";

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Metric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  featured: boolean;
  year: number;
  role: string;
  problem: string;
  stack: string[];
  results: Metric[];
  cover: ImageAsset;
  screenshots?: ImageAsset[];
  liveUrl?: string;
  repoUrl?: string;
  isPrivate?: boolean;
  client?: string;
  order: number;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  start: string; // ISO "2023-03"
  end: string | "present"; // ISO "2024-11" or "present"
  summary: string;
  tech: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  title: string;
  company?: string;
  avatar?: ImageAsset;
  order: number;
}

export interface Expertise {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name, e.g. "layout-dashboard"
  tags: string[];
}

export interface Social {
  label: string;
  href: string;
  icon: string; // Lucide icon name
}

export interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

export interface NavLink {
  href: string;
  label: string;
}
