"use client";

import {
  IconCalculator,
  IconCalendar,
  IconCreditCard,
  IconMoodSmile,
  IconSettings,
  IconUser,
} from "@tabler/icons-react";
import * as React from "react";
import { Button } from "@/registry/ortaui/ui/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/registry/ortaui/ui/command";
import { toast } from "@/registry/ortaui/ui/sonner";

/** Interactive demos that need handlers or state, so they live in a client module. */
export function ToastDemo() {
  return (
    <>
      <Button variant="outline" onClick={() => toast("Saved to drafts")}>
        Default
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.success("Published", { description: "Live on example.com" })
        }
      >
        Success
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.error("Could not publish")}
      >
        Error
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.warning("Storage almost full", {
            description: "92% of your quota is in use.",
          })
        }
      >
        Warning
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.info("Update available", {
            description: "Reload to switch to the latest build.",
          })
        }
      >
        Info
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast("Page archived", {
            action: { label: "Undo", onClick: () => toast("Restored") },
          })
        }
      >
        With action
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.promise(new Promise((r) => setTimeout(r, 1500)), {
            loading: "Exporting",
            success: "Export ready",
            error: "Export failed",
          })
        }
      >
        Promise
      </Button>
    </>
  );
}

function Items() {
  return (
    <>
      <CommandEmpty>No results found.</CommandEmpty>
      <CommandGroup heading="Suggestions">
        <CommandItem>
          <IconCalendar aria-hidden /> Calendar
        </CommandItem>
        <CommandItem>
          <IconMoodSmile aria-hidden /> Search emoji
        </CommandItem>
        <CommandItem disabled>
          <IconCalculator aria-hidden /> Calculator
        </CommandItem>
      </CommandGroup>
      <CommandSeparator />
      <CommandGroup heading="Settings">
        <CommandItem>
          <IconUser aria-hidden /> Profile <CommandShortcut>⌘P</CommandShortcut>
        </CommandItem>
        <CommandItem>
          <IconCreditCard aria-hidden /> Billing{" "}
          <CommandShortcut>⌘B</CommandShortcut>
        </CommandItem>
        <CommandItem>
          <IconSettings aria-hidden /> Settings{" "}
          <CommandShortcut>⌘S</CommandShortcut>
        </CommandItem>
      </CommandGroup>
    </>
  );
}

export function CommandInline() {
  return (
    <Command className="max-w-md border border-border shadow-overlay">
      <CommandInput placeholder="Type a command or search" />
      <CommandList>
        <Items />
      </CommandList>
    </Command>
  );
}

export function CommandDialogDemo() {
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "j" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open palette <CommandShortcut className="ml-2">⌘J</CommandShortcut>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a command or search" />
        <CommandList>
          <Items />
        </CommandList>
      </CommandDialog>
    </>
  );
}
