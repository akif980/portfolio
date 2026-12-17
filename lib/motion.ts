// Shared motion tokens. Single source of truth for springs, easing, stagger, and
// reveal variants. Mirrors PORTFOLIO_PLAN.md sections 4.5 and 4.5.1.

import type { Transition, Variants } from "framer-motion";

type Bezier = [number, number, number, number];

export const ease: Record<"out" | "inOut" | "outExpo", Bezier> = {
  out: [0.22, 1, 0.36, 1],
  inOut: [0.65, 0, 0.35, 1],
  outExpo: [0.16, 1, 0.3, 1],
};

export const duration = {
  fast: 0.15,
  base: 0.3,
  slow: 0.7,
} as const;

export const spring: Record<"snappy" | "soft" | "bouncy", Transition> = {
  snappy: { type: "spring", stiffness: 400, damping: 30 },
  soft: { type: "spring", stiffness: 170, damping: 26 },
  bouncy: { type: "spring", stiffness: 300, damping: 12 },
};

export const stagger = {
  chars: 0.03,
  items: 0.08,
  sections: 0.12,
} as const;

/** Scroll-reveal trigger: run once, a little after the element enters the viewport. */
export const viewport = {
  once: true,
  margin: "0px 0px -15% 0px",
} as const;

export type Direction = "up" | "down" | "left" | "right" | "none";

/** Fade + slide variants. `distance` is in pixels. */
export function revealVariants(direction: Direction = "up", distance = 24): Variants {
  const offset = {
    up: { x: 0, y: distance },
    down: { x: 0, y: -distance },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
    none: { x: 0, y: 0 },
  }[direction];

  return {
    hidden: { opacity: 0, ...offset },
    visible: { opacity: 1, x: 0, y: 0 },
  };
}
