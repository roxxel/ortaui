import type * as React from "react";

/** The ortaui mark: a crescent moon, tinted fill and outline. Follows currentColor. */
export function OrtaMark(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden {...props}>
      <path
        d="M61.39 3.78A47.6 47.6 0 1 0 96.22 38.61A30 30 0 1 1 61.39 3.78Z"
        fill="currentColor"
        fillOpacity=".25"
        stroke="currentColor"
        strokeWidth="4.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}
