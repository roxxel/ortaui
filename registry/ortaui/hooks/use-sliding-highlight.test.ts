import { describe, expect, it } from "vitest";
import { highlightRect } from "./use-sliding-highlight";

const rect = (left: number, top: number, width: number, height: number) =>
  ({ left, top, width, height }) as DOMRect;

function container(over: Record<string, unknown> = {}) {
  return {
    scrollLeft: 0,
    scrollTop: 0,
    clientLeft: 0,
    clientTop: 0,
    getBoundingClientRect: () => rect(100, 200, 300, 400),
    ...over,
  } as never;
}

describe("highlightRect", () => {
  it("uses offsets when the container is the offsetParent", () => {
    const c = container();
    const item = {
      offsetParent: c,
      offsetLeft: 8,
      offsetTop: 84,
      offsetWidth: 224,
      offsetHeight: 42,
      getBoundingClientRect: () => rect(0, 0, 0, 0),
    } as never;
    expect(highlightRect(c, item)).toEqual({
      x: 8,
      y: 84,
      width: 224,
      height: 42,
    });
  });

  it("falls back to bounding boxes, accounting for scroll and border", () => {
    const c = container({ scrollTop: 50, clientTop: 1, clientLeft: 1 });
    const item = {
      offsetParent: null,
      offsetLeft: 0,
      offsetTop: 0,
      offsetWidth: 0,
      offsetHeight: 0,
      getBoundingClientRect: () => rect(112, 260, 200, 40),
    } as never;
    expect(highlightRect(c, item)).toEqual({
      x: 11,
      y: 109,
      width: 200,
      height: 40,
    });
  });
});
