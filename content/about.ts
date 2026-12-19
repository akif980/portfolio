// About section data (section 01). Everything here comes from the CV.
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";

/** Lines of the "whoami" card, shown as key: value pairs. */
export const aboutFacts: { key: string; value: string }[] = [
  { key: "name", value: "Md. Fahim Faisal" },
  { key: "location", value: "Dhaka, Bangladesh" },
  { key: "now", value: "Junior Software Engineer @ ADN DigiNet" },
  { key: "before", value: "QA Engineer @ Braincraft" },
  { key: "education", value: "B.Sc in CSE, AUST (2025)" },
  { key: "thesis", value: "ML for algorithmic trading on the Dhaka Stock Exchange" },
  { key: "curious about", value: "Machine learning, AI, cyber security" },
];

const shortRoles: Record<string, string> = {
  braincraft: "QA Engineer",
  "adn-diginet": "Software Engineer",
};

/** Real numbers only. Counts follow content/projects.ts and content/experience.ts. */
export const aboutMetrics = {
  appsTested: 400,
  /** Each dot in the visual stands for this many apps (100 dots x 4 = 400). */
  appsPerDot: 4,
  /** Total projects built, as stated by Fahim ("20+"). Update when the real number changes. */
  projectsBuilt: 20,
  /** Projects shown in the Projects section (lit tiles in the visual). */
  projectsFeatured: projects.length,
  /** Oldest first, so the visual reads left to right as a career path. */
  companies: [...experience].reverse().map((job) => ({
    id: job.id,
    name: job.company,
    role: shortRoles[job.id] ?? job.role,
    logo: job.logo,
    current: job.end === "present",
  })),
};

export type AboutMetrics = typeof aboutMetrics;
