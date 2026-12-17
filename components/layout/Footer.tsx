import Link from "next/link";
import { navLinks, site, socials } from "@/content/site";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-border py-10 text-sm text-text-subtle">
      <Container className="flex flex-col items-center justify-between gap-6 md:flex-row">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>

        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-4 font-mono">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-accent">
              {link.label}
            </Link>
          ))}
          {socials.map((social) => (
            <a
              key={social.href}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent"
            >
              {social.label}
            </a>
          ))}
        </nav>
      </Container>
    </footer>
  );
}
