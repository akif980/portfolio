"use client";

import { useId } from "react";
import { m, useReducedMotion } from "framer-motion";
import { setTheme, useTheme } from "@/lib/theme";
import { spring } from "@/lib/motion";

const rays = Array.from({ length: 8 }, (_, i) => i * 45);

/**
 * Light / dark switch. The new theme is revealed through a circle that grows from the button
 * (View Transitions API). Browsers without it, and reduced-motion users, get an instant swap.
 * The icon morphs between sun and moon: rays retract while a mask slides in to carve the crescent.
 */
export function ThemeToggle() {
  const theme = useTheme();
  const reduceMotion = useReducedMotion();
  const maskId = useId();
  const isDark = theme === "dark";

  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    const next = isDark ? "light" : "dark";

    if (reduceMotion || typeof document.startViewTransition !== "function") {
      setTheme(next);
      return;
    }

    // Keyboard activation reports 0,0: fall back to the button's own centre.
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX || rect.left + rect.width / 2;
    const y = event.clientY || rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    const root = document.documentElement;
    root.classList.add("theme-transition");

    const transition = document.startViewTransition(() => setTheme(next));
    transition.ready
      .then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          {
            duration: 750,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {
        // Transition was skipped (e.g. tab hidden): the theme is already applied.
      });
    transition.finished.finally(() => root.classList.remove("theme-transition"));
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="flex size-11 items-center justify-center rounded-md text-text-muted transition-colors duration-200 hover:text-text"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
    >
      <m.svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        initial={false}
        animate={{ rotate: isDark ? 40 : 90 }}
        transition={spring.soft}
      >
        <mask id={maskId}>
          <rect x="0" y="0" width="24" height="24" fill="#fff" />
          <m.circle
            r="8"
            fill="#000"
            initial={false}
            animate={{ cx: isDark ? 19 : 31, cy: isDark ? 5 : 0 }}
            transition={spring.soft}
          />
        </mask>
        <m.circle
          cx="12"
          cy="12"
          fill="currentColor"
          mask={`url(#${maskId})`}
          initial={false}
          animate={{ r: isDark ? 9 : 5 }}
          transition={spring.soft}
        />
        <m.g
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          initial={false}
          animate={{ opacity: isDark ? 0 : 1, scale: isDark ? 0.4 : 1 }}
          transition={spring.soft}
          style={{ transformOrigin: "12px 12px" }}
        >
          {rays.map((angle) => (
            <line
              key={angle}
              x1="12"
              y1="2.5"
              x2="12"
              y2="4.5"
              transform={`rotate(${angle} 12 12)`}
            />
          ))}
        </m.g>
      </m.svg>
    </button>
  );
}
