import { describe, expect, it } from "vitest";
import { cn } from "./utils";

describe("cn", () => {
  it("joins and drops falsy values", () => {
    expect(cn("a", false, null, undefined, "b")).toBe("a b");
  });
  it("supports conditional objects and arrays", () => {
    expect(cn(["a", { b: true, c: false }])).toBe("a b");
  });
  it("lets later Tailwind classes win", () => {
    expect(cn("px-2 py-1", "px-4")).toBe("py-1 px-4");
    expect(cn("text-foreground", "text-primary")).toBe("text-primary");
  });
  it("keeps a font size next to a text colour and dedupes sizes and radii", () => {
    expect(cn("text-xs text-foreground")).toBe("text-xs text-foreground");
    expect(cn("text-sm", "text-xs")).toBe("text-xs");
    expect(cn("rounded-full", "rounded-3xl")).toBe("rounded-3xl");
  });
});
