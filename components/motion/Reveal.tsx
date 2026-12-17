"use client";

import { m } from "framer-motion";
import { duration, ease, revealVariants, viewport, type Direction } from "@/lib/motion";

interface RevealProps {
  children: React.ReactNode;
  direction?: Direction;
  /** Slide distance in px. */
  distance?: number;
  /** Delay in seconds, useful for manual staggering. */
  delay?: number;
  /** Animate on page load instead of when scrolled into view. */
  onMount?: boolean;
  className?: string;
}

/** Fades and slides its children in, once, when they scroll into view. */
export function Reveal({
  children,
  direction = "up",
  distance = 24,
  delay = 0,
  onMount = false,
  className,
}: RevealProps) {
  const trigger = onMount
    ? { animate: "visible" }
    : { whileInView: "visible", viewport };

  return (
    <m.div
      className={className}
      variants={revealVariants(direction, distance)}
      initial="hidden"
      transition={{ duration: duration.slow, ease: ease.out, delay }}
      {...trigger}
    >
      {children}
    </m.div>
  );
}
