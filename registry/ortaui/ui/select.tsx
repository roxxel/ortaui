"use client";

import { Select as SelectPrimitive } from "@base-ui/react/select";
import { IconCheck, IconChevronDown } from "@tabler/icons-react";
import type * as React from "react";

import {
  useFollowHighlighted,
  useSlidingHighlight,
} from "@/registry/ortaui/hooks/use-sliding-highlight";
import {
  type SurfaceLook,
  surfaceLook,
} from "@/registry/ortaui/lib/surface-look";
import { cn } from "@/registry/ortaui/lib/utils";

/** Stock Base UI root; `null` is a legal value (use it for "Any"). */
const Select = SelectPrimitive.Root;

function SelectGroup({ className, ...props }: SelectPrimitive.Group.Props) {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={cn("scroll-my-2", className)}
      {...props}
    />
  );
}

function SelectValue({ className, ...props }: SelectPrimitive.Value.Props) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn("flex flex-1 text-left", className)}
      {...props}
    />
  );
}

/** Pill trigger with a chevron that rotates while open. */
function SelectTrigger({
  className,
  children,
  surface,
  ...props
}: SelectPrimitive.Trigger.Props & {
  /** Hover fill on a surface: unset = auto (accent inside `[data-surface]`), "raised" forces it, "default" opts out. */
  surface?: SurfaceLook;
}) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      {...surfaceLook(surface)}
      className={cn(
        "group inline-flex min-h-[38px] w-fit cursor-pointer select-none items-center justify-between gap-3 whitespace-nowrap rounded-full border border-border bg-surface py-0 pr-3 pl-4 text-foreground text-sm font-medium",
        "transition-[background-color,border-color] duration-200 hover:bg-default-hover data-[popup-open]:bg-default-hover",
        // on a surface, muted would melt into the panel: hover and open step to accent
        "in-data-[surface]:not-in-data-[panel]:not-data-[surface-look=default]:hover:bg-default-hover in-data-[surface]:not-in-data-[panel]:not-data-[surface-look=default]:data-[popup-open]:bg-default-hover data-[surface-look=raised]:hover:bg-default-hover data-[surface-look=raised]:data-[popup-open]:bg-default-hover",
        "outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-focus",
        "data-[placeholder]:text-muted-foreground aria-invalid:border-destructive data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
        className,
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon className="inline-flex">
        <IconChevronDown
          aria-hidden
          className="size-4 text-muted-foreground/80 transition-transform duration-250 group-data-[popup-open]:rotate-180"
        />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

/**
 * The list plus its one sliding highlight. It follows whichever item Base UI
 * marks `data-highlighted` (keyboard or pointer).
 */
function SelectList({
  className,
  children,
  ...props
}: SelectPrimitive.List.Props) {
  const { containerRef, highlightRef, moveTo } = useSlidingHighlight<
    HTMLDivElement,
    HTMLSpanElement
  >({ axis: "y" });
  useFollowHighlighted(containerRef, moveTo);
  return (
    <SelectPrimitive.List
      ref={containerRef}
      className={cn(
        "relative max-h-[min(360px,var(--available-height))] overflow-y-auto p-2 outline-none",
        className,
      )}
      {...props}
    >
      <span
        ref={highlightRef}
        data-slot="select-highlight"
        aria-hidden
        className="pointer-events-none absolute inset-x-2 top-0 h-0 rounded-xl bg-default-hover opacity-0 transition-[transform,height,opacity] duration-250 ease-out-soft"
      />
      {children}
    </SelectPrimitive.List>
  );
}

/**
 * Animated menu: a 160ms transition between Base UI's `data-starting-style` /
 * `data-ending-style` and the open state, growing from the corner nearest the
 * trigger (`--transform-origin`). Base UI keeps the popup mounted until it ends.
 */
function SelectContent({
  className,
  children,
  side = "bottom",
  sideOffset = 8,
  align = "start",
  alignOffset = 0,
  ...props
}: SelectPrimitive.Popup.Props &
  Pick<
    SelectPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        alignItemWithTrigger={false}
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        className="z-50 outline-none"
      >
        <SelectPrimitive.Popup
          data-slot="select-content"
          className={cn(
            "w-60 min-w-(--anchor-width) origin-(--transform-origin) overflow-hidden rounded-3xl border border-border bg-overlay text-overlay-foreground shadow-overlay outline-none",
            "data-open:animate-in data-open:fade-in-0 data-open:zoom-in-[0.97] data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-[0.97] duration-160 ease-out-soft",
            "data-[side=bottom]:slide-in-from-top-[6px] data-[side=top]:slide-in-from-bottom-[6px] data-[side=left]:slide-in-from-right-[6px] data-[side=right]:slide-in-from-left-[6px] data-[side=inline-start]:slide-in-from-right-[6px] data-[side=inline-end]:slide-in-from-left-[6px]",
            className,
          )}
          {...props}
        >
          <SelectList>{children}</SelectList>
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}

function SelectLabel({
  className,
  ...props
}: SelectPrimitive.GroupLabel.Props) {
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-label"
      className={cn(
        "px-3 py-1.5 text-xs font-medium tracking-wide text-muted-foreground/80",
        className,
      )}
      {...props}
    />
  );
}

function SelectItem({
  className,
  children,
  count,
  ...props
}: SelectPrimitive.Item.Props & {
  /** Optional count on the right; hidden while selected, where the check shows. */
  count?: number;
}) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "group/item relative flex min-h-[42px] cursor-pointer select-none items-center gap-3 rounded-xl px-3 text-muted-foreground text-sm font-medium outline-none",
        "transition-colors duration-160 data-[highlighted]:text-foreground data-[selected]:text-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className,
      )}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      {count !== undefined ? (
        <small className="ml-auto text-muted-foreground/80 tabular-nums group-data-[selected]/item:hidden">
          {count}
        </small>
      ) : null}
      <SelectPrimitive.ItemIndicator className="ml-auto">
        <IconCheck aria-hidden className="size-4" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}

function SelectSeparator({
  className,
  ...props
}: SelectPrimitive.Separator.Props) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("pointer-events-none mx-3 my-1 h-px bg-border", className)}
      {...props}
    />
  );
}

/** `value: null` is the real "Any". */
type SelectOption = { value: string | null; label: string; count?: number };

type SelectFieldProps = {
  options: readonly SelectOption[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  disabled?: boolean;
  name?: string;
  /** Muted label in the trigger, e.g. "Category". */
  label?: React.ReactNode;
  /** Label layout inside the trigger: inline prefix ("horizontal") or stacked above the value ("vertical"). */
  orientation?: "horizontal" | "vertical";
  /** Shown when the value matches no option. */
  placeholder?: string;
  className?: string;
  contentClassName?: string;
  /** Look on a surface: unset = auto, "raised" forces it, "default" opts out. */
  surface?: SurfaceLook;
  "aria-label"?: string;
};

/** Ready-made select: `<SelectField label="Category" options={...} />`. */
function SelectField({
  options,
  value,
  defaultValue,
  onValueChange,
  disabled,
  name,
  label,
  orientation = "horizontal",
  placeholder,
  className,
  contentClassName,
  surface,
  "aria-label": ariaLabel,
}: SelectFieldProps) {
  const vertical = Boolean(label) && orientation === "vertical";
  return (
    <Select<string | null>
      items={options}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(v) => onValueChange?.(v)}
      disabled={disabled}
      name={name}
    >
      <SelectTrigger
        data-orientation={orientation}
        className={cn(
          Boolean(label) && "min-w-44",
          vertical && "min-h-14 rounded-2xl py-2 pr-4 pl-5",
          className,
        )}
        aria-label={ariaLabel}
        surface={surface}
      >
        {vertical ? (
          <span className="flex flex-1 flex-col items-start text-left">
            <span className="text-xs leading-4 text-muted-foreground">
              {label}
            </span>
            <SelectValue placeholder={placeholder} className="leading-5" />
          </span>
        ) : label ? (
          <span className="flex flex-1 items-center gap-2">
            <span className="text-muted-foreground">{label}</span>
            <SelectValue placeholder={placeholder} />
          </span>
        ) : (
          <SelectValue placeholder={placeholder} />
        )}
      </SelectTrigger>
      <SelectContent className={contentClassName}>
        {options.map((o) => (
          <SelectItem key={o.value ?? "__any"} value={o.value} count={o.count}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export type { SelectOption };
export {
  Select,
  SelectContent,
  SelectField,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};
