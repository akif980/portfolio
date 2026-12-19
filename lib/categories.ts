import {
  Box,
  Gamepad2,
  FlaskConical,
  GitBranch,
  Globe,
  LayoutDashboard,
  Monitor,
  Network,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import type { ProjectCategory } from "@/lib/types";

/** Display label and icon for each project category (used by the Projects grid and its filters). */
export const categories: Record<ProjectCategory, { label: string; icon: LucideIcon }> = {
  testing: { label: "Testing & QA", icon: FlaskConical },
  apis: { label: "APIs", icon: Network },
  "3d-web": { label: "3D Web", icon: Box },
  "web-apps": { label: "Web Apps", icon: Globe },
  mobile: { label: "Mobile", icon: Smartphone },
  games: { label: "Games", icon: Gamepad2 },
  desktop: { label: "Desktop Apps", icon: Monitor },
  dashboards: { label: "Dashboards", icon: LayoutDashboard },
  "open-source": { label: "Open Source", icon: GitBranch },
};
