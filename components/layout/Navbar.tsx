import Link from "next/link";
import { navLinks, site } from "@/content/site";
import { Container } from "@/components/ui/Container";

/**
 * Site navigation. Renders on the server for now. Scroll state, active section,
 * and the mobile overlay are added in Phase 1 (plan section 3.1).
 */
export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-bg/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="font-display text-lg font-bold text-text">
          {site.name}
          <span aria-hidden="true" className="ml-0.5 text-accent">
            _
          </span>
        </Link>

        <nav aria-label="Main">
          <ul className="flex gap-5 font-mono text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-text-muted hover:text-accent">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
