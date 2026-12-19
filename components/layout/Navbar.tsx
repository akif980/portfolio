"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { m, useMotionValueEvent, useScroll } from "framer-motion";
import { navLinks, site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Magnetic } from "@/components/motion/Magnetic";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { spring } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Maps a nav href to the id of the section it points at ("/" is the hero, id "top"). */
function sectionId(href: string) {
  return href === "/" ? "top" : (href.split("#")[1] ?? "");
}

const sectionIds = navLinks.map((link) => sectionId(link.href));

/**
 * Sticky navigation (plan section 3.1):
 * hides on scroll down and returns on scroll up, highlights the active section with a
 * sliding underline, draws an underline on hover, and opens a full-screen menu on small screens.
 */
export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>("top");
  const toggleRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 16);
    if (latest > previous && latest > 120) setHidden(true);
    else if (latest < previous) setHidden(false);
  });

  // Highlight the section that crosses the middle of the viewport (home page only).
  useEffect(() => {
    if (!isHome) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    for (const id of sectionIds) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }

    return () => observer.disconnect();
  }, [isHome]);

  // The overlay is for small screens only: close it if the window grows to desktop width.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };
    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  const currentId = isHome ? activeId : null;
  const solid = scrolled || menuOpen;

  return (
    <>
      <m.header
        className={cn(
          "sticky top-0 z-50 border-b transition-colors duration-300",
          solid ? "border-border/60 bg-bg/80 backdrop-blur" : "border-transparent bg-transparent",
        )}
        animate={{ y: hidden && !menuOpen ? "-100%" : "0%" }}
        transition={spring.snappy}
        // Keyboard users tabbing into a hidden bar should see it.
        onFocusCapture={() => setHidden(false)}
      >
        <Container className="flex h-16 items-center justify-between">
          <Link href="/" className="font-display text-lg font-bold text-text">
            {site.name}
            <span aria-hidden="true" className="cursor-blink ml-0.5 text-accent">
              _
            </span>
          </Link>

          <div className="flex items-center gap-6">
            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center gap-6 font-mono text-sm">
                {navLinks.map((link) => {
                  const active = currentId === sectionId(link.href);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        aria-current={active ? "location" : undefined}
                        className={cn(
                          "group relative block py-2 transition-colors duration-200",
                          active ? "text-accent" : "text-text-muted hover:text-text",
                        )}
                      >
                        {link.label}
                        {/* Hover: underline draws in from the left. */}
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0.5 h-px origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100"
                        />
                        {/* Active: one shared underline slides between links. */}
                        {active && (
                          <m.span
                            layoutId="nav-active-underline"
                            aria-hidden="true"
                            className="absolute inset-x-0 bottom-0.5 h-px bg-accent"
                            transition={spring.snappy}
                          />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <Magnetic className="hidden lg:inline-block">
              <Button href="/#contact" className="min-h-10 px-4 text-sm">
                Let&apos;s talk
              </Button>
            </Magnetic>

            <ThemeToggle />

            <button
              ref={toggleRef}
              type="button"
              className="flex size-11 items-center justify-center rounded-md lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="relative block h-3.5 w-6">
                <m.span
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-0.5 w-6 rounded bg-text"
                  animate={menuOpen ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }}
                  transition={spring.snappy}
                />
                <m.span
                  aria-hidden="true"
                  className="absolute left-0 top-1.5 h-0.5 w-6 rounded bg-text"
                  animate={{ opacity: menuOpen ? 0 : 1 }}
                  transition={{ duration: 0.15 }}
                />
                <m.span
                  aria-hidden="true"
                  className="absolute left-0 top-3 h-0.5 w-6 rounded bg-text"
                  animate={menuOpen ? { y: -6, rotate: -45 } : { y: 0, rotate: 0 }}
                  transition={spring.snappy}
                />
              </span>
            </button>
          </div>
        </Container>
      </m.header>

      {/* Rendered outside the header: a transformed parent would break its `fixed` positioning. */}
      <MobileMenu
        open={menuOpen}
        onClose={closeMenu}
        links={navLinks}
        activeId={currentId}
        toggleRef={toggleRef}
        sectionId={sectionId}
      />
    </>
  );
}
