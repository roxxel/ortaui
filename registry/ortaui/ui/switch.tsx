"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";

import { cn } from "@/registry/ortaui/lib/utils";

function Switch({ className, ...props }: SwitchPrimitive.Root.Props) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "peer relative inline-flex h-6 w-10 shrink-0 cursor-pointer items-center rounded-full border border-transparent",
        "transition-[background-color] duration-200 after:absolute after:-inset-x-2 after:-inset-y-1",
        // neutral track; colour marks only the "on" thumb
        "data-[checked]:bg-primary/20 data-[unchecked]:bg-foreground/12",
        "outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-focus",
        "aria-invalid:border-destructive data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block size-5 rounded-full shadow-xs transition-[translate,background-color] duration-200 ease-out-soft",
          "data-[checked]:translate-x-[calc(100%-2px)] data-[checked]:bg-primary",
          "data-[unchecked]:translate-x-px data-[unchecked]:bg-foreground/45",
        )}
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
