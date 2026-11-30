"use client";

import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";
import {
  raisedFill,
  raisedGroupBorder,
  type SurfaceLook,
  surfaceLook,
} from "@/registry/ortaui/lib/surface-look";
import { cn } from "@/registry/ortaui/lib/utils";
import { Button } from "@/registry/ortaui/ui/button";
import { Input } from "@/registry/ortaui/ui/input";
import { Textarea } from "@/registry/ortaui/ui/textarea";

/** One pill that wraps an input and its addons; focus moves the border and fill to the whole group. */
function InputGroup({
  className,
  surface,
  ...props
}: React.ComponentProps<"div"> & {
  /** Look on a surface: unset = auto (raised inside `[data-surface]`), "raised" forces it, "default" opts out. */
  surface?: SurfaceLook;
}) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: a fieldset would add form semantics
    <div
      data-slot="input-group"
      {...surfaceLook(surface)}
      role="group"
      className={cn(
        "group/input-group relative flex h-12 w-full min-w-0 items-center rounded-2xl border border-transparent bg-field",
        "has-[[data-slot=input-group-stack]]:h-14",
        "transition-[border-color,background-color] duration-200",
        "has-[[data-slot=input-group-control]:focus-visible]:border-foreground/30 has-[[data-slot=input-group-control]:focus-visible]:bg-field-focus",
        "has-[[data-slot][aria-invalid=true]]:border-destructive has-disabled:opacity-50",
        "has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-end]]:rounded-2xl has-[>[data-align=block-start]]:rounded-2xl has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>textarea]:h-auto has-[>textarea]:rounded-2xl",
        "has-[>[data-align=inline-end]]:[&>input]:pr-1.5 has-[>[data-align=inline-start]]:[&>input]:pl-1.5",
        raisedFill,
        raisedGroupBorder,
        className,
      )}
      {...props}
    />
  );
}

const inputGroupAddonVariants = cva(
  "flex h-auto cursor-text select-none items-center justify-center gap-2 py-1.5 font-medium text-muted-foreground text-sm group-data-[disabled=true]/input-group:opacity-50 [&>svg:not([class*='size-'])]:size-4",
  {
    variants: {
      align: {
        "inline-start": "order-first pl-5 has-[>button]:-ml-2",
        "inline-end": "order-last pr-5 has-[>button]:-mr-2",
        "block-start": "order-first w-full justify-start px-5 pt-4",
        "block-end": "order-last w-full justify-start px-5 pb-4",
      },
    },
    defaultVariants: { align: "inline-start" },
  },
);

function InputGroupAddon({
  className,
  align = "inline-start",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof inputGroupAddonVariants>) {
  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: the field itself is the keyboard target
    // biome-ignore lint/a11y/useSemanticElements: a fieldset would add form semantics
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }), className)}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("button")) return;
        e.currentTarget.parentElement
          ?.querySelector<HTMLElement>("input, textarea")
          ?.focus();
      }}
      {...props}
    />
  );
}

const inputGroupButtonVariants = cva("gap-2 shadow-none", {
  variants: {
    size: {
      xs: "h-7 gap-1 px-3 [&>svg:not([class*='size-'])]:size-3.5",
      sm: "h-8 px-3.5",
      "icon-xs": "size-7 p-0 has-[>svg]:p-0",
      "icon-sm": "size-8 p-0 has-[>svg]:p-0",
    },
  },
  defaultVariants: { size: "xs" },
});

function InputGroupButton({
  className,
  type = "button",
  variant = "ghost",
  size = "xs",
  ...props
}: Omit<React.ComponentProps<typeof Button>, "size" | "type"> &
  VariantProps<typeof inputGroupButtonVariants> & {
    type?: "button" | "submit" | "reset";
  }) {
  return (
    <Button
      type={type}
      data-size={size}
      variant={variant}
      className={cn(inputGroupButtonVariants({ size }), className)}
      {...props}
    />
  );
}

function InputGroupText({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="input-group-text"
      className={cn(
        "flex items-center gap-2 text-muted-foreground text-sm font-medium [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  );
}

function InputGroupInput({
  className,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <Input
      data-slot="input-group-control"
      surface="default"
      className={cn(
        "flex-1 rounded-none border-0 bg-transparent px-4 shadow-none focus-visible:border-0 focus-visible:bg-transparent disabled:bg-transparent",
        "in-data-[slot=input-group-stack]:h-5 in-data-[slot=input-group-stack]:flex-none in-data-[slot=input-group-stack]:px-0",
        className,
      )}
      {...props}
    />
  );
}

function InputGroupTextarea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <Textarea
      data-slot="input-group-control"
      surface="default"
      className={cn(
        "flex-1 resize-none rounded-none border-0 bg-transparent py-4 shadow-none focus-visible:border-0 focus-visible:bg-transparent disabled:bg-transparent",
        className,
      )}
      {...props}
    />
  );
}

/** Thin vertical rule between an addon and the field, e.g. after a search icon. */
function InputGroupSeparator({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      aria-hidden
      data-slot="input-group-separator"
      className={cn("mx-3 h-5 w-px shrink-0 bg-border", className)}
      {...props}
    />
  );
}

/** Inset label: stacks a small label above the field inside the group (group grows to 64px). */
function InputGroupStack({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-group-stack"
      className={cn(
        "flex min-w-0 flex-1 flex-col justify-center gap-0.5 px-4",
        className,
      )}
      {...props}
    />
  );
}

function InputGroupLabel({
  className,
  ...props
}: React.ComponentProps<"label">) {
  return (
    // biome-ignore lint/a11y/noLabelWithoutControl: pass htmlFor matching the input id
    <label
      data-slot="input-group-label"
      className={cn(
        "cursor-text text-muted-foreground text-xs font-medium",
        className,
      )}
      {...props}
    />
  );
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupLabel,
  InputGroupSeparator,
  InputGroupStack,
  InputGroupText,
  InputGroupTextarea,
};
