"use client";

import { m } from "framer-motion";
import { CountUp } from "@/components/motion/CountUp";
import { ease, viewport } from "@/lib/motion";
import type { Stat } from "@/lib/types";

/** Key phrase: an accent highlighter stroke sweeps in behind it as it scrolls into view. */
function Mark({ children }: { children: React.ReactNode }) {
  return (
    <m.span
      className="rounded-sm bg-gradient-to-r from-accent/30 to-accent-2/30 bg-bottom bg-no-repeat px-0.5 text-text"
      initial={{ backgroundSize: "0% 40%" }}
      whileInView={{ backgroundSize: "100% 40%" }}
      viewport={viewport}
      transition={{ duration: 0.9, ease: ease.out, delay: 0.4 }}
    >
      {children}
    </m.span>
  );
}

function Paragraph({ children, index }: { children: React.ReactNode; index: number }) {
  return (
    <m.p
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 0.7, ease: ease.out, delay: index * 0.12 }}
    >
      {children}
    </m.p>
  );
}

interface AboutProps {
  facts: { key: string; value: string }[];
  stats: Stat[];
}

/**
 * About section: a short bio with highlighted key phrases, a "whoami" terminal card that
 * writes itself line by line, and count-up stats. Reduced motion shows everything at rest.
 */
export function About({ facts, stats }: AboutProps) {
  return (
    <div>
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-5 lg:gap-14">
        {/* Bio */}
        <div className="space-y-5 text-lg leading-relaxed text-text-muted lg:col-span-3">
          <Paragraph index={0}>
            I&apos;m Fahim, a <Mark>Software Engineer</Mark> based in Dhaka, Bangladesh,
            passionate about building reliable, scalable, and user-focused web applications. I
            specialize in <Mark>full-stack development</Mark>, working with{" "}
            <Mark>React, FastAPI, and PostgreSQL</Mark> to create modern web solutions. Currently,
            I&apos;m working as a Junior Software Engineer at ADN DigiNet Limited.
          </Paragraph>
          <Paragraph index={1}>
            Previously, I worked as a QA Engineer at Braincraft Limited, where I{" "}
            <Mark>tested and documented 400+ Android and iOS applications</Mark>. This experience
            strengthened my attention to detail and commitment to software quality.
          </Paragraph>
          <Paragraph index={2}>
            I&apos;m always eager to explore new technologies, solve challenging problems, and
            expand my expertise in <Mark>Artificial Intelligence</Mark>,{" "}
            <Mark>Cybersecurity</Mark>, and modern web development.
          </Paragraph>
        </div>

        {/* whoami card */}
        <m.div
          className="lg:col-span-2"
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewport}
          transition={{ duration: 0.8, ease: ease.out, delay: 0.15 }}
        >
          <div className="overflow-hidden rounded-xl border border-border bg-bg-elevated shadow-lg transition-colors duration-300 hover:border-accent/50">
            <div className="flex items-center gap-2 border-b border-border bg-bg-muted px-4 py-3">
              <span aria-hidden="true" className="size-3 rounded-full bg-danger/80" />
              <span aria-hidden="true" className="size-3 rounded-full bg-[#fbbf24]/80" />
              <span aria-hidden="true" className="size-3 rounded-full bg-success/80" />
              <span className="ml-2 font-mono text-xs text-text-muted">whoami.sh</span>
            </div>
            <div className="p-5 font-mono text-sm">
              <p className="text-text-subtle">
                <span className="text-accent">$</span> whoami
              </p>
              <dl className="mt-3 space-y-2">
                {facts.map((fact, i) => (
                  <m.div
                    key={fact.key}
                    className="grid grid-cols-[6.5rem_1fr] gap-3"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={viewport}
                    transition={{ duration: 0.4, ease: ease.out, delay: 0.5 + i * 0.12 }}
                  >
                    <dt className="text-accent-2">{fact.key}</dt>
                    <dd className="text-text">{fact.value}</dd>
                  </m.div>
                ))}
              </dl>
              <p className="mt-4 text-text-subtle">
                <span className="text-accent">$</span>{" "}
                <span aria-hidden="true" className="cursor-blink text-accent">
                  ▍
                </span>
              </p>
            </div>
          </div>
        </m.div>
      </div>

      {/* Stats */}
      <ul className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {stats.map((stat, i) => (
          <m.li
            key={stat.label}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.6, ease: ease.out, delay: i * 0.1 }}
            whileHover={{ y: -4 }}
            className="group relative overflow-hidden rounded-lg border border-border bg-bg-elevated p-6 transition-colors duration-300 hover:border-accent/50"
          >
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-10 size-32 rounded-full bg-gradient-to-br from-accent/25 to-accent-2/25 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
            />
            <p className="relative font-display text-5xl font-bold text-text">
              <CountUp value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="relative mt-2 text-sm text-text-muted">{stat.label}</p>
          </m.li>
        ))}
      </ul>
    </div>
  );
}
