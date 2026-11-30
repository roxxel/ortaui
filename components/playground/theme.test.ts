import { describe, expect, it } from "vitest";

import {
  contrastForeground,
  contrastRatio,
  DEFAULT_THEME,
  generateCss,
  hexToOklch,
  initialHistory,
  luminance,
  normalizeHex,
  PRESETS,
  reducer,
  scopedCss,
  themeFromParams,
  themeToParams,
  themeVars,
} from "./theme";

describe("hex handling", () => {
  it("normalizes valid hex and rejects junk", () => {
    expect(normalizeHex("#ABC")).toBe("#aabbcc");
    expect(normalizeHex("3548FE")).toBe("#3548fe");
    expect(normalizeHex("#12345")).toBeNull();
    expect(normalizeHex("zzzzzz")).toBeNull();
  });
  it("converts hex to oklch", () => {
    const [wl, wc] = hexToOklch("#ffffff");
    expect(wl).toBeCloseTo(1, 2);
    expect(wc).toBeLessThan(0.001);
    const [rl, rc, rh] = hexToOklch("#ff0000");
    expect(rl).toBeCloseTo(0.628, 2);
    expect(rc).toBeCloseTo(0.258, 2);
    expect(rh).toBeCloseTo(29.2, 0);
  });
});

describe("contrastForeground", () => {
  it("picks white on dark accents and ink on light ones", () => {
    expect(contrastForeground(0.45, 0.2, 265)).toBe("#ffffff");
    expect(contrastForeground(0.9, 0.18, 100)).toBe("#141414");
  });
  it("always reaches at least 3:1 for generated accents", () => {
    for (let h = 0; h < 360; h += 15) {
      for (const [L, C] of [
        [0.55, 0.2],
        [0.78, 0.15],
      ]) {
        const fg = contrastForeground(L, C, h);
        const fgLum = fg === "#ffffff" ? 1 : luminance(0.18, 0, 0);
        expect(contrastRatio(fgLum, luminance(L, C, h))).toBeGreaterThan(3);
      }
    }
  });
});

describe("themeVars", () => {
  it("returns Quiet exactly for the neutral accent", () => {
    const v = themeVars(DEFAULT_THEME, "light");
    expect(v.background).toBe("#f5f5f5");
    expect(v.surface).toBe("#ffffff");
    expect(v.ring).toBe("var(--focus)");
    expect(v.primary).toBe("#23222a");
    expect(v["primary-foreground"]).toBe("#ffffff");
    expect(v["chart-1"]).toBe("#3548fe");
    expect(themeVars(DEFAULT_THEME, "dark").primary).toBe("#eeeeee");
  });
  it("light uses the hex when it has contrast, dark is a lighter variant", () => {
    const t = { ...DEFAULT_THEME, accent: "#3548fe" };
    const light = themeVars(t, "light");
    const dark = themeVars(t, "dark");
    expect(light.primary).toBe("#3548fe");
    expect(light["primary-foreground"]).toBe("#ffffff");
    expect(dark.primary).toMatch(/^oklch\(/);
    const [dl] = hexToOklch("#3548fe");
    expect(Number(dark.primary.match(/\(([\d.]+)/)?.[1])).toBeGreaterThan(dl);
    expect(dark.focus).toBe(dark.primary);
    expect(dark["chart-1"]).toBe(dark.primary);
    expect(dark["sidebar-primary"]).toBe("var(--primary)");
  });
  it("darkens a too-light accent for the light mode", () => {
    const v = themeVars({ ...DEFAULT_THEME, accent: "#ffe600" }, "light");
    expect(v.primary).toMatch(/^oklch\(/);
    expect(Number(v.primary.match(/\(([\d.]+)/)?.[1])).toBeLessThan(
      hexToOklch("#ffe600")[0],
    );
  });
});

describe("generateCss", () => {
  it("emits :root, .dark, radius and font", () => {
    const css = generateCss(PRESETS.sand.theme);
    expect(css).toContain(":root {");
    expect(css).toContain(".dark {");
    expect(css).toContain("--radius: 0.875rem;");
    expect(css).toContain('--font-sans: "IBM Plex Sans"');
    expect(css.match(/--primary:/g)).toHaveLength(2);
  });
  it("scopedCss targets the selector in both modes with the font variable stack", () => {
    const css = scopedCss(DEFAULT_THEME, "#f");
    expect(css).toContain("#f {");
    expect(css).toContain(".dark #f {");
    expect(css).toContain("var(--font-onest)");
  });
});

describe("share params", () => {
  it("round-trips and ignores junk", () => {
    const t = PRESETS.forest.theme;
    expect(themeFromParams(themeToParams(t))).toEqual(t);
    expect(themeFromParams(new URLSearchParams())).toBeNull();
    const bad = themeFromParams(new URLSearchParams("a=x&f=nope&r=zz"));
    expect(bad).toEqual({ ...DEFAULT_THEME, preset: null });
  });
});

describe("history reducer", () => {
  it("undoes, redoes and coalesces keyed edits", () => {
    let h = initialHistory();
    h = reducer(h, {
      type: "set",
      patch: { accent: "#00000a" },
      key: "accent",
    });
    h = reducer(h, {
      type: "set",
      patch: { accent: "#000014" },
      key: "accent",
    });
    h = reducer(h, {
      type: "set",
      patch: { accent: "#00001e" },
      key: "accent",
    });
    expect(h.past).toHaveLength(1);
    h = reducer(h, { type: "commit" });
    h = reducer(h, {
      type: "set",
      patch: { accent: "#000028" },
      key: "accent",
    });
    expect(h.past).toHaveLength(2);
    h = reducer(h, { type: "undo" });
    expect(h.present.accent).toBe("#00001e");
    h = reducer(h, { type: "redo" });
    expect(h.present.accent).toBe("#000028");
  });
  it("reset, preset and shuffle are undoable", () => {
    let h = reducer(initialHistory(), { type: "preset", id: "rose" });
    expect(h.present.radius).toBe("lg");
    h = reducer(h, { type: "shuffle", rng: () => 0.5 });
    expect(h.present.preset).toBeNull();
    h = reducer(h, { type: "reset" });
    expect(h.present).toEqual(DEFAULT_THEME);
    h = reducer(h, { type: "undo" });
    expect(h.present.accent).toBe("#ea580c");
  });
});
