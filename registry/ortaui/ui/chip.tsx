"use client";

import { IconX } from "@tabler/icons-react";
import type * as React from "react";
import {
  type SurfaceLook,
  surfaceLook,
} from "@/registry/ortaui/lib/surface-look";
import { cn } from "@/registry/ortaui/lib/utils";

type ChipProps = Omit<React.ComponentProps<"button">, "onChange"> & {
  /** Toggle state. When defined the chip is a toggle button (aria-pressed). */
  pressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  /** When defined, a removable x button is shown after the label. */
  onRemove?: () => void;
  /** Look on a surface: unset = auto (raised inside `[data-surface]`), "raised" forces it, "default" opts out. */
  surface?: SurfaceLook;
};

function Chip({
  className,
  children,
  pressed,
  onPressedChange,
  onRemove,
  surface,
  onClick,
  disabled,
  ...props
}: ChipProps) {
  return (
    <span
      data-slot="chip"
      {...surfaceLook(surface)}
      data-disabled={disabled ? "" : undefined}
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-full border border-border bg-default font-medium text-[13px]",
        "transition-colors duration-200 hover:bg-default-hover",
        // on a surface: page fill, accent hover; pressed keeps its inverted fill
        "in-data-[surface]:not-in-data-[panel]:not-data-[surface-look=default]:not-has-[[aria-pressed=true]]:bg-surface in-data-[surface]:not-in-data-[panel]:not-data-[surface-look=default]:not-has-[[aria-pressed=true]]:hover:bg-default-hover",
        "data-[surface-look=raised]:not-has-[[aria-pressed=true]]:bg-surface data-[surface-look=raised]:not-has-[[aria-pressed=true]]:hover:bg-default-hover",
        "has-[[aria-pressed=true]]:border-foreground has-[[aria-pressed=true]]:bg-foreground has-[[aria-pressed=true]]:text-background",
        "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40",
        className,
      )}
    >
      <button
        data-slot="chip-button"
        type="button"
        disabled={disabled}
        aria-pressed={pressed}
        className={cn(
          "cursor-pointer rounded-full py-1 pl-3 outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed",
          onRemove ? "pr-1.5" : "pr-3",
        )}
        onClick={(e) => {
          onClick?.(e);
          if (pressed !== undefined) onPressedChange?.(!pressed);
        }}
        {...props}
      >
        {children}
      </button>
      {onRemove ? (
        <button
          data-slot="chip-remove"
          type="button"
          disabled={disabled}
          aria-label="Remove"
          className="mr-1 grid size-5 cursor-pointer place-items-center rounded-full opacity-70 transition-[opacity,background-color] duration-160 hover:bg-default-hover hover:opacity-100 outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed"
          onClick={onRemove}
        >
          <IconX aria-hidden className="size-3" />
        </button>
      ) : null}
    </span>
  );
}

export type { ChipProps };
export { Chip };
