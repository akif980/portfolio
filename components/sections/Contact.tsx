"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  m,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Copy, Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { SplitText } from "@/components/motion/SplitText";
import { Magnetic } from "@/components/motion/Magnetic";
import { Marquee } from "@/components/motion/Marquee";
import { site, socials } from "@/content/site";
import { ease, viewport } from "@/lib/motion";

const isPlaceholder = (value: string) => value.includes("[");

/** Email with a copy button: the icon swaps for a check mark that draws itself. */
function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; the address is still a mailto link next to the button.
    }
  }

  return (
    <div className="flex items-center gap-2">
      <a
        href={`mailto:${email}`}
        className="group flex min-w-0 items-center gap-3 rounded-md border border-border bg-bg-elevated px-4 py-3 transition-colors duration-200 hover:border-accent/60"
      >
        <Mail aria-hidden="true" className="size-5 shrink-0 text-accent" />
        <span className="min-w-0 break-all font-mono text-xs text-text sm:text-sm">{email}</span>
      </a>
      <Magnetic>
        <button
          type="button"
          onClick={copy}
          aria-label={copied ? "Email copied" : "Copy email address"}
          className="flex size-12 items-center justify-center rounded-md border border-border bg-bg-elevated text-text-muted transition-colors duration-200 hover:border-accent/60 hover:text-text"
        >
          <AnimatePresence mode="wait" initial={false}>
            {copied ? (
              <m.svg
                key="check"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="size-5 text-success"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
              >
                <m.path
                  d="M5 12.5l4.5 4.5L19 7.5"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.35, ease: ease.out }}
                />
              </m.svg>
            ) : (
              <m.span
                key="copy"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
              >
                <Copy aria-hidden="true" className="size-5" />
              </m.span>
            )}
          </AnimatePresence>
        </button>
      </Magnetic>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </div>
  );
}

const marqueeWords = ["Let's talk", "Say hello", "Let's build"];

/** Giant outlined words that drift across the top of the panel (decorative). */
function MarqueeWords() {
  return (
    <>
      {marqueeWords.map((word) => (
        <span key={word} className="flex items-center">
          <span className="whitespace-nowrap px-6 font-display text-6xl font-bold uppercase tracking-tight text-transparent [-webkit-text-stroke:1px_var(--text-subtle)] md:text-8xl">
            {word}
          </span>
          <span className="text-3xl text-accent">✦</span>
        </span>
      ))}
    </>
  );
}

/** Contact method tile: lifts on hover, icon turns, soft glow in the corner. */
function Tile({
  icon: Icon,
  label,
  children,
  href,
  tone = "accent",
}: {
  icon: typeof Mail;
  label: string;
  children: React.ReactNode;
  href?: string;
  tone?: "accent" | "accent-2";
}) {
  const content = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 size-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
        style={{ background: `var(--${tone})` }}
      />
      <span
        className="relative flex size-10 items-center justify-center rounded-lg transition-transform duration-500 ease-out group-hover:-rotate-6 group-hover:scale-110"
        style={{ background: `color-mix(in srgb, var(--${tone}) 14%, transparent)` }}
      >
        <Icon aria-hidden="true" className="size-5" style={{ color: `var(--${tone})` }} />
      </span>
      <span className="relative mt-3 block font-mono text-xs text-text-subtle">{label}</span>
      <span className="relative mt-0.5 flex items-center gap-1 text-text">{children}</span>
    </>
  );
  const classes =
    "group relative block overflow-hidden rounded-xl border border-border bg-bg-elevated/70 p-4 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-accent/50";

  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
      {content}
    </a>
  ) : (
    <div className={classes}>{content}</div>
  );
}

/**
 * Contact section: a framed panel with drifting glows, a dotted grid that lights up under the
 * cursor, a giant scrolling "let's talk" ticker, a headline with a hand-drawn underline, contact
 * tiles, and a form wrapped in a slowly orbiting gradient border. Social links still holding a
 * [placeholder] are hidden. Reduced motion drops the drift, ticker movement and cursor light.
 */
export function Contact() {
  const reduceMotion = useReducedMotion();
  const links = socials.filter((social) => !isPlaceholder(social.href));
  const showEmail = !isPlaceholder(site.email);

  // Cursor-lit dot grid.
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const light = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 });
  const mask = useMotionTemplate`radial-gradient(260px circle at ${x}px ${y}px, #000, transparent 70%)`;

  function handleMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left);
    y.set(event.clientY - rect.top);
    light.set(1);
  }

  return (
    <div
      onPointerMove={handleMove}
      onPointerLeave={() => light.set(0)}
      className="relative overflow-hidden rounded-3xl border border-border bg-bg-elevated/40"
    >
      {/* Background: drifting glows and a dot grid revealed around the cursor. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <m.div
          className="absolute -left-24 -top-24 size-96 rounded-full bg-accent/20 blur-3xl"
          animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <m.div
          className="absolute -bottom-28 -right-20 size-96 rounded-full bg-accent-2/20 blur-3xl"
          animate={{ x: [0, -40, 0], y: [0, -30, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        {!reduceMotion && (
          <m.div
            className="absolute inset-0 [background-image:radial-gradient(var(--accent)_1.2px,transparent_1.2px)] [background-size:22px_22px]"
            style={{ maskImage: mask, WebkitMaskImage: mask, opacity: light }}
          />
        )}
      </div>

      {/* Ticker */}
      <div aria-hidden="true" className="relative border-b border-border/60 py-4 opacity-60">
        <Marquee speed={30}>
          <MarqueeWords />
        </Marquee>
      </div>

      <div className="relative grid grid-cols-1 items-start gap-12 p-6 sm:p-10 lg:grid-cols-5 lg:gap-14 lg:p-14">
        <div className="lg:col-span-2">
          <h3 className="font-display text-4xl font-bold leading-tight tracking-tight text-text md:text-5xl">
            <SplitText text="Let's build something" by="word" />{" "}
            <span className="relative inline-block">
              <SplitText text="reliable." by="word" delay={0.35} className="text-accent" />
              {/* Hand-drawn underline that draws itself. */}
              <svg
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-2.5 w-full text-accent-2"
              >
                <m.path
                  d="M2 8 C 30 2, 50 12, 80 6 S 130 2, 160 8 S 190 6, 198 4"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={viewport}
                  transition={{ duration: 1, ease: ease.out, delay: 1 }}
                />
              </svg>
            </span>
          </h3>

          <m.p
            className="mt-6 text-lg text-text-muted"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.7, ease: ease.out, delay: 0.3 }}
          >
            Have a role, a project, or a bug that needs hunting? Send me a message and I&apos;ll
            get back to you.
          </m.p>

          <m.div
            className="mt-8 space-y-4"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.7, ease: ease.out, delay: 0.45 }}
          >
            {showEmail && <CopyEmail email={site.email} />}

            <div className="grid grid-cols-2 gap-4">
              <Tile icon={MapPin} label="based in" tone="accent-2">
                {site.location}
              </Tile>
              {links.map((social) => (
                <Tile key={social.label} icon={ArrowUpRight} label="find me on" href={social.href}>
                  {social.label}
                </Tile>
              ))}
            </div>
          </m.div>
        </div>

        {/* Form inside an orbiting gradient border. */}
        <m.div
          className="lg:col-span-3"
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={viewport}
          transition={{ duration: 0.9, ease: ease.out, delay: 0.2 }}
        >
          <div className="relative overflow-hidden rounded-2xl p-px">
            <m.div
              aria-hidden="true"
              className="absolute -inset-[100%]"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0 60%, var(--accent) 80%, var(--accent-2) 95%, transparent)",
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />
            <div className="relative rounded-[15px] bg-bg-elevated p-6 sm:p-8">
              <ContactForm />
            </div>
          </div>
        </m.div>
      </div>
    </div>
  );
}
