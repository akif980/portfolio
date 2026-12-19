"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

type Phase = "holding" | "deleting" | "typing";

const HOLD_MS = 2200;
const DELETE_MS = 35;
const TYPE_MS = 70;
const PAUSE_MS = 250;

interface RoleTyperProps {
  roles: string[];
}

/**
 * Types out each role, holds it, deletes it, and moves to the next, with a blinking caret.
 * The first role is rendered in full on the server, so nothing jumps and no-JS shows a role.
 * Screen readers get the full list once, not the typing. Reduced motion shows the first role.
 */
export function RoleTyper({ roles }: RoleTyperProps) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(roles[0]?.length ?? 0);
  const [phase, setPhase] = useState<Phase>("holding");

  useEffect(() => {
    if (reduceMotion || roles.length < 2) return;

    let timeout: number;
    if (phase === "holding") {
      timeout = window.setTimeout(() => setPhase("deleting"), HOLD_MS);
    } else if (phase === "deleting") {
      if (length > 0) {
        timeout = window.setTimeout(() => setLength((value) => value - 1), DELETE_MS);
      } else {
        timeout = window.setTimeout(() => {
          setIndex((value) => (value + 1) % roles.length);
          setPhase("typing");
        }, PAUSE_MS);
      }
    } else if (length < roles[index].length) {
      timeout = window.setTimeout(() => setLength((value) => value + 1), TYPE_MS);
    } else {
      timeout = window.setTimeout(() => setPhase("holding"), 0);
    }

    return () => window.clearTimeout(timeout);
  }, [phase, length, index, roles, reduceMotion]);

  return (
    <>
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden="true">
        {roles[index]?.slice(0, length)}
        {!reduceMotion && roles.length > 1 ? <span className="cursor-blink text-accent">|</span> : null}
      </span>
    </>
  );
}
