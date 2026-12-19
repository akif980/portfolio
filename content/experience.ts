// Career timeline, newest first. Describe outcomes, not duties.
import type { Experience } from "@/lib/types";

export const experience: Experience[] = [
  {
    id: "adn-diginet",
    role: "Junior Software Engineer",
    company: "ADN DigiNet Limited",
    companyUrl: "https://adndiginet.com/",
    logo: {
      src: "/images/logos/adn-diginet.png",
      alt: "ADN DigiNet logo",
      width: 192,
      height: 192,
    },
    location: "Dhaka, Bangladesh",
    start: "2026-02",
    end: "present",
    summary:
      "Build and maintain responsive web applications across the stack: reusable frontend components, RESTful APIs, backend business logic with authentication and data validation, and optimized database schemas and queries. Integrate third-party services, debug issues on both sides, and ship scalable, maintainable code with the team through Git.",
    // TODO: replace with the actual stack used at ADN DigiNet (frameworks, database).
    tech: ["REST APIs", "Databases", "Git"],
  },
  {
    id: "braincraft",
    role: "Junior Software Quality Assurance Engineer",
    company: "Braincraft Limited",
    companyUrl: "https://braincraftapps.com/",
    logo: {
      src: "/images/logos/braincraft-mark.png",
      alt: "Braincraft logo",
      width: 256,
      height: 256,
    },
    location: "Dhaka, Bangladesh",
    start: "2025-05",
    end: "2025-12",
    summary:
      "Tested and documented 400+ Android and iOS applications, writing test cases, reporting and tracking bugs through the development lifecycle, and running performance tests to keep releases reliable.",
    tech: ["JMeter", "Postman", "Jira"],
  },
];
