import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";
import {
  raisedBorderStatic,
  raisedFill,
  type SurfaceLook,
  surfaceLook,
} from "@/registry/ortaui/lib/surface-look";
import { cn } from "@/registry/ortaui/lib/utils";

const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-[3px] font-medium text-foreground text-xs [&_svg]:pointer-events-none [&_svg]:size-3 outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-focus",
  {
    variants: {
      variant: {
        /** Translucent page fill, for overlays on top of media. */
        overlay: "border border-border/60 bg-overlay/90 backdrop-blur-sm",
        neutral: [
          "border border-transparent bg-default",
          raisedFill,
          raisedBorderStatic,
        ],
        outline: "border border-border bg-transparent",
        primary: "bg-primary text-primary-foreground",
        /** Accent fill; the text flips to near-black or white, whichever contrasts. */
        solid:
          "bg-(--badge-accent) text-[oklch(from_var(--badge-accent)_calc(0.18_+_clamp(0,(0.66_-_l)*1000,1)*0.82)_0_0)]",
        /** Accent text on a tint of the accent; the text is darkened in light mode and lightened in dark mode for contrast. */
        soft: "bg-[color-mix(in_oklab,var(--badge-accent)_16%,transparent)] text-[oklch(from_var(--badge-accent)_min(l,0.5)_c_h)] dark:text-[oklch(from_var(--badge-accent)_max(l,0.8)_c_h)]",
      },
    },
    defaultVariants: { variant: "neutral" },
  },
);

function Badge({
  className,
  variant,
  accent,
  render,
  surface,
  style,
  ...props
}: useRender.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    /** Neutral only. Unset = auto (raised inside `[data-surface]`), "raised" forces it, "default" opts out. */
    surface?: SurfaceLook;
    /** Solid and soft only: any CSS colour. Defaults to the theme primary. */
    accent?: string;
  }) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
        style: {
          "--badge-accent": accent ?? "var(--primary)",
          ...style,
        } as React.CSSProperties,
        ...surfaceLook(surface),
      },
      props,
    ),
    render,
    state: { slot: "badge", variant: variant ?? "neutral" },
  });
}

export { Badge, badgeVariants };
