"use client";

import { m, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { spring } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface MagneticProps {
  children: React.ReactNode;
  /** How far the content follows the pointer, as a fraction of the offset from center. */
  strength?: number;
  className?: string;
}

/**
 * Wrapper whose content leans toward the pointer while it hovers nearby.
 * Only reacts to a mouse (not touch or pen) and is disabled under reduced motion.
 */
export function Magnetic({ children, strength = 0.3, className }: MagneticProps) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, spring.snappy as { stiffness: number; damping: number });
  const smoothY = useSpring(y, spring.snappy as { stiffness: number; damping: number });

  function handleMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <m.div
      className={cn("inline-block", className)}
      style={{ x: smoothX, y: smoothY }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
    >
      {children}
    </m.div>
  );
}
