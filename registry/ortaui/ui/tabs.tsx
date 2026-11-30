"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";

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

function Tabs({ className, ...props }: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn("flex flex-col gap-3", className)}
      {...props}
    />
  );
}

/**
 * Pill track with one sliding highlight that rests on the active tab.
 * Tabs activate on focus, so arrow keys and clicks both move it.
 */
function TabsList({
  className,
  children,
  activateOnFocus = true,
  surface,
  ...props
}: TabsPrimitive.List.Props & {
  /** Look on a surface: unset = auto (raised inside `[data-surface]`), "raised" forces it, "default" opts out. */
  surface?: SurfaceLook;
}) {
  const { containerRef, highlightRef, sync } = useSlidingHighlight<
    HTMLDivElement,
    HTMLSpanElement
  >({ axis: "x", restSelector: '[role="tab"][data-active]' });
  useSyncHighlight(containerRef, sync, []);
  useSyncOnAttributes(containerRef, sync, ["data-active"]);

  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      {...surfaceLook(surface)}
      ref={containerRef}
      activateOnFocus={activateOnFocus}
      className={cn(
        "group/tabs-list relative inline-flex w-fit items-center gap-0.5 rounded-full border border-transparent bg-default p-1",
        raisedFill,
        raisedBorderStatic,
        className,
      )}
      {...props}
    >
      <span
        ref={highlightRef}
        data-slot="tabs-highlight"
        aria-hidden
        className={cn(
          "pointer-events-none absolute top-1 bottom-1 left-0 w-0 rounded-full bg-segment opacity-0 shadow-[0_1px_2px_#23222a1f] transition-[transform,width,opacity] duration-250 ease-out-soft",
          // on a surface the track is page-filled, so the pill steps to accent
          "in-data-[surface]:not-in-data-[panel]:not-group-data-[surface-look=default]/tabs-list:bg-default-hover in-data-[surface]:not-in-data-[panel]:not-group-data-[surface-look=default]/tabs-list:shadow-none group-data-[surface-look=raised]/tabs-list:bg-default-hover group-data-[surface-look=raised]/tabs-list:shadow-none",
        )}
      />
      {children}
    </TabsPrimitive.List>
  );
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "relative z-10 inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-3.5 py-1.5 text-muted-foreground text-sm font-medium",
        "outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-focus",
        "transition-colors duration-200 hover:text-foreground data-[active]:text-foreground",
        "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 data-[disabled]:hover:text-muted-foreground",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  );
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn("text-sm font-medium", className)}
      {...props}
    />
  );
}

export { Tabs, TabsContent, TabsList, TabsTrigger };
