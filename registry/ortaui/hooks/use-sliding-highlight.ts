import {
  type RefObject,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";

export type HighlightRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type Item = Pick<
  HTMLElement,
  | "offsetLeft"
  | "offsetTop"
  | "offsetWidth"
  | "offsetHeight"
  | "offsetParent"
  | "getBoundingClientRect"
>;
type Container = Pick<
  HTMLElement,
  | "scrollLeft"
  | "scrollTop"
  | "clientLeft"
  | "clientTop"
  | "getBoundingClientRect"
>;

/**
 * Position of `item` inside `container`'s padding box, in the container's own
 * (scrolling) coordinate space, ready to feed an absolutely positioned
 * highlight inside the container. Pure: reads only layout numbers.
 * Uses offset* when the container is the item's offsetParent (position:
 * relative), else falls back to bounding boxes.
 */
export function highlightRect(container: Container, item: Item): HighlightRect {
  if ((item.offsetParent as unknown) === container) {
    return {
      x: item.offsetLeft,
      y: item.offsetTop,
      width: item.offsetWidth,
      height: item.offsetHeight,
    };
  }
  const c = container.getBoundingClientRect();
  const i = item.getBoundingClientRect();
  return {
    x: i.left - c.left - container.clientLeft + container.scrollLeft,
    y: i.top - c.top - container.clientTop + container.scrollTop,
    width: i.width,
    height: i.height,
  };
}

type Options = {
  /** "y" for vertical menus (translateY + height), "x" for segments (translateX + width), "xy" for nested lists whose items differ in x and width (both axes). */
  axis: "x" | "y" | "xy";
  /** Selector for the resting item (the active one); `sync()` moves there. */
  restSelector?: string;
};

type Refs<C, H> = {
  /** Pass your own refs to share one container between highlights; omit to let the hook create them. */
  containerRef?: RefObject<C | null>;
  highlightRef?: RefObject<H | null>;
};

/**
 * One sliding highlight element that follows an item inside a container.
 * The container must be `position: relative`; the highlight is absolutely
 * positioned and carries the transition classes. The first placement is
 * instant so the highlight does not fly in from the corner.
 */
export function useSlidingHighlight<
  C extends HTMLElement = HTMLElement,
  H extends HTMLElement = HTMLElement,
>({ axis, restSelector, ...refs }: Options & Refs<C, H>) {
  const ownContainerRef = useRef<C | null>(null);
  const ownHighlightRef = useRef<H | null>(null);
  const containerRef = refs.containerRef ?? ownContainerRef;
  const highlightRef = refs.highlightRef ?? ownHighlightRef;

  const moveTo = useCallback(
    (item: HTMLElement | null, opts?: { instant?: boolean }) => {
      const container = containerRef.current;
      const hl = highlightRef.current;
      if (!container || !hl) return;
      if (!item) {
        hl.style.opacity = "0";
        return;
      }
      const r = highlightRect(container, item);
      // Instant on first placement, and when the caller is tracking a layout change.
      const first = hl.dataset.placed !== "true" || opts?.instant === true;
      if (first) hl.style.transition = "none";
      hl.style.opacity = "1";
      if (axis === "xy") {
        hl.style.width = `${r.width}px`;
        hl.style.height = `${r.height}px`;
        hl.style.transform = `translate(${r.x}px, ${r.y}px)`;
      } else if (axis === "y") {
        hl.style.height = `${r.height}px`;
        hl.style.transform = `translateY(${r.y}px)`;
      } else {
        hl.style.width = `${r.width}px`;
        hl.style.transform = `translateX(${r.x}px)`;
      }
      if (first) {
        void hl.offsetWidth; // flush so the instant placement is committed
        hl.style.transition = "";
        hl.dataset.placed = "true";
      }
    },
    [axis, containerRef, highlightRef],
  );

  /** Move back to the resting (active) item, or hide when there is none. */
  const sync = useCallback(() => {
    const container = containerRef.current;
    moveTo(
      restSelector && container
        ? container.querySelector<HTMLElement>(restSelector)
        : null,
    );
  }, [containerRef, moveTo, restSelector]);

  return { containerRef, highlightRef, moveTo, sync };
}

const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Keeps a sliding highlight on whichever descendant Base UI marks
 * `data-highlighted` (pointer or keyboard). Mount it only while the list is open.
 */
export function useFollowHighlighted(
  containerRef: { current: HTMLElement | null },
  moveTo: (item: HTMLElement | null) => void,
) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const follow = () => {
      const hit = el.querySelector<HTMLElement>("[data-highlighted]");
      if (hit) moveTo(hit);
    };
    follow();
    const mo = new MutationObserver(follow);
    mo.observe(el, {
      attributes: true,
      attributeFilter: ["data-highlighted"],
      subtree: true,
    });
    return () => mo.disconnect();
  }, [containerRef, moveTo]);
}

/** Re-run `sync` after every commit where `deps` changed, and when the container resizes. */
export function useSyncHighlight(
  containerRef: { current: HTMLElement | null },
  sync: () => void,
  deps: readonly unknown[],
) {
  useIsoLayoutEffect(() => {
    sync();
  }, [sync, ...deps]);
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => sync());
    ro.observe(el);
    return () => ro.disconnect();
  }, [containerRef, sync]);
}

/**
 * Call `sync` whenever one of `attributes` changes on a descendant. Use it when
 * the resting item is driven by state you do not own (an uncontrolled Base UI
 * tab or toggle), e.g. `["data-active"]` or `["data-pressed"]`.
 */
export function useSyncOnAttributes(
  containerRef: { current: HTMLElement | null },
  sync: () => void,
  attributes: readonly string[],
) {
  const key = attributes.join(",");
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof MutationObserver === "undefined") return;
    const mo = new MutationObserver(() => sync());
    mo.observe(el, {
      attributes: true,
      attributeFilter: key.split(","),
      subtree: true,
    });
    return () => mo.disconnect();
  }, [containerRef, sync, key]);
}
