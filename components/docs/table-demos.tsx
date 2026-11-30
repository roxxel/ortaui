"use client";

import { IconDots, IconSearch, IconUserPlus } from "@tabler/icons-react";
import * as React from "react";
import { Avatar, AvatarFallback } from "@/registry/ortaui/ui/avatar";
import { Badge } from "@/registry/ortaui/ui/badge";
import { Button } from "@/registry/ortaui/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/ortaui/ui/card";
import { Checkbox } from "@/registry/ortaui/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/registry/ortaui/ui/dropdown-menu";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/registry/ortaui/ui/empty";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/registry/ortaui/ui/pagination";
import { Skeleton } from "@/registry/ortaui/ui/skeleton";
import { Spinner } from "@/registry/ortaui/ui/spinner";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/ortaui/ui/table";

type Member = {
  id: number;
  name: string;
  email: string;
  role: string;
  status: "Active" | "Invited" | "Suspended";
};

const members: Member[] = [
  {
    id: 1,
    name: "Olivia Martin",
    email: "olivia@acme.example",
    role: "Owner",
    status: "Active",
  },
  {
    id: 2,
    name: "Jackson Lee",
    email: "jackson@acme.example",
    role: "Admin",
    status: "Active",
  },
  {
    id: 3,
    name: "Isabella Nguyen",
    email: "isabella@acme.example",
    role: "Editor",
    status: "Invited",
  },
  {
    id: 4,
    name: "William Kim",
    email: "will@acme.example",
    role: "Viewer",
    status: "Suspended",
  },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("");

const statusVariant = (s: Member["status"]) =>
  s === "Active" ? "primary" : s === "Invited" ? "outline" : "neutral";

export function TableSelectionDemo() {
  const [selected, setSelected] = React.useState<number[]>([2]);
  const all = selected.length === members.length;
  const some = selected.length > 0 && !all;

  const toggle = (id: number, on: boolean) =>
    setSelected((s) => (on ? [...s, id] : s.filter((x) => x !== id)));

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-10">
            <Checkbox
              aria-label="Select all"
              checked={all}
              indeterminate={some}
              onCheckedChange={(on) =>
                setSelected(on ? members.map((m) => m.id) : [])
              }
            />
          </TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Role</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {members.map((m) => (
          <TableRow
            key={m.id}
            data-state={selected.includes(m.id) ? "selected" : undefined}
          >
            <TableCell>
              <Checkbox
                aria-label={`Select ${m.name}`}
                checked={selected.includes(m.id)}
                onCheckedChange={(on) => toggle(m.id, on)}
              />
            </TableCell>
            <TableCell className="font-medium">{m.name}</TableCell>
            <TableCell>{m.role}</TableCell>
            <TableCell>
              <Badge variant={statusVariant(m.status)}>{m.status}</Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={4} className="text-muted-foreground">
            {selected.length} of {members.length} selected
          </TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}

export function TableRichCellsDemo() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Member</TableHead>
          <TableHead>Role</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {members.map((m) => (
          <TableRow key={m.id}>
            <TableCell>
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback>{initials(m.name)}</AvatarFallback>
                </Avatar>
                <div className="grid leading-tight">
                  <span className="font-medium">{m.name}</span>
                  <span className="text-muted-foreground text-xs">
                    {m.email}
                  </span>
                </div>
              </div>
            </TableCell>
            <TableCell>{m.role}</TableCell>
            <TableCell>
              <Badge variant={statusVariant(m.status)}>{m.status}</Badge>
            </TableCell>
            <TableCell className="text-right">
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Actions for ${m.name}`}
                    />
                  }
                >
                  <IconDots />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Edit</DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => navigator.clipboard?.writeText(m.email)}
                  >
                    Copy email
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive">
                    Remove
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export function TableEmptyDemo() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Role</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell colSpan={3} className="p-4">
            <Empty className="border-0">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <IconSearch />
                </EmptyMedia>
                <EmptyTitle>No results</EmptyTitle>
                <EmptyDescription>
                  No members match your filters. Try adjusting your search.
                </EmptyDescription>
              </EmptyHeader>
            </Empty>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}

const projects = Array.from({ length: 12 }, (_, i) => ({
  id: `PRJ-${String(i + 1).padStart(3, "0")}`,
  name: [
    "Website",
    "Mobile app",
    "Docs",
    "API",
    "Dashboard",
    "Billing",
    "Auth",
    "Search",
    "Analytics",
    "Onboarding",
    "Emails",
    "Admin",
  ][i],
  owner: members[i % members.length].name,
  tasks: 4 + ((i * 7) % 19),
}));

const PAGE_SIZE = 5;

export function TablePaginationDemo() {
  const [page, setPage] = React.useState(1);
  const pages = Math.ceil(projects.length / PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE;
  const rows = projects.slice(start, start + PAGE_SIZE);

  const go = (p: number) => (e: React.MouseEvent) => {
    e.preventDefault();
    setPage(Math.min(pages, Math.max(1, p)));
  };

  return (
    <div className="grid gap-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Project</TableHead>
            <TableHead>Owner</TableHead>
            <TableHead className="text-right">Open tasks</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((p) => (
            <TableRow key={p.id}>
              <TableCell className="font-medium">{p.id}</TableCell>
              <TableCell>{p.name}</TableCell>
              <TableCell>{p.owner}</TableCell>
              <TableCell className="text-right">{p.tasks}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        <p className="text-muted-foreground text-sm">
          Showing {start + 1}–{start + rows.length} of {projects.length}
        </p>
        <Pagination className="mx-0 w-auto">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={go(page - 1)}
                aria-disabled={page === 1}
                className={page === 1 ? "pointer-events-none opacity-50" : ""}
              />
            </PaginationItem>
            {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
              <PaginationItem key={p}>
                <PaginationLink
                  href="#"
                  isActive={p === page}
                  onClick={go(p)}
                  aria-label={`Go to page ${p}`}
                >
                  {p}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext
                href="#"
                onClick={go(page + 1)}
                aria-disabled={page === pages}
                className={
                  page === pages ? "pointer-events-none opacity-50" : ""
                }
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}

type Invoice = { id: string; customer: string; amount: string };

const invoicePool: Invoice[] = [
  { id: "INV-101", customer: "Acme Inc.", amount: "$420.00" },
  { id: "INV-102", customer: "Globex", amount: "$1,150.00" },
  { id: "INV-103", customer: "Initech", amount: "$89.00" },
  { id: "INV-104", customer: "Umbrella", amount: "$640.00" },
  { id: "INV-105", customer: "Hooli", amount: "$2,300.00" },
  { id: "INV-106", customer: "Stark Ltd.", amount: "$310.00" },
  { id: "INV-107", customer: "Wayne Corp.", amount: "$775.00" },
];

export function TableLoadingDemo() {
  const [loading, setLoading] = React.useState(false);
  const [loadingMore, setLoadingMore] = React.useState(false);
  const [count, setCount] = React.useState(4);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);

  React.useEffect(() => () => clearTimeout(timer.current), []);

  const reload = () => {
    clearTimeout(timer.current);
    setCount(4);
    setLoadingMore(false);
    setLoading(true);
    timer.current = setTimeout(() => setLoading(false), 1200);
  };

  const loadMore = () => {
    clearTimeout(timer.current);
    setLoadingMore(true);
    timer.current = setTimeout(() => {
      setCount((c) => Math.min(invoicePool.length, c + 3));
      setLoadingMore(false);
    }, 1000);
  };

  return (
    <div className="grid gap-4">
      <div>
        <Button
          size="sm"
          variant="secondary"
          onClick={reload}
          disabled={loading}
        >
          Reload
        </Button>
      </div>
      <Table aria-busy={loading}>
        <TableHeader>
          <TableRow>
            <TableHead>Invoice</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading
            ? ["a", "b", "c", "d"].map((k) => (
                <TableRow key={k}>
                  <TableCell>
                    <Skeleton className="h-4 w-20" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-4 w-32" />
                  </TableCell>
                  <TableCell className="text-right">
                    <Skeleton className="ml-auto h-4 w-16" />
                  </TableCell>
                </TableRow>
              ))
            : invoicePool.slice(0, count).map((i) => (
                <TableRow key={i.id}>
                  <TableCell className="font-medium">{i.id}</TableCell>
                  <TableCell>{i.customer}</TableCell>
                  <TableCell className="text-right">{i.amount}</TableCell>
                </TableRow>
              ))}
          {!loading && count < invoicePool.length && (
            <TableRow>
              <TableCell colSpan={3} className="text-center">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={loadMore}
                  disabled={loadingMore}
                >
                  {loadingMore && <Spinner />}
                  Load more
                </Button>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}

const deployments = [
  {
    id: "dpl_8f3k2",
    project: "website",
    branch: "main",
    commit: "a1b2c3d",
    env: "Production",
    region: "iad1",
    duration: "42s",
    status: "Ready",
  },
  {
    id: "dpl_7d9x1",
    project: "dashboard",
    branch: "feat/billing",
    commit: "e4f5a6b",
    env: "Preview",
    region: "fra1",
    duration: "1m 08s",
    status: "Building",
  },
  {
    id: "dpl_6c2m8",
    project: "api",
    branch: "main",
    commit: "9c8d7e6",
    env: "Production",
    region: "sfo1",
    duration: "57s",
    status: "Ready",
  },
  {
    id: "dpl_5b1n4",
    project: "docs",
    branch: "fix/typos",
    commit: "3b2a1f0",
    env: "Preview",
    region: "hnd1",
    duration: "31s",
    status: "Failed",
  },
];

export function TableWideDemo() {
  return (
    <div className="max-w-xl">
      <Table className="min-w-[56rem]">
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Project</TableHead>
            <TableHead>Branch</TableHead>
            <TableHead>Commit</TableHead>
            <TableHead>Environment</TableHead>
            <TableHead>Region</TableHead>
            <TableHead className="text-right">Duration</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {deployments.map((d) => (
            <TableRow key={d.id}>
              <TableCell className="font-medium">{d.id}</TableCell>
              <TableCell>{d.project}</TableCell>
              <TableCell>{d.branch}</TableCell>
              <TableCell className="font-mono text-xs">{d.commit}</TableCell>
              <TableCell>{d.env}</TableCell>
              <TableCell>{d.region}</TableCell>
              <TableCell className="text-right">{d.duration}</TableCell>
              <TableCell>
                <Badge variant={d.status === "Ready" ? "primary" : "neutral"}>
                  {d.status}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export function TableCardDemo() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Team members</CardTitle>
        <CardDescription>
          Manage who has access to this project.
        </CardDescription>
        <CardAction>
          <Button size="sm" variant="secondary">
            <IconUserPlus />
            Invite
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {members.map((m) => (
              <TableRow key={m.id}>
                <TableCell className="font-medium">{m.name}</TableCell>
                <TableCell>{m.role}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant(m.status)}>{m.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
