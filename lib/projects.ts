import { projects } from "@/content/projects";
import type { Project, ProjectCategory } from "@/lib/types";

/** All projects, sorted by the manual `order` field. */
export function getAllProjects(): Project[] {
  return [...projects].sort((a, b) => a.order - b.order);
}

export function getFeaturedProjects(): Project[] {
  return getAllProjects().filter((p) => p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Category filter counts, computed from data. Only categories with at least one project. */
export function getCategoryCounts(): { category: ProjectCategory; count: number }[] {
  const counts = new Map<ProjectCategory, number>();
  for (const project of projects) {
    counts.set(project.category, (counts.get(project.category) ?? 0) + 1);
  }
  return [...counts].map(([category, count]) => ({ category, count }));
}
