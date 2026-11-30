import { IconChevronDown } from "@tabler/icons-react";
import type * as React from "react";

import {
  type SurfaceLook,
  surfaceLook,
} from "@/registry/ortaui/lib/surface-look";
import { cn } from "@/registry/ortaui/lib/utils";

type NativeSelectProps = Omit<React.ComponentProps<"select">, "size"> & {
  size?: "sm" | "default";
  /** Hover fill on a surface: unset = auto (accent inside `[data-surface]`), "raised" forces it, "default" opts out. */
  surface?: SurfaceLook;
};

/** The platform `<select>` in the Select trigger's pill look. */
function NativeSelect({
  className,
  size = "default",
  surface,
  ...props
}: NativeSelectProps) {
  return (
    <div
      className={cn(
        "group/native-select relative w-fit has-[select:disabled]:opacity-50",
        className,
      )}
      data-slot="native-select-wrapper"
      data-size={size}
    >
      <select
        data-slot="native-select"
        data-size={size}
        {...surfaceLook(surface)}
        className={cn(
          "h-[42px] w-full min-w-0 cursor-pointer appearance-none rounded-full border border-border bg-surface py-0 pr-9 pl-4 text-foreground text-sm font-medium",
          "transition-[background-color,border-color] duration-200 hover:bg-default-hover data-[size=sm]:h-9",
          // on a surface, muted would melt into the panel: hover steps to accent
          "in-data-[surface]:not-in-data-[panel]:not-data-[surface-look=default]:hover:bg-default-hover data-[surface-look=raised]:hover:bg-default-hover",
          "outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-focus",
          "aria-invalid:border-destructive disabled:pointer-events-none disabled:cursor-not-allowed",
        )}
        {...props}
      />
      <IconChevronDown
        aria-hidden
        data-slot="native-select-icon"
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 select-none text-muted-foreground/80"
      />
    </div>
  );
}

function NativeSelectOption({
  className,
  ...props
}: React.ComponentProps<"option">) {
  return (
    <option
      data-slot="native-select-option"
      className={cn("bg-[Canvas] text-[CanvasText]", className)}
      {...props}
    />
  );
}

function NativeSelectOptGroup({
  className,
  ...props
}: React.ComponentProps<"optgroup">) {
  return (
    <optgroup
      data-slot="native-select-optgroup"
      className={cn("bg-[Canvas] text-[CanvasText]", className)}
      {...props}
    />
  );
}

export type { NativeSelectProps };
export { NativeSelect, NativeSelectOptGroup, NativeSelectOption };
