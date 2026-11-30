"use client";

import { NavigationMenu as NavigationMenuPrimitive } from "@base-ui/react/navigation-menu";
import { IconChevronDown } from "@tabler/icons-react";
import { cva } from "class-variance-authority";
import * as React from "react";

import {
  useSlidingHighlight,
  useSyncHighlight,
  useSyncOnAttributes,
} from "@/registry/ortaui/hooks/use-sliding-highlight";
import { cn } from "@/registry/ortaui/lib/utils";

/**
 * One highlight that follows the pointer and keyboard focus over `itemSelector`
 * and rests on `restSelector` (open trigger, current link) when nothing is hovered.
 */
function useHoverHighlight(
  axis: "x" | "y",
  itemSelector: string,
  restSelector: string,
) {
  const { containerRef, highlightRef, moveTo, sync } = useSlidingHighlight<
    HTMLElement,
    HTMLSpanElement
  >({ axis, restSelector });
  const hovering = React.useRef(false);
  useSyncHighlight(containerRef, sync, []);
  const syncIfIdle = React.useCallback(() => {
    if (!hovering.current) sync();
  }, [sync]);
  useSyncOnAttributes(containerRef, syncIfIdle, [
    "data-popup-open",
    "data-active",
  ]);

  const follow = (e: React.SyntheticEvent) => {
    const hit = (e.target as HTMLElement).closest<HTMLElement>(itemSelector);
    if (hit && containerRef.current?.contains(hit)) {
      hovering.current = true;
      moveTo(hit);
    }
  };
  const handlers = {
    onPointerOver: follow,
    onFocus: follow,
    onPointerLeave: () => {
      hovering.current = false;
      sync();
    },
    onBlur: (e: React.FocusEvent) => {
      if (!containerRef.current?.contains(e.relatedTarget as Node | null)) {
        hovering.current = false;
        sync();
      }
    },
  };
  return { containerRef, highlightRef, handlers };
}

const TOP_ITEM =
  "[data-slot=navigation-menu-trigger],[data-slot=navigation-menu-link]";

/**
 * Root plus its popup. A sliding highlight follows the triggers and links
 * and rests on the open trigger or the current page.
 */
function NavigationMenu({
  align = "start",
  className,
  children,
  ...props
}: NavigationMenuPrimitive.Root.Props &
  Pick<NavigationMenuPrimitive.Positioner.Props, "align">) {
  const { containerRef, highlightRef, handlers } = useHoverHighlight(
    "x",
    TOP_ITEM,
    "[data-popup-open],[data-slot=navigation-menu-link][data-active]",
  );
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      ref={containerRef as React.Ref<HTMLElement>}
      className={cn(
        "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
        className,
      )}
      {...props}
      {...handlers}
    >
      <span
        ref={highlightRef}
        data-slot="navigation-menu-highlight"
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-0 rounded-full bg-default-hover opacity-0 transition-[transform,width,opacity] duration-250 ease-out-soft"
      />
      {children}
      <NavigationMenuPositioner align={align} />
    </NavigationMenuPrimitive.Root>
  );
}

function NavigationMenuList({
  className,
  ...props
}: NavigationMenuPrimitive.List.Props) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={cn("flex flex-1 list-none items-center gap-0.5", className)}
      {...props}
    />
  );
}

function NavigationMenuItem({
  className,
  ...props
}: NavigationMenuPrimitive.Item.Props) {
  return (
    <NavigationMenuPrimitive.Item
      data-slot="navigation-menu-item"
      className={cn("relative", className)}
      {...props}
    />
  );
}

/** Shared by triggers and bar links. */
const triggerStyle = cva(
  "group/navigation-menu-trigger relative z-10 inline-flex h-9 w-max cursor-pointer items-center justify-center gap-1 rounded-full px-4 font-medium text-muted-foreground text-sm transition-colors duration-200 hover:text-foreground outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-focus data-[active]:text-foreground data-[popup-open]:text-foreground disabled:pointer-events-none disabled:opacity-50",
);

function NavigationMenuTrigger({
  className,
  children,
  ...props
}: NavigationMenuPrimitive.Trigger.Props) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={cn(triggerStyle(), className)}
      {...props}
    >
      {children}
      <IconChevronDown
        aria-hidden
        className="size-3.5 transition-transform duration-250 ease-out-soft group-data-[popup-open]/navigation-menu-trigger:rotate-180"
      />
    </NavigationMenuPrimitive.Trigger>
  );
}

/** Holds its own highlight that slides between the links inside the panel. */
function NavigationMenuContent({
  className,
  children,
  ...props
}: NavigationMenuPrimitive.Content.Props) {
  const { containerRef, highlightRef, handlers } = useHoverHighlight(
    "y",
    "[data-slot=navigation-menu-link]",
    "[data-slot=navigation-menu-link][data-active]",
  );
  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      className={cn(
        "h-full w-auto p-2 transition-[opacity,transform,translate] duration-250 ease-out-soft",
        "data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
        "data-[starting-style]:data-[activation-direction=left]:-translate-x-1/2 data-[starting-style]:data-[activation-direction=right]:translate-x-1/2",
        "data-[ending-style]:data-[activation-direction=left]:translate-x-1/2 data-[ending-style]:data-[activation-direction=right]:-translate-x-1/2",
        className,
      )}
      {...props}
    >
      <div
        ref={containerRef as React.Ref<HTMLDivElement>}
        className="relative"
        {...handlers}
      >
        <span
          ref={highlightRef}
          data-slot="navigation-menu-content-highlight"
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-0 rounded-xl bg-default-hover opacity-0 transition-[transform,height,opacity] duration-250 ease-out-soft"
        />
        {children}
      </div>
    </NavigationMenuPrimitive.Content>
  );
}

function NavigationMenuPositioner({
  className,
  side = "bottom",
  sideOffset = 8,
  align = "start",
  alignOffset = 0,
  ...props
}: NavigationMenuPrimitive.Positioner.Props) {
  return (
    <NavigationMenuPrimitive.Portal>
      <NavigationMenuPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        className={cn(
          "isolate z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) outline-none transition-[top,left,right,bottom] duration-250 ease-out-soft data-[instant]:transition-none",
          className,
        )}
        {...props}
      >
        <NavigationMenuPrimitive.Popup
          data-slot="navigation-menu-popup"
          className={cn(
            "relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) rounded-3xl border border-border bg-overlay text-overlay-foreground shadow-overlay outline-none",
            "transition-[width,height] duration-250 ease-out-soft data-closed:duration-160",
            "data-open:animate-in data-open:fade-in-0 data-open:zoom-in-[0.97] data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-[0.97]",
            "data-[side=bottom]:slide-in-from-top-[6px] data-[side=top]:slide-in-from-bottom-[6px]",
          )}
        >
          <NavigationMenuPrimitive.Viewport className="relative size-full overflow-hidden rounded-3xl" />
        </NavigationMenuPrimitive.Popup>
      </NavigationMenuPrimitive.Positioner>
    </NavigationMenuPrimitive.Portal>
  );
}

/**
 * A link. `variant="panel"` (default) is for inside a panel; `variant="bar"`
 * is a plain top-level link that sits next to the triggers.
 */
function NavigationMenuLink({
  className,
  variant = "panel",
  ...props
}: NavigationMenuPrimitive.Link.Props & { variant?: "panel" | "bar" }) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      data-variant={variant}
      className={cn(
        variant === "bar"
          ? triggerStyle()
          : "relative z-10 flex cursor-pointer flex-col gap-0.5 rounded-xl px-3 py-2 text-muted-foreground text-sm font-medium transition-colors duration-200 hover:text-foreground outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-focus data-[active]:text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuPositioner,
  NavigationMenuTrigger,
};
