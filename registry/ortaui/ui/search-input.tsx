"use client";

import { IconSearch, IconX } from "@tabler/icons-react";
import * as React from "react";

import type { SurfaceLook } from "@/registry/ortaui/lib/surface-look";
import { cn } from "@/registry/ortaui/lib/utils";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupSeparator,
} from "@/registry/ortaui/ui/input-group";
import { Kbd } from "@/registry/ortaui/ui/kbd";

type SearchInputProps = Omit<
  React.ComponentProps<"input">,
  "type" | "value" | "defaultValue" | "onChange"
> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Shows a clear button while the field has text. */
  clearable?: boolean;
  /** Called after the clear button empties the field. */
  onClear?: () => void;
  /** Shortcut hint shown on the right while the field is empty, e.g. "⌘K". Display only. */
  shortcut?: string;
  /** Classes for the pill wrapper (`className` goes to the input). */
  wrapperClassName?: string;
  /** Look on a surface: unset = auto (raised inside `[data-surface]`), "raised" forces it, "default" opts out. */
  surface?: SurfaceLook;
};

/** Pill search field on input-group: leading icon, optional clear button and shortcut hint. */
function SearchInput({
  className,
  wrapperClassName,
  value,
  defaultValue = "",
  onValueChange,
  clearable = true,
  onClear,
  shortcut,
  surface,
  disabled,
  ref,
  ...props
}: SearchInputProps) {
  const [inner, setInner] = React.useState(defaultValue);
  const text = value !== undefined ? value : inner;
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  const set = (next: string) => {
    setInner(next);
    onValueChange?.(next);
  };

  return (
    <InputGroup
      data-slot="search-input"
      surface={surface}
      className={cn("w-full", wrapperClassName)}
    >
      <InputGroupAddon align="inline-start">
        <IconSearch aria-hidden />
      </InputGroupAddon>
      <InputGroupSeparator />
      <InputGroupInput
        ref={(node) => {
          inputRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        type="search"
        value={text}
        disabled={disabled}
        onChange={(e) => set(e.target.value)}
        className={cn(
          "appearance-none [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none",
          className,
        )}
        {...props}
      />
      {clearable && text ? (
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            size="icon-xs"
            aria-label="Clear search"
            disabled={disabled}
            onClick={() => {
              set("");
              onClear?.();
              inputRef.current?.focus();
            }}
          >
            <IconX aria-hidden />
          </InputGroupButton>
        </InputGroupAddon>
      ) : shortcut && !text ? (
        <InputGroupAddon align="inline-end">
          <Kbd>{shortcut}</Kbd>
        </InputGroupAddon>
      ) : null}
    </InputGroup>
  );
}

export type { SearchInputProps };
export { SearchInput };
