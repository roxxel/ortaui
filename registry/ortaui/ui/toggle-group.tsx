"use client";

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import * as React from "react";

import {
  useSlidingHighlight,
  useSyncHighlight,
  useSyncOnAttributes,
} from "@/registry/ortaui/hooks/use-sliding-highlight";
import {
  raisedBorderStatic,
  raisedFill,
  type SurfaceLook,
  surfaceLook,
} from "@/registry/ortaui/lib/surface-look";
import { cn } from "@/registry/ortaui/lib/utils";

type Size = "sm" | "md";
const SizeContext = React.createContext<Size>("md");

/**
 * Pill track of toggles. With a single selection (default) one highlight slides
 * to the pressed item; with `multiple` every pressed item gets its own fill.
 */
function ToggleGroup({
  className,
  children,
  size = "md",
  multiple = false,
  surface,
  ...props
}: ToggleGroupPrimitive.Props & {
  size?: Size;
  /** Look on a surface: unset = auto (raised inside `[data-surface]`), "raised" forces it, "default" opts out. */
  surface?: SurfaceLook;
}) {
  const { containerRef, highlightRef, sync } = useSlidingHighlight<
    HTMLDivElement,
    HTMLSpanElement
  >({ axis: "x", restSelector: "[data-pressed]" });
  useSyncHighlight(containerRef, sync, [multiple]);
  useSyncOnAttributes(containerRef, sync, ["data-pressed"]);

  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      data-multiple={multiple ? "" : undefined}
      {...surfaceLook(surface)}
      ref={containerRef}
      multiple={multiple}
      className={cn(
        "group/toggle-group relative inline-flex w-fit items-center gap-0.5 rounded-full border border-transparent bg-default p-1",
        raisedFill,
        raisedBorderStatic,
        className,
      )}
      {...props}
    >
      {multiple ? null : (
        <span
          ref={highlightRef}
          data-slot="toggle-group-highlight"
          aria-hidden
          className={cn(
            "pointer-events-none absolute top-1 bottom-1 left-0 w-0 rounded-full bg-segment opacity-0 shadow-[0_1px_2px_#23222a1f] transition-[transform,width,opacity] duration-250 ease-out-soft",
            // on a surface the track is page-filled, so the pill steps to accent
            "in-data-[surface]:not-in-data-[panel]:not-group-data-[surface-look=default]/toggle-group:bg-default-hover in-data-[surface]:not-in-data-[panel]:not-group-data-[surface-look=default]/toggle-group:shadow-none group-data-[surface-look=raised]/toggle-group:bg-default-hover group-data-[surface-look=raised]/toggle-group:shadow-none",
          )}
        />
      )}
      <SizeContext.Provider value={size}>{children}</SizeContext.Provider>
    </ToggleGroupPrimitive>
  );
}

function ToggleGroupItem({
  className,
  size,
  ...props
}: TogglePrimitive.Props & { size?: Size }) {
  const groupSize = React.useContext(SizeContext);
  const s = size ?? groupSize;
  return (
    <TogglePrimitive
      data-slot="toggle-group-item"
      className={cn(
        "relative z-10 inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-full text-muted-foreground text-sm font-medium",
        "transition-[background-color,box-shadow,color] duration-200 hover:text-foreground data-[pressed]:text-foreground",
        "group-data-[multiple]/toggle-group:data-[pressed]:bg-segment group-data-[multiple]/toggle-group:data-[pressed]:shadow-[0_1px_2px_#23222a1f]",
        "in-data-[surface]:not-in-data-[panel]:not-group-data-[surface-look=default]/toggle-group:group-data-[multiple]/toggle-group:data-[pressed]:bg-default-hover in-data-[surface]:not-in-data-[panel]:not-group-data-[surface-look=default]/toggle-group:group-data-[multiple]/toggle-group:data-[pressed]:shadow-none group-data-[surface-look=raised]/toggle-group:group-data-[multiple]/toggle-group:data-[pressed]:bg-default-hover group-data-[surface-look=raised]/toggle-group:group-data-[multiple]/toggle-group:data-[pressed]:shadow-none",
        "outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-focus",
        "disabled:pointer-events-none disabled:opacity-40",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        s === "sm" ? "h-7 px-3" : "h-8 px-3.5",
        className,
      )}
      {...props}
    />
  );
}

export { ToggleGroup, ToggleGroupItem };
