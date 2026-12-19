"use client";

import { useRef } from "react";
import Image from "next/image";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { categories } from "@/lib/categories";
import { ease } from "@/lib/motion";
import type { Project } from "@/lib/types";

/**
 * Top of a case study: category line, title that rises word by word, summary, a row of facts,
 * and the cover image, which wipes in from the bottom and drifts (parallax) as you scroll.
 * Reduced motion keeps the layout and skips the drift.
 */
export function CaseStudyHero({ project }: { project: Project }) {
  const reduceMotion = useReducedMotion();
  const imageRef = useRef<HTMLDivElement>(null);
  const { label, icon: Icon } = categories[project.category];

  const { scrollYProgress } = useScroll({ target: imageRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  const facts = [
    { label: "Role", value: project.role },
    { label: "Year", value: String(project.year) },
    { label: "Category", value: label },
    ...(project.client ? [{ label: "Client", value: project.client }] : []),
  ];

  return (
    <header>
      <Reveal onMount delay={0.1}>
        <p className="font-mono text-sm text-accent">
          {label} · {project.year}
        </p>
      </Reveal>

      <h1 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight text-text md:text-6xl">
        <SplitText text={project.title} by="word" onMount delay={0.15} />
      </h1>

      <Reveal onMount delay={0.45}>
        <p className="mt-5 max-w-2xl text-lg text-text-muted md:text-xl">{project.summary}</p>
      </Reveal>

      <Reveal onMount delay={0.6} className="mt-8">
        <dl className="flex flex-wrap gap-x-10 gap-y-4 border-y border-border py-5">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="font-mono text-xs text-text-subtle">{fact.label}</dt>
              <dd className="mt-0.5 text-text">{fact.value}</dd>
            </div>
          ))}
        </dl>
        {(project.repoUrl || project.liveUrl) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.liveUrl && <Button href={project.liveUrl}>Live site</Button>}
            {project.repoUrl && (
              <Button href={project.repoUrl} variant="secondary">
                View on GitHub
              </Button>
            )}
          </div>
        )}
      </Reveal>

      <m.div
        ref={imageRef}
        className="relative mt-12 aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-accent/15 via-bg-muted to-accent-2/15"
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{ duration: 1.1, ease: ease.outExpo, delay: 0.5 }}
      >
        {project.cover ? (
          <m.div
            className="absolute -inset-[10%]"
            style={reduceMotion ? undefined : { y }}
            initial={{ scale: 1.25 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.6, ease: ease.outExpo, delay: 0.5 }}
          >
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              width={project.cover.width}
              height={project.cover.height}
              priority
              sizes="(min-width: 1200px) 1168px, 92vw"
              className="size-full object-cover"
            />
          </m.div>
        ) : (
          <div className="flex size-full items-center justify-center">
            <Icon aria-hidden="true" strokeWidth={1} className="size-24 text-accent" />
          </div>
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-bg/40 via-transparent to-transparent"
        />
      </m.div>
    </header>
  );
}
