"use client";

import { m, useReducedMotion, useScroll, useSpring } from "framer-motion";

/** Thin gradient bar at the top of the page that fills as you scroll. */
export function ScrollProgress() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <m.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-0.5 origin-left bg-gradient-to-r from-accent to-accent-2"
      // Progress is information, not decoration, so it stays; only the spring smoothing is skipped.
      style={{ scaleX: reduceMotion ? scrollYProgress : smooth }}
    />
  );
}
