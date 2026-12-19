"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { categories } from "@/lib/categories";
import { ease, spring, viewport } from "@/lib/motion";
import type { Project, ProjectCategory } from "@/lib/types";
import { cn } from "@/lib/utils";

type Filter = "all" | ProjectCategory;

/**
 * Projects grid with category filters. Choosing a filter animates the grid: cards that stay glide
 * to their new spot (shared layout), the others fade out, and the active chip is a pill
 * that slides between filters. Cards also rise in as they scroll into view.
 */
export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Filter>("all");

  // Only categories that have projects, in order of first appearance, with counts.
  const filters = useMemo(() => {
    const counts = new Map<ProjectCategory, number>();
    for (const project of projects) {
      counts.set(project.category, (counts.get(project.category) ?? 0) + 1);
    }
    return [
      { id: "all" as const, label: "All", count: projects.length },
      ...[...counts].map(([id, count]) => ({ id, label: categories[id].label, count })),
    ];
  }, [projects]);

  const visible = active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
        {filters.map((filter) => {
          const selected = active === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(filter.id)}
              className={cn(
                "relative rounded-full border px-4 py-1.5 font-mono text-sm transition-colors duration-200",
                selected
                  ? "border-transparent text-bg"
                  : "border-border text-text-muted hover:border-accent/60 hover:text-text",
              )}
            >
              {selected && (
                <m.span
                  layoutId="work-filter-pill"
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-accent"
                  transition={spring.snappy}
                />
              )}
              <span className="relative">
                {filter.label} <span className="opacity-70">{filter.count}</span>
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>

      <m.ul layout className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((project, index) => (
            <m.li
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={viewport}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{
                layout: spring.soft,
                default: { duration: 0.6, ease: ease.out, delay: (index % 3) * 0.08 },
              }}
            >
              <ProjectCard project={project} />
            </m.li>
          ))}
        </AnimatePresence>
      </m.ul>
    </div>
  );
}
