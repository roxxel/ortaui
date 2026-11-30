"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { IconMenu2 } from "@tabler/icons-react";
import * as React from "react";

import {
  useSlidingHighlight,
  useSyncHighlight,
  useSyncOnAttributes,
} from "@/registry/ortaui/hooks/use-sliding-highlight";
import { cn } from "@/registry/ortaui/lib/utils";
import { Button } from "@/registry/ortaui/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/registry/ortaui/ui/sheet";

type AppBarProps = Omit<React.ComponentProps<"header">, "children"> & {
  logo?: React.ReactNode;
  /** Usually an `AppBarNav`; collapses into a sheet under md. */
  nav?: React.ReactNode;
  /** Usually a `SearchInput`; drops to its own row under sm. */
  search?: React.ReactNode;
  actions?: React.ReactNode;
};

/**
 * Sticky, blurred page bar with logo / nav / search / actions slots. Safe-area
 * aware. Under md the nav becomes a menu button; under sm the search wraps to a second row.
 */
function AppBar({
  className,
  logo,
  nav,
  search,
  actions,
  ...props
}: AppBarProps) {
  return (
    <>
      {/* Fills the notch area above the sticky bar. */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-[41] h-[env(safe-area-inset-top,0px)] bg-background"
      />
      <header
        data-slot="app-bar"
        className={cn(
          "sticky top-[env(safe-area-inset-top,0px)] z-40 border-b border-border bg-background/80 backdrop-blur-md",
          className,
        )}
        {...props}
      >
        <div className="mx-auto flex w-full max-w-[1680px] flex-wrap items-center gap-x-4 gap-y-3 py-3 pr-[max(16px,env(safe-area-inset-right,0px))] pl-[max(16px,env(safe-area-inset-left,0px))] md:gap-x-5">
          {nav ? (
            <div
              data-slot="app-bar-nav-slot"
              className="order-first md:order-2"
            >
              {nav}
            </div>
          ) : null}
          {logo ? (
            <div
              data-slot="app-bar-logo"
              className="flex items-center text-xl font-medium tracking-tight md:order-1"
            >
              {logo}
            </div>
          ) : null}
          {search ? (
            <div
              data-slot="app-bar-search"
              className="order-last w-full min-w-0 max-sm:basis-full sm:order-3 sm:mx-auto sm:w-auto sm:max-w-[560px] sm:flex-1"
            >
              {search}
            </div>
          ) : null}
          <div
            data-slot="app-bar-actions"
            className="ml-auto flex items-center gap-2 sm:order-4"
          >
            {actions}
          </div>
        </div>
      </header>
    </>
  );
}

const ITEM = "[data-slot=app-bar-link]";

/**
 * Links in a row with one sliding highlight: it follows the pointer and keyboard
 * focus and rests on the link marked `active`. Under md the same links
 * move into a sheet behind a menu button.
 */
function AppBarNav({
  className,
  children,
  menuLabel = "Menu",
  ...props
}: React.ComponentProps<"nav"> & {
  /** Accessible name of the mobile menu button and sheet. */
  menuLabel?: string;
}) {
  const { containerRef, highlightRef, moveTo, sync } = useSlidingHighlight<
    HTMLElement,
    HTMLSpanElement
  >({ axis: "x", restSelector: `${ITEM}[data-active]` });
  const hovering = React.useRef(false);
  const [open, setOpen] = React.useState(false);
  useSyncHighlight(containerRef, sync, []);
  const syncIfIdle = React.useCallback(() => {
    if (!hovering.current) sync();
  }, [sync]);
  useSyncOnAttributes(containerRef, syncIfIdle, ["data-active"]);

  const follow = (e: React.SyntheticEvent) => {
    const hit = (e.target as HTMLElement).closest<HTMLElement>(ITEM);
    if (hit && containerRef.current?.contains(hit)) {
      hovering.current = true;
      moveTo(hit);
    }
  };

  return (
    <>
      <nav
        data-slot="app-bar-nav"
        ref={containerRef}
        className={cn(
          "relative hidden items-center gap-0.5 md:flex",
          className,
        )}
        onPointerOver={follow}
        onFocus={follow}
        onPointerLeave={() => {
          hovering.current = false;
          sync();
        }}
        onBlur={(e) => {
          if (!containerRef.current?.contains(e.relatedTarget as Node | null)) {
            hovering.current = false;
            sync();
          }
        }}
        {...props}
      >
        <span
          ref={highlightRef}
          data-slot="app-bar-highlight"
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-0 rounded-full bg-default-hover opacity-0 transition-[transform,width,opacity] duration-250 ease-out-soft"
        />
        {children}
      </nav>
      <div className="md:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            render={<Button variant="ghost" size="icon" />}
            aria-label={menuLabel}
          >
            <IconMenu2 aria-hidden className="size-4" />
          </SheetTrigger>
          <SheetContent side="left" showClose>
            <SheetHeader>
              <SheetTitle>{menuLabel}</SheetTitle>
              <SheetDescription className="sr-only">
                Site navigation
              </SheetDescription>
            </SheetHeader>
            {/* biome-ignore lint/a11y/useKeyWithClickEvents: links inside are the keyboard targets */}
            <nav
              data-slot="app-bar-sheet-nav"
              className="grid gap-0.5"
              onClick={(e) => {
                if ((e.target as HTMLElement).closest("a")) setOpen(false);
              }}
            >
              {children}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}

/** A nav link. `active` marks the current page; `render` swaps the element (e.g. a router link). */
function AppBarNavLink({
  className,
  active,
  render,
  ...props
}: useRender.ComponentProps<"a"> & { active?: boolean }) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        "aria-current": active ? "page" : undefined,
        className: cn(
          "relative z-10 inline-flex h-9 cursor-pointer items-center gap-2 rounded-full px-4 text-muted-foreground text-sm font-medium whitespace-nowrap transition-colors duration-200 hover:text-foreground data-[active]:text-foreground",
          "outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-focus",
          "in-data-[slot=app-bar-sheet-nav]:h-11 in-data-[slot=app-bar-sheet-nav]:rounded-xl in-data-[slot=app-bar-sheet-nav]:hover:bg-default-hover in-data-[slot=app-bar-sheet-nav]:data-[active]:bg-default-hover",
          className,
        ),
      },
      props,
    ),
    render,
    state: { slot: "app-bar-link", active: !!active },
  });
}

export type { AppBarProps };
export { AppBar, AppBarNav, AppBarNavLink };
