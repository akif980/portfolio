"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { AnimatePresence, m, useReducedMotion, type Variants } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { NavLink } from "@/lib/types";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  links: NavLink[];
  /** Id of the section currently in view, used to highlight a link. */
  activeId: string | null;
  /** The hamburger button. Focus returns to it on close and it is part of the focus trap. */
  toggleRef: React.RefObject<HTMLButtonElement | null>;
  sectionId: (href: string) => string;
}

// The circle grows out of the hamburger button position (top right).
const ORIGIN = "calc(100% - 2.4rem) 2rem";

const itemVariants: Variants = {
  closed: { opacity: 0, y: 24 },
  open: { opacity: 1, y: 0, transition: { duration: 0.5, ease: ease.out } },
};

/** Full-screen navigation overlay for small screens. */
export function MobileMenu({ open, onClose, links, activeId, toggleRef, sectionId }: MobileMenuProps) {
  const reduceMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);

  // Focus trap, Esc to close, scroll lock, and focus return.
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const toggle = toggleRef.current;
    if (!panel) return;

    const focusables = () => [
      ...(toggle ? [toggle] : []),
      ...Array.from(panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")),
    ];

    panel.querySelector<HTMLElement>("a[href]")?.focus();

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.documentElement.style.overflow = previousOverflow;
      toggle?.focus({ preventScroll: true });
    };
  }, [open, onClose, toggleRef]);

  const overlayVariants: Variants = reduceMotion
    ? {
        closed: { opacity: 0, transition: { duration: 0.15 } },
        open: { opacity: 1, transition: { duration: 0.15 } },
      }
    : {
        closed: {
          clipPath: `circle(0% at ${ORIGIN})`,
          transition: { duration: 0.5, ease: ease.inOut },
        },
        open: {
          clipPath: `circle(150% at ${ORIGIN})`,
          transition: { duration: 0.7, ease: ease.inOut, delayChildren: 0.25, staggerChildren: 0.06 },
        },
      };

  return (
    <AnimatePresence>
      {open && (
        <m.div
          ref={panelRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          // Tells Lenis not to hijack scrolling while the overlay is open.
          data-lenis-prevent
          className="fixed inset-0 z-40 flex flex-col justify-center bg-bg px-6 pt-16 lg:hidden"
          variants={overlayVariants}
          initial="closed"
          animate="open"
          exit="closed"
        >
          <nav aria-label="Mobile">
            <ul className="flex flex-col gap-2">
              {links.map((link) => {
                const active = activeId === sectionId(link.href);
                return (
                  <m.li key={link.href} variants={itemVariants}>
                    <Link
                      href={link.href}
                      onClick={onClose}
                      aria-current={active ? "location" : undefined}
                      className={cn(
                        "block min-h-11 py-2 font-mono text-3xl transition-colors",
                        active ? "text-accent" : "text-text hover:text-accent",
                      )}
                    >
                      {link.label}
                    </Link>
                  </m.li>
                );
              })}
            </ul>
          </nav>

          <m.div variants={itemVariants} className="mt-10">
            <Button href="/#contact" className="w-full" >
              Let&apos;s talk
            </Button>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
