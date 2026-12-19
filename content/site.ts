// Site-wide profile data: name, contact, socials, navigation, stats.
// Fill in every [bracketed] placeholder from the About Me section of PORTFOLIO_PLAN.md.

import type { NavLink, Social } from "@/lib/types";

export const site = {
  name: "Fahim Faisal",
  role: "Software Engineer",
  // Cycled by the typing effect in the hero. Two or three short titles work best.
  roles: ["Software Engineer", "React Developer", "QA-minded Builder"],
  location: "Dhaka, Bangladesh",
  pitch:
    "Software engineer building full-stack web apps with React, FastAPI and PostgreSQL, with a QA engineer's eye for quality.",
  availability: "[Open to full-time roles and freelance projects.]",
  email: "fahimfaisal.bcl@gmail.com",
  // Master switch for the contact form (UI and /api/contact). Set to true once delivery is set up.
  contactFormEnabled: false,
  // Used for metadataBase, sitemap, and canonical URLs. Set per environment.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

// Links use "/#section" so they also work from case-study pages.
export const navLinks: NavLink[] = [
  { href: "/", label: "// home" },
  { href: "/#about", label: "// about" },
  { href: "/#experience", label: "// experience" },
  { href: "/#projects", label: "// projects" },
  { href: "/#expertise", label: "// expertise" },
  { href: "/#contact", label: "// contact" },
];

export const socials: Social[] = [
  { label: "GitHub", href: "https://github.com/akif980", icon: "github" },
  { label: "LinkedIn", href: "https://linkedin.com/in/[username]", icon: "linkedin" },
];
