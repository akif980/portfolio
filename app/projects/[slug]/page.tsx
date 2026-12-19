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

  // Section numbers follow whichever sections this project actually has.
  let section = 0;
  const num = () => String(++section).padStart(2, "0");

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
                <span className="font-mono text-base text-accent">{num()} /</span> Overview
              </h2>
              <p className="mt-4 text-lg font-medium leading-relaxed text-text">{project.problem}</p>
              {project.overview?.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-lg leading-relaxed text-text-muted">
                  {paragraph}
                </p>
              ))}
            </Reveal>

            {project.features && project.features.length > 0 && (
              <Reveal>
                <h2 className="font-display text-2xl font-bold text-text">
                  <span className="font-mono text-base text-accent">{num()} /</span> Key features
                </h2>
                <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature.title}
                      className="rounded-xl border border-border bg-bg-elevated p-5 transition-colors duration-300 hover:border-accent/50"
                    >
                      <h3 className="font-display text-lg font-semibold text-text">{feature.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-text-muted">{feature.text}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}

            {project.challenges && project.challenges.length > 0 && (
              <Reveal>
                <h2 className="font-display text-2xl font-bold text-text">
                  <span className="font-mono text-base text-accent">{num()} /</span> Challenges and how I solved them
                </h2>
                <ol className="mt-6 space-y-5 border-l border-border pl-6">
                  {project.challenges.map((challenge) => (
                    <li key={challenge.title} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[29px] top-2 size-2 rounded-full bg-accent"
                      />
                      <h3 className="font-display text-lg font-semibold text-text">{challenge.title}</h3>
                      <p className="mt-1 leading-relaxed text-text-muted">{challenge.text}</p>
                    </li>
                  ))}
                </ol>
              </Reveal>
            )}

            {project.takeaways && project.takeaways.length > 0 && (
              <Reveal>
                <h2 className="font-display text-2xl font-bold text-text">
                  <span className="font-mono text-base text-accent">{num()} /</span> What I learned
                </h2>
                <ul className="mt-4 space-y-3">
                  {project.takeaways.map((takeaway) => (
                    <li key={takeaway} className="flex gap-3 leading-relaxed text-text-muted">
                      <span aria-hidden="true" className="mt-0.5 font-mono text-accent">
                        {">"}
                      </span>
                      {takeaway}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}

            {project.results.length > 0 && (
              <Reveal>
                <h2 className="font-display text-2xl font-bold text-text">
                  <span className="font-mono text-base text-accent">{num()} /</span> Results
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

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <Reveal delay={0.1}>
              <dl className="rounded-xl border border-border bg-bg-elevated p-6 font-mono text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-text-subtle">role</dt>
                  <dd className="text-text">{project.role}</dd>
                </div>
                <div className="mt-3 flex justify-between gap-4">
                  <dt className="text-text-subtle">year</dt>
                  <dd className="text-text">{project.year}</dd>
                </div>
              </dl>
            </Reveal>
            <Reveal delay={0.15}>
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
