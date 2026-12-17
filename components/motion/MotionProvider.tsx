"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";

/**
 * App-wide motion setup.
 * - LazyMotion loads only the animation + gesture features (keeps the initial bundle small).
 *   Use the `m` component, not `motion`, everywhere (strict mode enforces this).
 * - reducedMotion="user" makes Framer Motion skip transform animations when the visitor
 *   has "reduce motion" enabled in their OS, keeping opacity changes only.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
