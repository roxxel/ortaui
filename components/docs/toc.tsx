"use client";

import { usePathname } from "next/navigation";
import * as React from "react";

import { cn } from "@/registry/ortaui/lib/utils";

type Heading = { id: string; text: string; level: number };

/** "On this page": reads h2/h3[id] inside [data-toc-root] and tracks the one in view. */
export function Toc() {
  const pathname = usePathname();
  const [headings, setHeadings] = React.useState<Heading[]>([]);
  const [active, setActive] = React.useState<string | null>(null);

  React.useEffect(() => {
    void pathname; // re-scan on navigation
    const root = document.querySelector("[data-toc-root]");
    if (!root) return;
    const els = [...root.querySelectorAll<HTMLElement>("h2[id], h3[id]")];
    setHeadings(
      els.map((el) => ({
        id: el.id,
        text: el.dataset.tocLabel ?? el.textContent ?? "",
        level: el.tagName === "H2" ? 2 : 3,
      })),
    );
    setActive(els[0]?.id ?? null);
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        const first = els.find((el) => visible.has(el.id));
        if (first) setActive(first.id);
      },
      { rootMargin: "-64px 0px -60% 0px" },
    );
    for (const el of els) io.observe(el);
    return () => io.disconnect();
  }, [pathname]);

  if (headings.length < 2) return null;

  return (
    <nav aria-label="On this page" className="grid gap-2 text-sm">
      <p className="font-medium text-foreground text-xs">On this page</p>
      <ul className="grid gap-px border-border border-l">
        {headings.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              className={cn(
                "-ml-px block border-l py-1 text-muted-foreground transition-colors hover:text-foreground",
                h.level === 3 ? "pl-6" : "pl-3",
                active === h.id
                  ? "border-foreground font-medium text-foreground"
                  : "border-transparent",
              )}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
