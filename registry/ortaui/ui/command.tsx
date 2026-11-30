"use client";

import { IconSearch } from "@tabler/icons-react";
import * as React from "react";

import { useSlidingHighlight } from "@/registry/ortaui/hooks/use-sliding-highlight";
import { cn } from "@/registry/ortaui/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/registry/ortaui/ui/dialog";

/*
 * Command palette on plain React plus the sliding highlight; no cmdk (it depends
 * on Radix). Items register themselves, the root filters them by the search
 * text, and the input drives a combobox/listbox pattern with aria-activedescendant.
 */

type Entry = { value: string; keywords: string; disabled: boolean };

type CommandFilter = (
  value: string,
  search: string,
  keywords: string,
) => boolean;

/** Case-insensitive "contains" over the value and keywords. */
const defaultFilter: CommandFilter = (value, search, keywords) =>
  `${value} ${keywords}`.toLowerCase().includes(search.trim().toLowerCase());

type CommandContextValue = {
  search: string;
  setSearch: (v: string) => void;
  active: string | null;
  setActive: (id: string | null, viaKeyboard?: boolean) => void;
  isVisible: (id: string) => boolean;
  visibleCount: number;
  register: (id: string, entry: Entry) => () => void;
  listId: string;
  inputId: string;
  moveActive: (delta: number | "first" | "last") => void;
  viaKeyboard: React.RefObject<boolean>;
};

const CommandContext = React.createContext<CommandContextValue | null>(null);

function useCommand() {
  const ctx = React.useContext(CommandContext);
  if (!ctx) throw new Error("Command parts must be used inside <Command>");
  return ctx;
}

const useIsoLayoutEffect =
  typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;

type CommandProps = React.ComponentProps<"div"> & {
  /** Replace the matcher. Return true to keep the item. */
  filter?: CommandFilter;
  /** Set false when you filter the items yourself. */
  shouldFilter?: boolean;
  /** Wrap around at the ends with the arrow keys. */
  loop?: boolean;
};

function Command({
  className,
  filter = defaultFilter,
  shouldFilter = true,
  loop = true,
  children,
  ...props
}: CommandProps) {
  const [search, setSearch] = React.useState("");
  const [active, setActiveState] = React.useState<string | null>(null);
  const [, bump] = React.useState(0);
  const entries = React.useRef(new Map<string, Entry>());
  const viaKeyboard = React.useRef(false);
  const uid = React.useId();
  const listId = `${uid}-list`;
  const inputId = `${uid}-input`;
  const rootRef = React.useRef<HTMLDivElement>(null);

  const register = React.useCallback((id: string, entry: Entry) => {
    entries.current.set(id, entry);
    bump((n) => n + 1);
    return () => {
      entries.current.delete(id);
      bump((n) => n + 1);
    };
  }, []);

  const isVisible = (id: string) => {
    const e = entries.current.get(id);
    if (!e) return true;
    return (
      !shouldFilter || !search.trim() || filter(e.value, search, e.keywords)
    );
  };

  let visibleCount = 0;
  const visibleIds: string[] = [];
  for (const [id, e] of entries.current) {
    if (isVisible(id)) {
      visibleCount += 1;
      if (!e.disabled) visibleIds.push(id);
    }
  }

  const setActive = (id: string | null, kb = false) => {
    viaKeyboard.current = kb;
    setActiveState(id);
  };

  /** Keep the active item valid: first enabled visible one when it disappears. */
  const visibleKey = visibleIds.join("|");
  // biome-ignore lint/correctness/useExhaustiveDependencies: visibleKey captures visibleIds
  React.useEffect(() => {
    if (active && visibleIds.includes(active)) return;
    const next = visibleIds[0] ?? null;
    if (next !== active) setActiveState(next);
  }, [visibleKey, active]);

  /** Item ids in DOM order, so arrow keys follow what is on screen. */
  const orderedIds = () => {
    const root = rootRef.current;
    if (!root) return visibleIds;
    const dom = Array.from(
      root.querySelectorAll<HTMLElement>('[data-slot="command-item"]'),
    ).map((el) => el.id);
    return dom.filter((id) => visibleIds.includes(id));
  };

  const moveActive = (delta: number | "first" | "last") => {
    const ids = orderedIds();
    if (ids.length === 0) return;
    const i = active ? ids.indexOf(active) : -1;
    let next: number;
    if (delta === "first") next = 0;
    else if (delta === "last") next = ids.length - 1;
    else {
      next = i + delta;
      if (next < 0) next = loop ? ids.length - 1 : 0;
      if (next >= ids.length) next = loop ? 0 : ids.length - 1;
    }
    setActive(ids[next] ?? null, true);
  };

  const ctx: CommandContextValue = {
    search,
    setSearch,
    active,
    setActive,
    isVisible,
    visibleCount,
    register,
    listId,
    inputId,
    moveActive,
    viaKeyboard,
  };

  return (
    <CommandContext.Provider value={ctx}>
      <div
        ref={rootRef}
        data-slot="command"
        className={cn(
          "flex h-full w-full flex-col overflow-hidden rounded-3xl bg-overlay text-overlay-foreground",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </CommandContext.Provider>
  );
}

/** Search field. Arrow keys move, Enter runs the active item. */
function CommandInput({
  className,
  onChange,
  onKeyDown,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue">) {
  const { search, setSearch, active, listId, inputId, moveActive } =
    useCommand();
  return (
    <div
      data-slot="command-input-wrapper"
      className="flex h-12 items-center gap-3 border-border border-b px-4"
    >
      <IconSearch
        aria-hidden
        className="size-4 shrink-0 text-muted-foreground/80"
      />
      <input
        id={inputId}
        data-slot="command-input"
        role="combobox"
        aria-expanded
        aria-controls={listId}
        aria-activedescendant={active ?? undefined}
        aria-autocomplete="list"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          onChange?.(e);
        }}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (e.defaultPrevented) return;
          if (e.key === "ArrowDown") {
            e.preventDefault();
            moveActive(1);
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            moveActive(-1);
          } else if (e.key === "Home") {
            e.preventDefault();
            moveActive("first");
          } else if (e.key === "End") {
            e.preventDefault();
            moveActive("last");
          } else if (
            e.key === "Enter" &&
            active &&
            !e.nativeEvent.isComposing
          ) {
            e.preventDefault();
            document.getElementById(active)?.click();
          }
        }}
        // The palette's field is the focus target of the whole widget, so the
        // global ring would sit permanently around it; the active item shows focus instead.
        className={cn(
          "flex h-10 w-full bg-transparent text-foreground text-sm font-medium outline-none placeholder:text-muted-foreground/80 disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      />
    </div>
  );
}

/** Scrolling listbox that owns the one sliding highlight. */
function CommandList({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  const { listId, active, search, visibleCount, viaKeyboard } = useCommand();
  const { containerRef, highlightRef, moveTo } = useSlidingHighlight<
    HTMLDivElement,
    HTMLSpanElement
  >({ axis: "y" });

  useIsoLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const item = el.querySelector<HTMLElement>("[data-highlighted]");
    moveTo(item);
    if (item && viaKeyboard.current) item.scrollIntoView({ block: "nearest" });
  }, [active, search, visibleCount, moveTo]);

  return (
    <div
      ref={containerRef}
      id={listId}
      role="listbox"
      data-slot="command-list"
      className={cn(
        "relative max-h-[min(360px,60svh)] overflow-y-auto overflow-x-hidden p-2 outline-none",
        className,
      )}
      {...props}
    >
      <span
        ref={highlightRef}
        data-slot="command-highlight"
        aria-hidden
        className="pointer-events-none absolute inset-x-2 top-0 h-0 rounded-xl bg-default-hover opacity-0 transition-[transform,height,opacity] duration-250 ease-out-soft"
      />
      {children}
    </div>
  );
}

function CommandEmpty({ className, ...props }: React.ComponentProps<"div">) {
  const { visibleCount } = useCommand();
  if (visibleCount > 0) return null;
  return (
    <div
      data-slot="command-empty"
      role="status"
      className={cn(
        "px-3 py-8 text-center text-muted-foreground text-sm font-medium",
        className,
      )}
      {...props}
    />
  );
}

function CommandGroup({
  className,
  heading,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "heading"> & {
  heading?: React.ReactNode;
}) {
  const headingId = React.useId();
  return (
    // biome-ignore lint/a11y/useSemanticElements: a fieldset would add form semantics
    <div
      data-slot="command-group"
      role="group"
      aria-labelledby={heading ? headingId : undefined}
      className={cn(
        "relative [&:not(:has([data-slot=command-item]:not(.hidden)))]:hidden",
        className,
      )}
      {...props}
    >
      {heading ? (
        <div
          id={headingId}
          aria-hidden
          className="px-3 py-1.5 text-xs font-medium tracking-wide text-muted-foreground/80"
        >
          {heading}
        </div>
      ) : null}
      {children}
    </div>
  );
}

function CommandSeparator({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const { search } = useCommand();
  if (search.trim()) return null;
  return (
    // biome-ignore lint/a11y/useSemanticElements: an hr would carry browser margins
    <div
      data-slot="command-separator"
      role="separator"
      className={cn("-mx-2 my-2 h-px bg-border", className)}
      {...props}
    />
  );
}

type CommandItemProps = Omit<React.ComponentProps<"div">, "onSelect"> & {
  /** Text matched against the search. Defaults to the item's text. */
  value?: string;
  /** Extra search terms. */
  keywords?: string[];
  disabled?: boolean;
  onSelect?: (value: string) => void;
};

function CommandItem({
  className,
  value,
  keywords,
  disabled = false,
  onSelect,
  onClick,
  onPointerMove,
  children,
  ...props
}: CommandItemProps) {
  const { active, setActive, register, isVisible } = useCommand();
  const id = React.useId();
  const ref = React.useRef<HTMLDivElement>(null);
  const [text, setText] = React.useState(value ?? "");
  const kw = keywords?.join(" ") ?? "";
  const resolved = value ?? text;

  useIsoLayoutEffect(() => {
    if (value === undefined) setText(ref.current?.textContent?.trim() ?? "");
  });

  useIsoLayoutEffect(
    () => register(id, { value: resolved, keywords: kw, disabled }),
    [id, register, resolved, kw, disabled],
  );

  const visible = isVisible(id);
  const isActive = active === id;
  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: keyboard runs items via the input (Enter)
    // biome-ignore lint/a11y/useFocusableInteractive: focus stays on the input (aria-activedescendant)
    <div
      ref={ref}
      id={id}
      role="option"
      data-slot="command-item"
      aria-selected={isActive}
      aria-disabled={disabled || undefined}
      data-highlighted={isActive ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      className={cn(
        "relative flex min-h-[42px] cursor-pointer select-none items-center gap-3 rounded-xl px-3 text-muted-foreground text-sm font-medium outline-none transition-colors duration-160",
        "data-[highlighted]:text-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        !visible && "hidden",
        className,
      )}
      onPointerMove={(e) => {
        onPointerMove?.(e);
        if (!disabled && !isActive) setActive(id);
      }}
      onClick={(e) => {
        onClick?.(e);
        if (!disabled) onSelect?.(resolved);
      }}
      {...props}
    >
      {children}
    </div>
  );
}

function CommandShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn(
        "ml-auto text-xs font-medium text-muted-foreground/80",
        className,
      )}
      {...props}
    />
  );
}

/** Command inside our Dialog; the title is for screen readers only. */
function CommandDialog({
  title = "Command palette",
  description = "Search for a command to run.",
  children,
  className,
  ...props
}: Omit<React.ComponentProps<typeof Dialog>, "children"> & {
  children?: React.ReactNode;
  title?: string;
  description?: string;
  className?: string;
}) {
  return (
    <Dialog {...props}>
      <DialogContent
        showClose={false}
        className={cn("w-[min(calc(100vw-32px),560px)] gap-0 p-0", className)}
      >
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <DialogDescription className="sr-only">{description}</DialogDescription>
        <Command className="rounded-3xl">{children}</Command>
      </DialogContent>
    </Dialog>
  );
}

export type { CommandFilter };
export {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
};
