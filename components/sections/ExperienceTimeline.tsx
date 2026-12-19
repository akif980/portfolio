"use client";

import { useRef } from "react";
import Image from "next/image";
import { m, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { TagList } from "@/components/ui/TagList";
import { ease, spring, viewport } from "@/lib/motion";
import type { Experience } from "@/lib/types";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-02" becomes "Feb 2026". Parsed by hand so time zones can never shift the month. */
function formatMonth(value: string) {
  const [year, month] = value.split("-");
  return `${months[Number(month) - 1] ?? ""} ${year}`.trim();
}

/**
 * Career timeline (plan section 3.7). A gradient line draws down the page as you scroll,
 * each dot pops in when its card appears, and the current role gets a pulsing ring.
 * Reduced motion shows the finished line and static cards.
 */
export function ExperienceTimeline({ items }: { items: Experience[] }) {
  const reduceMotion = useReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);

  // 0 when the list's top reaches 75% of the viewport, 1 when its bottom reaches 55%.
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  if (items.length === 0) return null;

  return (
    <ol ref={listRef} className="relative">
      {/* Track and the line that fills it while scrolling. */}
      <div aria-hidden="true" className="absolute bottom-2 left-[7px] top-2 w-px bg-border" />
      <m.div
        aria-hidden="true"
        className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-gradient-to-b from-accent to-accent-2"
        style={{ scaleY: reduceMotion ? 1 : progress }}
      />

      {items.map((item, index) => {
        const current = item.end === "present";
        return (
          <li key={item.id} className="relative pb-12 pl-10 last:pb-0">
            {/* Dot: pops in with a bouncy spring; the current role also pulses. */}
            <m.span
              aria-hidden="true"
              className="absolute left-0 top-1.5 flex size-4 items-center justify-center"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={viewport}
              transition={{ ...spring.bouncy, delay: 0.1 }}
            >
              {current && (
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent/60 motion-reduce:hidden" />
              )}
              <span
                className={
                  current
                    ? "relative size-3 rounded-full bg-accent ring-4 ring-bg"
                    : "relative size-3 rounded-full border-2 border-accent bg-bg ring-4 ring-bg"
                }
              />
            </m.span>

            <m.div
              initial={{ opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={viewport}
              transition={{ duration: 0.6, ease: ease.out, delay: Math.min(index, 3) * 0.08 }}
              className="group rounded-lg border border-border bg-bg-elevated p-6 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/50"
            >
              {item.logo && (
                <div className="float-right ml-4 flex size-12 items-center justify-center rounded-md border border-border bg-bg-muted p-1.5 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                  <Image
                    src={item.logo.src}
                    alt={item.logo.alt}
                    width={item.logo.width}
                    height={item.logo.height}
                    className="size-full object-contain"
                  />
                </div>
              )}
              <p className="font-mono text-sm text-text-subtle">
                {formatMonth(item.start)} – {current ? "Present" : formatMonth(item.end)}
                {current && (
                  <span className="ml-2 rounded-sm border border-accent/40 px-1.5 py-0.5 text-xs text-accent">
                    current
                  </span>
                )}
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-text">{item.role}</h3>
              <p className="text-text-muted">
                {item.companyUrl ? (
                  <a
                    href={item.companyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent"
                  >
                    {item.company}
                  </a>
                ) : (
                  <span className="text-accent">{item.company}</span>
                )}{" "}
                · {item.location}
              </p>
              <p className="mt-4 text-text-muted">{item.summary}</p>
              <TagList tags={item.tech} className="mt-4" />
            </m.div>
          </li>
        );
      })}
    </ol>
  );
}
