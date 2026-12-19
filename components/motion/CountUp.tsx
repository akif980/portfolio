"use client";

import { useEffect, useRef } from "react";
import { animate, m, useInView, useMotionValue, useReducedMotion, useTransform } from "framer-motion";

interface CountUpProps {
  value: number;
  suffix?: string;
  className?: string;
}

/** Counts from 0 to `value` once, when scrolled into view. Reduced motion shows the final number. */
export function CountUp({ value, suffix = "", className }: CountUpProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest).toString());

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      count.set(value);
      return;
    }
    const controls = animate(count, value, { duration: 1.6, ease: [0.16, 1, 0.3, 1] });
    return () => controls.stop();
  }, [inView, reduceMotion, value, count]);

  return (
    <span ref={ref} className={className}>
      {/* The final value is in the label for screen readers; the animated digits are decorative. */}
      <span className="sr-only">
        {value}
        {suffix}
      </span>
      <span aria-hidden="true">
        <m.span>{rounded}</m.span>
        {suffix}
      </span>
    </span>
  );
}
