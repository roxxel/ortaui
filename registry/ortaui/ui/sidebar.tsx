"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { IconLayoutSidebar } from "@tabler/icons-react";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { useIsMobile } from "@/registry/ortaui/hooks/use-mobile";
import {
  useSlidingHighlight,
  useSyncHighlight,
} from "@/registry/ortaui/hooks/use-sliding-highlight";
import { cn } from "@/registry/ortaui/lib/utils";
import { Button } from "@/registry/ortaui/ui/button";
import { Input } from "@/registry/ortaui/ui/input";
import { Separator } from "@/registry/ortaui/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/registry/ortaui/ui/sheet";
import { Skeleton } from "@/registry/ortaui/ui/skeleton";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/registry/ortaui/ui/tooltip";

const SIDEBAR_COOKIE_NAME = "sidebar_state";
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;
const SIDEBAR_WIDTH = "16rem";
const SIDEBAR_WIDTH_MOBILE = "18rem";
// 56px: the 8px group padding on both sides leaves exactly a 40px menu button.
const SIDEBAR_WIDTH_ICON = "3.5rem";
const SIDEBAR_KEYBOARD_SHORTCUT = "b";

type SidebarContextProps = {
  state: "expanded" | "collapsed";
  open: boolean;
  setOpen: (open: boolean) => void;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  isMobile: boolean;
  toggleSidebar: () => void;
};

const SidebarContext = React.createContext<SidebarContextProps | null>(null);

function useSidebar() {
  const context = React.useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.");
  }
  return context;
}

function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange: setOpenProp,
  mobile,
  className,
  style,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Force the mobile sheet (true) instead of following the viewport. Useful for previews and container layouts. */
  mobile?: boolean;
}) {
  const viewportMobile = useIsMobile();
  const isMobile = mobile ?? viewportMobile;
  const [openMobile, setOpenMobile] = React.useState(false);

  // Internal state; openProp and setOpenProp let the parent control it.
  const [_open, _setOpen] = React.useState(defaultOpen);
  const open = openProp ?? _open;
  const setOpen = React.useCallback(
    (value: boolean | ((value: boolean) => boolean)) => {
      const openState = typeof value === "function" ? value(open) : value;
      if (setOpenProp) {
        setOpenProp(openState);
      } else {
        _setOpen(openState);
      }

      // Persist the state so a server layout can read it back.
      // biome-ignore lint/suspicious/noDocumentCookie: shadcn's sidebar_state cookie contract
      document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`;
    },
    [setOpenProp, open],
  );

  const toggleSidebar = React.useCallback(() => {
    return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open);
  }, [isMobile, setOpen]);

  // Cmd/Ctrl+B toggles the sidebar.
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === SIDEBAR_KEYBOARD_SHORTCUT &&
        (event.metaKey || event.ctrlKey)
      ) {
        event.preventDefault();
        toggleSidebar();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleSidebar]);

  // data-state="expanded" | "collapsed" makes the sidebar easy to style with Tailwind.
  const state = open ? "expanded" : "collapsed";

  const contextValue = React.useMemo<SidebarContextProps>(
    () => ({
      state,
      open,
      setOpen,
      isMobile,
      openMobile,
      setOpenMobile,
      toggleSidebar,
    }),
    [state, open, setOpen, isMobile, openMobile, toggleSidebar],
  );

  return (
    <SidebarContext.Provider value={contextValue}>
      <div
        data-slot="sidebar-wrapper"
        style={
          {
            "--sidebar-width": SIDEBAR_WIDTH,
            "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
            ...style,
          } as React.CSSProperties
        }
        className={cn(
          "group/sidebar-wrapper flex min-h-svh w-full has-data-[variant=inset]:bg-background",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </SidebarContext.Provider>
  );
}

/**
 * The grey panel. `className` lands on the fixed container (set `h-full` etc.
 * there). Sets `data-surface`, so inputs and secondary buttons inside switch
 * to the raised look.
 */
function Sidebar({
  side = "left",
  variant = "sidebar",
  collapsible = "offcanvas",
  className,
  children,
  dir,
  ...props
}: React.ComponentProps<"div"> & {
  side?: "left" | "right";
  variant?: "sidebar" | "floating" | "inset";
  collapsible?: "offcanvas" | "icon" | "none";
}) {
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar();

  if (collapsible === "none") {
    return (
      <div
        data-slot="sidebar"
        data-surface=""
        className={cn(
          "flex h-full w-(--sidebar-width) flex-col bg-background text-foreground",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  }

  if (isMobile) {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile}>
        <SheetContent
          dir={dir}
          data-sidebar="sidebar"
          data-slot="sidebar"
          data-mobile="true"
          showClose={false}
          className="w-(--sidebar-width) max-w-none gap-0 bg-background p-0 text-foreground"
          style={
            {
              "--sidebar-width": SIDEBAR_WIDTH_MOBILE,
            } as React.CSSProperties
          }
          side={side}
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Sidebar</SheetTitle>
            <SheetDescription>Displays the mobile sidebar.</SheetDescription>
          </SheetHeader>
          <div className="flex h-full w-full flex-col">{children}</div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <div
      className="group peer hidden text-foreground md:block"
      data-state={state}
      data-collapsible={state === "collapsed" ? collapsible : ""}
      data-variant={variant}
      data-side={side}
      data-slot="sidebar"
    >
      {/* This is what handles the sidebar gap on desktop */}
      <div
        data-slot="sidebar-gap"
        className={cn(
          "relative w-(--sidebar-width) bg-transparent transition-[width] duration-250 ease-out-soft",
          "group-data-[collapsible=offcanvas]:w-0",
          "group-data-[side=right]:rotate-180",
          variant === "floating" || variant === "inset"
            ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]"
            : "group-data-[collapsible=icon]:w-(--sidebar-width-icon)",
        )}
      />
      <div
        data-slot="sidebar-container"
        data-side={side}
        className={cn(
          "fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-250 ease-out-soft data-[side=left]:left-0 data-[side=left]:group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)] data-[side=right]:right-0 data-[side=right]:group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)] md:flex",
          // floating and inset float 8px off the edge; the extra 2px is the floating border
          variant === "floating" || variant === "inset"
            ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]"
            : "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+1px)] group-data-[side=left]:border-r group-data-[side=right]:border-l",
          className,
        )}
        {...props}
      >
        <div
          data-sidebar="sidebar"
          data-slot="sidebar-inner"
          data-surface=""
          className="flex size-full flex-col bg-background group-data-[variant=floating]:rounded-3xl group-data-[variant=floating]:border group-data-[variant=floating]:border-border group-data-[variant=floating]:shadow-xs"
        >
          {children}
        </div>
      </div>
    </div>
  );
}

function SidebarTrigger({
  className,
  onClick,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { toggleSidebar } = useSidebar();

  return (
    <Button
      data-sidebar="trigger"
      data-slot="sidebar-trigger"
      variant="ghost"
      size="icon"
      className={cn(className)}
      onClick={(event) => {
        onClick?.(event);
        toggleSidebar();
      }}
      {...props}
    >
      <IconLayoutSidebar aria-hidden className="size-4 rtl:rotate-180" />
      <span className="sr-only">Toggle Sidebar</span>
    </Button>
  );
}

function SidebarRail({ className, ...props }: React.ComponentProps<"button">) {
  const { toggleSidebar } = useSidebar();

  return (
    <button
      type="button"
      data-sidebar="rail"
      data-slot="sidebar-rail"
      aria-label="Toggle Sidebar"
      tabIndex={-1}
      onClick={toggleSidebar}
      title="Toggle Sidebar"
      className={cn(
        "absolute inset-y-0 z-20 hidden w-4 transition-all duration-250 ease-out-soft group-data-[side=left]:-right-4 group-data-[side=right]:left-0 after:absolute after:inset-y-0 after:start-1/2 after:w-[2px] hover:after:bg-border sm:flex ltr:-translate-x-1/2 rtl:-translate-x-1/2",
        "in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize",
        "[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize",
        "group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full hover:group-data-[collapsible=offcanvas]:bg-background",
        "[[data-side=left][data-collapsible=offcanvas]_&]:-right-2",
        "[[data-side=right][data-collapsible=offcanvas]_&]:-left-2",
        className,
      )}
      {...props}
    />
  );
}

/** The page next to the sidebar. With `variant="inset"` it becomes a rounded panel. */
/** The working area: the grey level of the hierarchy, so white cards lift off it. */
function SidebarInset({ className, ...props }: React.ComponentProps<"main">) {
  return (
    <main
      data-slot="sidebar-inset"
      data-surface=""
      className={cn(
        "relative flex w-full min-w-0 flex-1 flex-col bg-background md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-3xl md:peer-data-[variant=inset]:border md:peer-data-[variant=inset]:border-border md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2",
        className,
      )}
      {...props}
    />
  );
}

/** Compact text field: 40px, rounded-xl. Raised look from the sidebar's `data-surface`. */
function SidebarInput({
  className,
  ...props
}: React.ComponentProps<typeof Input>) {
  return (
    <Input
      data-slot="sidebar-input"
      data-sidebar="input"
      className={cn("h-10 w-full rounded-xl px-4", className)}
      {...props}
    />
  );
}

function SidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-header"
      data-sidebar="header"
      className={cn("flex flex-col gap-2 p-2", className)}
      {...props}
    />
  );
}

function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-footer"
      data-sidebar="footer"
      className={cn("flex flex-col gap-2 p-2", className)}
      {...props}
    />
  );
}

function SidebarSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="sidebar-separator"
      data-sidebar="separator"
      className={cn("mx-2 w-auto bg-separator", className)}
      {...props}
    />
  );
}

/** Scrolling body of the sidebar. Owns the menu pills, so they slide across groups. */
function SidebarContent({
  className,
  ref,
  onPointerOver,
  onPointerLeave,
  onFocus,
  onBlur,
  children,
  ...props
}: React.ComponentProps<"div">) {
  const pills = useMenuPills<HTMLDivElement>(ref, {
    onPointerOver,
    onPointerLeave,
    onFocus,
    onBlur,
  });
  return (
    <div
      data-slot="sidebar-content"
      data-sidebar="content"
      {...props}
      {...pills.props}
      className={cn(
        "relative flex min-h-0 flex-1 flex-col gap-1 overflow-auto [scrollbar-width:none] group-data-[collapsible=icon]:overflow-hidden [&::-webkit-scrollbar]:hidden",
        className,
      )}
    >
      {pills.pills}
      <MenuPillsScope value={true}>{children}</MenuPillsScope>
    </div>
  );
}

function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group"
      data-sidebar="group"
      className={cn("relative flex w-full min-w-0 flex-col p-2", className)}
      {...props}
    />
  );
}

function SidebarGroupLabel({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div"> & React.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "flex h-8 shrink-0 items-center rounded-xl px-3 text-xs font-medium tracking-wide text-muted-foreground outline-none transition-[margin,opacity] duration-250 ease-out-soft group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0 focus-visible:outline-[1.5px] focus-visible:outline-offset-[-1.5px] focus-visible:outline-focus [&>svg]:size-4 [&>svg]:shrink-0",
          className,
        ),
      },
      props,
    ),
    render,
    state: {
      slot: "sidebar-group-label",
      sidebar: "group-label",
    },
  });
}

function SidebarGroupAction({
  className,
  render,
  ...props
}: useRender.ComponentProps<"button"> & React.ComponentProps<"button">) {
  return useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(
      {
        className: cn(
          "absolute top-3 right-3 flex size-6 cursor-pointer items-center justify-center rounded-full p-0 text-muted-foreground outline-none transition-[color,background-color] duration-200 group-data-[collapsible=icon]:hidden after:absolute after:-inset-2 hover:bg-default-hover hover:text-foreground focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-focus md:after:hidden [&>svg]:size-4 [&>svg]:shrink-0",
          className,
        ),
      },
      props,
    ),
    render,
    state: {
      slot: "sidebar-group-action",
      sidebar: "group-action",
    },
  });
}

function SidebarGroupContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group-content"
      data-sidebar="group-content"
      className={cn("w-full text-sm", className)}
      {...props}
    />
  );
}

// Match on data-sidebar: a render prop (e.g. CollapsibleTrigger) may replace data-slot.
const MENU_ITEM =
  '[data-sidebar="menu-button"], [data-sidebar="menu-sub-button"]';
const MENU_ACTIVE =
  '[data-sidebar="menu-button"][data-active], [data-sidebar="menu-sub-button"][data-active]';

const isShown = (el: HTMLElement | null): el is HTMLElement =>
  !!el && el.isConnected && el.getClientRects().length > 0;

/** Forward `node` to a ref prop (outside the component, so the compiler doesn't see a prop mutation). */
function assignRef<T>(ref: React.Ref<T> | undefined, node: T | null) {
  if (typeof ref === "function") ref(node);
  else if (ref) ref.current = node;
}

/** Set when an ancestor (SidebarContent) owns the pills, so nested menus share them. */
const MenuPillsScope = React.createContext(false);

/** How long the hover pill waits on a non-item spot before fading. */
const HOVER_IDLE_MS = 400;

const PILL =
  "pointer-events-none absolute top-0 left-0 h-0 w-0 rounded-xl opacity-0 transition-[transform,width,height,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]";

/**
 * Two sliding pills inside `container`: one follows hover and keyboard focus,
 * one rests on the active item (`data-active`). They span every menu, group
 * and sub-menu inside the container. Returns the handlers to spread on it.
 */
function useMenuPills<E extends HTMLElement>(
  ref: React.Ref<E> | undefined,
  handlers: Pick<
    React.HTMLAttributes<E>,
    "onPointerOver" | "onPointerLeave" | "onFocus" | "onBlur"
  >,
) {
  const listRef = React.useRef<E | null>(null);
  const hoverHighlightRef = React.useRef<HTMLSpanElement | null>(null);
  const restHighlightRef = React.useRef<HTMLSpanElement | null>(null);
  const { moveTo: moveHover } = useSlidingHighlight({
    axis: "xy",
    containerRef: listRef,
    highlightRef: hoverHighlightRef,
  });
  const { moveTo: moveRest } = useSlidingHighlight({
    axis: "xy",
    containerRef: listRef,
    highlightRef: restHighlightRef,
  });

  const setRef = React.useCallback(
    (node: E | null) => {
      listRef.current = node;
      assignRef(ref, node);
    },
    [ref],
  );

  // The item the hover pill is on, so layout changes can re-measure it.
  const hoverItem = React.useRef<HTMLElement | null>(null);
  // Pending fade-out while the pointer rests between items.
  const idleTimer = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const setHover = React.useCallback(
    (item: HTMLElement | null) => {
      clearTimeout(idleTimer.current);
      hoverItem.current = item;
      moveHover(item);
    },
    [moveHover],
  );
  React.useEffect(() => () => clearTimeout(idleTimer.current), []);

  // Rest the indicator on the first visible active item (sub-menus can be closed or hidden).
  const syncRest = React.useCallback(
    (instant = false) => {
      const el = listRef.current;
      const items = el
        ? Array.from(el.querySelectorAll<HTMLElement>(MENU_ACTIVE))
        : [];
      moveRest(items.find(isShown) ?? null, { instant });
    },
    [moveRest],
  );
  useSyncHighlight(listRef, syncRest, []);

  // Layout changed (sidebar collapsing, sub-menu opening/closing, resize):
  // snap both pills to their items' current boxes without animating.
  const relayout = React.useCallback(() => {
    syncRest(true);
    const h = hoverItem.current;
    if (h && !isShown(h)) hoverItem.current = null;
    moveHover(hoverItem.current, { instant: true });
  }, [syncRest, moveHover]);

  React.useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const ro =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(() => relayout());
    const observeAll = () => {
      if (!ro) return;
      ro.disconnect();
      ro.observe(el);
      for (const n of el.querySelectorAll<HTMLElement>(
        `${MENU_ITEM}, [data-sidebar="menu"], [data-sidebar="menu-sub"], [data-sidebar="group"]`,
      ))
        ro.observe(n);
    };
    observeAll();
    const mo =
      typeof MutationObserver === "undefined"
        ? null
        : new MutationObserver((records) => {
            if (records.some((r) => r.type === "childList")) observeAll();
            relayout();
          });
    mo?.observe(el, {
      attributes: true,
      attributeFilter: ["data-active", "data-open", "data-closed", "hidden"],
      childList: true,
      subtree: true,
    });
    // Width/height transitions end after the last resize frame; settle once more.
    const onEnd = (e: Event) => {
      // Ignore the pills' own transitions, and paint-only ones (a hovered
      // row's color): snapping on those makes the pill teleport mid-slide.
      if (
        e.target === hoverHighlightRef.current ||
        e.target === restHighlightRef.current
      )
        return;
      if (
        e instanceof TransitionEvent &&
        !/width|height|padding|margin|inset|top|left|grid/.test(e.propertyName)
      )
        return;
      relayout();
    };
    el.addEventListener("transitionend", onEnd);
    el.addEventListener("animationend", onEnd);
    return () => {
      ro?.disconnect();
      mo?.disconnect();
      el.removeEventListener("transitionend", onEnd);
      el.removeEventListener("animationend", onEnd);
    };
  }, [relayout]);

  const follow = (target: EventTarget | null) => {
    const item = (target as HTMLElement | null)?.closest<HTMLElement>(
      MENU_ITEM,
    );
    if (item && listRef.current?.contains(item)) setHover(item);
  };

  // Pointer over a gap, label or separator: keep the pill briefly so it can
  // glide to the next item, then fade it (back to a focused item, if any).
  const idle = (container: E) => {
    clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => {
      setHover(
        container.querySelector<HTMLElement>(`:is(${MENU_ITEM}):focus-visible`),
      );
    }, HOVER_IDLE_MS);
  };

  const props = {
    ref: setRef,
    onPointerOver: (event: React.PointerEvent<E>) => {
      handlers.onPointerOver?.(event);
      if (event.pointerType === "touch") return;
      const item = (event.target as HTMLElement).closest(MENU_ITEM);
      if (item) follow(item);
      else idle(event.currentTarget);
    },
    onPointerLeave: (event: React.PointerEvent<E>) => {
      handlers.onPointerLeave?.(event);
      const focused =
        event.currentTarget.querySelector<HTMLElement>(
          `:is(${MENU_ITEM}):focus-visible`,
        ) ?? null;
      setHover(focused);
    },
    onFocus: (event: React.FocusEvent<E>) => {
      handlers.onFocus?.(event);
      if (event.target.matches(":focus-visible")) follow(event.target);
    },
    onBlur: (event: React.FocusEvent<E>) => {
      handlers.onBlur?.(event);
      const next = event.relatedTarget as Node | null;
      if (
        !event.currentTarget.contains(next) &&
        !event.currentTarget.matches(":hover")
      )
        setHover(null);
    },
  };

  const pills = (
    <>
      <span
        ref={restHighlightRef}
        aria-hidden
        data-slot="sidebar-menu-indicator"
        className={cn(PILL, "bg-default-hover")}
      />
      <span
        ref={hoverHighlightRef}
        aria-hidden
        data-slot="sidebar-menu-highlight"
        className={cn(PILL, "bg-default-hover/60")}
      />
    </>
  );

  return { props, pills };
}

/**
 * A list of menu items. Inside SidebarContent it shares that container's
 * sliding pills, so they move between groups; elsewhere (header, footer) it
 * owns its own pair.
 */
function SidebarMenu({
  className,
  ref,
  onPointerOver,
  onPointerLeave,
  onFocus,
  onBlur,
  ...props
}: React.ComponentProps<"ul">) {
  const scoped = React.useContext(MenuPillsScope);
  const handlers = { onPointerOver, onPointerLeave, onFocus, onBlur };
  const classes = cn(
    "relative flex w-full min-w-0 flex-col gap-0.5",
    className,
  );
  if (scoped)
    return (
      <ul
        ref={ref}
        data-slot="sidebar-menu"
        data-sidebar="menu"
        className={classes}
        {...handlers}
        {...props}
      />
    );
  return (
    <OwnPillsMenu
      className={classes}
      ref={ref}
      handlers={handlers}
      {...props}
    />
  );
}

function OwnPillsMenu({
  ref,
  handlers,
  children,
  ...props
}: React.ComponentProps<"ul"> & {
  handlers: Parameters<typeof useMenuPills<HTMLUListElement>>[1];
}) {
  const pills = useMenuPills<HTMLUListElement>(ref, handlers);
  return (
    <ul
      data-slot="sidebar-menu"
      data-sidebar="menu"
      {...props}
      {...pills.props}
    >
      <li role="presentation" className="contents">
        {pills.pills}
      </li>
      <MenuPillsScope value={true}>{children}</MenuPillsScope>
    </ul>
  );
}

function SidebarMenuItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-item"
      data-sidebar="menu-item"
      className={cn("group/menu-item relative", className)}
      {...props}
    />
  );
}

/** 40px row, muted until hovered, focused, open or active. The highlight lives on the parent SidebarMenu. */
const sidebarMenuButtonVariants = cva(
  "peer/menu-button group/menu-button flex w-full cursor-pointer items-center gap-3 overflow-hidden rounded-xl px-3 py-2 group-data-[collapsible=icon]:size-10! group-data-[collapsible=icon]:min-h-0! group-data-[collapsible=icon]:p-3! text-left text-sm font-medium text-muted-foreground outline-none transition-[color,padding] duration-250 ease-out-soft group-has-data-[sidebar=menu-action]/menu-item:pr-10 group-has-data-[sidebar=menu-badge]/menu-item:pr-12 hover:text-foreground focus-visible:text-foreground active:text-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-open:text-foreground data-popup-open:text-foreground data-panel-open:text-foreground data-active:text-foreground [&_svg]:size-4 [&_svg]:shrink-0 [&>span:last-child]:truncate",
  {
    variants: {
      variant: {
        default: "",
        outline:
          "border border-border bg-surface hover:border-foreground/30 data-active:border-foreground/30",
      },
      size: {
        default: "min-h-10",
        sm: "min-h-8 text-xs",
        lg: "min-h-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function SidebarMenuButton({
  render,
  isActive = false,
  variant = "default",
  size = "default",
  tooltip,
  className,
  ...props
}: useRender.ComponentProps<"button"> &
  React.ComponentProps<"button"> & {
    isActive?: boolean;
    /** Shown to the right of the button while the sidebar is icon-collapsed. */
    tooltip?: string | React.ComponentProps<typeof TooltipContent>;
  } & VariantProps<typeof sidebarMenuButtonVariants>) {
  const { isMobile, state } = useSidebar();
  const comp = useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(
      {
        className: cn(sidebarMenuButtonVariants({ variant, size }), className),
      },
      props,
    ),
    render: !tooltip ? render : <TooltipTrigger render={render} />,
    state: {
      slot: "sidebar-menu-button",
      sidebar: "menu-button",
      size,
      active: isActive,
    },
  });

  if (!tooltip) {
    return comp;
  }

  const tooltipProps =
    typeof tooltip === "string" ? { children: tooltip } : tooltip;

  return (
    <Tooltip disabled={state !== "collapsed" || isMobile}>
      {comp}
      <TooltipContent side="right" align="center" {...tooltipProps} />
    </Tooltip>
  );
}

function SidebarMenuAction({
  className,
  render,
  showOnHover = false,
  ...props
}: useRender.ComponentProps<"button"> &
  React.ComponentProps<"button"> & {
    /** Only show the action while the item is hovered or focused (always visible on touch). */
    showOnHover?: boolean;
  }) {
  return useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(
      {
        className: cn(
          "absolute top-2 right-2 flex size-6 cursor-pointer items-center justify-center rounded-full p-0 text-muted-foreground outline-none transition-[color,background-color,opacity] duration-200 group-data-[collapsible=icon]:hidden peer-hover/menu-button:text-foreground peer-data-[size=lg]/menu-button:top-3 peer-data-[size=sm]/menu-button:top-1 after:absolute after:-inset-2 hover:bg-foreground/10 hover:text-foreground focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-focus md:after:hidden [&>svg]:size-4 [&>svg]:shrink-0",
          showOnHover &&
            "group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 peer-data-active/menu-button:text-foreground aria-expanded:opacity-100 md:opacity-0",
          className,
        ),
      },
      props,
    ),
    render,
    state: {
      slot: "sidebar-menu-action",
      sidebar: "menu-action",
    },
  });
}

/** Count pill at the end of a row. Foreground tint, so it reads on the highlight too. */
function SidebarMenuBadge({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-menu-badge"
      data-sidebar="menu-badge"
      className={cn(
        "pointer-events-none absolute top-2.5 right-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-foreground/10 px-1.5 text-xs font-medium text-foreground tabular-nums select-none group-data-[collapsible=icon]:hidden peer-data-[size=lg]/menu-button:top-3.5 peer-data-[size=sm]/menu-button:top-1.5",
        className,
      )}
      {...props}
    />
  );
}

/** Deterministic 50-90% width derived from the id, so server and client markup match. */
function skeletonWidth(id: string) {
  let hash = 0;
  for (const char of id) hash = (hash * 31 + char.charCodeAt(0)) % 997;
  return `${(hash % 41) + 50}%`;
}

function SidebarMenuSkeleton({
  className,
  showIcon = false,
  ...props
}: React.ComponentProps<"div"> & {
  showIcon?: boolean;
}) {
  const width = skeletonWidth(React.useId());

  return (
    <div
      data-slot="sidebar-menu-skeleton"
      data-sidebar="menu-skeleton"
      className={cn("flex h-10 items-center gap-3 rounded-xl px-3", className)}
      {...props}
    >
      {showIcon && (
        <Skeleton
          className="size-4 rounded-md"
          data-sidebar="menu-skeleton-icon"
        />
      )}
      <Skeleton
        className="h-4 max-w-(--skeleton-width) flex-1 rounded-md"
        data-sidebar="menu-skeleton-text"
        style={
          {
            "--skeleton-width": width,
          } as React.CSSProperties
        }
      />
    </div>
  );
}

function SidebarMenuSub({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu-sub"
      data-sidebar="menu-sub"
      className={cn(
        "mt-1 ml-5 flex min-w-0 flex-col gap-1 border-l border-border py-0.5 pl-3 group-data-[collapsible=icon]:hidden",
        className,
      )}
      {...props}
    />
  );
}

function SidebarMenuSubItem({
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-sub-item"
      data-sidebar="menu-sub-item"
      className={cn("group/menu-sub-item relative", className)}
      {...props}
    />
  );
}

function SidebarMenuSubButton({
  render,
  size = "md",
  isActive = false,
  className,
  ...props
}: useRender.ComponentProps<"a"> &
  React.ComponentProps<"a"> & {
    size?: "sm" | "md";
    isActive?: boolean;
  }) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        className: cn(
          "flex min-h-9 min-w-0 cursor-pointer items-center gap-2 overflow-hidden rounded-xl px-3 text-muted-foreground outline-none transition-colors duration-200 group-data-[collapsible=icon]:hidden hover:text-foreground focus-visible:text-foreground active:text-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[size=md]:text-sm data-[size=sm]:text-xs data-active:text-foreground [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
          "font-medium",
          className,
        ),
      },
      props,
    ),
    render,
    state: {
      slot: "sidebar-menu-sub-button",
      sidebar: "menu-sub-button",
      size,
      active: isActive,
    },
  });
}

export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
};
