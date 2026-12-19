"use client";

import { useEffect, useRef } from "react";
import {
  m,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: React.ReactNode;
  /** Base speed in pixels per second. */
  speed?: number;
  /** Speed up with scroll velocity, and reverse when scrolling up. */
  velocityLinked?: boolean;
  className?: string;
}

function wrap(min: number, max: number, value: number) {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
}

/**
 * Infinite horizontal marquee. Pauses on mouse hover and keyboard focus, and when off-screen.
 * With velocityLinked it speeds up as you scroll and flips direction when you scroll up.
 * Under reduced motion it renders the children as a static, wrapping row.
 */
export function Marquee({ children, speed = 40, velocityLinked = true, className }: MarqueeProps) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const copyWidth = useRef(0);
  const state = useRef({ paused: false, visible: true, direction: 1 });

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], { clamp: false });

  useEffect(() => {
    const root = rootRef.current;
    const copy = copyRef.current;
    if (!root || !copy) return;

    const measure = () => {
      copyWidth.current = copy.offsetWidth;
    };
    measure();

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(copy);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      state.current.visible = entry.isIntersecting;
    });
    intersectionObserver.observe(root);

    return () => {
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, [reduceMotion]);

  useAnimationFrame((_, delta) => {
    const current = state.current;
    if (reduceMotion || !copyWidth.current || current.paused || !current.visible) return;

    const factor = velocityLinked ? velocityFactor.get() : 0;
    if (factor < 0) current.direction = -1;
    else if (factor > 0) current.direction = 1;

    const distance = current.direction * speed * (delta / 1000) * (1 + Math.abs(factor));
    x.set(wrap(-copyWidth.current, 0, x.get() - distance));
  });

  if (reduceMotion) {
    return <div className={cn("flex flex-wrap justify-center", className)}>{children}</div>;
  }

  return (
    <div
      ref={rootRef}
      className={cn("marquee-mask overflow-hidden", className)}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") state.current.paused = true;
      }}
      onPointerLeave={() => {
        state.current.paused = false;
      }}
      onFocusCapture={() => {
        state.current.paused = true;
      }}
      onBlurCapture={() => {
        state.current.paused = false;
      }}
    >
      <m.div className="flex w-max" style={{ x }}>
        <div ref={copyRef} className="flex shrink-0">
          {children}
        </div>
        {/* Extra copies make the loop seamless on wide screens. Hidden from assistive tech. */}
        <div aria-hidden="true" className="flex shrink-0">
          {children}
        </div>
        <div aria-hidden="true" className="flex shrink-0">
          {children}
        </div>
      </m.div>
    </div>
  );
}
