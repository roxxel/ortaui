"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { IconCheck } from "@tabler/icons-react";

import { cn } from "@/registry/ortaui/lib/utils";

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer relative flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-foreground/40 bg-segment text-primary-foreground",
        "transition-[background-color,border-color,transform] duration-200 after:absolute after:-inset-2 active:scale-95 active:duration-50",
        "data-[checked]:border-primary data-[checked]:bg-primary data-[indeterminate]:border-primary data-[indeterminate]:bg-primary",
        "outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-focus",
        "aria-invalid:border-destructive disabled:cursor-not-allowed disabled:opacity-50 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className={cn(
          "grid place-content-center text-current [&>svg]:size-3.5",
          // the check draws itself in (and back out) via the stroke offset
          "[&_path]:[stroke-dasharray:24] [&_path]:[stroke-dashoffset:0] [&_path]:transition-[stroke-dashoffset] [&_path]:duration-200 [&_path]:ease-out-soft",
          "data-[starting-style]:[&_path]:[stroke-dashoffset:24] data-[ending-style]:[&_path]:[stroke-dashoffset:24] data-[ending-style]:[&_path]:duration-120",
        )}
      >
        <IconCheck aria-hidden stroke={3} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
