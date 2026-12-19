import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { CaseStudyHero } from "@/components/case-study/CaseStudyHero";
import { ProjectPager } from "@/components/case-study/ProjectPager";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: `${project.title} — Case study`,
    description: project.summary,
    openGraph: project.cover ? { images: [project.cover.src] } : undefined,
  };
}

/** Case-study page: hero, the problem, results and screenshots when they exist, then more projects. */
export default async function ProjectPage({ params }: { params: Params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const all = getAllProjects();
  const index = all.findIndex((p) => p.slug === project.slug);
  const previous = all[(index - 1 + all.length) % all.length];
  const next = all[(index + 1) % all.length];

  return (
    <main id="main" className="flex-1 pb-24 pt-28">
      <Container>
        <Reveal onMount>
          <Link
            href="/#projects"
            className="group inline-flex items-center gap-2 font-mono text-sm text-accent"
          >
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
            {"back to projects"}
          </Link>
        </Reveal>

        <div className="mt-6">
          <CaseStudyHero project={project} />
        </div>

        <div className="mt-20 grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-16">
          <div className="space-y-16 lg:col-span-2">
            <Reveal>
              <h2 className="font-display text-2xl font-bold text-text">
                <span className="font-mono text-base text-accent">01 /</span> The problem
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-text-muted">{project.problem}</p>
            </Reveal>

            {project.results.length > 0 && (
              <Reveal>
                <h2 className="font-display text-2xl font-bold text-text">
                  <span className="font-mono text-base text-accent">02 /</span> Results
                </h2>
                <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {project.results.map((result) => (
                    <li
                      key={result.label}
                      className="rounded-xl border border-border bg-bg-elevated p-5"
                    >
                      <p className="font-display text-3xl font-bold text-text">{result.value}</p>
                      <p className="mt-1 text-sm text-text-muted">{result.label}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}

            {project.screenshots && project.screenshots.length > 0 && (
              <div className="space-y-6">
                {project.screenshots.map((shot) => (
                  <Reveal key={shot.src}>
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      sizes="(min-width: 1024px) 760px, 92vw"
                      className="w-full rounded-xl border border-border"
                    />
                  </Reveal>
                ))}
              </div>
            )}
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <Reveal delay={0.1}>
              <div className="rounded-xl border border-border bg-bg-elevated p-6">
                <h2 className="font-mono text-sm text-text-subtle">{"// built with"}</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-border bg-bg-muted px-2.5 py-1 font-mono text-sm text-text transition-colors duration-200 hover:border-accent/60"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </aside>
        </div>

        <Reveal className="mt-24">
          <ProjectPager previous={previous} next={next} />
        </Reveal>
      </Container>
    </main>
  );
}
