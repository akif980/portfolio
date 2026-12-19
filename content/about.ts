// About section data (section 01). Everything here comes from the CV.
import { projects } from "@/content/projects";
import type { Stat } from "@/lib/types";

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

/** Real numbers only. The project count follows content/projects.ts. */
export const aboutStats: Stat[] = [
  { value: 400, suffix: "+", label: "Mobile apps tested" },
  { value: projects.length, label: "Projects built" },
  { value: 2, label: "Companies worked at" },
];
