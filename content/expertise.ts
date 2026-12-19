// The expertise cards shown in section 04, plus a strip of other tools.
// No proficiency levels or percentages: each card shows a decorative terminal line instead.
import type { Expertise } from "@/lib/types";

export const expertise: Expertise[] = [
  {
    id: "frontend",
    title: "Frontend with React",
    description: "Responsive, component-driven interfaces built with React and modern JavaScript.",
    icon: "react",
    command: "npm run dev",
    result: "ready",
    tone: "accent",
    highlights: [
      "Reusable component libraries",
      "Responsive, user-friendly interfaces",
      "Interactive 3D on the web with Three.js",
    ],
    tags: ["React JS", "JavaScript", "HTML", "CSS", "Three.js"],
  },
  {
    id: "backend",
    title: "Backend with FastAPI",
    description: "Fast, well-validated REST APIs that connect the frontend to the data.",
    icon: "fastapi",
    command: "uvicorn main:app",
    result: "live",
    tone: "accent-2",
    highlights: [
      "RESTful API design and business logic",
      "Authentication and data validation",
      "Third-party API integrations",
    ],
    tags: ["FastAPI", "Python", "REST APIs", "Authentication"],
  },
  {
    id: "database",
    title: "Databases with PostgreSQL",
    description: "Schemas and queries designed to stay clean, correct and fast.",
    icon: "postgresql",
    command: "psql -d app",
    result: "connected",
    tone: "accent",
    highlights: [
      "Schema design and relationships",
      "Query writing and optimization",
      "Also worked with MySQL and SQL Server",
    ],
    tags: ["PostgreSQL", "SQL", "MySQL", "SQL Server"],
  },
  {
    id: "qa",
    title: "QA: Manual & Automation",
    description:
      "Testing that catches problems early, from test plans to automated suites and performance runs.",
    icon: "selenium",
    command: "npx playwright test",
    result: "all passed",
    tone: "success",
    highlights: [
      "Test planning, test cases and root-cause analysis",
      "Tested and documented 400+ Android and iOS apps",
      "Automation, API and load testing",
    ],
    tags: ["Manual Testing", "Playwright", "Selenium", "Postman", "JMeter", "Jira"],
  },
];

/** Shown under the cards as "Also comfortable with". */
export const otherTools: string[] = [
  "Git",
  "Node.js",
  "Java",
  "C++",
  "Kotlin",
  "Android Studio",
  "VS Code",
  "SDLC & STLC",
];
