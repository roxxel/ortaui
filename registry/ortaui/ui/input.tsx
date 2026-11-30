import { Input as InputPrimitive } from "@base-ui/react/input";
import type * as React from "react";
import {
  raisedField,
  type SurfaceLook,
  surfaceLook,
} from "@/registry/ortaui/lib/surface-look";
import { cn } from "@/registry/ortaui/lib/utils";

function Input({
  className,
  type,
  surface,
  placeholder,
  ...props
}: React.ComponentProps<"input"> & {
  /** Look on a surface: unset = auto (raised inside `[data-surface]`), "raised" forces it, "default" opts out. */
  surface?: SurfaceLook;
}) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      {...surfaceLook(surface)}
      className={cn(
        "h-12 w-full min-w-0 rounded-2xl border border-transparent bg-field px-5 font-medium text-sm text-foreground outline-none placeholder:font-normal",
        "transition-[border-color,background-color] duration-200 placeholder:text-muted-foreground/80",
        "file:inline-flex file:border-0 file:bg-transparent file:font-medium file:text-foreground file:text-sm",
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

export { Input };
