import type * as React from "react";

import { cn } from "@/registry/ortaui/lib/utils";

/** Loading placeholder; a soft pulse (off under reduced motion). `bg-default` is translucent, so it stays visible on any surface. */
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-pulse rounded-2xl bg-default", className)}
      {...props}
    />
  );
}

export { Skeleton };
