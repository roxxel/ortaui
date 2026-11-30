import type * as React from "react";
import {
  raisedBorderStatic,
  raisedFill,
  type SurfaceLook,
  surfaceLook,
} from "@/registry/ortaui/lib/surface-look";
import { cn } from "@/registry/ortaui/lib/utils";

function Kbd({
  className,
  surface,
  ...props
}: React.ComponentProps<"kbd"> & {
  /** Look on a surface: unset = auto (raised inside `[data-surface]`), "raised" forces it, "default" opts out. */
  surface?: SurfaceLook;
}) {
  return (
    <kbd
      data-slot="kbd"
      {...surfaceLook(surface)}
      className={cn(
        "pointer-events-none inline-flex h-5 w-fit min-w-5 select-none items-center justify-center gap-1 rounded-md border border-transparent bg-default px-1.5 font-medium text-xs text-muted-foreground",
        raisedFill,
        raisedBorderStatic,
        "in-data-[slot=tooltip-content]:bg-background/20 in-data-[slot=tooltip-content]:text-background [&_svg:not([class*='size-'])]:size-3",
        className,
      )}
      {...props}
    />
  );
}

function KbdGroup({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  );
}

export { Kbd, KbdGroup };
