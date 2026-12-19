"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import {
  m,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { site } from "@/content/site";
import { useIntroDone } from "@/lib/intro";
import { spring } from "@/lib/motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Magnetic } from "@/components/motion/Magnetic";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { RoleTyper } from "@/components/hero/RoleTyper";
import { ScrollCue } from "@/components/hero/ScrollCue";

// Canvas code stays out of the initial bundle and never runs on the server.
const HeroBackground = dynamic(
  () => import("@/components/hero/HeroBackground").then((mod) => mod.HeroBackground),
  { ssr: false },
);

/**
 * Hero (plan section 3.2): preloader hand-off, split-text name, shimmer, typed roles,
 * cursor spotlight, pointer parallax, particle background, and scroll-out.
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const introDone = useIntroDone();

  // Scroll-out: as the next section arrives, the hero shrinks, lifts, and fades.
  // The hero sits 64px (the navbar height) above the page top, so start the scroll-out there:
  // otherwise it is already ~10% faded at rest.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["64px start", "end start"] });
  const outScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const outOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const outLift = useTransform(scrollYProgress, [0, 1], [0, -60]);

  // Pointer: position in px for the spotlight, -1..1 for the parallax.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const glowOpacity = useMotionValue(0);

  const spotX = useSpring(pointerX, { stiffness: 120, damping: 20 });
  const spotY = useSpring(pointerY, { stiffness: 120, damping: 20 });
  const glow = useSpring(glowOpacity, { stiffness: 80, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${spotX}px ${spotY}px, var(--spotlight), transparent 70%)`;

  const parallaxX = useSpring(useTransform(normX, [-1, 1], [10, -10]), spring.soft as { stiffness: number; damping: number });
  const parallaxY = useSpring(useTransform(normY, [-1, 1], [6, -6]), spring.soft as { stiffness: number; damping: number });

  function handlePointerMove(event: React.PointerEvent<HTMLElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    pointerX.set(x);
    pointerY.set(y);
    normX.set((x / rect.width - 0.5) * 2);
    normY.set((y / rect.height - 0.5) * 2);
    glowOpacity.set(1);
  }

  function handlePointerLeave() {
    glowOpacity.set(0);
    normX.set(0);
    normY.set(0);
  }

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-labelledby="hero-title"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      // -mt-16 tucks the hero under the transparent navbar so the background runs edge to edge.
      className="relative isolate -mt-16 flex min-h-svh items-center overflow-hidden pb-24 pt-32"
    >
      {/* Static gradient: the whole background when canvas is off, and the base layer when on. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_top,var(--glow-a),transparent_60%),radial-gradient(ellipse_at_bottom_right,var(--glow-b),transparent_55%)]"
      />
      <HeroBackground />
      {!reduceMotion && (
        <m.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{ background: spotlight, opacity: glow }}
        />
      )}

      <m.div
        className="w-full"
        style={reduceMotion ? undefined : { scale: outScale, opacity: outOpacity, y: outLift }}
      >
        <m.div style={reduceMotion ? undefined : { x: parallaxX, y: parallaxY }}>
          <Container>
            <Reveal play={introDone} direction="down" distance={12}>
              <p className="font-mono text-sm text-accent">{site.location}</p>
            </Reveal>

            <h1
              id="hero-title"
              className="relative mt-4 font-display text-6xl font-bold tracking-tight text-text md:text-8xl"
            >
              <SplitText text={site.name} play={introDone} delay={0.1} />
              {/* Light sweep across the name every few seconds (see .hero-sheen in globals.css). */}
              <span aria-hidden="true" className="hero-sheen">
                {site.name}
              </span>
            </h1>

            <Reveal play={introDone} delay={0.55} className="mt-4">
              <p className="min-h-[1.75em] font-mono text-lg text-text-muted md:text-xl">
                <span aria-hidden="true" className="text-accent">
                  &gt;{" "}
                </span>
                <RoleTyper roles={site.roles} />
              </p>
            </Reveal>

            <Reveal play={introDone} delay={0.7} className="mt-6">
              <p className="max-w-2xl text-lg text-text-muted">{site.pitch}</p>
            </Reveal>

            <Reveal play={introDone} delay={0.85} className="mt-8">
              <div className="flex flex-col gap-4 sm:flex-row">
                <Magnetic className="block sm:inline-block">
                  <Button href="/#projects" className="w-full sm:w-auto">
                    View projects
                  </Button>
                </Magnetic>
                <Magnetic className="block sm:inline-block">
                  <Button href="/#contact" variant="secondary" className="w-full sm:w-auto">
                    Get in touch
                  </Button>
                </Magnetic>
              </div>
            </Reveal>
          </Container>
        </m.div>
      </m.div>

      <ScrollCue />
    </section>
  );
}
