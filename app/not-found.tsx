import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <main id="main" className="flex flex-1 items-center py-24">
      <Container className="text-center">
        <p className="font-mono text-7xl font-bold text-accent">404</p>
        <p className="mt-4 text-lg text-text-muted">This page doesn&apos;t exist.</p>
        <Link href="/" className="mt-8 inline-block font-mono text-accent hover:underline">
          {"// back home"}
        </Link>
      </Container>
    </main>
  );
}
