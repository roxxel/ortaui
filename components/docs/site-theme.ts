/** Site-wide look for the docs (radius and accent), kept in localStorage and applied before paint. */
import {
  accentVars,
  type Mode,
  RADII,
  type RadiusId,
} from "@/components/playground/theme";

export type SiteTheme = { radius: RadiusId; accent: string | null };

export const DEFAULT_SITE_THEME: SiteTheme = { radius: "md", accent: null };

const KEY = "ortaui-site-theme";
const STYLE_ID = "ortaui-site-theme";

const decls = (vars: Record<string, string>) =>
  Object.entries(vars)
    .map(([k, v]) => `--${k}:${v};`)
    .join("");

function siteCss({ radius, accent }: SiteTheme): string {
  const r = `--radius:${RADII[radius].value};`;
  if (accent === null) return `:root{${r}}`;
  const mode = (m: Mode) => decls(accentVars(accent, m));
  return `:root{${r}${mode("light")}}.dark{${mode("dark")}}`;
}

export function loadSiteTheme(): SiteTheme {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (saved?.theme && saved.theme.radius in RADII) return saved.theme;
  } catch {}
  return DEFAULT_SITE_THEME;
}

/** Save and apply. The generated CSS is stored too, so the head script can apply it before paint. */
export function saveSiteTheme(theme: SiteTheme) {
  const css = siteCss(theme);
  try {
    localStorage.setItem(KEY, JSON.stringify({ theme, css }));
  } catch {}
  let el = document.getElementById(STYLE_ID);
  if (!el) {
    el = document.createElement("style");
    el.id = STYLE_ID;
    document.head.appendChild(el);
  }
  el.textContent = css;
}

/** Inline in <head>: injects the saved CSS before first paint. */
export const SITE_THEME_SCRIPT = `try{var s=JSON.parse(localStorage.getItem(${JSON.stringify(KEY)})||"null");if(s&&s.css){var e=document.createElement("style");e.id=${JSON.stringify(STYLE_ID)};e.textContent=s.css;document.head.appendChild(e)}}catch(e){}`;
