"use client";

import type * as React from "react";

import { cn } from "@/registry/ortaui/lib/utils";

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    // biome-ignore lint/a11y/noLabelWithoutControl: association comes from the consumer (htmlFor or nesting)
    <label
      data-slot="label"
      className={cn(
        "flex select-none items-center gap-2 text-foreground text-sm font-medium group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Label };
