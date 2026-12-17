import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";
import { Container } from "@/components/ui/Container";
import { TagList } from "@/components/ui/TagList";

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
  };
}

/**
 * Case-study page. The full layout (header, results, screenshots, TOC) is built in
 * Phase 5 (plan section 8). This version renders the core data from the project entry.
 */
export default async function ProjectPage({ params }: { params: Params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <main id="main" className="flex-1 py-24">
      <Container className="max-w-3xl">
        <Link href="/#work" className="font-mono text-sm text-accent hover:underline">
          {"// back to work"}
        </Link>
        <p className="mt-6 font-mono text-sm text-text-subtle">
          {project.category} · {project.year}
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-text md:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 text-lg text-text-muted">{project.summary}</p>
        <TagList tags={project.stack} className="mt-6" />
      </Container>
    </main>
  );
}
