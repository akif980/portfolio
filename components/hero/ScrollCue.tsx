"use client";

import { m, useScroll, useTransform } from "framer-motion";

/** "Scroll" hint with a dot travelling down a line. Fades out after the first scroll. */
export function ScrollCue() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 120], [1, 0]);
  // Once faded, don't leave an invisible link in the way.
  const pointerEvents = useTransform(opacity, (value) => (value < 0.1 ? "none" : "auto"));

  return (
    <m.a
      href="/#about"
      aria-label="Scroll to About section"
      style={{ opacity, pointerEvents }}
      className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-xs text-text-subtle"
    >
      <span>scroll</span>
      <span aria-hidden="true" className="relative h-10 w-px overflow-hidden bg-border">
        <span className="scroll-cue-dot absolute left-0 top-0 h-3 w-px bg-accent" />
      </span>
    </m.a>
  );
}
