import { Preview, type PropRow } from "@/components/docs/preview";
import {
  SidebarDemo,
  SidebarSkeletonDemo,
} from "@/components/docs/sidebar-demos";
import type { Doc } from "@/content/components";

const frame = "block border-0 bg-transparent p-0";

const rows: PropRow[] = [
  {
    name: "SidebarProvider: defaultOpen / open / onOpenChange",
    type: "boolean / boolean / (open) => void",
    default: "true",
    description:
      "Expanded state, uncontrolled or controlled. Writes the sidebar_state cookie; Cmd/Ctrl+B toggles.",
  },
  {
    name: "SidebarProvider: mobile",
    type: "boolean",
    default: "viewport < md",
    description:
      "Force the mobile sheet (true) instead of following the viewport. Added for previews and container layouts.",
  },
  {
    name: "Sidebar: side",
    type: '"left" | "right"',
    default: '"left"',
    description: "Edge the sidebar sits on.",
  },
  {
    name: "Sidebar: variant",
    type: '"sidebar" | "floating" | "inset"',
    default: '"sidebar"',
    description:
      "Docked with a border, a floating rounded-3xl panel, or inset (pair with SidebarInset for a rounded page panel).",
  },
  {
    name: "Sidebar: collapsible",
    type: '"offcanvas" | "icon" | "none"',
    default: '"offcanvas"',
    description:
      "Slide out of view, collapse to a 56px icon rail (tooltips appear), or never collapse.",
  },
  {
    name: "SidebarMenu",
    type: "ul",
    description:
      "Owns two sliding pills: one follows hover and keyboard focus, one rests on the item with data-active. They also cover SidebarMenuSub items.",
  },
  {
    name: "SidebarMenuButton: isActive",
    type: "boolean",
    default: "false",
    description:
      "Marks the active item (data-active) and moves the resting pill there.",
  },
  {
    name: "SidebarMenuButton: variant / size",
    type: '"default" | "outline" / "default" | "sm" | "lg"',
    default: '"default" / "default"',
    description: "40px rows by default; sm is 32px, lg is 48px.",
  },
  {
    name: "SidebarMenuButton: tooltip",
    type: "string | TooltipContent props",
    description: "Tooltip shown on the right while icon-collapsed.",
  },
  {
    name: "SidebarMenuAction: showOnHover",
    type: "boolean",
    default: "false",
    description: "Reveal the action on hover or focus of the row.",
  },
  {
    name: "SidebarMenuSkeleton: showIcon",
    type: "boolean",
    default: "false",
    description: "Loading row; the width is stable between server and client.",
  },
  {
    name: "SidebarMenuSubButton: size / isActive",
    type: '"sm" | "md" / boolean',
    default: '"md" / false',
    description: "Row inside SidebarMenuSub, usually under a Collapsible.",
  },
  {
    name: "render",
    type: "ReactElement",
    description:
      "On menu buttons, actions, group parts: render as your own element, e.g. a Next link.",
  },
  {
    name: "useSidebar()",
    type: "() => { state, open, setOpen, openMobile, setOpenMobile, isMobile, toggleSidebar }",
    description:
      "Read and drive the sidebar from anywhere inside the provider.",
  },
];

export const sidebarDocs: Doc[] = [
  {
    slug: "sidebar",
    title: "Sidebar",
    description: "A composable, themeable and customizable sidebar component.",
    notes: ["Collapses to icons with tooltips, and becomes a sheet on mobile."],
    previews: (
      <>
        <Preview
          title="Icon-collapsible: toggle with the trigger, the rail or Cmd/Ctrl+B"
          onPage
          className={frame}
        >
          <SidebarDemo title="Dashboard" />
        </Preview>
        <Preview
          title="Floating, offcanvas, right side"
          onPage
          className={frame}
        >
          <SidebarDemo
            title="Floating"
            variant="floating"
            collapsible="offcanvas"
            side="right"
          />
        </Preview>
        <Preview title="Inset, icon" onPage className={frame}>
          <SidebarDemo title="Inset" variant="inset" />
        </Preview>
        <Preview
          title="Mobile sheet (forced here; follows the viewport by default)"
          onPage
          className={frame}
        >
          <SidebarDemo title="Mobile" mobile />
        </Preview>
        <Preview title="Loading rows" onPage className={frame}>
          <SidebarSkeletonDemo />
        </Preview>
      </>
    ),
    props: rows,
  },
];
