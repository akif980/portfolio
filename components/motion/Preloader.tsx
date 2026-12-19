"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { m } from "framer-motion";
import { site } from "@/content/site";
import { markIntroDone } from "@/lib/intro";
import { ease } from "@/lib/motion";

const DURATION_MS = 1100;
const STORAGE_KEY = "portfolio-intro-seen";

/**
 * Intro curtain: a 0 → 100 counter, then the curtain lifts to reveal the hero.
 * Plays once per browser session, only when the visit starts on the home page, and is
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
      setCount(Math.round(progress * 100));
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

  return (
    <>
      {/* Without JavaScript the intro could never finish, so never show it. */}
      <noscript>
        <style>{"#preloader{display:none}"}</style>
      </noscript>
      <m.div
        id="preloader"
        role="status"
        aria-label="Loading"
        className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-bg"
        initial={false}
        animate={{ y: leaving ? "-100%" : "0%" }}
        transition={{ duration: 0.8, ease: ease.inOut }}
        onAnimationComplete={() => {
          if (leaving) setGone(true);
        }}
      >
        <p className="font-mono text-sm text-text-subtle">{site.name}</p>
        <p
          aria-hidden="true"
          className="mt-4 font-display text-8xl font-bold tabular-nums text-text md:text-9xl"
        >
          {String(count).padStart(3, "0")}
        </p>
        <div aria-hidden="true" className="mt-6 h-px w-48 overflow-hidden bg-border">
          <div
            className="h-full origin-left bg-accent"
            style={{ transform: `scaleX(${count / 100})` }}
          />
        </div>
        <button
          type="button"
          onClick={finish}
          className="mt-10 min-h-11 rounded-md px-4 font-mono text-sm text-text-muted hover:text-accent"
        >
          Skip intro
        </button>
      </m.div>
    </>
  );
}
