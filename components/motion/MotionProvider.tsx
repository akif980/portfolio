"use client";

import { LazyMotion, MotionConfig } from "framer-motion";

const loadFeatures = () => import("./features").then((module) => module.default);

/**
 * App-wide motion setup.
 * - LazyMotion loads the Framer Motion feature set (animations, gestures, layout) after
 *   first paint, keeping the initial bundle small. Use the `m` component, not `motion`,
 *   everywhere (strict mode enforces this).
 * - reducedMotion="user" makes Framer Motion skip transform animations when the visitor
 *   has "reduce motion" enabled in their OS, keeping opacity changes only.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
