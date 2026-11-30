/** Pure theme model for the playground: state, history, CSS-variable generation, share URLs. */

export type FontId = "onest" | "inter" | "geist" | "plex" | "system";
export type RadiusId = "none" | "sm" | "md" | "lg";
export type Mode = "light" | "dark";

export type Theme = {
  /** Accent as lowercase #rrggbb, or null for the neutral (ink) primary. */
  accent: string | null;
  font: FontId;
  radius: RadiusId;
  /** Preset id the theme was last set from; null once edited by hand. */
  preset: string | null;
};

export const FONTS: Record<
  FontId,
  { label: string; css: string; family: string }
> = {
  onest: {
    label: "Onest",
    css: "var(--font-onest), ui-sans-serif, system-ui, sans-serif",
    family: '"Onest", ui-sans-serif, system-ui, sans-serif',
  },
  inter: {
    label: "Inter",
    css: "var(--font-inter), ui-sans-serif, system-ui, sans-serif",
    family: '"Inter", ui-sans-serif, system-ui, sans-serif',
  },
  geist: {
    label: "Geist",
    css: "var(--font-geist), ui-sans-serif, system-ui, sans-serif",
    family: '"Geist", ui-sans-serif, system-ui, sans-serif',
  },
  plex: {
    label: "IBM Plex Sans",
    css: "var(--font-plex-sans), ui-sans-serif, system-ui, sans-serif",
    family: '"IBM Plex Sans", ui-sans-serif, system-ui, sans-serif',
  },
  system: {
    label: "System",
    css: "ui-sans-serif, system-ui, sans-serif",
    family: "ui-sans-serif, system-ui, sans-serif",
  },
};

export const RADII: Record<RadiusId, { label: string; value: string }> = {
  none: { label: "None", value: "0" },
  sm: { label: "Small", value: "0.375rem" },
  md: { label: "Medium", value: "0.625rem" },
  lg: { label: "Large", value: "0.875rem" },
};

export const DEFAULT_THEME: Theme = {
  accent: null,
  font: "onest",
  radius: "md",
  preset: "quiet",
};

export const PRESETS: Record<string, { label: string; theme: Theme }> = {
  quiet: { label: "Quiet", theme: DEFAULT_THEME },
  midnight: {
    label: "Midnight",
    theme: {
      accent: "#6366f1",
      font: "inter",
      radius: "lg",
      preset: "midnight",
    },
  },
  sand: {
    label: "Sand",
    theme: { accent: "#b45309", font: "plex", radius: "lg", preset: "sand" },
  },
  forest: {
    label: "Forest",
    theme: {
      accent: "#15803d",
      font: "geist",
      radius: "sm",
      preset: "forest",
    },
  },
  rose: {
    label: "Rose",
    theme: { accent: "#e11d48", font: "onest", radius: "lg", preset: "rose" },
  },
};

/* ---------- colour maths ---------- */

const clamp = (n: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, n));

export const SWATCHES: { name: string; hex: string }[] = [
  { name: "Blue", hex: "#3548fe" },
  { name: "Indigo", hex: "#6366f1" },
  { name: "Violet", hex: "#8b5cf6" },
  { name: "Pink", hex: "#db2777" },
  { name: "Rose", hex: "#e11d48" },
  { name: "Red", hex: "#dc2626" },
  { name: "Orange", hex: "#ea580c" },
  { name: "Amber", hex: "#b45309" },
  { name: "Lime", hex: "#65a30d" },
  { name: "Green", hex: "#16a34a" },
  { name: "Teal", hex: "#0d9488" },
  { name: "Cyan", hex: "#0891b2" },
];

/** "#abc", "abc", "#AABBCC" to "#aabbcc"; null when not a valid hex colour. */
export function normalizeHex(input: string): string | null {
  const m = input.trim().replace(/^#/, "").toLowerCase();
  if (/^[0-9a-f]{3}$/.test(m))
    return `#${m
      .split("")
      .map((c) => c + c)
      .join("")}`;
  return /^[0-9a-f]{6}$/.test(m) ? `#${m}` : null;
}

/** sRGB hex to OKLCH [L, C, H degrees]. */
export function hexToOklch(hex: string): [number, number, number] {
  const h = normalizeHex(hex) ?? "#000000";
  const lin = [1, 3, 5].map((i) => {
    const v = Number.parseInt(h.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  const [r, g, b] = lin;
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const C = Math.hypot(a, bb);
  const H = C < 1e-4 ? 0 : ((Math.atan2(bb, a) * 180) / Math.PI + 360) % 360;
  return [L, C, H];
}

function oklchToLinearSrgb(L: number, C: number, H: number): number[] {
  const h = (H * Math.PI) / 180;
  const a = C * Math.cos(h);
  const b = C * Math.sin(h);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

/** WCAG relative luminance of an OKLCH colour (clipped to sRGB). */
export function luminance(L: number, C: number, H: number): number {
  const [r, g, b] = oklchToLinearSrgb(L, C, H).map((v) => clamp(v, 0, 1));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(l1: number, l2: number): number {
  const [hi, lo] = l1 > l2 ? [l1, l2] : [l2, l1];
  return (hi + 0.05) / (lo + 0.05);
}

const WHITE = "#ffffff";
const INK = "#141414";
const INK_LUM = luminance(0.18, 0, 0);

/** Text colour (white or near-black) with the better contrast on the given OKLCH background. */
export function contrastForeground(L: number, C: number, H: number): string {
  const bg = luminance(L, C, H);
  return contrastRatio(1, bg) >= contrastRatio(INK_LUM, bg) ? WHITE : INK;
}

const n = (v: number) => String(Math.round(v * 1000) / 1000);
const oklch = (L: number, C: number, H: number, alpha?: number) =>
  `oklch(${n(L)} ${n(C)} ${n(H)}${alpha === undefined ? "" : ` / ${alpha}`})`;

/* ---------- variable generation ---------- */

type Vars = Record<string, string>;

/** Quiet values straight from registry.json (the neutral midpoint). */
const QUIET: Record<Mode, Vars> = {
  light: {
    background: "#f5f5f5",
    foreground: "#23222a",
    "muted-foreground": "#686573",
    surface: "#ffffff",
    "surface-foreground": "var(--foreground)",
    "surface-secondary": "#f0f0f0",
    "surface-secondary-foreground": "var(--foreground)",
    "surface-tertiary": "#e8e8e8",
    "surface-tertiary-foreground": "var(--foreground)",
    overlay: "#ffffff",
    "overlay-foreground": "var(--foreground)",
    backdrop: "#f5f5f5f0",
    default: "#23222a0f",
    "default-foreground": "var(--foreground)",
    "default-hover": "#23222a17",
    segment: "#ffffff",
    "segment-foreground": "var(--foreground)",
    field: "#23222a0a",
    "field-foreground": "var(--foreground)",
    "field-hover": "#23222a0f",
    "field-focus": "#ffffff",
    border: "#23222a21",
    separator: "#23222a14",
    focus: "#23222a",
    "surface-shadow":
      "0 1px 2px rgb(0 0 0 / 0.03), 0 4px 12px -2px rgb(0 0 0 / 0.04), 0 12px 32px -8px rgb(0 0 0 / 0.03)",
    "overlay-shadow":
      "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
  },
  dark: {
    background: "#141414",
    foreground: "#eeeeee",
    "muted-foreground": "#999999",
    surface: "#1c1c1c",
    "surface-foreground": "var(--foreground)",
    "surface-secondary": "#232323",
    "surface-secondary-foreground": "var(--foreground)",
    "surface-tertiary": "#2a2a2a",
    "surface-tertiary-foreground": "var(--foreground)",
    overlay: "#222222",
    "overlay-foreground": "var(--foreground)",
    backdrop: "#0d0d0df0",
    default: "#ffffff14",
    "default-foreground": "var(--foreground)",
    "default-hover": "#ffffff1f",
    segment: "#3a3a3a",
    "segment-foreground": "var(--foreground)",
    field: "#ffffff0d",
    "field-foreground": "var(--foreground)",
    "field-hover": "#ffffff12",
    "field-focus": "#1c1c1c",
    border: "#2a2a2a",
    separator: "#242424",
    focus: "#eeeeee",
    "surface-shadow": "0 0 0 0 transparent",
    "overlay-shadow": "inset 0 0 0 1px #ffffff14",
  },
};

/**
 * shadcn names, kept only for compatibility with shadcn blocks and third-party
 * code. They alias the tokens above; ortaui components use the new tokens.
 * Re-declared in every block so they resolve next to the values they point at.
 */
const SHADCN_ALIASES: Vars = {
  card: "var(--surface)",
  "card-foreground": "var(--surface-foreground)",
  popover: "var(--overlay)",
  "popover-foreground": "var(--overlay-foreground)",
  muted: "var(--surface-secondary)",
  secondary: "var(--default)",
  "secondary-foreground": "var(--default-foreground)",
  accent: "var(--default-hover)",
  "accent-foreground": "var(--foreground)",
  input: "var(--border)",
  ring: "var(--focus)",
  sidebar: "var(--background)",
  "sidebar-foreground": "var(--foreground)",
  "sidebar-primary": "var(--primary)",
  "sidebar-primary-foreground": "var(--primary-foreground)",
  "sidebar-accent": "var(--default-hover)",
  "sidebar-accent-foreground": "var(--foreground)",
  "sidebar-border": "var(--border)",
  "sidebar-ring": "var(--focus)",
};

const QUIET_FIXED: Record<Mode, Vars> = {
  light: {
    destructive: "#c4261d",
    "chart-1": "#3548fe",
    "chart-2": "#0e9f8e",
    "chart-3": "#e0951a",
    "chart-4": "#c43d8f",
    "chart-5": "#6b6978",
    warning: "#8a5a00",
    "warning-foreground": "#ffffff",
  },
  dark: {
    destructive: "#ff8a80",
    "chart-1": "#8f9bff",
    "chart-2": "#3fcfbd",
    "chart-3": "#f0c058",
    "chart-4": "#ee7ab8",
    "chart-5": "#9a98a6",
    warning: "#f0c058",
    "warning-foreground": "#141414",
  },
};

/** Light and dark primary colours (OKLCH L/C/H) derived from an accent hex. */
export function accentColors(hex: string): {
  light: [number, number, number];
  dark: [number, number, number];
} {
  const [L, C, H] = hexToOklch(hex);
  // light: the picked colour, darkened only if it can't hold 3:1 against the page
  let lightL = L;
  while (lightL > 0.2 && contrastRatio(1, luminance(lightL, C, H)) < 3)
    lightL -= 0.01;
  // dark: a lighter variant of the same hue and chroma
  const darkL = Math.min(0.85, Math.max(L + 0.15, 0.74));
  return { light: [lightL, C, H], dark: [darkL, Math.min(C, 0.17), H] };
}

/** Accent variables (primary, focus, chart-1; ring and sidebar-* alias them), or neutral ink when null. */
export function accentVars(accent: string | null, mode: Mode): Vars {
  if (accent === null) {
    const primary = QUIET[mode].foreground;
    return {
      primary,
      "primary-foreground": mode === "light" ? WHITE : INK,
      focus: primary,
    };
  }
  const colors = accentColors(accent);
  const [L, C, H] = colors[mode];
  const unchanged = mode === "light" && L === hexToOklch(accent)[0];
  const primary = unchanged ? (normalizeHex(accent) as string) : oklch(L, C, H);
  const fg = contrastForeground(L, C, H);
  return {
    primary,
    "primary-foreground": fg,
    focus: primary,
    "chart-1": primary,
  };
}

/** Every colour variable (tokens plus shadcn aliases) for one mode. */
export function themeVars(theme: Theme, mode: Mode): Vars {
  return {
    ...QUIET[mode],
    ...QUIET_FIXED[mode],
    ...SHADCN_ALIASES,
    ...accentVars(theme.accent, mode),
  };
}

/** Non-colour variables, shared by both modes. */
export function sharedVars(theme: Theme, forExport = false): Vars {
  return {
    radius: RADII[theme.radius].value,
    "font-sans": forExport ? FONTS[theme.font].family : FONTS[theme.font].css,
  };
}

const block = (selector: string, vars: Vars) =>
  `${selector} {\n${Object.entries(vars)
    .map(([k, v]) => `  --${k}: ${v};`)
    .join("\n")}\n}`;

/** The same variables scoped to one element: light on the selector, dark under `.dark`. */
export function scopedCss(theme: Theme, selector: string): string {
  return `${block(selector, { ...sharedVars(theme), ...themeVars(theme, "light") })}\n${block(`.dark ${selector}`, themeVars(theme, "dark"))}`;
}

/** The `:root` / `.dark` CSS for the theme. */
export function generateCss(theme: Theme): string {
  return `${block(":root", { ...sharedVars(theme, true), ...themeVars(theme, "light") })}\n\n${block(".dark", themeVars(theme, "dark"))}\n`;
}

/* ---------- share URL ---------- */

export function themeToParams(theme: Theme): URLSearchParams {
  const p = new URLSearchParams();
  p.set("a", theme.accent === null ? "n" : theme.accent.slice(1));
  p.set("f", theme.font);
  p.set("r", theme.radius);
  if (theme.preset) p.set("p", theme.preset);
  return p;
}

/** Parse share params; returns null when none of them are present. Invalid fields fall back to the default. */
export function themeFromParams(p: URLSearchParams): Theme | null {
  if (!["a", "f", "r"].some((k) => p.has(k))) return null;
  const a = p.get("a");
  const f = p.get("f") as FontId;
  const r = p.get("r") as RadiusId;
  const pr = p.get("p");
  return {
    accent: a === null || a === "n" ? null : normalizeHex(a),
    font: f in FONTS ? f : DEFAULT_THEME.font,
    radius: r in RADII ? r : DEFAULT_THEME.radius,
    preset: pr && pr in PRESETS ? pr : null,
  };
}

/* ---------- history reducer ---------- */

export type History = {
  past: Theme[];
  present: Theme;
  future: Theme[];
  /** Coalescing key: consecutive edits with the same key (a slider drag) share one undo step. */
  key: string | null;
};

export type Action =
  | { type: "set"; patch: Partial<Theme>; key?: string }
  | { type: "preset"; id: string }
  | { type: "commit" }
  | { type: "undo" }
  | { type: "redo" }
  | { type: "reset" }
  | { type: "load"; theme: Theme }
  | { type: "shuffle"; rng?: () => number };

export const initialHistory = (theme: Theme = DEFAULT_THEME): History => ({
  past: [],
  present: theme,
  future: [],
  key: null,
});

const same = (a: Theme, b: Theme) =>
  a.accent === b.accent &&
  a.font === b.font &&
  a.radius === b.radius &&
  a.preset === b.preset;

function push(h: History, next: Theme, key: string | null): History {
  if (same(h.present, next)) return h;
  if (key !== null && key === h.key) return { ...h, present: next };
  return {
    past: [...h.past, h.present].slice(-100),
    present: next,
    future: [],
    key,
  };
}

export function randomTheme(rng: () => number = Math.random): Theme {
  const pick = <T>(xs: T[]): T => xs[Math.floor(rng() * xs.length) % xs.length];
  return {
    accent: pick(SWATCHES).hex,
    font: pick(Object.keys(FONTS) as FontId[]),
    radius: pick(Object.keys(RADII) as RadiusId[]),
    preset: null,
  };
}

export function reducer(h: History, a: Action): History {
  switch (a.type) {
    case "set":
      return push(h, { ...h.present, ...a.patch, preset: null }, a.key ?? null);
    case "preset": {
      const p = PRESETS[a.id];
      return p ? push(h, p.theme, null) : h;
    }
    case "commit":
      return h.key === null ? h : { ...h, key: null };
    case "undo": {
      if (h.past.length === 0) return h;
      return {
        past: h.past.slice(0, -1),
        present: h.past[h.past.length - 1],
        future: [h.present, ...h.future],
        key: null,
      };
    }
    case "redo": {
      if (h.future.length === 0) return h;
      return {
        past: [...h.past, h.present],
        present: h.future[0],
        future: h.future.slice(1),
        key: null,
      };
    }
    case "reset":
      return push(h, DEFAULT_THEME, null);
    case "load":
      return push(h, a.theme, null);
    case "shuffle":
      return push(h, randomTheme(a.rng), null);
  }
}
