import type { Metadata } from "next";
import { site, stats } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { Magnetic } from "@/components/motion/Magnetic";

export const metadata: Metadata = {
  title: "Home",
  description: site.pitch,
};

/*
 * Home page: sections in the order from PORTFOLIO_PLAN.md, section 2.
 * Each section is a placeholder until its phase builds it. Replace the placeholder
 * with the real component from components/sections/ or components/projects/ then.
 */
export default function Home() {
  return (
    <main id="main" className="flex-1">
      <section id="top" aria-labelledby="hero-title" className="flex min-h-[80vh] items-center py-24">
        <Container>
          <Reveal onMount direction="down" distance={12}>
            <p className="font-mono text-sm text-accent">{site.location}</p>
          </Reveal>
          <h1 id="hero-title" className="mt-4 font-display text-6xl font-bold tracking-tight text-text md:text-7xl">
            <SplitText text={site.name} onMount delay={0.15} />
          </h1>
          <Reveal onMount delay={0.7} className="mt-3">
            <p className="font-mono text-lg text-text-muted">{site.role}</p>
          </Reveal>
          <Reveal onMount delay={0.85} className="mt-6">
            <p className="max-w-2xl text-lg text-text-muted">{site.pitch}</p>
          </Reveal>
          <Reveal onMount delay={1} className="mt-8">
            <div className="flex flex-col gap-4 sm:flex-row">
              <Magnetic className="block sm:inline-block">
                <Button href="/#work" className="w-full sm:w-auto">
                  View work
                </Button>
              </Magnetic>
              <Magnetic className="block sm:inline-block">
                <Button href="/#contact" variant="secondary" className="w-full sm:w-auto">
                  Get in touch
                </Button>
              </Magnetic>
            </div>
          </Reveal>
        </Container>
      </section>

      <section id="about" aria-labelledby="about-title" className="py-24">
        <Container>
          <Reveal>
            <SectionHeading id="about-title" index="01" title="About" />
          </Reveal>
          <Reveal delay={0.1} className="mt-10">
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {stats.map((stat) => (
                <li key={stat.label} className="rounded-lg border border-border bg-bg-elevated p-6">
                  <p className="font-display text-4xl font-bold text-text">
                    {stat.value}
                    {stat.suffix}
                  </p>
                  <p className="mt-1 text-sm text-text-muted">{stat.label}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      {(
        [
          ["expertise", "02", "Expertise"],
          ["work", "03", "Work"],
          ["experience", "04", "Experience"],
          ["contact", "05", "Contact"],
        ] as const
      ).map(([id, index, title]) => (
        <section key={id} id={id} aria-labelledby={`${id}-title`} className="py-24">
          <Container>
            <Reveal>
              <SectionHeading id={`${id}-title`} index={index} title={title} />
              <p className="mt-6 text-text-subtle">Coming in a later build phase.</p>
            </Reveal>
          </Container>
        </section>
      ))}
    </main>
  );
}
