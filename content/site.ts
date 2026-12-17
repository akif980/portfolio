// Site-wide profile data: name, contact, socials, navigation, stats.
// Fill in every [bracketed] placeholder from the About Me section of PORTFOLIO_PLAN.md.

import type { NavLink, Social, Stat } from "@/lib/types";

export const site = {
  name: "[Your Name]",
  role: "[Software Engineer]",
  location: "[Dhaka, Bangladesh]",
  pitch: "[One-sentence pitch about what you build and for whom.]",
  availability: "[Open to full-time roles and freelance projects.]",
  email: "[you@example.com]",
  // Used for metadataBase, sitemap, and canonical URLs. Set per environment.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

// Links use "/#section" so they also work from case-study pages.
export const navLinks: NavLink[] = [
  { href: "/", label: "// home" },
  { href: "/#about", label: "// about" },
  { href: "/#expertise", label: "// expertise" },
  { href: "/#work", label: "// work" },
  { href: "/#experience", label: "// experience" },
  { href: "/#contact", label: "// contact" },
];

export const socials: Social[] = [
  { label: "GitHub", href: "https://github.com/[username]", icon: "github" },
  { label: "LinkedIn", href: "https://linkedin.com/in/[username]", icon: "linkedin" },
];

export const stats: Stat[] = [
  { value: 5, suffix: "+", label: "Years experience" },
  { value: 30, suffix: "+", label: "Projects shipped" },
  { value: 10, suffix: "+", label: "Clients / teams" },
];
