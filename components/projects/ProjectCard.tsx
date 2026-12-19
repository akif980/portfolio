"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  m,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { TagList } from "@/components/ui/TagList";
import { categories } from "@/lib/categories";
import type { Project } from "@/lib/types";

const tiltSpring = { stiffness: 170, damping: 26 };

/**
 * Project card. On a mouse it tilts toward the pointer in 3D (about ±7°) while a soft
 * spotlight follows the cursor across the surface; on hover the icon tilts and the arrow
 * slides out. Touch and reduced-motion users get a flat card with only colour changes.
 */
export function ProjectCard({ project }: { project: Project }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);
  const { label, icon: Icon } = categories[project.category];

  // Pointer position inside the card, 0..1.
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const glow = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 });
  const rotateY = useSpring(useTransform(px, [0, 1], [-7, 7]), tiltSpring);
  const rotateX = useSpring(useTransform(py, [0, 1], [7, -7]), tiltSpring);
  // The photo drifts slightly against the tilt, so it reads as sitting behind the card surface.
  const imageX = useSpring(useTransform(px, [0, 1], [10, -10]), tiltSpring);
  const imageY = useSpring(useTransform(py, [0, 1], [8, -8]), tiltSpring);
  const spotX = useTransform(px, (value) => value * 100);
  const spotY = useTransform(py, (value) => value * 100);
  const spotlight = useMotionTemplate`radial-gradient(340px circle at ${spotX}% ${spotY}%, var(--spotlight), transparent 70%)`;

  function handleMove(event: React.PointerEvent<HTMLAnchorElement>) {
    if (reduceMotion || event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width);
    py.set((event.clientY - rect.top) / rect.height);
    glow.set(1);
  }

  function handleLeave() {
    px.set(0.5);
    py.set(0.5);
    glow.set(0);
  }

  return (
    <Link
      ref={ref}
      href={`/projects/${project.slug}`}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="group block rounded-lg [perspective:900px]"
    >
      <m.article
        style={reduceMotion ? undefined : { rotateX, rotateY }}
        className="relative h-full overflow-hidden rounded-lg border border-border bg-bg-elevated transition-colors duration-300 group-hover:border-accent/60"
      >
        {!reduceMotion && (
          <m.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10"
            style={{ background: spotlight, opacity: glow }}
          />
        )}

        <div className="relative flex aspect-[16/9] items-center justify-center overflow-hidden bg-gradient-to-br from-accent/15 via-bg-muted to-accent-2/15">
          {project.cover ? (
            <>
              <m.div
                className="absolute -inset-3 transition-transform duration-700 ease-out group-hover:scale-110"
                style={reduceMotion ? undefined : { x: imageX, y: imageY }}
              >
                <Image
                  src={project.cover.src}
                  alt={project.cover.alt}
                  width={project.cover.width}
                  height={project.cover.height}
                  sizes="(min-width: 1024px) 380px, (min-width: 768px) 45vw, 92vw"
                  className="size-full object-cover"
                />
              </m.div>
              {/* Keeps the badges readable and blends the photo into the theme. */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent"
              />
              {/* Shine sweep on hover. */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-all duration-700 ease-out group-hover:left-[130%] group-hover:opacity-100"
              />
              <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-sm border border-border/60 bg-bg/70 px-2 py-0.5 font-mono text-xs text-text backdrop-blur">
                <Icon aria-hidden="true" className="size-3.5 text-accent" />
                {label}
              </span>
            </>
          ) : (
            <>
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-60 [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]"
              />
              <Icon
                aria-hidden="true"
                strokeWidth={1.25}
                className="relative size-14 text-accent transition-transform duration-500 ease-out group-hover:-rotate-6 group-hover:scale-110"
              />
            </>
          )}
          {project.featured && (
            <span className="absolute left-3 top-3 rounded-sm border border-accent/40 bg-bg/70 px-2 py-0.5 font-mono text-xs text-accent backdrop-blur">
              featured
            </span>
          )}
        </div>

        <div className="p-6">
          <p className="font-mono text-xs text-text-subtle">
            {project.cover ? project.year : `${label} · ${project.year}`}
          </p>
          <div className="mt-2 flex items-start justify-between gap-3">
            <h3 className="font-display text-xl font-bold text-text">{project.title}</h3>
            <ArrowUpRight
              aria-hidden="true"
              className="mt-1 size-5 shrink-0 text-text-subtle transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
            />
          </div>
          <p className="mt-2 line-clamp-3 text-sm text-text-muted">{project.summary}</p>
          <TagList tags={project.stack} max={4} className="mt-4" />
        </div>
      </m.article>
    </Link>
  );
}
