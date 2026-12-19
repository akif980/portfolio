"use client";

import { useRef } from "react";
import {
  m,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { Check } from "lucide-react";
import { ease, spring, viewport } from "@/lib/motion";
import { techIcons } from "@/lib/techIcons";
import type { Expertise } from "@/lib/types";

const toneColor: Record<Expertise["tone"], string> = {
  accent: "var(--accent)",
  "accent-2": "var(--accent-2)",
  success: "var(--success)",
};

const tiltSpring = { stiffness: 170, damping: 26 };

/**
 * Decorative terminal line: a prompt, a command typed out character by character when the card
 * scrolls in, then a green-ticked result. Replaces a plain "level" badge with something that
 * says what the stack feels like to use. Hidden from screen readers.
 */
function TerminalLine({ command, result }: { command: string; result: string }) {
  const start = 0.6;
  const perChar = 0.045;
  return (
    <div
      aria-hidden="true"
      className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 rounded-md border border-border bg-bg-muted px-3 py-1.5 font-mono text-xs"
    >
      <span style={{ color: "var(--tone)" }}>$</span>
      <span className="text-text">
        {command.split("").map((char, i) => (
          <m.span
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={viewport}
            transition={{ duration: 0.01, delay: start + i * perChar }}
          >
            {char}
          </m.span>
        ))}
        <span className="cursor-blink ml-0.5" style={{ color: "var(--tone)" }}>
          ▍
        </span>
      </span>
      <m.span
        initial={{ opacity: 0, x: -8 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={viewport}
        transition={{ duration: 0.4, ease: ease.out, delay: start + command.length * perChar + 0.25 }}
        style={{ color: "var(--tone)" }}
      >
        ✓ {result}
      </m.span>
    </div>
  );
}

/**
 * One expertise card. On a mouse it tilts in 3D, a colored light follows the cursor along its
 * border and across the surface, and the icon ring draws itself when the card scrolls in.
 * Touch and reduced-motion users get the same layout without tilt or cursor light.
 */
function ExpertiseCard({ item, index }: { item: Expertise; index: number }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const glyph = techIcons[item.icon];
  const tone = toneColor[item.tone];

  // Pointer position inside the card, in px, and a 0..1 version for the tilt.
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const glow = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 });
  const rotateY = useSpring(useTransform(px, [0, 1], [-5, 5]), tiltSpring);
  const rotateX = useSpring(useTransform(py, [0, 1], [5, -5]), tiltSpring);

  const borderLight = useMotionTemplate`radial-gradient(280px circle at ${x}px ${y}px, var(--tone), transparent 70%)`;
  const surfaceLight = useMotionTemplate`radial-gradient(380px circle at ${x}px ${y}px, color-mix(in srgb, var(--tone) 14%, transparent), transparent 70%)`;

  function handleMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set(event.clientX - rect.left);
    y.set(event.clientY - rect.top);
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
    <m.li
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 0.7, ease: ease.out, delay: (index % 2) * 0.12 }}
      className="[perspective:1000px]"
      style={{ "--tone": tone } as React.CSSProperties}
    >
      <div ref={ref} onPointerMove={handleMove} onPointerLeave={handleLeave} className="h-full">
        <m.div
          style={reduceMotion ? undefined : { rotateX, rotateY }}
          className="group relative h-full rounded-xl bg-border p-px"
        >
          {/* Border light: a colored glow under a 1px edge that follows the cursor. */}
          {!reduceMotion && (
            <m.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-xl"
              style={{ background: borderLight, opacity: glow }}
            />
          )}

          <div className="relative h-full overflow-hidden rounded-[11px] bg-bg-elevated p-6 sm:p-8">
            {/* Drifting color blob in the corner. */}
            <m.div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 size-52 rounded-full opacity-20 blur-3xl"
              style={{ background: "var(--tone)" }}
              animate={{ x: [0, -14, 0], y: [0, 12, 0] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            />
            {!reduceMotion && (
              <m.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{ background: surfaceLight, opacity: glow }}
              />
            )}

            {/* Large faint number. */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-6 top-4 select-none font-display text-7xl font-bold text-text opacity-[0.05] transition-opacity duration-500 group-hover:opacity-[0.1]"
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="relative">
              <div className="flex items-center gap-4">
                {/* Icon with a ring that draws itself as the card scrolls in. */}
                <div className="relative size-16 shrink-0">
                  <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="absolute inset-0 -rotate-90">
                    <circle cx="32" cy="32" r="30" stroke="var(--border)" strokeWidth="2" />
                    <m.circle
                      cx="32"
                      cy="32"
                      r="30"
                      stroke="var(--tone)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={viewport}
                      transition={{ duration: 1.3, ease: ease.out, delay: 0.2 }}
                    />
                  </svg>
                  <div
                    className="absolute inset-2 flex items-center justify-center rounded-full transition-transform duration-500 ease-out group-hover:scale-110 group-hover:-rotate-6"
                    style={{ background: "color-mix(in srgb, var(--tone) 14%, transparent)" }}
                  >
                    {glyph && (
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        role="img"
                        aria-label={glyph.title}
                        className="size-7"
                        style={{ color: "var(--tone)" }}
                      >
                        <path d={glyph.path} />
                      </svg>
                    )}
                  </div>
                </div>

                <TerminalLine command={item.command} result={item.result} />
              </div>

              <h3 className="mt-6 font-display text-2xl font-bold text-text">{item.title}</h3>
              <p className="mt-2 text-text-muted">{item.description}</p>

              <ul className="mt-5 space-y-2">
                {item.highlights.map((highlight, i) => (
                  <m.li
                    key={highlight}
                    initial={{ opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={viewport}
                    transition={{ duration: 0.5, ease: ease.out, delay: 0.35 + i * 0.1 }}
                    className="flex items-start gap-2.5 text-sm text-text-muted"
                  >
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0" style={{ color: "var(--tone)" }} />
                    {highlight}
                  </m.li>
                ))}
              </ul>

              <ul aria-label={`${item.title} technologies`} className="mt-6 flex flex-wrap gap-2">
                {item.tags.map((tag, i) => (
                  <m.li
                    key={tag}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={viewport}
                    transition={{ ...spring.bouncy, delay: 0.5 + i * 0.06 }}
                    whileHover={{ y: -3 }}
                    className="rounded-md border border-border bg-bg-muted px-2.5 py-1 font-mono text-sm text-text transition-colors duration-200 hover:border-[color:var(--tone)]"
                  >
                    {tag}
                  </m.li>
                ))}
              </ul>
            </div>
          </div>
        </m.div>
      </div>
    </m.li>
  );
}

/** Expertise cards in a two-column grid, followed by a row of other tools. */
export function ExpertiseGrid({ items, tools }: { items: Expertise[]; tools: string[] }) {
  return (
    <div>
      <ul className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {items.map((item, index) => (
          <ExpertiseCard key={item.id} item={item} index={index} />
        ))}
      </ul>

      {tools.length > 0 && (
        <div className="mt-12">
          <p className="font-mono text-sm text-text-subtle">{"// also comfortable with"}</p>
          <ul className="mt-4 flex flex-wrap gap-3">
            {tools.map((tool, i) => (
              <m.li
                key={tool}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewport}
                transition={{ duration: 0.45, ease: ease.out, delay: i * 0.05 }}
                whileHover={{ y: -4, scale: 1.05 }}
                className="rounded-full border border-border bg-bg-elevated px-4 py-1.5 font-mono text-sm text-text-muted transition-colors duration-200 hover:border-accent/60 hover:text-text"
              >
                {tool}
              </m.li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
