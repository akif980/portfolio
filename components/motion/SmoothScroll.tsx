"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";
import { scrollToHash, scrollToTop, setLenis } from "@/lib/scroll";

/**
 * Smooth scrolling + same-page link handling. Renders nothing.
 *
 * - Lenis is only used with a fine pointer (mouse), no reduced-motion preference, and no
 *   data-saver. Touch devices keep native scrolling.
 * - Clicks on links to the current page ("/#projects", "#main", "/") are intercepted and
 *   scrolled to smoothly (through Lenis if active). This covers every link on the site
 *   without per-link code. Everything else navigates normally.
 */
export function SmoothScroll() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
      ?.saveData;

    let lenis: Lenis | null = null;
    if (!reduceMotion && finePointer && !saveData) {
      lenis = new Lenis({ autoRaf: true, lerp: 0.1 });
      setLenis(lenis);
    }

    function handleClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as Element | null)?.closest("a");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname !== window.location.pathname || url.search !== window.location.search) return;

      if (url.hash) {
        if (!scrollToHash(url.hash)) return;
        event.preventDefault();
        window.history.pushState(null, "", url.hash);
      } else {
        event.preventDefault();
        scrollToTop();
        window.history.pushState(null, "", url.pathname + url.search);
      }
    }

    // Capture phase so we run before Next's <Link> click handler (which skips navigation
    // when the event is already default-prevented).
    document.addEventListener("click", handleClick, true);

    return () => {
      document.removeEventListener("click", handleClick, true);
      lenis?.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
