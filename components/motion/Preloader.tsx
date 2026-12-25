"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { m } from "framer-motion";
import { site } from "@/content/site";
import { markIntroDone } from "@/lib/intro";
import { ease } from "@/lib/motion";

const DURATION_MS = 2400;
const STORAGE_KEY = "portfolio-intro-seen";

const STATUS = [
  { until: 30, text: "initialising" },
  { until: 65, text: "loading projects" },
  { until: 99, text: "polishing pixels" },
  { until: 101, text: "ready" },
];

/** Slow start, fast middle, soft landing, so the counter feels alive instead of linear. */
function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Intro sequence (about 2.4s): aurora glows and a dot grid fade in, the name rises into view
 * as an outline and fills with colour in step with a 0 to 100 counter (a glowing edge leads
 * the fill), then the content fades and the screen splits open top and bottom to reveal the
 * hero. Plays once per browser session, only when the visit starts on the home page, and is
 * skipped under reduced motion. Skippable with the button, Esc, Enter, or Space.
 *
 * An inline script in app/layout.tsx sets `data-intro-skip` on <html> before first paint
 * for repeat visits and reduced motion, and CSS hides #preloader, so there is no flash.
 */
export function Preloader() {
  const pathname = usePathname();
  // Decided once, on first render, so client-side navigation to "/" later does not replay it.
  const [enabled] = useState(pathname === "/");
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const finished = useRef(false);

  const finish = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Storage can be blocked; the intro then simply plays again next visit.
    }
    setCount(100);
    setLeaving(true);
    markIntroDone();
  }, []);

  useEffect(() => {
    let skip = !enabled;
    try {
      if (sessionStorage.getItem(STORAGE_KEY)) skip = true;
    } catch {
      // ignore
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) skip = true;

    if (skip) {
      markIntroDone();
      // Deferred so we never setState synchronously inside the effect body.
      const timeout = window.setTimeout(() => setGone(true), 0);
      return () => window.clearTimeout(timeout);
    }

    finished.current = false;
    const start = performance.now();
    let raf = 0;

    function tick(now: number) {
      if (finished.current) return;
      const progress = Math.min((now - start) / DURATION_MS, 1);
      setCount(Math.round(easeInOutCubic(progress) * 100));
      if (progress < 1) raf = requestAnimationFrame(tick);
      else finish();
    }
    raf = requestAnimationFrame(tick);

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" || event.key === "Enter" || event.key === " ") finish();
    }
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [enabled, finish]);

  if (!enabled || gone) return null;

  const status = STATUS.find((s) => count < s.until)?.text ?? "ready";
  const filled = { clipPath: `inset(0 ${100 - count}% 0 0)` };
  const halfTransition = { duration: 0.9, ease: ease.inOut, delay: 0.35 };

  return (
    <>
      {/* Without JavaScript the intro could never finish, so never show it. */}
      <noscript>
        <style>{"#preloader{display:none}"}</style>
      </noscript>
      <div
        id="preloader"
        role="status"
        aria-label="Loading"
        className="fixed inset-0 z-[80] overflow-hidden"
      >
        {/* Two halves that split apart on exit. */}
        <m.div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1/2 bg-bg"
          initial={false}
          animate={{ y: leaving ? "-100%" : "0%" }}
          transition={halfTransition}
        />
        <m.div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1/2 bg-bg"
          initial={false}
          animate={{ y: leaving ? "100%" : "0%" }}
          transition={halfTransition}
          onAnimationComplete={() => {
            if (leaving) setGone(true);
          }}
        />

        {/* Seam of light that flashes as the screen opens. */}
        <m.div
          aria-hidden="true"
          className="absolute inset-x-0 top-1/2 h-px origin-center bg-gradient-to-r from-transparent via-accent to-transparent shadow-[0_0_24px_4px_var(--color-accent)]"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={leaving ? { scaleX: [0, 1, 1], opacity: [0, 1, 0] } : {}}
          transition={{ duration: 0.9, ease: ease.out, delay: 0.3 }}
        />

        {/* Everything visible while loading; fades out just before the split. */}
        <m.div
          className="absolute inset-0"
          initial={false}
          animate={leaving ? { opacity: 0, scale: 1.06 } : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: ease.out }}
        >
          {/* Aurora glows */}
          <m.div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 size-[42rem] -translate-x-[85%] -translate-y-[60%] rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--color-accent) 28%, transparent), transparent 65%)" }}
            animate={{ x: [0, 40, -20, 0], y: [0, -30, 20, 0], scale: [1, 1.15, 0.95, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <m.div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 size-[36rem] -translate-x-[10%] -translate-y-[35%] rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--color-accent-2) 28%, transparent), transparent 65%)" }}
            animate={{ x: [0, -40, 25, 0], y: [0, 25, -30, 0], scale: [1, 0.9, 1.15, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Dot grid that fades towards the edges */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(circle, var(--color-text-subtle) 1px, transparent 1.5px)",
              backgroundSize: "28px 28px",
              maskImage: "radial-gradient(ellipse at center, black 10%, transparent 70%)",
              WebkitMaskImage: "radial-gradient(ellipse at center, black 10%, transparent 70%)",
            }}
          />

          {/* Corner details */}
          <m.p
            className="absolute left-6 top-6 font-mono text-sm text-text md:left-10 md:top-8"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: ease.out, delay: 0.2 }}
          >
            <span className="text-accent">&lt;</span>
            {site.name.split(" ").map((w) => w[0]).join("")}
            <span className="text-accent"> /&gt;</span>
          </m.p>
          <m.p
            className="absolute right-6 top-6 font-mono text-sm text-text-muted md:right-10 md:top-8"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: ease.out, delay: 0.3 }}
          >
            Portfolio
          </m.p>
          <m.p
            className="absolute bottom-6 left-6 font-mono text-sm text-text-muted md:bottom-8 md:left-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <span className="text-accent">&gt;</span> {status}
            <span aria-hidden="true" className="cursor-blink text-accent">
              _
            </span>
          </m.p>
          <p
            aria-hidden="true"
            className="absolute bottom-4 right-6 font-display text-6xl font-bold tabular-nums text-text md:bottom-5 md:right-10 md:text-8xl"
          >
            {String(count).padStart(3, "0")}
          </p>

          {/* Centre: name that rises in, then fills with colour as the counter climbs */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
            <div className="overflow-hidden py-2">
              <m.div
                className="relative"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1, ease: ease.out, delay: 0.15 }}
              >
                <m.h1
                  className="whitespace-nowrap text-center font-display text-[13vw] font-bold leading-none text-text-subtle md:text-8xl lg:text-9xl"
                  style={{ WebkitTextFillColor: "transparent", WebkitTextStroke: "1px currentColor" }}
                  initial={{ letterSpacing: "0.25em" }}
                  animate={{ letterSpacing: "0em" }}
                  transition={{ duration: 1.6, ease: ease.out, delay: 0.15 }}
                >
                  {site.name}
                </m.h1>
                <m.p
                  aria-hidden="true"
                  className="absolute inset-0 whitespace-nowrap text-center font-display text-[13vw] font-bold leading-none md:text-8xl lg:text-9xl"
                  style={{
                    ...filled,
                    backgroundImage: "linear-gradient(90deg, var(--color-accent), var(--color-accent-2))",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                  initial={{ letterSpacing: "0.25em" }}
                  animate={{ letterSpacing: "0em" }}
                  transition={{ duration: 1.6, ease: ease.out, delay: 0.15 }}
                >
                  {site.name}
                </m.p>
                {/* Glowing leading edge of the fill */}
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 w-px bg-accent shadow-[0_0_18px_3px_var(--color-accent)]"
                  style={{ left: `${count}%`, opacity: count > 0 && count < 100 ? 1 : 0 }}
                />
              </m.div>
            </div>

            <m.p
              className="mt-6 font-mono text-sm tracking-wide text-text-muted md:text-base"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: ease.out, delay: 0.9 }}
            >
              {site.roles.slice(0, 2).join("  ·  ")}
            </m.p>

            <m.button
              type="button"
              onClick={finish}
              className="mt-10 min-h-11 rounded-md px-4 font-mono text-sm text-text-muted transition-colors hover:text-accent"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              Skip intro
            </m.button>
          </div>

          {/* Thin progress line along the bottom edge */}
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 bg-border/60">
            <div
              className="h-full origin-left bg-gradient-to-r from-accent to-accent-2"
              style={{ transform: `scaleX(${count / 100})` }}
            />
          </div>
        </m.div>
      </div>
    </>
  );
}
