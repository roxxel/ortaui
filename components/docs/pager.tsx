import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import Link from "next/link";

import { neighbours } from "@/content/nav";
import { cn } from "@/registry/ortaui/lib/utils";

/** Large previous / next cards at the end of a docs page. */
export function Pager({ href }: { href: string }) {
  const { prev, next } = neighbours(href);
  const card =
    "group grid gap-1 rounded-3xl border border-border p-4 transition-colors hover:bg-default-hover/60";
  return (
    <nav
      aria-label="Pagination"
      className="mt-6 grid gap-3 border-border border-t pt-8 sm:grid-cols-2"
    >
      {prev ? (
        <Link href={prev.href} className={card}>
          <span className="flex items-center gap-1 text-muted-foreground text-xs">
            <IconArrowLeft
              aria-hidden
              className="size-3.5 transition-transform group-hover:-translate-x-0.5"
            />
            Previous
          </span>
          <span className="font-medium">{prev.title}</span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link href={next.href} className={cn(card, "text-right")}>
          <span className="flex items-center justify-end gap-1 text-muted-foreground text-xs">
            Next
            <IconArrowRight
              aria-hidden
              className="size-3.5 transition-transform group-hover:translate-x-0.5"
            />
          </span>
          <span className="font-medium">{next.title}</span>
        </Link>
      ) : null}
    </nav>
  );
}

/** Compact arrow buttons for the page header. */
export function PagerArrows({ href }: { href: string }) {
  const { prev, next } = neighbours(href);
  const btn =
    "grid size-8 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-default-hover hover:text-foreground";
  return (
    <div className="flex gap-1.5">
      {prev ? (
        <Link
          href={prev.href}
          aria-label={`Previous: ${prev.title}`}
          className={btn}
        >
          <IconArrowLeft aria-hidden className="size-4" />
        </Link>
      ) : null}
      {next ? (
        <Link
          href={next.href}
          aria-label={`Next: ${next.title}`}
          className={btn}
        >
          <IconArrowRight aria-hidden className="size-4" />
        </Link>
      ) : null}
    </div>
  );
}
