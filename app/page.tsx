import type { Metadata } from "next";
import { site } from "@/content/site";
import { Contact } from "@/components/sections/Contact";
import { About } from "@/components/sections/About";
import { aboutFacts, aboutMetrics } from "@/content/about";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Hero } from "@/components/hero/Hero";
import { ExpertiseGrid } from "@/components/sections/ExpertiseGrid";
import { expertise, otherTools } from "@/content/expertise";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { experience } from "@/content/experience";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { getAllProjects } from "@/lib/projects";

export const metadata: Metadata = {
  description: site.pitch,
};

/*
 * Home page: sections in the order from PORTFOLIO_PLAN.md, section 2.
 * Sections after About are placeholders until their phase builds them. Replace the
 * placeholder with the real component from components/sections/ or components/projects/ then.
 */
export default function Home() {
  return (
    <main id="main" className="flex-1">
      <Hero />

      <section id="about" aria-labelledby="about-title" className="py-24">
        <Container>
          <Reveal>
            <SectionHeading id="about-title" index="01" title="About" />
          </Reveal>
          <div className="mt-10">
            <About facts={aboutFacts} metrics={aboutMetrics} />
          </div>
        </Container>
      </section>

      <section id="experience" aria-labelledby="experience-title" className="py-24">
        <Container>
          <Reveal>
            <SectionHeading id="experience-title" index="02" title="Experience" />
            <p className="mt-4 max-w-2xl text-text-muted">
              Where I&apos;ve worked, from testing mobile apps to building full-stack software.
            </p>
          </Reveal>
          <div className="mt-10 max-w-3xl">
            <ExperienceTimeline items={experience} />
          </div>
        </Container>
      </section>

      <section id="projects" aria-labelledby="projects-title" className="py-24">
        <Container>
          <Reveal>
            <SectionHeading id="projects-title" index="03" title="Projects" />
            <p className="mt-4 max-w-2xl text-text-muted">
              Things I&apos;ve built and tested, from QA work to web apps.
            </p>
          </Reveal>
          <div className="mt-10">
            <ProjectGrid projects={getAllProjects()} />
          </div>
        </Container>
      </section>

      <section id="expertise" aria-labelledby="expertise-title" className="py-24">
        <Container>
          <Reveal>
            <SectionHeading id="expertise-title" index="04" title="Expertise" />
            <p className="mt-4 max-w-2xl text-text-muted">
              Full-stack engineering with a QA mindset: I build the product and I know how to
              break it.
            </p>
          </Reveal>
          <div className="mt-10">
            <ExpertiseGrid items={expertise} tools={otherTools} />
          </div>
        </Container>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="py-24">
        <Container>
          <Reveal>
            <SectionHeading id="contact-title" index="05" title="Contact" />
          </Reveal>
          <div className="mt-10">
            <Contact />
          </div>
        </Container>
      </section>
    </main>
  );
}
