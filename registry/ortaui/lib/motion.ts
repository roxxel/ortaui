/** Motion constants. Easing mirrors the `ease-out-soft` theme token from the `base` item; durations match the Tailwind `duration-*` utilities used by the components. */
export const EASE_OUT_SOFT = "cubic-bezier(.2,.8,.2,1)";

/** Durations in milliseconds. */
export const DURATION = {
  press: 50,
  fast: 160,
  base: 200,
  highlight: 250,
  dialog: 300,
  media: 500,
  page: 420,
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
