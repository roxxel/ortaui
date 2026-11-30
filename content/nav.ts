import { docs } from "@/content/components";

export type NavItem = { href: string; title: string };
export type NavGroup = { title: string; items: NavItem[] };

/** Sidebar categories. Any slug not listed lands in "Other". */
const categories: [string, string[]][] = [
  [
    "Forms",
    [
      "button",
      "input",
      "textarea",
      "label",
      "field",
      "select",
      "native-select",
      "combobox",
      "search-input",
      "checkbox",
      "radio-group",
      "switch",
      "slider",
      "input-group",
      "input-otp",
      "button-group",
      "toggle",
      "toggle-group",
    ],
  ],
  ["Date and time", ["calendar", "date-picker"]],
  [
    "Overlays",
    [
      "dialog",
      "alert-dialog",
      "sheet",
      "drawer",
      "popover",
      "tooltip",
      "hover-card",
      "dropdown-menu",
      "context-menu",
      "menubar",
      "command",
      "lightbox",
    ],
  ],
  [
    "Navigation",
    [
      "tabs",
      "breadcrumb",
      "pagination",
      "navigation-menu",
      "sidebar",
      "app-bar",
    ],
  ],
  [
    "Data display",
    [
      "card",
      "surface",
      "item",
      "table",
      "badge",
      "chip",
      "avatar",
      "kbd",
      "accordion",
      "collapsible",
      "carousel",
      "empty",
    ],
  ],
  ["Feedback", ["alert", "sonner", "progress", "spinner", "skeleton"]],
  [
    "Layout",
    ["separator", "scroll-area", "aspect-ratio", "resizable", "direction"],
  ],
];

const bySlug = new Map(docs.map((d) => [d.slug, d]));
const listed = new Set(categories.flatMap(([, s]) => s));
const item = (slug: string): NavItem[] => {
  const d = bySlug.get(slug);
  return d ? [{ href: `/docs/components/${slug}`, title: d.title }] : [];
};

export const componentGroups: NavGroup[] = [
  ...categories.map(([title, slugs]) => ({
    title,
    items: slugs.flatMap(item),
  })),
  {
    title: "Other",
    items: docs.filter((d) => !listed.has(d.slug)).flatMap((d) => item(d.slug)),
  },
].filter((g) => g.items.length > 0);

export const gettingStarted: NavGroup = {
  title: "Getting started",
  items: [
    { href: "/docs", title: "Introduction" },
    { href: "/docs/components", title: "Components" },
    { href: "/docs/design-language", title: "Design language" },
    { href: "/docs/playground", title: "Playground" },
  ],
};

export const navGroups: NavGroup[] = [gettingStarted, ...componentGroups];

/** Reading order for previous / next links. */
export const pageOrder: NavItem[] = navGroups
  .flatMap((g) => g.items)
  .filter((i) => i.href !== "/docs/playground");

export function neighbours(href: string) {
  const i = pageOrder.findIndex((p) => p.href === href);
  return {
    prev: i > 0 ? pageOrder[i - 1] : undefined,
    next: i >= 0 && i < pageOrder.length - 1 ? pageOrder[i + 1] : undefined,
  };
}

export function groupOf(slug: string) {
  return componentGroups.find((g) =>
    g.items.some((i) => i.href === `/docs/components/${slug}`),
  )?.title;
}
