import { PageTransition } from "@/components/motion/PageTransition";

// Unlike layout.tsx, a template remounts on every navigation, so the enter animation replays.
export default function Template({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
