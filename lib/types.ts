// Shared content types. See PORTFOLIO_PLAN.md, section 6.

export type ProjectCategory =
  | "web-apps"
  | "dashboards"
  | "mobile"
  | "apis"
  | "open-source"
  | "testing"
  | "3d-web"
  | "games"
  | "desktop";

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

export interface ProjectPoint {
  title: string;
  text: string;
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
  /** Longer write-up, one string per paragraph. */
  overview?: string[];
  features?: ProjectPoint[];
  challenges?: ProjectPoint[];
  takeaways?: string[];
  stack: string[];
  results: Metric[];
  /** Optional until real screenshots exist; cards fall back to a generated visual. */
  cover?: ImageAsset;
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
  logo?: ImageAsset;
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
  /** Fake terminal line typed out on the card, e.g. "npm run dev". Decorative. */
  command: string;
  /** Output shown after the command finishes, e.g. "ready". */
  result: string;
  /** Two or three concrete things this covers. */
  highlights: string[];
  /** Theme color for the card's glow, border and icon ring. */
  tone: "accent" | "accent-2" | "success";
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

export interface Logo {
  name: string;
  /** Path to a monochrome SVG in public/. Without it, `name` renders as a text wordmark. */
  src?: string;
  width?: number;
  height?: number;
}

export interface NavLink {
  href: string;
  label: string;
}
