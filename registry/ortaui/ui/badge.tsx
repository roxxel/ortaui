import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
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
      },
    },
    defaultVariants: { variant: "neutral" },
  },
);

function Badge({
  className,
  variant,
  render,
  surface,
  ...props
}: useRender.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    /** Neutral only. Unset = auto (raised inside `[data-surface]`), "raised" forces it, "default" opts out. */
    surface?: SurfaceLook;
  }) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
        ...surfaceLook(surface),
      },
      props,
    ),
    render,
    state: { slot: "badge", variant: variant ?? "neutral" },
  });
}

export { Badge, badgeVariants };
