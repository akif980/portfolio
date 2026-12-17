import { cn } from "@/lib/utils";

interface TagListProps {
  tags: string[];
  max?: number;
  className?: string;
}

/** Monospace pill tags, e.g. tech stack. */
export function TagList({ tags, max, className }: TagListProps) {
  const visible = max ? tags.slice(0, max) : tags;

  return (
    <ul className={cn("flex flex-wrap gap-2", className)} aria-label="Tags">
      {visible.map((tag) => (
        <li
          key={tag}
          className="rounded-sm border border-border bg-bg-muted px-2 py-0.5 font-mono text-sm text-text-muted"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
