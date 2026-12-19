"use client";

import Image from "next/image";
import { m, useReducedMotion } from "framer-motion";
import { CountUp } from "@/components/motion/CountUp";
import { ease, viewport } from "@/lib/motion";
import type { AboutMetrics } from "@/content/about";

const DOT_COLUMNS = 25;

/** Shared shell: border, hover lift and a soft glow that fades in on hover. */
function MetricCard({
  index,
  label,
  number,
  children,
}: {
  index: number;
  label: string;
  number: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <m.li
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 0.6, ease: ease.out, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-bg-elevated p-6 transition-colors duration-300 hover:border-accent/50"
    >
      <div
        aria-hidden="true"
        className="absolute -right-10 -top-10 size-32 rounded-full bg-gradient-to-br from-accent/25 to-accent-2/25 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
      />
      <p className="relative font-display text-5xl font-bold text-text">{number}</p>
      <p className="relative mt-1 font-mono text-sm text-text-muted">{label}</p>
      <div className="relative mt-6 flex flex-1 flex-col justify-end">{children}</div>
    </m.li>
  );
}

/**
 * Three bespoke stat cards instead of three identical number boxes:
 * 1. a test-run grid that "passes" one dot at a time (each dot = a few apps),
 * 2. one tile per project, with the featured ones lit up,
 * 3. a career path between the two companies with the connecting line drawing itself.
 */
export function AboutMetricCards({ metrics }: { metrics: AboutMetrics }) {
  const reduceMotion = useReducedMotion();
  const dots = Math.round(metrics.appsTested / metrics.appsPerDot);

  return (
    <ul className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
      {/* 1. Test run */}
      <MetricCard
        index={0}
        label="Mobile apps tested"
        number={<CountUp value={metrics.appsTested} suffix="+" />}
      >
        <div
          aria-hidden="true"
          className="grid gap-1.5"
          style={{ gridTemplateColumns: `repeat(${DOT_COLUMNS}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: dots }).map((_, i) => (
            <m.span
              key={i}
              className="aspect-square rounded-full bg-success"
              initial={{ opacity: 0.12, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: [0.6, 1.5, 1] }}
              viewport={viewport}
              transition={{ duration: 0.45, delay: reduceMotion ? 0 : 0.3 + i * 0.012 }}
              whileHover={{ scale: 1.8 }}
            />
          ))}
        </div>
        <p className="mt-3 font-mono text-xs text-text-muted">
          <span className="text-success">PASS</span> · each dot is {metrics.appsPerDot} apps,
          Android and iOS
        </p>
      </MetricCard>

      {/* 2. Projects built */}
      <MetricCard
        index={1}
        label="Projects built"
        number={<CountUp value={metrics.projectsBuilt} suffix="+" />}
      >
        <div aria-hidden="true" className="grid grid-cols-10 gap-1.5">
          {Array.from({ length: metrics.projectsBuilt }).map((_, i) => {
            const featured = i < metrics.projectsFeatured;
            return (
              <m.span
                key={i}
                className={
                  featured
                    ? "block aspect-square rounded-md bg-gradient-to-br from-accent to-accent-2"
                    : "block aspect-square rounded-md border border-border bg-bg-muted"
                }
                initial={{ opacity: 0, scale: 0.3, y: 12 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={viewport}
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 18,
                  delay: reduceMotion ? 0 : 0.3 + i * 0.05,
                }}
                whileHover={{ rotate: 8, scale: 1.2 }}
              />
            );
          })}
        </div>
        <p className="mt-3 font-mono text-xs text-text-muted">
          <span className="text-accent">{metrics.projectsFeatured} featured</span> below, the rest
          on GitHub
        </p>
      </MetricCard>

      {/* 3. Career path */}
      <MetricCard
        index={2}
        label="Companies worked at"
        number={<CountUp value={metrics.companies.length} />}
      >
        <div aria-hidden="true" className="flex items-center">
          {metrics.companies.map((company, i) => (
            <div key={company.id} className="contents">
              {i > 0 && (
                <m.span
                  className="mx-2 h-px flex-1 origin-left border-t border-dashed border-accent/70"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={viewport}
                  transition={{ duration: 0.8, ease: ease.out, delay: 0.5 }}
                />
              )}
              <m.div
                className="relative flex size-14 shrink-0 items-center justify-center rounded-xl border border-border bg-bg-muted"
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={viewport}
                transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.3 + i * 0.5 }}
                whileHover={{ y: -3 }}
              >
                {company.logo && (
                  <Image
                    src={company.logo.src}
                    alt=""
                    width={32}
                    height={32}
                    className="size-8 rounded-md object-contain"
                  />
                )}
                {company.current && (
                  <span className="absolute -right-1 -top-1 flex size-3">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-70 motion-reduce:hidden" />
                    <span className="relative inline-flex size-3 rounded-full bg-success" />
                  </span>
                )}
              </m.div>
            </div>
          ))}
        </div>
        <p className="mt-3 font-mono text-xs text-text-muted">
          {metrics.companies.map((c) => c.role).join(" → ")}
        </p>
      </MetricCard>
    </ul>
  );
}
