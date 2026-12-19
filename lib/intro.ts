import { useSyncExternalStore } from "react";

// Tiny store that says "the intro (preloader) is finished, hero animations may start".
// Module state persists across client-side navigations, so coming back to the home page
// later plays the hero reveal immediately.
let introDone = false;
const listeners = new Set<() => void>();

export function markIntroDone() {
  if (introDone) return;
  introDone = true;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** True once the preloader has finished or been skipped. Always false on the server. */
export function useIntroDone() {
  return useSyncExternalStore(
    subscribe,
    () => introDone,
    () => false,
  );
}
