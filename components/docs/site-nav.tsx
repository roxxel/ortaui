"use client";

import { IconMenu2 } from "@tabler/icons-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import { DocsNav } from "@/components/docs/docs-sidebar";
import type { NavGroup } from "@/content/nav";
import { cn } from "@/registry/ortaui/lib/utils";
import { Button } from "@/registry/ortaui/ui/button";
import { ScrollArea } from "@/registry/ortaui/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/registry/ortaui/ui/sheet";

const links = [
  { href: "/docs", label: "Docs", match: (p: string) => p === "/docs" },
  {
    href: "/docs/components",
    label: "Components",
    match: (p: string) => p.startsWith("/docs/components"),
  },
  {
    href: "/docs/design-language",
    label: "Design language",
    match: (p: string) => p.startsWith("/docs/design-language"),
  },
  {
    href: "/docs/playground",
    label: "Playground",
    match: (p: string) => p.startsWith("/docs/playground"),
  },
];

export function TopNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
      {links.map((l) => {
        const active = l.match(pathname);
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "rounded-full px-3 py-1.5 font-medium text-muted-foreground text-sm transition-colors hover:text-foreground",
              active && "text-foreground",
            )}
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function MobileNav({ groups }: { groups: NavGroup[] }) {
  const [open, setOpen] = React.useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label="Open navigation"
            className="-ml-2 md:hidden"
          />
        }
      >
        <IconMenu2 aria-hidden className="size-5" />
      </SheetTrigger>
      <SheetContent side="left" className="w-72 p-0">
        <SheetTitle className="sr-only">Navigation</SheetTitle>
        <ScrollArea
          className="min-h-0 flex-1 rounded-[inherit]"
          viewportProps={{
            "data-nav-scroll": "",
            className: "overscroll-contain p-4 pt-14",
          }}
        >
          <DocsNav groups={groups} onNavigate={() => setOpen(false)} />
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
