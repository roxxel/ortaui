import {
  IconChevronDown,
  IconCopy,
  IconPencil,
  IconTrash,
  IconUser,
} from "@tabler/icons-react";

import {
  CommandDialogDemo,
  CommandInline,
  ToastDemo,
} from "@/components/docs/overlay-demos";
import { Preview, type PropRow } from "@/components/docs/preview";
import type { Doc } from "@/content/components";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/registry/ortaui/ui/alert-dialog";
import { Button } from "@/registry/ortaui/ui/button";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/registry/ortaui/ui/context-menu";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/ortaui/ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/registry/ortaui/ui/drawer";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/registry/ortaui/ui/dropdown-menu";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/registry/ortaui/ui/hover-card";
import { Input } from "@/registry/ortaui/ui/input";
import { Label } from "@/registry/ortaui/ui/label";
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/registry/ortaui/ui/menubar";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/ortaui/ui/popover";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/registry/ortaui/ui/sheet";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/registry/ortaui/ui/tooltip";

const className: PropRow = {
  name: "className",
  type: "string",
  description: "Merged with the component classes via cn().",
};
const openProps: PropRow[] = [
  {
    name: "open / defaultOpen",
    type: "boolean",
    description: "Controlled or uncontrolled state.",
  },
  {
    name: "onOpenChange",
    type: "(open: boolean) => void",
    description: "Called when the open state changes.",
  },
];
const contentPlacement: PropRow[] = [
  {
    name: "side / align",
    type: '"top" | "right" | "bottom" | "left" / "start" | "center" | "end"',
    description: "Placement relative to the trigger.",
  },
  {
    name: "sideOffset",
    type: "number",
    default: "8",
    description: "Gap to the trigger in px.",
  },
];
const triggerButton = <Button variant="outline" />;

function EditForm() {
  return (
    <div className="grid gap-3">
      <div className="grid gap-1.5">
        <Label htmlFor="ov-name">Name</Label>
        <Input id="ov-name" defaultValue="Quiet landing" />
      </div>
    </div>
  );
}

function MenuBody() {
  return (
    <>
      <DropdownMenuGroup>
        <DropdownMenuLabel>Page</DropdownMenuLabel>
        <DropdownMenuItem>
          <IconPencil aria-hidden /> Rename{" "}
          <DropdownMenuShortcut>R</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <IconCopy aria-hidden /> Duplicate
        </DropdownMenuItem>
        <DropdownMenuItem disabled>
          <IconUser aria-hidden /> Transfer
        </DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuItem variant="destructive">
        <IconTrash aria-hidden /> Delete
      </DropdownMenuItem>
    </>
  );
}

export const overlayDocs: Doc[] = [
  {
    slug: "dialog",
    title: "Dialog",
    description:
      "A window overlaid on the primary window, rendering the content underneath inert.",
    previews: (
      <>
        <Preview title="Default">
          <Dialog>
            <DialogTrigger render={triggerButton}>Edit page</DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit page</DialogTitle>
                <DialogDescription>
                  Rename the page. Changes are saved when you press save.
                </DialogDescription>
              </DialogHeader>
              <EditForm />
              <DialogFooter>
                <DialogClose render={<Button variant="ghost" />}>
                  Cancel
                </DialogClose>
                <DialogClose render={<Button />}>Save</DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Dialog>
            <DialogTrigger render={triggerButton}>
              Without close button
            </DialogTrigger>
            <DialogContent showClose={false}>
              <DialogHeader>
                <DialogTitle>No close button</DialogTitle>
                <DialogDescription>
                  Escape and the backdrop still close it.
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </Preview>
      </>
    ),
    props: [
      ...openProps,
      {
        name: "showClose",
        type: "boolean",
        default: "true",
        description: "DialogContent: the corner close button.",
      },
      {
        name: "render",
        type: "ReactElement",
        description: "On triggers and DialogClose: render as a Button.",
      },
      className,
    ],
  },
  {
    slug: "alert-dialog",
    title: "Alert Dialog",
    description:
      "A modal dialog that interrupts the user with important content and expects a response.",
    notes: [
      "There is no close button and clicking the backdrop does nothing, so the user has to pick an action.",
    ],
    previews: (
      <Preview title="Confirm and destructive">
        <AlertDialog>
          <AlertDialogTrigger render={<Button variant="destructive" />}>
            <IconTrash aria-hidden className="size-4" /> Delete page
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete this page?</AlertDialogTitle>
              <AlertDialogDescription>
                This removes the page and its history. You cannot undo it.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Keep page</AlertDialogCancel>
              <AlertDialogAction variant="destructive">
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <AlertDialog>
          <AlertDialogTrigger render={triggerButton}>
            Discard changes
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Discard changes?</AlertDialogTitle>
              <AlertDialogDescription>
                Unsaved edits will be lost.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel variant="ghost">Cancel</AlertDialogCancel>
              <AlertDialogAction>Discard</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </Preview>
    ),
    props: [
      ...openProps,
      {
        name: "variant",
        type: "ButtonProps['variant']",
        description:
          "AlertDialogAction (default primary) and AlertDialogCancel (default outline).",
      },
      className,
    ],
  },
  {
    slug: "sheet",
    title: "Sheet",
    description:
      "Extends the Dialog component to display content that complements the main content of the screen.",
    previews: (
      <Preview title="Sides">
        {(["right", "left", "top", "bottom"] as const).map((side) => (
          <Sheet key={side}>
            <SheetTrigger render={triggerButton}>{side}</SheetTrigger>
            <SheetContent side={side}>
              <SheetHeader>
                <SheetTitle>Edit profile</SheetTitle>
                <SheetDescription>
                  Slides from the {side} edge.
                </SheetDescription>
              </SheetHeader>
              <EditForm />
              <SheetFooter>
                <SheetClose render={<Button />}>Done</SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        ))}
      </Preview>
    ),
    props: [
      ...openProps,
      {
        name: "side",
        type: '"top" | "right" | "bottom" | "left"',
        default: '"right"',
        description: "SheetContent: the edge it slides from.",
      },
      className,
    ],
  },
  {
    slug: "drawer",
    title: "Drawer",
    description:
      "A panel that slides in from the edge of the screen and can be swiped away.",
    notes: ["Built on Base UI's Drawer, without vaul."],
    previews: (
      <Preview title="Directions">
        {(["bottom", "right", "left", "top"] as const).map((direction) => (
          <Drawer key={direction} direction={direction}>
            <DrawerTrigger render={triggerButton}>{direction}</DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>Share page</DrawerTitle>
                <DrawerDescription>
                  Swipe{" "}
                  {direction === "bottom"
                    ? "down"
                    : direction === "top"
                      ? "up"
                      : direction}{" "}
                  to dismiss.
                </DrawerDescription>
              </DrawerHeader>
              <DrawerFooter>
                <DrawerClose render={<Button />}>Done</DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        ))}
      </Preview>
    ),
    props: [
      ...openProps,
      {
        name: "direction",
        type: '"bottom" | "top" | "left" | "right"',
        default: '"bottom"',
        description:
          "Drawer: the edge it slides from; sets the swipe direction.",
      },
      {
        name: "handle",
        type: "boolean",
        description: "DrawerContent: grab handle. Defaults to on for bottom.",
      },
      className,
    ],
  },
  {
    slug: "popover",
    title: "Popover",
    description: "Displays rich content in a portal, triggered by a button.",
    previews: (
      <>
        <Preview title="Default">
          <Popover>
            <PopoverTrigger render={triggerButton}>Dimensions</PopoverTrigger>
            <PopoverContent>
              <PopoverHeader>
                <PopoverTitle>Dimensions</PopoverTitle>
                <PopoverDescription>Set the page width.</PopoverDescription>
              </PopoverHeader>
              <Input defaultValue="960" aria-label="Width" />
            </PopoverContent>
          </Popover>
          <Popover>
            <PopoverTrigger render={triggerButton}>Opens above</PopoverTrigger>
            <PopoverContent side="top" align="center">
              <PopoverTitle>Above</PopoverTitle>
            </PopoverContent>
          </Popover>
        </Preview>
        <Preview title="Open" className="flex min-h-56 items-start">
          <Popover defaultOpen>
            <PopoverTrigger render={triggerButton}>Already open</PopoverTrigger>
            <PopoverContent>
              <PopoverHeader>
                <PopoverTitle>Open state</PopoverTitle>
                <PopoverDescription>
                  Rendered with defaultOpen.
                </PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </Popover>
        </Preview>
      </>
    ),
    props: [...openProps, ...contentPlacement, className],
  },
  {
    slug: "tooltip",
    title: "Tooltip",
    description:
      "A popup that displays information related to an element when it receives keyboard focus or the mouse hovers over it.",
    previews: (
      <TooltipProvider>
        <Preview title="Sides">
          {(["top", "bottom", "left", "right"] as const).map((side) => (
            <Tooltip key={side}>
              <TooltipTrigger render={triggerButton}>{side}</TooltipTrigger>
              <TooltipContent side={side}>Tooltip on the {side}</TooltipContent>
            </Tooltip>
          ))}
        </Preview>
        <Preview title="Open" className="flex min-h-24 items-end">
          <Tooltip defaultOpen>
            <TooltipTrigger render={triggerButton}>Already open</TooltipTrigger>
            <TooltipContent>Rendered with defaultOpen</TooltipContent>
          </Tooltip>
        </Preview>
      </TooltipProvider>
    ),
    props: [
      ...openProps,
      ...contentPlacement,
      {
        name: "TooltipProvider",
        type: "delay, closeDelay",
        description: "Groups tooltips so the second opens instantly.",
      },
      className,
    ],
  },
  {
    slug: "hover-card",
    title: "Hover Card",
    description:
      "For sighted users to preview content available behind a link.",
    notes: ["Built on Base UI's Preview Card."],
    previews: (
      <>
        <Preview title="Default">
          <HoverCard>
            <HoverCardTrigger
              href="#hover-card"
              className="text-primary underline underline-offset-4"
            >
              @orta
            </HoverCardTrigger>
            <HoverCardContent>
              <p className="text-lg font-medium">orta</p>
              <p className="font-normal text-muted-foreground text-sm">
                Designs and builds quiet interfaces.
              </p>
            </HoverCardContent>
          </HoverCard>
        </Preview>
        <Preview title="Open" className="flex min-h-48 items-start">
          <HoverCard defaultOpen>
            <HoverCardTrigger
              href="#hover-card"
              className="text-primary underline underline-offset-4"
            >
              Already open
            </HoverCardTrigger>
            <HoverCardContent>
              <p className="font-normal text-muted-foreground text-sm">
                Rendered with defaultOpen.
              </p>
            </HoverCardContent>
          </HoverCard>
        </Preview>
      </>
    ),
    props: [...openProps, ...contentPlacement, className],
  },
  {
    slug: "dropdown-menu",
    title: "Dropdown Menu",
    description:
      "Displays a menu to the user, such as a set of actions or functions, triggered by a button.",
    notes: ["Supports checkbox and radio items and submenus."],
    previews: (
      <>
        <Preview title="Default">
          <DropdownMenu>
            <DropdownMenuTrigger render={triggerButton}>
              Actions <IconChevronDown aria-hidden className="size-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <MenuBody />
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger render={triggerButton}>
              Checks and radios
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuGroup>
                <DropdownMenuLabel>View</DropdownMenuLabel>
                <DropdownMenuCheckboxItem defaultChecked>
                  Grid lines
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem>Rulers</DropdownMenuCheckboxItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuRadioGroup defaultValue="comfortable">
                <DropdownMenuLabel>Density</DropdownMenuLabel>
                <DropdownMenuRadioItem value="compact">
                  Compact
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="comfortable">
                  Comfortable
                </DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger render={triggerButton}>
              Submenu
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>New page</DropdownMenuItem>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Share</DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuItem>Email</DropdownMenuItem>
                  <DropdownMenuItem>Copy link</DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            </DropdownMenuContent>
          </DropdownMenu>
        </Preview>
        <Preview title="Open" className="flex min-h-80 items-start">
          <DropdownMenu defaultOpen modal={false}>
            <DropdownMenuTrigger render={triggerButton}>
              Already open
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <MenuBody />
            </DropdownMenuContent>
          </DropdownMenu>
        </Preview>
      </>
    ),
    props: [
      ...openProps,
      ...contentPlacement,
      {
        name: "variant",
        type: '"default" | "destructive"',
        description: "DropdownMenuItem.",
      },
      {
        name: "render",
        type: "ReactElement",
        description:
          "On DropdownMenuTrigger: render as a Button. DropdownMenuLinkItem renders links.",
      },
      className,
    ],
  },
  {
    slug: "context-menu",
    title: "Context Menu",
    description: "Displays a menu of actions triggered by a right click.",
    notes: ["Long press opens it on touch devices."],
    previews: (
      <Preview title="Default">
        <ContextMenu>
          <ContextMenuTrigger className="flex h-40 w-full max-w-sm select-none items-center justify-center rounded-2xl border border-border border-dashed text-muted-foreground text-sm font-medium">
            Right click here
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuLabel>Page</ContextMenuLabel>
            <ContextMenuItem>
              <IconPencil aria-hidden /> Rename{" "}
              <ContextMenuShortcut>R</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>
              <IconCopy aria-hidden /> Duplicate
            </ContextMenuItem>
            <ContextMenuCheckboxItem defaultChecked>
              Pinned
            </ContextMenuCheckboxItem>
            <ContextMenuSub>
              <ContextMenuSubTrigger>Move to</ContextMenuSubTrigger>
              <ContextMenuSubContent>
                <ContextMenuItem>Drafts</ContextMenuItem>
                <ContextMenuItem>Archive</ContextMenuItem>
              </ContextMenuSubContent>
            </ContextMenuSub>
            <ContextMenuSeparator />
            <ContextMenuItem variant="destructive">
              <IconTrash aria-hidden /> Delete
            </ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </Preview>
    ),
    props: [
      ...openProps,
      {
        name: "ContextMenuTrigger",
        type: "div props",
        description: "The region that listens for right click and long press.",
      },
      className,
    ],
  },
  {
    slug: "menubar",
    title: "Menubar",
    description:
      "A visually persistent menu common in desktop applications that provides quick access to a consistent set of commands.",
    notes: ["Arrow keys move between menus while one is open."],
    previews: (
      <Preview title="Default" className="flex min-h-64 items-start">
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>File</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>
                New page <MenubarShortcut>⌘N</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>Open</MenubarItem>
              <MenubarSeparator />
              <MenubarSub>
                <MenubarSubTrigger>Export</MenubarSubTrigger>
                <MenubarSubContent>
                  <MenubarItem>PDF</MenubarItem>
                  <MenubarItem>HTML</MenubarItem>
                </MenubarSubContent>
              </MenubarSub>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>View</MenubarTrigger>
            <MenubarContent>
              <MenubarCheckboxItem defaultChecked>
                Grid lines
              </MenubarCheckboxItem>
              <MenubarCheckboxItem>Rulers</MenubarCheckboxItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Help</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Documentation</MenubarItem>
              <MenubarItem disabled>Updates</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </Preview>
    ),
    props: [
      {
        name: "modal / loopFocus / orientation",
        type: "Base UI Menubar props",
        description: "Passed to the bar.",
      },
      className,
    ],
  },
  {
    slug: "command",
    title: "Command",
    description: "Command menu for search and quick actions.",
    notes: [
      "Arrow keys, Home, End and Enter work from the input.",
      "Built without cmdk, so it doesn't pull in Radix.",
    ],
    previews: (
      <>
        <Preview title="Inline" className="block">
          <CommandInline />
        </Preview>
        <Preview title="Dialog (⌘J)">
          <CommandDialogDemo />
        </Preview>
      </>
    ),
    props: [
      {
        name: "filter",
        type: "(value, search, keywords) => boolean",
        description: "Command: replace the default contains-match.",
      },
      {
        name: "shouldFilter / loop",
        type: "boolean",
        default: "true",
        description: "Command: turn filtering or wrap-around off.",
      },
      {
        name: "value / keywords",
        type: "string / string[]",
        description:
          "CommandItem: matched text (defaults to the item's text) and extra terms.",
      },
      {
        name: "onSelect",
        type: "(value: string) => void",
        description: "CommandItem: runs on click or Enter.",
      },
      className,
    ],
  },
  {
    slug: "sonner",
    title: "Sonner",
    description: "A succinct message that is displayed temporarily.",
    notes: [
      "Mount `<Toaster />` once, then call `toast()` anywhere.",
      "Built using sonner.",
    ],
    previews: (
      <Preview title="Toasts">
        <ToastDemo />
      </Preview>
    ),
    props: [
      {
        name: "toast(message, options)",
        type: "sonner API",
        description:
          "Also toast.success, toast.error, toast.promise, action and description.",
      },
      {
        name: "theme / position",
        type: "Toaster props",
        description: "Forwarded to sonner. Default position is bottom-center.",
      },
    ],
  },
];
