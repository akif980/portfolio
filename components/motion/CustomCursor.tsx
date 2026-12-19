"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { m, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

type Mode = "default" | "link" | "text" | "hidden";

const finePointerQuery = "(pointer: fine)";

function subscribeFinePointer(callback: () => void) {
  const query = window.matchMedia(finePointerQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

const interactive = 'a, button, summary, select, [role="button"], label[for]';
const textual = "input, textarea";

/**
 * Cursor follower for mouse users: a dot that tracks the pointer exactly and a ring that trails
 * it on a spring. The ring grows over links and buttons, shrinks while pressed, and steps aside
 * over text fields (where the normal text cursor returns). Not used on touch devices or under
 * reduced motion, and the normal cursor is only hidden once this has actually started.
 */
export function CustomCursor() {
  const reduceMotion = useReducedMotion();
  const finePointer = useSyncExternalStore(
    subscribeFinePointer,
    () => window.matchMedia(finePointerQuery).matches,
    () => false,
  );
  const enabled = finePointer && !reduceMotion;
  const [mode, setMode] = useState<Mode>("hidden");
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 380, damping: 32, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 380, damping: 32, mass: 0.6 });

  useEffect(() => {
    if (!enabled) return;

    const root = document.documentElement;
    root.classList.add("custom-cursor");

    function handleMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      x.set(event.clientX);
      y.set(event.clientY);
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest(textual)) setMode("text");
      else if (target?.closest(interactive)) setMode("link");
      else setMode("default");
    }
    const handleLeave = () => setMode("hidden");
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown);
    window.addEventListener("pointerup", handleUp);
    document.documentElement.addEventListener("mouseleave", handleLeave);

    return () => {
      root.classList.remove("custom-cursor");
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const visible = mode !== "hidden" && mode !== "text";

  return (
    <>
      <m.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] -ml-[3px] -mt-[3px] size-1.5 rounded-full bg-accent"
        style={{ x, y }}
        animate={{ opacity: visible ? 1 : 0, scale: mode === "link" ? 0 : 1 }}
        transition={{ duration: 0.15 }}
      />
      <m.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] -ml-[18px] -mt-[18px] size-9 rounded-full border border-accent/70"
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.8 : mode === "link" ? 1.7 : 1,
          backgroundColor:
            mode === "link" ? "color-mix(in srgb, var(--accent) 14%, transparent)" : "transparent",
        }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
      />
    </>
  );
}
