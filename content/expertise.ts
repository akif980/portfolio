// The three expertise cards shown in section 02.
import type { Expertise } from "@/lib/types";

export const expertise: Expertise[] = [
  {
    id: "web-apps",
    title: "[Web Applications]",
    description: "[Two-line description of this service.]",
    icon: "globe",
    tags: ["[Tag 1]", "[Tag 2]", "[Tag 3]"],
  },
  {
    id: "dashboards",
    title: "[Enterprise Dashboards]",
    description: "[Two-line description of this service.]",
    icon: "layout-dashboard",
    tags: ["[Tag 1]", "[Tag 2]", "[Tag 3]"],
  },
  {
    id: "apis",
    title: "[API Development]",
    description: "[Two-line description of this service.]",
    icon: "server",
    tags: ["[Tag 1]", "[Tag 2]", "[Tag 3]"],
  },
];
