"use client";

import { m } from "framer-motion";
import { ease } from "@/lib/motion";

/**
 * Enter animation for each route (used from app/template.tsx, which remounts on navigation).
 * The App Router unmounts the old page immediately, so there is no exit animation here;
 * shared-element morphs between pages use the View Transitions API later (plan section 4A.2).
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <m.div
      className="flex flex-1 flex-col"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: ease.out }}
    >
      {children}
    </m.div>
  );
}
