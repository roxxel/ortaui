"use client";

import {
  IconChevronRight,
  IconDots,
  IconFileText,
  IconFolder,
  IconHome,
  IconInbox,
  IconLifebuoy,
  IconPlus,
  IconSelector,
  IconSettings,
  IconUsers,
} from "@tabler/icons-react";
import * as React from "react";

import { cn } from "@/registry/ortaui/lib/utils";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/registry/ortaui/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from "@/registry/ortaui/ui/sidebar";

/**
 * Contained preview frame. The transform makes it the containing block of the
 * sidebar's `fixed` container, so the demo never takes over the docs layout.
 */
function Frame({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "relative h-[640px] overflow-hidden rounded-3xl border border-border [transform:translateZ(0)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

function DemoSidebar({
  variant,
  collapsible,
  side,
}: {
  variant?: "sidebar" | "floating" | "inset";
  collapsible?: "offcanvas" | "icon" | "none";
  side?: "left" | "right";
}) {
  const [active, setActive] = React.useState("Home");
  const item = (label: string) => ({
    isActive: active === label,
    onClick: () => setActive(label),
    tooltip: label,
  });
  return (
    <Sidebar
      variant={variant}
      collapsible={collapsible}
      side={side}
      className="h-full"
    >
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" tooltip="Orta Inc.">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary text-xs text-primary-foreground">
                O
              </span>
              <span className="text-foreground">Orta Inc.</span>
              <IconSelector aria-hidden className="ml-auto" />
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarInput
          aria-label="Search"
          placeholder="Search"
          className="group-data-[collapsible=icon]:hidden"
        />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Platform</SidebarGroupLabel>
          <SidebarGroupAction aria-label="Add">
            <IconPlus aria-hidden />
          </SidebarGroupAction>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton {...item("Home")}>
                  <IconHome aria-hidden />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton {...item("Inbox")}>
                  <IconInbox aria-hidden />
                  <span>Inbox</span>
                </SidebarMenuButton>
                <SidebarMenuBadge>12</SidebarMenuBadge>
              </SidebarMenuItem>
              <Collapsible defaultOpen render={<SidebarMenuItem />}>
                <CollapsibleTrigger
                  render={<SidebarMenuButton tooltip="Projects" />}
                >
                  <IconFolder aria-hidden />
                  <span>Projects</span>
                  <IconChevronRight
                    aria-hidden
                    className="ml-auto transition-transform duration-250 ease-out-soft group-data-[panel-open]/menu-button:rotate-90"
                  />
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarMenuSub>
                    {["Website", "Mobile app", "Design system"].map((p) => (
                      <SidebarMenuSubItem key={p}>
                        <SidebarMenuSubButton
                          render={<button type="button" />}
                          isActive={active === p}
                          onClick={() => setActive(p)}
                          className="w-full text-left"
                        >
                          <span>{p}</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </Collapsible>
              <SidebarMenuItem>
                <SidebarMenuButton {...item("Documents")}>
                  <IconFileText aria-hidden />
                  <span>Documents</span>
                </SidebarMenuButton>
                <SidebarMenuAction showOnHover aria-label="Document options">
                  <IconDots aria-hidden />
                </SidebarMenuAction>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton {...item("Team")}>
                  <IconUsers aria-hidden />
                  <span>Team</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarSeparator />
        <SidebarGroup>
          <SidebarGroupLabel>Account</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton {...item("Settings")}>
                  <IconSettings aria-hidden />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton {...item("Support")}>
                  <IconLifebuoy aria-hidden />
                  <span>Support</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" tooltip="Ada Lovelace">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-default-hover text-xs text-foreground">
                A
              </span>
              <span className="text-foreground">Ada Lovelace</span>
              <IconSelector aria-hidden className="ml-auto" />
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}

function Page({ title }: { title: string }) {
  return (
    <SidebarInset>
      <header className="flex h-14 shrink-0 items-center gap-2 px-4">
        <SidebarTrigger />
        <span className="text-sm font-medium">{title}</span>
      </header>
      <div className="grid flex-1 content-start gap-3 p-4 pt-0">
        <div className="h-24 rounded-3xl bg-surface shadow-xs" />
        <div className="grid grid-cols-2 gap-3">
          <div className="h-24 rounded-3xl bg-surface shadow-xs" />
          <div className="h-24 rounded-3xl bg-surface shadow-xs" />
        </div>
      </div>
    </SidebarInset>
  );
}

/** One contained, interactive sidebar. */
export function SidebarDemo({
  title,
  variant,
  collapsible = "icon",
  side,
  mobile,
  defaultOpen,
}: {
  title: string;
  variant?: "sidebar" | "floating" | "inset";
  collapsible?: "offcanvas" | "icon" | "none";
  side?: "left" | "right";
  mobile?: boolean;
  defaultOpen?: boolean;
}) {
  return (
    <Frame>
      <SidebarProvider
        className="h-full min-h-0"
        mobile={mobile}
        defaultOpen={defaultOpen}
      >
        {side === "right" ? <Page title={title} /> : null}
        <DemoSidebar variant={variant} collapsible={collapsible} side={side} />
        {side === "right" ? null : <Page title={title} />}
      </SidebarProvider>
    </Frame>
  );
}

/** Loading rows inside a fixed (non-collapsible) sidebar. */
export function SidebarSkeletonDemo() {
  return (
    <Frame className="h-72 w-72">
      <SidebarProvider className="h-full min-h-0">
        <Sidebar collapsible="none" className="w-full">
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Loading</SidebarGroupLabel>
              <SidebarMenu>
                {[0, 1, 2, 3].map((i) => (
                  <SidebarMenuItem key={i}>
                    <SidebarMenuSkeleton showIcon />
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
      </SidebarProvider>
    </Frame>
  );
}
