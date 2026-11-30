import type * as React from "react";
import {
  raisedField,
  type SurfaceLook,
  surfaceLook,
} from "@/registry/ortaui/lib/surface-look";
import { cn } from "@/registry/ortaui/lib/utils";

function Textarea({
  className,
  surface,
  placeholder,
  ...props
}: React.ComponentProps<"textarea"> & {
  /** Look on a surface: unset = auto (raised inside `[data-surface]`), "raised" forces it, "default" opts out. */
  surface?: SurfaceLook;
}) {
  return (
    <textarea
      data-slot="textarea"
      {...surfaceLook(surface)}
      className={cn(
        "flex field-sizing-content min-h-24 w-full rounded-2xl border border-transparent bg-field px-5 py-3.5 font-medium text-sm text-foreground outline-none placeholder:font-normal",
        "transition-[border-color,background-color] duration-200 placeholder:text-muted-foreground/80",
        "focus-visible:border-foreground/30 focus-visible:bg-field-focus",
        "disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive",
        raisedField,
        className,
      )}
      // A blank placeholder lets CSS see "empty" (:placeholder-shown); Field floats its label on it.
      placeholder={placeholder ?? " "}
      data-no-placeholder={placeholder === undefined ? "" : undefined}
      {...props}
    />
  );
}

export { Textarea };
