import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Project } from "@/lib/types";

/** Previous / next project links at the bottom of a case study. Arrows slide on hover. */
export function ProjectPager({ previous, next }: { previous: Project; next: Project }) {
  return (
    <nav aria-label="More projects" className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <Link
        href={`/projects/${previous.slug}`}
        className="group rounded-xl border border-border bg-bg-elevated p-6 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-accent/50"
      >
        <span className="flex items-center gap-2 font-mono text-xs text-text-subtle">
          <ArrowLeft
            aria-hidden="true"
            className="size-4 transition-transform duration-300 group-hover:-translate-x-1.5 group-hover:text-accent"
          />
          Previous project
        </span>
        <span className="mt-2 block font-display text-xl font-bold text-text">{previous.title}</span>
      </Link>
      <Link
        href={`/projects/${next.slug}`}
        className="group rounded-xl border border-border bg-bg-elevated p-6 text-left transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-accent/50 sm:text-right"
      >
        <span className="flex items-center gap-2 font-mono text-xs text-text-subtle sm:justify-end">
          Next project
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-accent"
          />
        </span>
        <span className="mt-2 block font-display text-xl font-bold text-text">{next.title}</span>
      </Link>
    </nav>
  );
}
