"use client";

import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area";

import { cn } from "@/registry/ortaui/lib/utils";

/**
 * Vertical edge fade: the top/bottom edge fades out once content is scrolled
 * past it, growing with the scrolled distance up to 1.5rem. Driven by the
 * viewport's `--scroll-area-overflow-y-*` vars, so it is 0 at rest.
 */
const fadeY =
  "[mask-image:linear-gradient(to_bottom,transparent,#000_min(1.5rem,var(--scroll-area-overflow-y-start,0px)),#000_calc(100%_-_min(1.5rem,var(--scroll-area-overflow-y-end,0px))),transparent)]";

function ScrollArea({
  className,
  children,
  fade = true,
  viewportProps,
  ...props
}: ScrollAreaPrimitive.Root.Props & {
  /** Fade the top and bottom edges while there is more to scroll. */
  fade?: boolean;
  /** Props for the scrolling element (refs, handlers, data attributes, padding). */
  viewportProps?: Omit<ScrollAreaPrimitive.Viewport.Props, "className"> & {
    className?: string;
  } & { [key: `data-${string}`]: string | undefined };
}) {
  return (
    <ScrollAreaPrimitive.Root
      data-slot="scroll-area"
      className={cn("relative", className)}
      {...props}
    >
      <ScrollAreaPrimitive.Viewport
        data-slot="scroll-area-viewport"
        {...viewportProps}
        className={cn(
          "size-full rounded-[inherit] outline-none transition-[color,box-shadow] focus-visible:outline-[1.5px] focus-visible:outline-offset-[-1.5px] focus-visible:outline-focus",
          fade && fadeY,
          viewportProps?.className,
        )}
      >
        {children}
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar />
      <ScrollBar orientation="horizontal" />
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  );
}

function ScrollBar({
  className,
  orientation = "vertical",
  ...props
}: ScrollAreaPrimitive.Scrollbar.Props) {
  return (
    <ScrollAreaPrimitive.Scrollbar
      data-slot="scroll-area-scrollbar"
      data-orientation={orientation}
      orientation={orientation}
      className={cn(
        "flex touch-none select-none p-0.5 opacity-0 transition-opacity duration-200 data-[hovering]:opacity-100 data-[scrolling]:opacity-100",
        "data-[orientation=horizontal]:h-2.5 data-[orientation=horizontal]:flex-col data-[orientation=vertical]:h-full data-[orientation=vertical]:w-2.5",
        className,
      )}
      {...props}
    >
      <ScrollAreaPrimitive.Thumb
        data-slot="scroll-area-thumb"
        className="relative flex-1 rounded-full bg-foreground/20 transition-colors duration-160 hover:bg-foreground/30"
      />
    </ScrollAreaPrimitive.Scrollbar>
  );
}

export { ScrollArea, ScrollBar };
