import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Section number shown before the title, e.g. "01". */
  index: string;
  title: string;
  id: string;
  className?: string;
}

/** Heading in the form "01 / About", with a stable id for aria-labelledby. */
export function SectionHeading({ index, title, id, className }: SectionHeadingProps) {
  return (
    <h2
      id={id}
      className={cn("font-display text-3xl font-bold tracking-tight text-text md:text-4xl", className)}
    >
      <span className="font-mono text-base font-medium text-accent md:text-lg">
        {index} /
      </span>{" "}
      {title}
    </h2>
  );
}
