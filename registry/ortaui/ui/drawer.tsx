"use client";

import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer";
import * as React from "react";

import { cn } from "@/registry/ortaui/lib/utils";

type DrawerDirection = "bottom" | "top" | "left" | "right";

const swipeDirection = {
  bottom: "down",
  top: "up",
  left: "left",
  right: "right",
} as const;

const DrawerDirectionContext = React.createContext<DrawerDirection>("bottom");

/** Swipe-to-dismiss panel on Base UI Drawer. `direction` is the edge it slides from. */
function Drawer({
  direction = "bottom",
  ...props
}: Omit<DrawerPrimitive.Root.Props, "swipeDirection"> & {
  direction?: DrawerDirection;
}) {
  return (
    <DrawerDirectionContext.Provider value={direction}>
      <DrawerPrimitive.Root
        swipeDirection={swipeDirection[direction]}
        {...props}
      />
    </DrawerDirectionContext.Provider>
  );
}

const DrawerTrigger = DrawerPrimitive.Trigger;
const DrawerClose = DrawerPrimitive.Close;
const DrawerPortal = DrawerPrimitive.Portal;

function DrawerOverlay({
  className,
  ...props
}: DrawerPrimitive.Backdrop.Props) {
  return (
    <DrawerPrimitive.Backdrop
      data-slot="drawer-overlay"
      className={cn(
        "fixed inset-0 z-50 min-h-dvh bg-backdrop backdrop-blur-[6px]",
        "opacity-[calc(.94*(1-var(--drawer-swipe-progress)))] transition-opacity duration-300 ease-out-soft",
        "data-[swiping]:duration-0 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 data-[ending-style]:duration-200",
        className,
      )}
      {...props}
    />
  );
}

const popupSide = {
  bottom:
    "max-h-[85svh] w-full rounded-t-3xl border-t [transform:translateY(var(--drawer-swipe-movement-y))] data-[starting-style]:[transform:translateY(100%)] data-[ending-style]:[transform:translateY(100%)]",
  top: "max-h-[85svh] w-full rounded-b-3xl border-b [transform:translateY(var(--drawer-swipe-movement-y))] data-[starting-style]:[transform:translateY(-100%)] data-[ending-style]:[transform:translateY(-100%)]",
  right:
    "h-full w-3/4 max-w-sm rounded-l-3xl border-l [transform:translateX(var(--drawer-swipe-movement-x))] data-[starting-style]:[transform:translateX(100%)] data-[ending-style]:[transform:translateX(100%)]",
  left: "h-full w-3/4 max-w-sm rounded-r-3xl border-r [transform:translateX(var(--drawer-swipe-movement-x))] data-[starting-style]:[transform:translateX(-100%)] data-[ending-style]:[transform:translateX(-100%)]",
} as const;

const viewportSide = {
  bottom: "items-end justify-center",
  top: "items-start justify-center",
  right: "items-stretch justify-end",
  left: "items-stretch justify-start",
} as const;

function DrawerContent({
  className,
  children,
  handle,
  ...props
}: DrawerPrimitive.Popup.Props & {
  /** Show the grab handle. Defaults to true for the bottom drawer. */
  handle?: boolean;
}) {
  const direction = React.useContext(DrawerDirectionContext);
  const showHandle = handle ?? direction === "bottom";
  return (
    <DrawerPortal>
      <DrawerOverlay />
      <DrawerPrimitive.Viewport
        data-slot="drawer-viewport"
        className={cn("fixed inset-0 z-50 flex", viewportSide[direction])}
      >
        <DrawerPrimitive.Popup
          data-slot="drawer-content"
          data-panel=""
          data-direction={direction}
          className={cn(
            "flex touch-auto flex-col overflow-y-auto overscroll-contain border-border bg-overlay [--field-focus:var(--field)] p-6 text-foreground shadow-overlay outline-none",
            "transition-transform duration-300 ease-out-soft data-[swiping]:select-none data-[swiping]:duration-0 data-[ending-style]:duration-200",
            popupSide[direction],
            className,
          )}
          {...props}
        >
          {showHandle ? (
            <div
              aria-hidden
              className="mx-auto mb-4 h-1.5 w-12 shrink-0 rounded-full bg-border"
            />
          ) : null}
          <DrawerPrimitive.Content className="mx-auto grid w-full max-w-lg gap-4">
            {children}
          </DrawerPrimitive.Content>
        </DrawerPrimitive.Popup>
      </DrawerPrimitive.Viewport>
    </DrawerPortal>
  );
}

function DrawerHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-header"
      className={cn("grid gap-1.5", className)}
      {...props}
    />
  );
}

function DrawerFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn("mt-auto flex flex-col gap-2", className)}
      {...props}
    />
  );
}

function DrawerTitle({ className, ...props }: DrawerPrimitive.Title.Props) {
  return (
    <DrawerPrimitive.Title
      data-slot="drawer-title"
      className={cn(
        "text-foreground text-xl font-medium tracking-tight",
        className,
      )}
      {...props}
    />
  );
}

function DrawerDescription({
  className,
  ...props
}: DrawerPrimitive.Description.Props) {
  return (
    <DrawerPrimitive.Description
      data-slot="drawer-description"
      className={cn("font-normal text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}

export type { DrawerDirection };
export {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerOverlay,
  DrawerPortal,
  DrawerTitle,
  DrawerTrigger,
};
