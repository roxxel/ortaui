"use client";

import { IconSearch } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import * as React from "react";

import type { NavGroup } from "@/content/nav";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/registry/ortaui/ui/command";
import { Kbd } from "@/registry/ortaui/ui/kbd";

/** ⌘K docs search over every page in the sidebar. */
export function DocsSearch({ groups }: { groups: NavGroup[] }) {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search docs"
        className="flex h-9 items-center gap-2 rounded-full border border-border bg-field pr-1.5 pl-3 text-muted-foreground text-sm transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus sm:w-56"
      >
        <IconSearch aria-hidden className="size-4" />
        <span className="hidden flex-1 text-left sm:inline">Search docs…</span>
        <Kbd surface="raised" className="hidden sm:inline-flex">
          ⌘K
        </Kbd>
      </button>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Search docs"
        description="Jump to a docs page."
      >
        <CommandInput placeholder="Search components and pages" />
        <CommandList>
          <CommandEmpty>No results.</CommandEmpty>
          {groups.map((g) => (
            <CommandGroup key={g.title} heading={g.title}>
              {g.items.map((item) => (
                <CommandItem
                  key={item.href}
                  value={item.title}
                  keywords={[g.title]}
                  onSelect={() => {
                    setOpen(false);
                    router.push(item.href);
                  }}
                >
                  {item.title}
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>
    </>
  );
}
