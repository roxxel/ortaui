import type * as React from "react";

import { cn } from "@/registry/ortaui/lib/utils";
import { Surface } from "@/registry/ortaui/ui/surface";

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Docs heading with an id (for the TOC) and a hover "#" anchor link. */
export function DocHeading({
  as: Tag = "h2",
  id,
  children,
  className,
}: {
  as?: "h2" | "h3";
  id?: string;
  children: string;
  className?: string;
}) {
  const anchor = id ?? slugify(children);
  return (
    <Tag
      id={anchor}
      data-toc-label={children}
      className={cn(
        "group flex scroll-mt-20 items-center gap-2",
        Tag === "h2"
          ? "font-medium text-xl tracking-tight"
          : "font-medium text-base",
        className,
      )}
    >
      {children}
      <a
        href={`#${anchor}`}
        aria-label={`Link to ${children}`}
        className="text-muted-foreground/60 opacity-0 transition-opacity hover:text-foreground focus-visible:opacity-100 group-hover:opacity-100"
      >
        #
      </a>
    </Tag>
  );
}

/** A titled panel that renders live variants side by side. */
export function Preview({
  title,
  children,
  className = "flex flex-wrap items-center gap-3",
  onPage = false,
}: {
  title: string;
  /** Render on the plain page fill instead of a Surface (for page-context demos). */
  onPage?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className="grid gap-3">
      <DocHeading as="h3">{title}</DocHeading>
      {onPage ? (
        <div
          className={cn(
            "rounded-3xl border border-border bg-surface p-6",
            className,
          )}
        >
          {children}
        </div>
      ) : (
        <Surface className={cn("p-6 font-normal shadow-xs", className)}>
          {children}
        </Surface>
      )}
    </section>
  );
}

export type PropRow = {
  name: string;
  type: string;
  default?: string;
  description: string;
};

export function PropsTable({ rows }: { rows: PropRow[] }) {
  return (
    <div className="overflow-x-auto rounded-3xl border border-border bg-surface">
      <table className="w-full text-left text-sm font-medium">
        <thead className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          <tr className="border-border border-b">
            <th className="px-4 py-3">Prop</th>
            <th className="px-4 py-3">Type</th>
            <th className="px-4 py-3">Default</th>
            <th className="px-4 py-3">Description</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name} className="border-border border-b last:border-0">
              <td className="px-4 py-3 font-mono">{r.name}</td>
              <td className="px-4 py-3 font-mono text-muted-foreground">
                {r.type}
              </td>
              <td className="px-4 py-3 font-mono text-muted-foreground">
                {r.default ?? "-"}
              </td>
              <td className="px-4 py-3 font-normal text-muted-foreground">
                {r.description}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** The shared `surface` prop row of every surface-aware control. */
export const surfaceProp: PropRow = {
  name: "surface",
  type: '"default" | "raised"',
  default: "auto",
  description:
    'Look on a panel. Unset: raised (page fill + border) inside any [data-surface] container. "raised" forces it anywhere; "default" keeps the muted fill even inside a surface.',
};
