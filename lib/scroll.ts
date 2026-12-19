import type Lenis from "lenis";

// Holds the active Lenis instance (if smooth scrolling is on) so any code can scroll
// through it. When Lenis is off (touch, reduced motion), native scrolling is used.
let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

/** Height of the sticky navbar. Keeps anchor targets from hiding under it. */
const NAV_OFFSET = 80;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function moveFocusTo(el: HTMLElement) {
  // Make non-interactive targets (sections, <main>) focusable so keyboard and
  // screen reader users land where the page scrolled.
  if (!el.hasAttribute("tabindex") && !el.matches("a, button, input, select, textarea")) {
    el.setAttribute("tabindex", "-1");
  }
  el.focus({ preventScroll: true });
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0);
  else window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

/** Scroll to the element for a "#hash". Returns false if no such element exists. */
export function scrollToHash(hash: string): boolean {
  const el = document.getElementById(decodeURIComponent(hash.replace(/^#/, "")));
  if (!el) return false;

  if (lenis) {
    lenis.scrollTo(el, { offset: -NAV_OFFSET });
  } else {
    // scroll-padding-top on <html> accounts for the navbar here.
    el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  }

  moveFocusTo(el);
  return true;
}
