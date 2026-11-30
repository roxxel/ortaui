"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import type { NavGroup } from "@/content/nav";
import { cn } from "@/registry/ortaui/lib/utils";
import { ScrollArea } from "@/registry/ortaui/ui/scroll-area";

/** Grouped docs navigation; the current page is highlighted and scrolled into view. */
export function DocsNav({
  groups,
  onNavigate,
  className,
}: {
  groups: NavGroup[];
  onNavigate?: () => void;
  className?: string;
}) {
  const pathname = usePathname();
  const ref = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    void pathname; // re-run on navigation
    const el = ref.current?.querySelector<HTMLElement>('[aria-current="page"]');
    const box = el?.closest<HTMLElement>("[data-nav-scroll]");
    if (!el || !box) return;
    // Scroll only the sidebar (scrollIntoView would also move the page).
    const r = el.getBoundingClientRect();
    const b = box.getBoundingClientRect();
    if (r.top < b.top || r.bottom > b.bottom)
      box.scrollTop += r.top - b.top - b.height / 2 + r.height / 2;
  }, [pathname]);

  return (
    <nav ref={ref} aria-label="Docs" className={cn("grid gap-6", className)}>
      {groups.map((g) => (
        <div key={g.title} className="grid gap-1">
          <p className="px-3 pb-1 font-medium text-muted-foreground/70 text-xs">
            {g.title}
          </p>
          <ul className="grid gap-px">
            {g.items.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative flex h-8 items-center rounded-full px-3 font-normal text-muted-foreground text-sm transition-colors",
                      "hover:bg-default-hover/60 hover:text-foreground",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus",
                      active &&
                        "bg-default-hover font-medium text-foreground hover:bg-default-hover",
                    )}
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function DocsSidebar({ groups }: { groups: NavGroup[] }) {
  return (
    <aside className="sticky top-14 hidden h-[calc(100svh-3.5rem)] w-56 shrink-0 md:block">
      <ScrollArea
        className="h-full"
        viewportProps={{
          "data-nav-scroll": "",
          className: "overscroll-contain py-8 pr-3",
        }}
      >
        <DocsNav groups={groups} />
      </ScrollArea>
    </aside>
  );
}
