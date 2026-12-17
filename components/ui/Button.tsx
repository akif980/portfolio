import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary";

interface ButtonProps {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 font-medium transition-colors duration-150 focus-visible:outline-offset-3";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-bg hover:bg-accent/90",
  secondary: "border border-border text-text hover:border-accent",
};

/** Link styled as a button. External and mailto links use a plain anchor. */
export function Button({ href, variant = "primary", className, children }: ButtonProps) {
  const classes = cn(base, variants[variant], className);
  const isExternal = /^(https?:|mailto:)/.test(href);

  if (isExternal) {
    return (
      <a href={href} className={classes} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
