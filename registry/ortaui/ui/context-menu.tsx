"use client";

import { ContextMenu as MenuPrimitive } from "@base-ui/react/context-menu";
import { IconCheck, IconChevronRight } from "@tabler/icons-react";
import type * as React from "react";

import {
  useFollowHighlighted,
  useSlidingHighlight,
} from "@/registry/ortaui/hooks/use-sliding-highlight";
import { cn } from "@/registry/ortaui/lib/utils";

const ContextMenu = MenuPrimitive.Root;
/** The region that opens the menu on right click / long press. */
const ContextMenuTrigger = MenuPrimitive.Trigger;
const ContextMenuGroup = MenuPrimitive.Group;
const ContextMenuRadioGroup = MenuPrimitive.RadioGroup;
const ContextMenuSub = MenuPrimitive.SubmenuRoot;

/** The list inside the popup: owns the one sliding highlight (mounted only while the menu is open). */
function MenuList({ children }: { children: React.ReactNode }) {
  const { containerRef, highlightRef, moveTo } = useSlidingHighlight<
    HTMLDivElement,
    HTMLSpanElement
  >({ axis: "y" });
  useFollowHighlighted(containerRef, moveTo);
  return (
    <div ref={containerRef} className="relative p-2">
      <span
        ref={highlightRef}
        data-slot="context-menu-highlight"
        aria-hidden
        className="pointer-events-none absolute inset-x-2 top-0 h-0 rounded-xl bg-default-hover opacity-0 transition-[transform,height,opacity] duration-250 ease-out-soft"
      />
      {children}
    </div>
  );
}

/**
 * The popup plus its one sliding highlight. 160ms translateY(6px) scale(.97)
 * from the corner nearest the trigger, highlight following hover and keyboard.
 */
function ContextMenuContent({
  className,
  children,
  align,
  side,
  sideOffset = 4,
  alignOffset,
  ...props
}: MenuPrimitive.Popup.Props &
  Pick<
    MenuPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className="z-50 outline-none"
      >
        <MenuPrimitive.Popup
          data-slot="context-menu-content"
          className={cn(
            "min-w-56 origin-(--transform-origin) overflow-hidden rounded-3xl border border-border bg-overlay text-overlay-foreground shadow-overlay outline-none",
            "data-open:animate-in data-open:fade-in-0 data-open:zoom-in-[0.97] data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-[0.97] duration-160 ease-out-soft",
            "data-[side=bottom]:slide-in-from-top-[6px] data-[side=top]:slide-in-from-bottom-[6px] data-[side=left]:slide-in-from-right-[6px] data-[side=right]:slide-in-from-left-[6px] data-[side=inline-start]:slide-in-from-right-[6px] data-[side=inline-end]:slide-in-from-left-[6px]",
            className,
          )}
          {...props}
        >
          <MenuList>{children}</MenuList>
        </MenuPrimitive.Popup>
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

const itemClass =
  "relative flex min-h-[42px] cursor-pointer select-none items-center gap-3 rounded-xl px-3 text-muted-foreground text-sm font-medium outline-none transition-colors duration-160 data-[highlighted]:text-foreground data-[popup-open]:text-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";

function ContextMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: MenuPrimitive.Item.Props & {
  inset?: boolean;
  variant?: "default" | "destructive";
}) {
  return (
    <MenuPrimitive.Item
      data-slot="context-menu-item"
      data-variant={variant}
      className={cn(
        itemClass,
        inset && "pl-9",
        variant === "destructive" &&
          "text-destructive data-[highlighted]:text-destructive",
        className,
      )}
      {...props}
    />
  );
}

/** A menu item that is a link: `<ContextMenuLinkItem render={<Link href="..." />}>`. */
function ContextMenuLinkItem({
  className,
  ...props
}: MenuPrimitive.LinkItem.Props) {
  return (
    <MenuPrimitive.LinkItem
      data-slot="context-menu-item"
      closeOnClick
      className={cn(itemClass, className)}
      {...props}
    />
  );
}

function ContextMenuCheckboxItem({
  className,
  children,
  ...props
}: MenuPrimitive.CheckboxItem.Props) {
  return (
    <MenuPrimitive.CheckboxItem
      data-slot="context-menu-checkbox-item"
      className={cn(itemClass, "data-[checked]:text-foreground", className)}
      {...props}
    >
      {children}
      <MenuPrimitive.CheckboxItemIndicator className="ml-auto">
        <IconCheck aria-hidden />
      </MenuPrimitive.CheckboxItemIndicator>
    </MenuPrimitive.CheckboxItem>
  );
}

/** Radio-style item with a check on the selected one. */
function ContextMenuRadioItem({
  className,
  children,
  ...props
}: MenuPrimitive.RadioItem.Props) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="context-menu-radio-item"
      className={cn(itemClass, "data-[checked]:text-foreground", className)}
      {...props}
    >
      {children}
      <MenuPrimitive.RadioItemIndicator className="ml-auto">
        <IconCheck aria-hidden />
      </MenuPrimitive.RadioItemIndicator>
    </MenuPrimitive.RadioItem>
  );
}

function ContextMenuSubTrigger({
  className,
  children,
  ...props
}: MenuPrimitive.SubmenuTrigger.Props) {
  return (
    <MenuPrimitive.SubmenuTrigger
      data-slot="context-menu-sub-trigger"
      className={cn(itemClass, className)}
      {...props}
    >
      {children}
      <IconChevronRight aria-hidden className="ml-auto" />
    </MenuPrimitive.SubmenuTrigger>
  );
}

function ContextMenuSubContent({
  className,
  side = "right",
  sideOffset = 4,
  alignOffset = -8,
  ...props
}: React.ComponentProps<typeof ContextMenuContent>) {
  return (
    <ContextMenuContent
      data-slot="context-menu-sub-content"
      side={side}
      sideOffset={sideOffset}
      alignOffset={alignOffset}
      className={className}
      {...props}
    />
  );
}

function ContextMenuLabel({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="context-menu-label"
      className={cn(
        "px-3 py-1.5 text-xs font-medium tracking-wide text-muted-foreground/80",
        className,
      )}
      {...props}
    />
  );
}

function ContextMenuSeparator({
  className,
  ...props
}: MenuPrimitive.Separator.Props) {
  return (
    <MenuPrimitive.Separator
      data-slot="context-menu-separator"
      className={cn("-mx-2 my-2 h-px bg-border", className)}
      {...props}
    />
  );
}

function ContextMenuShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="context-menu-shortcut"
      className={cn(
        "ml-auto text-xs font-medium text-muted-foreground/80",
        className,
      )}
      {...props}
    />
  );
}

export {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuLinkItem,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
};
