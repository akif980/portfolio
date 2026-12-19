"use client";

import { m, type Variants } from "framer-motion";
import { duration, ease, stagger as staggerTokens, viewport } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface SplitTextProps {
  text: string;
  /** Split into characters or whole words. */
  by?: "char" | "word";
  /** Delay before the first piece starts, in seconds. */
  delay?: number;
  /** Seconds between pieces. Defaults to the token for the chosen split. */
  stagger?: number;
  /** Animate on page load instead of when scrolled into view. */
  onMount?: boolean;
  /** Take control: play when true, rest hidden when false. Overrides `onMount` and scroll. */
  play?: boolean;
  className?: string;
}

const piece: Variants = {
  hidden: { y: "110%" },
  visible: { y: "0%", transition: { duration: duration.slow, ease: ease.outExpo } },
};

/**
 * Masked text reveal: each character (or word) rises out of a clipped line.
 * Screen readers get the full text from a visually hidden copy; the split pieces are hidden from them.
 */
export function SplitText({
  text,
  by = "char",
  delay = 0,
  stagger,
  onMount = false,
  play,
  className,
}: SplitTextProps) {
  const step = stagger ?? (by === "char" ? staggerTokens.chars : staggerTokens.items);
  const words = text.split(" ");

  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: step, delayChildren: delay } },
  };

  const trigger =
    play !== undefined
      ? { animate: play ? "visible" : "hidden" }
      : onMount
        ? { animate: "visible" }
        : { whileInView: "visible", viewport };

  return (
    <m.span
      className={cn("inline-block", className)}
      variants={container}
      initial="hidden"
      {...trigger}
    >
      <span className="sr-only">{text}</span>
      {words.map((word, wordIndex) => (
        <span key={`${word}-${wordIndex}`} aria-hidden="true">
          {/* The mask clips the rising pieces. Padding and negative margin keep descenders visible. */}
          <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
            {by === "char" ? (
              [...word].map((char, charIndex) => (
                <m.span key={charIndex} className="inline-block" variants={piece}>
                  {char}
                </m.span>
              ))
            ) : (
              <m.span className="inline-block" variants={piece}>
                {word}
              </m.span>
            )}
          </span>
          {wordIndex < words.length - 1 ? " " : null}
        </span>
      ))}
    </m.span>
  );
}
