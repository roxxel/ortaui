"use client";

import {
  type Icon,
  IconActivity,
  IconArrowUpRight,
  IconFileDescription,
  IconGitBranch,
  IconInfoCircle,
  IconKey,
  IconRocket,
  IconStack2,
} from "@tabler/icons-react";

import { cn } from "@/registry/ortaui/lib/utils";
import { Badge } from "@/registry/ortaui/ui/badge";
import { Button } from "@/registry/ortaui/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/ortaui/ui/card";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/registry/ortaui/ui/item";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/registry/ortaui/ui/progress";
import { ScrollArea } from "@/registry/ortaui/ui/scroll-area";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/registry/ortaui/ui/sidebar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/ortaui/ui/table";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/registry/ortaui/ui/tooltip";

const stats = [
  { label: "Deploys today", value: "128", caption: "+14 vs yesterday" },
  { label: "Success rate", value: "98.4%", caption: "Last 7 days" },
  {
    label: "Median build time",
    value: "2m 41s",
    caption: "12s faster than last week",
  },
  {
    label: "Active previews",
    value: "23",
    caption: "5 expire within 24 hours",
  },
];

const bars = [38, 52, 45, 61, 58, 72, 40, 33, 66, 78, 84, 71, 90, 96];

const services = [
  { name: "Build runners", status: "Operational", dot: "bg-emerald-500" },
  { name: "Edge network", status: "Degraded in fra1", dot: "bg-amber-500" },
  { name: "Artifact storage", status: "Operational", dot: "bg-emerald-500" },
];

const pipelines = [
  {
    name: "web-storefront",
    host: "ubuntu-22.04",
    status: "Passed",
    dot: "bg-emerald-500",
    time: "4 min ago",
    state: "2m 14s",
  },
  {
    name: "billing-api",
    host: "arm64-large",
    status: "Running",
    dot: "bg-blue-500",
    time: "9 min ago",
    state: "Step 4 of 7",
  },
  {
    name: "mobile-sdk",
    host: "macos-14",
    status: "Failed",
    dot: "bg-red-500",
    time: "26 min ago",
    state: "Lint errors",
  },
  {
    name: "docs-site",
    host: "ubuntu-22.04",
    status: "Passed",
    dot: "bg-emerald-500",
    time: "1 hr ago",
    state: "58s",
  },
  {
    name: "ingest-worker",
    host: "arm64-large",
    status: "Queued",
    dot: "bg-muted-foreground",
    time: "1 hr ago",
    state: "Waiting",
  },
];

const previews = [
  {
    title: "feat/checkout-redesign",
    sub: "Preview · 6 commits ahead of main",
    badge: "Ready",
    time: "12 min ago",
    from: "from-indigo-400",
    to: "to-fuchsia-400",
  },
  {
    title: "fix/webhook-retries",
    sub: "Preview · 2 commits ahead of main",
    badge: "Building",
    time: "31 min ago",
    from: "from-amber-300",
    to: "to-rose-400",
  },
  {
    title: "chore/upgrade-node-22",
    sub: "Preview · 1 commit ahead of main",
    badge: "Ready",
    time: "2 hr ago",
    from: "from-emerald-300",
    to: "to-sky-400",
  },
  {
    title: "feat/team-invites",
    sub: "Preview · 9 commits ahead of main",
    badge: "Expiring",
    time: "5 hr ago",
    from: "from-violet-400",
    to: "to-cyan-300",
  },
];

type MenuItem = {
  title: string;
  icon: Icon;
  active?: boolean;
  soon?: boolean;
};

const menu: { label: string; items: MenuItem[] }[] = [
  {
    label: "Monitor",
    items: [
      { title: "Overview", icon: IconActivity, active: true },
      { title: "Deployments", icon: IconRocket },
    ],
  },
  {
    label: "Build",
    items: [{ title: "Pipelines", icon: IconGitBranch }],
  },
  {
    label: "Workspace",
    items: [
      { title: "Environments", icon: IconStack2 },
      { title: "Access tokens", icon: IconKey, soon: true },
      { title: "Audit log", icon: IconFileDescription, soon: true },
    ],
  },
];

// Page content only below: registry components are used raw (no className);
// plain elements handle layout and data marks (dots, bars, thumbnails).

function AppSidebar() {
  return (
    <Sidebar collapsible="offcanvas">
      <SidebarHeader>
        <div className="flex flex-col px-2 pt-2">
          <span className="text-lg font-medium tracking-tight">
            Deploy monitor
          </span>
          <span className="text-xs text-muted-foreground">
            Northwind · Production
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        {menu.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton isActive={item.active}>
                      <item.icon aria-hidden />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                    {item.soon ? (
                      <SidebarMenuBadge>Soon</SidebarMenuBadge>
                    ) : null}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter>
        <Card size="sm">
          <CardContent>
            <Progress value={62}>
              <ProgressLabel>Build minutes</ProgressLabel>
              <ProgressValue>{() => "3,100 / 5,000"}</ProgressValue>
            </Progress>
          </CardContent>
          <CardFooter>
            <CardDescription>62% of monthly quota</CardDescription>
          </CardFooter>
        </Card>
      </SidebarFooter>
    </Sidebar>
  );
}

function StatusDot({ className }: { className: string }) {
  return (
    <span
      aria-hidden
      className={cn("size-2 shrink-0 rounded-full", className)}
    />
  );
}

function ViewAll({ label }: { label: string }) {
  return (
    <Button variant="ghost" size="sm">
      {label}
      <IconArrowUpRight aria-hidden />
    </Button>
  );
}

export function Dashboard() {
  return (
    <div className="flex h-full overflow-hidden bg-background text-foreground">
      {/* The transform makes this box the containing block of the sidebar's
          fixed container, and the descendant rule sizes that container to the
          frame instead of the viewport. Frame plumbing, not component styling. */}
      <div className="relative min-w-0 flex-1 [transform:translateZ(0)] [&_[data-slot=sidebar-container]]:h-full [&_[data-slot=sidebar-wrapper]]:h-full [&_[data-slot=sidebar-wrapper]]:min-h-0 [&_[data-slot=sidebar-inset]]:min-h-0 [&_[data-slot=sidebar-inset]]:overflow-hidden">
        <SidebarProvider>
          <AppSidebar />
          <SidebarInset>
            <ScrollArea className="min-h-0 flex-1 rounded-[inherit]">
              <header className="flex flex-wrap items-center gap-2 px-4 pt-5 pb-2 md:px-8 md:pt-8">
                <SidebarTrigger />
                <h1 className="text-xl font-medium tracking-tight">Overview</h1>
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label="About this page"
                      />
                    }
                  >
                    <IconInfoCircle aria-hidden />
                  </TooltipTrigger>
                  <TooltipContent>
                    Live data across all environments
                  </TooltipContent>
                </Tooltip>
                <div className="ml-auto flex items-center gap-2 text-sm font-normal text-muted-foreground">
                  <StatusDot className="bg-emerald-500" />
                  Updated just now
                </div>
              </header>

              <div className="grid gap-4 px-4 pt-4 pb-8 md:px-8">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {stats.map((s) => (
                    <Card key={s.label}>
                      <CardHeader>
                        <CardDescription>{s.label}</CardDescription>
                        <CardTitle>
                          <span className="text-4xl tracking-tight">
                            {s.value}
                          </span>
                        </CardTitle>
                      </CardHeader>
                      <CardFooter>
                        <CardDescription>{s.caption}</CardDescription>
                      </CardFooter>
                    </Card>
                  ))}
                </div>

                <div className="grid gap-4 lg:grid-cols-3">
                  <div className="lg:col-span-2">
                    <Card>
                      <CardHeader>
                        <CardTitle>Deployments</CardTitle>
                        <CardDescription>
                          1,482 deploys in the last 14 days
                        </CardDescription>
                        <CardAction>
                          <Badge variant="outline">Nov 16 – Nov 29</Badge>
                        </CardAction>
                      </CardHeader>
                      <CardContent>
                        <div
                          role="img"
                          aria-label="Bar chart of deployments per day over 14 days"
                          className="flex h-44 items-end gap-1.5 sm:gap-2"
                        >
                          {bars.map((h, i) => (
                            <div
                              // biome-ignore lint/suspicious/noArrayIndexKey: static series
                              key={i}
                              className="flex-1 rounded-t-lg rounded-b-sm bg-chart-1"
                              style={{ height: `${h}%` }}
                            />
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle>System status</CardTitle>
                      <CardDescription>All regions</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ItemGroup>
                        {services.map((s) => (
                          <Item key={s.name} size="sm">
                            <ItemMedia>
                              <StatusDot className={s.dot} />
                            </ItemMedia>
                            <ItemContent>
                              <ItemTitle>{s.name}</ItemTitle>
                            </ItemContent>
                            <ItemActions>
                              <ItemDescription>{s.status}</ItemDescription>
                            </ItemActions>
                          </Item>
                        ))}
                      </ItemGroup>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid gap-4 xl:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>Pipelines</CardTitle>
                      <CardDescription>5 runs today</CardDescription>
                      <CardAction>
                        <ViewAll label="All pipelines" />
                      </CardAction>
                    </CardHeader>
                    <CardContent>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Pipeline</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Started</TableHead>
                            <TableHead>Result</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {pipelines.map((p) => (
                            <TableRow key={p.name}>
                              <TableCell>
                                <div className="flex flex-col items-start gap-1">
                                  <span>{p.name}</span>
                                  <Badge variant="outline">{p.host}</Badge>
                                </div>
                              </TableCell>
                              <TableCell>
                                <Badge>
                                  <StatusDot className={p.dot} />
                                  {p.status}
                                </Badge>
                              </TableCell>
                              <TableCell>{p.time}</TableCell>
                              <TableCell>{p.state}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Preview environments</CardTitle>
                      <CardDescription>Open branches</CardDescription>
                      <CardAction>
                        <ViewAll label="View all" />
                      </CardAction>
                    </CardHeader>
                    <CardContent>
                      <ItemGroup>
                        {previews.map((p) => (
                          <Item key={p.title} size="sm">
                            <ItemMedia>
                              <div
                                aria-hidden
                                className={cn(
                                  "size-12 rounded-2xl bg-gradient-to-br",
                                  p.from,
                                  p.to,
                                )}
                              />
                            </ItemMedia>
                            <ItemContent>
                              <ItemTitle>{p.title}</ItemTitle>
                              <ItemDescription>{p.sub}</ItemDescription>
                            </ItemContent>
                            <ItemActions>
                              <Badge>{p.badge}</Badge>
                              <ItemDescription>{p.time}</ItemDescription>
                            </ItemActions>
                          </Item>
                        ))}
                      </ItemGroup>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </ScrollArea>
          </SidebarInset>
        </SidebarProvider>
      </div>
    </div>
  );
}
