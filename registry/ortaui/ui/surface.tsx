import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { cn } from "@/registry/ortaui/lib/utils";

const surfaceVariants = cva("rounded-3xl p-4 text-sm font-medium", {
  variants: {
    variant: {
      default:
        "border border-transparent bg-surface text-surface-foreground shadow-surface [--field-focus:var(--field)]",
      secondary:
        "bg-surface-secondary text-surface-secondary-foreground [--field-focus:var(--surface)]",
      tertiary:
        "bg-surface-tertiary text-surface-tertiary-foreground [--field-focus:var(--surface)]",
    },
  },
  defaultVariants: { variant: "default" },
});

/**
 * A panel. The grey variants (secondary, tertiary) set `data-surface`, so inputs,
 * selects, tabs and the like inside it switch to the page fill with a visible
 * border instead of vanishing into the panel.
 */
function Surface({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof surfaceVariants>) {
  return (
    <div
      data-slot="surface"
      data-surface={variant === "default" ? undefined : ""}
      data-variant={variant}
      className={cn(surfaceVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Surface, surfaceVariants };
