"use client";

import { PreviewCard as HoverCardPrimitive } from "@base-ui/react/preview-card";

import { cn } from "@/registry/ortaui/lib/utils";

const HoverCard = HoverCardPrimitive.Root;
const HoverCardTrigger = HoverCardPrimitive.Trigger;

/** Menu motion, for rich previews that open on hover or focus. */
function HoverCardContent({
  className,
  align = "center",
  side = "bottom",
  sideOffset = 8,
  alignOffset = 0,
  ...props
}: HoverCardPrimitive.Popup.Props &
  Pick<
    HoverCardPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >) {
  return (
    <HoverCardPrimitive.Portal>
      <HoverCardPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className="z-50 outline-none"
      >
        <HoverCardPrimitive.Popup
          data-slot="hover-card-content"
          data-panel=""
          className={cn(
            "w-64 origin-(--transform-origin) rounded-3xl border border-border bg-overlay p-4 text-overlay-foreground shadow-overlay outline-none",
            "data-open:animate-in data-open:fade-in-0 data-open:zoom-in-[0.97] data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-[0.97] duration-160 ease-out-soft",
            "data-[side=bottom]:slide-in-from-top-[6px] data-[side=top]:slide-in-from-bottom-[6px] data-[side=left]:slide-in-from-right-[6px] data-[side=right]:slide-in-from-left-[6px] data-[side=inline-start]:slide-in-from-right-[6px] data-[side=inline-end]:slide-in-from-left-[6px]",
            className,
          )}
          {...props}
        />
      </HoverCardPrimitive.Positioner>
    </HoverCardPrimitive.Portal>
  );
}

export { HoverCard, HoverCardContent, HoverCardTrigger };
