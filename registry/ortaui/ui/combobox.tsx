"use client";

import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";
import { IconCheck, IconChevronDown, IconX } from "@tabler/icons-react";
import * as React from "react";

import {
  useFollowHighlighted,
  useSlidingHighlight,
} from "@/registry/ortaui/hooks/use-sliding-highlight";
import {
  raisedFill,
  raisedWithinBorder,
  type SurfaceLook,
  surfaceLook,
} from "@/registry/ortaui/lib/surface-look";
import { cn } from "@/registry/ortaui/lib/utils";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/registry/ortaui/ui/input-group";

const Combobox = ComboboxPrimitive.Root;

function ComboboxValue({ ...props }: ComboboxPrimitive.Value.Props) {
  return <ComboboxPrimitive.Value data-slot="combobox-value" {...props} />;
}

/** Chevron button that rotates while the popup is open. */
function ComboboxTrigger({
  className,
  children,
  ...props
}: ComboboxPrimitive.Trigger.Props) {
  return (
    <ComboboxPrimitive.Trigger
      data-slot="combobox-trigger"
      className={cn("group/combobox-trigger", className)}
      {...props}
    >
      {children}
      <IconChevronDown
        aria-hidden
        className="pointer-events-none size-4 text-muted-foreground/80 transition-transform duration-250 group-data-[popup-open]/combobox-trigger:rotate-180"
      />
    </ComboboxPrimitive.Trigger>
  );
}

function ComboboxClear({ className, ...props }: ComboboxPrimitive.Clear.Props) {
  return (
    <ComboboxPrimitive.Clear
      data-slot="combobox-clear"
      render={<InputGroupButton size="icon-xs" aria-label="Clear" />}
      className={cn(className)}
      {...props}
    >
      <IconX aria-hidden className="pointer-events-none" />
    </ComboboxPrimitive.Clear>
  );
}

/** Pill input with an optional chevron trigger and clear button, on input-group. */
function ComboboxInput({
  className,
  children,
  disabled = false,
  showTrigger = true,
  showClear = false,
  surface,
  ...props
}: Omit<ComboboxPrimitive.Input.Props, "className"> & {
  /** Classes for the pill wrapper. */
  className?: string;
  showTrigger?: boolean;
  showClear?: boolean;
  /** Look on a surface: unset = auto (raised inside `[data-surface]`), "raised" forces it, "default" opts out. */
  surface?: SurfaceLook;
}) {
  return (
    <InputGroup className={className} surface={surface}>
      <ComboboxPrimitive.Input
        render={<InputGroupInput disabled={disabled} />}
        {...props}
      />
      <InputGroupAddon align="inline-end">
        {showTrigger && (
          <InputGroupButton
            size="icon-xs"
            variant="ghost"
            render={<ComboboxTrigger />}
            data-slot="input-group-button"
            aria-label="Toggle options"
            className="group-has-data-[slot=combobox-clear]/input-group:hidden data-[pressed]:bg-transparent"
            disabled={disabled}
          />
        )}
        {showClear && <ComboboxClear disabled={disabled} />}
      </InputGroupAddon>
      {children}
    </InputGroup>
  );
}

/**
 * Animated popup with the Select menu motion. It sets `data-surface`, so an
 * input placed inside it (`<ComboboxInput />` before the list) takes the raised look.
 */
function ComboboxContent({
  className,
  side = "bottom",
  sideOffset = 8,
  align = "start",
  alignOffset = 0,
  anchor,
  ...props
}: ComboboxPrimitive.Popup.Props &
  Pick<
    ComboboxPrimitive.Positioner.Props,
    "side" | "align" | "sideOffset" | "alignOffset" | "anchor"
  >) {
  return (
    <ComboboxPrimitive.Portal>
      <ComboboxPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className="isolate z-50 outline-none"
      >
        <ComboboxPrimitive.Popup
          data-slot="combobox-content"
          data-panel=""
          className={cn(
            "group/combobox-content relative flex max-h-[min(24rem,var(--available-height))] w-(--anchor-width) max-w-(--available-width) min-w-(--anchor-width) origin-(--transform-origin) flex-col overflow-hidden rounded-3xl border border-border bg-overlay text-overlay-foreground shadow-overlay outline-none",
            "data-open:animate-in data-open:fade-in-0 data-open:zoom-in-[0.97] data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-[0.97] duration-160 ease-out-soft",
            "data-[side=bottom]:slide-in-from-top-[6px] data-[side=top]:slide-in-from-bottom-[6px] data-[side=left]:slide-in-from-right-[6px] data-[side=right]:slide-in-from-left-[6px] data-[side=inline-start]:slide-in-from-right-[6px] data-[side=inline-end]:slide-in-from-left-[6px]",
            "*:data-[slot=input-group]:m-2 *:data-[slot=input-group]:mb-0",
            className,
          )}
          {...props}
        />
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  );
}

/**
 * The list plus its one sliding highlight. The scroll container is a wrapper,
 * so the highlight scrolls with the items and works with render-function children.
 */
function ComboboxList({ className, ...props }: ComboboxPrimitive.List.Props) {
  const { containerRef, highlightRef, moveTo } = useSlidingHighlight<
    HTMLDivElement,
    HTMLSpanElement
  >({ axis: "y" });
  useFollowHighlighted(containerRef, moveTo);

  // Filtering can remove the highlighted row: hide the highlight until another is set.
  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const mo = new MutationObserver(() => {
      if (!el.querySelector("[data-highlighted]")) moveTo(null);
    });
    mo.observe(el, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, [containerRef, moveTo]);

  return (
    <div
      ref={containerRef}
      data-slot="combobox-scroller"
      className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain p-2 group-data-[empty]/combobox-content:p-0"
    >
      <span
        ref={highlightRef}
        data-slot="combobox-highlight"
        aria-hidden
        className="pointer-events-none absolute inset-x-2 top-0 h-0 rounded-xl bg-default-hover opacity-0 transition-[transform,height,opacity] duration-250 ease-out-soft"
      />
      <ComboboxPrimitive.List
        data-slot="combobox-list"
        className={cn("outline-none", className)}
        {...props}
      />
    </div>
  );
}

function ComboboxItem({
  className,
  children,
  ...props
}: ComboboxPrimitive.Item.Props) {
  return (
    <ComboboxPrimitive.Item
      data-slot="combobox-item"
      className={cn(
        "relative flex min-h-[42px] w-full cursor-pointer select-none items-center gap-3 rounded-xl px-3 text-muted-foreground text-sm font-medium outline-none",
        "transition-colors duration-160 data-[highlighted]:text-foreground data-[selected]:text-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      {children}
      <ComboboxPrimitive.ItemIndicator className="ml-auto">
        <IconCheck aria-hidden />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  );
}

function ComboboxGroup({ className, ...props }: ComboboxPrimitive.Group.Props) {
  return (
    <ComboboxPrimitive.Group
      data-slot="combobox-group"
      className={cn(className)}
      {...props}
    />
  );
}

function ComboboxLabel({
  className,
  ...props
}: ComboboxPrimitive.GroupLabel.Props) {
  return (
    <ComboboxPrimitive.GroupLabel
      data-slot="combobox-label"
      className={cn(
        "px-3 py-1.5 text-xs font-medium tracking-wide text-muted-foreground/80",
        className,
      )}
      {...props}
    />
  );
}

function ComboboxCollection({ ...props }: ComboboxPrimitive.Collection.Props) {
  return (
    <ComboboxPrimitive.Collection data-slot="combobox-collection" {...props} />
  );
}

function ComboboxEmpty({ className, ...props }: ComboboxPrimitive.Empty.Props) {
  return (
    <ComboboxPrimitive.Empty
      data-slot="combobox-empty"
      className={cn(
        "hidden w-full justify-center px-3 py-4 text-center text-sm font-medium text-muted-foreground group-data-[empty]/combobox-content:flex",
        className,
      )}
      {...props}
    />
  );
}

function ComboboxSeparator({
  className,
  ...props
}: ComboboxPrimitive.Separator.Props) {
  return (
    <ComboboxPrimitive.Separator
      data-slot="combobox-separator"
      className={cn("pointer-events-none mx-3 my-1 h-px bg-border", className)}
      {...props}
    />
  );
}

/** Multiple mode: the pill field that holds the chips and the input. Pass its ref from `useComboboxAnchor` to `ComboboxContent anchor`. */
function ComboboxChips({
  className,
  surface,
  ...props
}: React.ComponentPropsWithRef<typeof ComboboxPrimitive.Chips> &
  ComboboxPrimitive.Chips.Props & {
    /** Look on a surface: unset = auto (raised inside `[data-surface]`), "raised" forces it, "default" opts out. */
    surface?: SurfaceLook;
  }) {
  return (
    <ComboboxPrimitive.Chips
      data-slot="combobox-chips"
      {...surfaceLook(surface)}
      className={cn(
        "group/combobox-chips flex min-h-12 w-full flex-wrap items-center gap-1.5 rounded-2xl border border-transparent bg-field px-3 py-1.5 text-sm transition-[border-color,background-color] duration-200",
        "focus-within:border-foreground/30 focus-within:bg-field-focus has-aria-invalid:border-destructive has-data-[slot=combobox-chip]:px-2 has-[:disabled]:opacity-50",
        raisedFill,
        raisedWithinBorder,
        className,
      )}
      {...props}
    />
  );
}

function ComboboxChip({
  className,
  children,
  showRemove = true,
  ...props
}: ComboboxPrimitive.Chip.Props & {
  showRemove?: boolean;
}) {
  return (
    <ComboboxPrimitive.Chip
      data-slot="combobox-chip"
      className={cn(
        "flex h-7 w-fit items-center gap-1 rounded-full border border-border bg-surface pr-1 pl-3 text-[13px] font-medium whitespace-nowrap text-foreground",
        "group-focus-within/combobox-chips:bg-default in-data-[surface]:not-in-data-[panel]:not-group-data-[surface-look=default]/combobox-chips:bg-default group-data-[surface-look=raised]/combobox-chips:bg-default",
        "data-[highlighted]:bg-default-hover has-[:disabled]:pointer-events-none has-[:disabled]:opacity-50",
        !showRemove && "pr-3",
        className,
      )}
      {...props}
    >
      {children}
      {showRemove && (
        <ComboboxPrimitive.ChipRemove
          data-slot="combobox-chip-remove"
          aria-label="Remove"
          className="grid size-5 cursor-pointer place-items-center rounded-full opacity-70 outline-none transition-[opacity,background-color] duration-160 hover:bg-default-hover hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          <IconX aria-hidden className="pointer-events-none size-3" />
        </ComboboxPrimitive.ChipRemove>
      )}
    </ComboboxPrimitive.Chip>
  );
}

function ComboboxChipsInput({
  className,
  ...props
}: ComboboxPrimitive.Input.Props) {
  return (
    <ComboboxPrimitive.Input
      data-slot="combobox-chip-input"
      className={cn(
        "min-w-16 flex-1 bg-transparent px-1 py-1 outline-none placeholder:text-muted-foreground/80",
        className,
      )}
      {...props}
    />
  );
}

function useComboboxAnchor() {
  return React.useRef<HTMLDivElement | null>(null);
}

export {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxClear,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
};
