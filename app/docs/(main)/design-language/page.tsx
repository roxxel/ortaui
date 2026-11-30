import type { Metadata } from "next";
import { PageHeader } from "@/components/docs/page-header";
import { Pager } from "@/components/docs/pager";
import { DocHeading, Preview } from "@/components/docs/preview";
import { ControlsDemo } from "@/components/docs/surface-demos";
import { pageMetadata } from "@/content/site";
import { Surface } from "@/registry/ortaui/ui/surface";

export const metadata: Metadata = pageMetadata({
  title: "Design language",
  description:
    "The ortaui design language: neutral colours, soft surfaces, radius from square to pill and calm motion, as shadcn-compatible CSS variables.",
  path: "/docs/design-language",
});

const colors = [
  ["background", "bg-background", "page"],
  ["foreground", "bg-foreground", "ink"],
  ["surface", "bg-surface", "card, panel"],
  ["surface-secondary", "bg-surface-secondary", "static grey panel"],
  ["surface-tertiary", "bg-surface-tertiary", "deeper grey panel"],
  ["overlay", "bg-overlay", "popover, dialog"],
  ["default", "bg-default", "neutral fill"],
  ["default-hover", "bg-default-hover", "hover"],
  ["segment", "bg-segment", "indicator, thumb"],
  ["field", "bg-field", "input rest"],
  ["field-focus", "bg-field-focus", "input focus"],
  ["muted-foreground", "bg-muted-foreground", "ink-muted"],
  ["border", "bg-border", "line"],
  ["separator", "bg-separator", "divider"],
  ["primary", "bg-primary", "brand"],
  ["focus", "bg-focus", "focus ring"],
  ["destructive", "bg-destructive", "danger"],
  ["warning", "bg-warning", "warning"],
] as const;

const type = [
  [
    "text-4xl font-medium tracking-tight",
    "36/40 · 500 · -0.025em",
    "text-4xl font-medium tracking-tight",
  ],
  [
    "text-xl font-medium tracking-tight",
    "20/28 · 500 · -0.025em",
    "text-xl font-medium tracking-tight",
  ],
  ["text-lg font-medium", "18/28 · 500", "text-lg font-medium"],
  ["text-base", "16/24", "text-base"],
  ["text-sm font-medium", "14/20 · 500", "text-sm font-medium"],
  [
    "text-xs font-medium tracking-wide",
    "12/16 · 500 · 0.025em",
    "text-xs font-medium tracking-wide",
  ],
] as const;

const radii = [
  ["rounded-full", "9999px · controls"],
  ["rounded-3xl", "radius x 2.2 (22px) · dialogs, sheets, cards, menus"],
  ["rounded-2xl", "radius x 1.8 (18px) · media, textarea"],
  ["rounded-xl", "radius x 1.4 (14px) · menu items"],
] as const;

const motion = [
  ["Easing", "cubic-bezier(.2, .8, .2, 1), ease-out-soft"],
  ["Press", "translateY(1px) scale(.99), 50ms; release 180ms"],
  ["Menu", "fade, zoom-in 97% and a 6px slide from the trigger side, 160ms"],
  [
    "Sliding highlight",
    "transform + height, 250ms, follows hover and keyboard",
  ],
  ["Chevron", "rotates 180° over 250ms while open"],
  [
    "Dialog",
    "backdrop fade 200ms; content rises 10px and scales in, 300ms in, 200ms out",
  ],
  [
    "Focus",
    "keyboard-only 1.5px ink outline, offset 2px, on controls; text fields swap to the page fill and a firmer border",
  ],
  [
    "Reduced motion",
    "every transition and animation becomes an instant change",
  ],
] as const;

export default function DesignLanguagePage() {
  return (
    <article className="grid gap-10">
      <PageHeader
        href="/docs/design-language"
        crumbs={[{ label: "Docs", href: "/docs" }]}
        title="Design language"
        description={
          <>
            Neutral colours, soft surfaces and calm motion. Variables and
            utilities follow shadcn&apos;s structure, with surface tokens
            (background, surface, overlay, field) on top; shadcn&apos;s names
            such as <code className="font-mono">card</code> and{" "}
            <code className="font-mono">muted</code> stay as aliases. Motion
            uses one easing, <code className="font-mono">ease-out-soft</code>.
          </>
        }
      />
      <Preview title="Colour" className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {colors.map(([name, cls, kit]) => (
          <div key={name} className="grid gap-2">
            <div className={`h-12 rounded-2xl border border-border ${cls}`} />
            <p className="text-sm font-medium">{name}</p>
            <p className="font-normal text-xs tracking-wide text-muted-foreground/80">
              kit: {kit}
            </p>
          </div>
        ))}
      </Preview>
      <Preview title="Type" className="grid gap-3">
        {type.map(([name, spec, cls]) => (
          <div
            key={name}
            className="flex flex-wrap items-baseline justify-between gap-2"
          >
            <span className={cls}>The quiet kind of interface</span>
            <span className="font-mono font-normal text-xs tracking-wide text-muted-foreground normal-case">
              {name} · {spec}
            </span>
          </div>
        ))}
      </Preview>
      <Preview title="Radius" className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {radii.map(([cls, spec]) => (
          <div key={cls} className="grid gap-2">
            <div
              className={`h-16 border border-border bg-surface-secondary ${cls}`}
            />
            <p className="font-mono text-sm font-medium">{cls}</p>
            <p className="font-normal text-xs tracking-wide text-muted-foreground/80">
              {spec}
            </p>
          </div>
        ))}
      </Preview>
      <section className="grid gap-3">
        <DocHeading>Surfaces</DocHeading>
        <p className="max-w-xl font-normal text-muted-foreground text-sm">
          Hierarchy: a light grey page, white cards and panels on it with a soft
          shadow, and grey areas inside them where needed. Filled controls use a
          muted fill, which reads on white but vanishes on grey. Grey containers
          (Sidebar and <code className="font-mono">Surface</code>{" "}
          secondary/tertiary) set{" "}
          <code className="font-mono">data-surface</code>, and controls inside
          switch to the <em>raised</em> look in CSS: page fill plus a visible
          border, no shadow. Text-field focus (page fill, firmer border) and
          error borders are unchanged. Every affected control takes{" "}
          <code className="font-mono">surface="default" | "raised"</code>: unset
          follows the container, <code className="font-mono">raised</code>{" "}
          forces the look anywhere, <code className="font-mono">default</code>{" "}
          keeps the muted fill inside a surface.
        </p>
      </section>
      <Preview title="Default and raised" className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Default look on the page
          </p>
          <div className="grid gap-3 rounded-3xl border border-border bg-background p-4">
            <ControlsDemo label="dl-page" />
          </div>
        </div>
        <div className="grid gap-2">
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Raised look in a secondary Surface
          </p>
          <Surface variant="secondary">
            <ControlsDemo label="dl-surface" />
          </Surface>
        </div>
      </Preview>
      <section className="grid gap-3">
        <DocHeading>Focus</DocHeading>
        <p className="max-w-xl font-normal text-muted-foreground text-sm">
          No glow and no brand blue. Buttons, toggles, tabs, checkboxes,
          switches, slider thumbs, triggers and links show a thin 1.5px ink
          outline, offset by 2px, for keyboard focus only; mouse clicks show
          nothing. Text fields (input, textarea, input-group, search-input,
          combobox, OTP) never get an outline: focus swaps the muted fill for
          the page fill and the border to a firmer{" "}
          <code className="font-mono">border-foreground/30</code>. Menu and list
          items keep the sliding highlight as their focus indicator.
        </p>
      </section>
      <Preview title="Motion" className="grid gap-3">
        {motion.map(([name, spec]) => (
          <div key={name} className="grid gap-0.5 sm:grid-cols-[10rem_1fr]">
            <span className="text-sm font-medium">{name}</span>
            <span className="font-normal text-muted-foreground text-sm">
              {spec}
            </span>
          </div>
        ))}
      </Preview>
      <Pager href="/docs/design-language" />
    </article>
  );
}
