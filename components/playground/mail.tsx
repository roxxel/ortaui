"use client";

import {
  type Icon,
  IconAlertOctagon,
  IconArchive,
  IconArrowBackUp,
  IconArrowBackUpDouble,
  IconArrowForwardUp,
  IconArrowLeft,
  IconClock,
  IconDots,
  IconDownload,
  IconFilePencil,
  IconFileText,
  IconInbox,
  IconMail,
  IconPencil,
  IconSelector,
  IconSend,
  IconTrash,
  IconUserPlus,
} from "@tabler/icons-react";
import { type KeyboardEvent, useRef, useState } from "react";
import { toast } from "sonner";

import { cn } from "@/registry/ortaui/lib/utils";
import { Avatar, AvatarFallback } from "@/registry/ortaui/ui/avatar";
import { Badge } from "@/registry/ortaui/ui/badge";
import { Button } from "@/registry/ortaui/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/registry/ortaui/ui/card";
import { DatePicker } from "@/registry/ortaui/ui/date-picker";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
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
import { Field, FieldLabel } from "@/registry/ortaui/ui/field";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/registry/ortaui/ui/item";
import { Label } from "@/registry/ortaui/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/ortaui/ui/popover";
import { ScrollArea } from "@/registry/ortaui/ui/scroll-area";
import { SearchInput } from "@/registry/ortaui/ui/search-input";
import { Separator } from "@/registry/ortaui/ui/separator";
import {
  Sidebar,
  SidebarContent,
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
import { Switch } from "@/registry/ortaui/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/registry/ortaui/ui/tabs";
import { Textarea } from "@/registry/ortaui/ui/textarea";
import { WithTooltip } from "@/registry/ortaui/ui/tooltip";

import {
  ACCOUNTS,
  type Folder,
  LABELS,
  type LabelId,
  MESSAGES,
  type Message,
} from "./mail-data";

// Page content only: registry components are used raw (no className); plain
// elements handle layout and data marks (avatar gradients, dots).

type Selection =
  | { kind: "folder"; id: Folder }
  | { kind: "label"; id: LabelId };

const FOLDERS: { id: Folder; title: string; icon: Icon }[] = [
  { id: "inbox", title: "Inbox", icon: IconInbox },
  { id: "drafts", title: "Drafts", icon: IconFilePencil },
  { id: "sent", title: "Sent", icon: IconSend },
  { id: "archive", title: "Archive", icon: IconArchive },
  { id: "spam", title: "Spam", icon: IconAlertOctagon },
  { id: "trash", title: "Trash", icon: IconTrash },
];

const SNOOZE_OPTIONS = [
  { label: "Later today", at: "6:00 PM" },
  { label: "Tomorrow", at: "Mon, 8:00 AM" },
  { label: "This weekend", at: "Sat, 9:00 AM" },
  { label: "Next week", at: "Mon, Dec 7" },
];

function Dot({ className }: { className: string }) {
  return (
    <span
      aria-hidden
      className={cn("size-2 shrink-0 rounded-full", className)}
    />
  );
}

function SenderAvatar({
  message,
  size,
}: {
  message: Message;
  size?: "sm" | "default" | "lg";
}) {
  return (
    <Avatar size={size}>
      <AvatarFallback>
        <span
          className={cn(
            "grid size-full place-items-center rounded-full bg-linear-to-br text-xs text-white",
            message.gradient,
          )}
        >
          {message.initials}
        </span>
      </AvatarFallback>
    </Avatar>
  );
}

function labelOf(id: LabelId) {
  return LABELS.find((l) => l.id === id) as (typeof LABELS)[number];
}

function counterpart(m: Message) {
  return m.folder === "sent" || m.folder === "drafts" ? m.to : m.from;
}

function MailSidebar({
  selection,
  onSelect,
  messages,
}: {
  selection: Selection;
  onSelect: (s: Selection) => void;
  messages: Message[];
}) {
  const [account, setAccount] = useState(ACCOUNTS[0].id);
  const current = ACCOUNTS.find((a) => a.id === account) ?? ACCOUNTS[0];
  const unread = messages.filter(
    (m) => m.folder === "inbox" && m.unread,
  ).length;

  return (
    <Sidebar collapsible="offcanvas">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<SidebarMenuButton size="lg" />}
                aria-label="Switch account"
              >
                <Avatar size="sm">
                  <AvatarFallback>AM</AvatarFallback>
                </Avatar>
                <span className="grid flex-1 leading-tight">
                  <span>{current.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {current.email}
                  </span>
                </span>
                <IconSelector aria-hidden />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>Accounts</DropdownMenuLabel>
                  <DropdownMenuRadioGroup
                    value={account}
                    onValueChange={(v) => setAccount(String(v))}
                  >
                    {ACCOUNTS.map((a) => (
                      <DropdownMenuRadioItem key={a.id} value={a.id}>
                        {a.email}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() =>
                    toast("Adding accounts is not part of the demo")
                  }
                >
                  <IconUserPlus aria-hidden />
                  Add account
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
        <div className="grid px-2 pt-1">
          <Button onClick={() => toast("Compose is not part of the demo")}>
            <IconPencil aria-hidden />
            Compose
          </Button>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {FOLDERS.map((f) => (
                <SidebarMenuItem key={f.id}>
                  <SidebarMenuButton
                    isActive={
                      selection.kind === "folder" && selection.id === f.id
                    }
                    onClick={() => onSelect({ kind: "folder", id: f.id })}
                  >
                    <f.icon aria-hidden />
                    <span>{f.title}</span>
                  </SidebarMenuButton>
                  {f.id === "inbox" && unread > 0 ? (
                    <SidebarMenuBadge>{unread}</SidebarMenuBadge>
                  ) : null}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Labels</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {LABELS.map((l) => (
                <SidebarMenuItem key={l.id}>
                  <SidebarMenuButton
                    isActive={
                      selection.kind === "label" && selection.id === l.id
                    }
                    onClick={() => onSelect({ kind: "label", id: l.id })}
                  >
                    <Dot className={l.dot} />
                    <span>{l.name}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

function MessageList({
  title,
  messages,
  total,
  unreadCount,
  selectedId,
  query,
  onQuery,
  tab,
  onTab,
  onPick,
  onKeyPick,
}: {
  title: string;
  messages: Message[];
  total: number;
  unreadCount: number;
  selectedId: string | null;
  query: string;
  onQuery: (q: string) => void;
  tab: "all" | "unread";
  onTab: (t: "all" | "unread") => void;
  onPick: (id: string) => void;
  onKeyPick: (id: string) => void;
}) {
  const listRef = useRef<HTMLDivElement>(null);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    if (messages.length === 0) return;
    e.preventDefault();
    const idx = messages.findIndex((m) => m.id === selectedId);
    const next =
      e.key === "ArrowDown"
        ? Math.min(messages.length - 1, idx + 1)
        : Math.max(0, idx < 0 ? 0 : idx - 1);
    const id = messages[next].id;
    onKeyPick(id);
    listRef.current
      ?.querySelector<HTMLElement>(`[data-id="${id}"]`)
      ?.focus({ preventScroll: false });
  };

  return (
    <section className="flex min-h-0 min-w-0 flex-col gap-3 overflow-hidden py-2">
      <div className="flex items-start gap-2 px-3">
        <SidebarTrigger className="-ml-1" />
        <div className="grid flex-1 gap-0.5">
          <h2 className="text-lg font-medium tracking-tight">{title}</h2>
          <p className="text-sm font-normal text-muted-foreground">
            {total} {total === 1 ? "message" : "messages"}
            {unreadCount > 0 ? ` · ${unreadCount} unread` : ""}
          </p>
        </div>
      </div>
      <div className="grid gap-3 px-3">
        <SearchInput
          placeholder="Search mail"
          aria-label="Search mail"
          value={query}
          onValueChange={onQuery}
        />
        <Tabs value={tab} onValueChange={(v) => onTab(v as "all" | "unread")}>
          <TabsList aria-label="Filter messages">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="unread">Unread</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      <ScrollArea
        ref={listRef}
        onKeyDown={onKeyDown}
        className="min-h-0 flex-1"
        viewportProps={{ className: "px-3 py-1" }}
      >
        {messages.length === 0 ? (
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <IconMail aria-hidden />
              </EmptyMedia>
              <EmptyTitle>Nothing here</EmptyTitle>
              <EmptyDescription>No messages match this view.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <ItemGroup>
            {messages.map((m) => (
              <Item
                key={m.id}
                size="sm"
                variant={m.id === selectedId ? "raised" : "default"}
                render={
                  <button
                    type="button"
                    data-id={m.id}
                    aria-current={m.id === selectedId ? "true" : undefined}
                    onClick={() => onPick(m.id)}
                  />
                }
              >
                <ItemMedia>
                  <SenderAvatar message={m} />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>{counterpart(m)}</ItemTitle>
                  <ItemTitle>
                    <span className="truncate">{m.subject}</span>
                  </ItemTitle>
                  <ItemDescription>
                    <span className="block truncate">{m.preview}</span>
                  </ItemDescription>
                </ItemContent>
                <ItemActions>
                  <ItemDescription>{m.time}</ItemDescription>
                  {m.unread ? (
                    <>
                      <Dot className="bg-primary" />
                      <span className="sr-only">Unread</span>
                    </>
                  ) : null}
                </ItemActions>
                {m.labels.length > 0 ? (
                  <ItemFooter>
                    <div className="flex flex-wrap gap-1.5">
                      {m.labels.map((id) => (
                        <Badge
                          key={id}
                          variant="soft"
                          accent={labelOf(id).color}
                        >
                          {labelOf(id).name}
                        </Badge>
                      ))}
                    </div>
                  </ItemFooter>
                ) : null}
              </Item>
            ))}
          </ItemGroup>
        )}
      </ScrollArea>
    </section>
  );
}

function ToolButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <WithTooltip label={label} side="bottom">
      <Button variant="ghost" size="icon" aria-label={label} onClick={onClick}>
        {children}
      </Button>
    </WithTooltip>
  );
}

function SnoozeButton({ onSnooze }: { onSnooze: (when: string) => void }) {
  const [open, setOpen] = useState(false);
  const choose = (when: string) => {
    setOpen(false);
    onSnooze(when);
  };
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <WithTooltip label="Snooze" side="bottom">
        <PopoverTrigger
          render={<Button variant="ghost" size="icon" aria-label="Snooze" />}
        >
          <IconClock aria-hidden />
        </PopoverTrigger>
      </WithTooltip>
      <PopoverContent align="start">
        <PopoverHeader>
          <PopoverTitle>Snooze until</PopoverTitle>
          <PopoverDescription>
            It returns to the top of your inbox.
          </PopoverDescription>
        </PopoverHeader>
        <ItemGroup>
          {SNOOZE_OPTIONS.map((o) => (
            <Item
              key={o.label}
              size="sm"
              render={
                <button
                  type="button"
                  onClick={() => choose(`${o.label.toLowerCase()} (${o.at})`)}
                />
              }
            >
              <ItemContent>
                <ItemTitle>{o.label}</ItemTitle>
              </ItemContent>
              <ItemActions>
                <ItemDescription>{o.at}</ItemDescription>
              </ItemActions>
            </Item>
          ))}
        </ItemGroup>
        <div className="pt-2">
          <DatePicker
            placeholder="Pick a date"
            aria-label="Pick a date"
            onValueChange={(d) => {
              if (d)
                choose(
                  d.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  }),
                );
            }}
          />
        </div>
      </PopoverContent>
    </Popover>
  );
}

function ReadingPane({
  message,
  onBack,
  onMove,
  onSnooze,
  onUnread,
}: {
  message: Message;
  onBack: () => void;
  onMove: (to: Folder, label: string) => void;
  onSnooze: (when: string) => void;
  onUnread: () => void;
}) {
  const [text, setText] = useState("");
  const [muted, setMuted] = useState(false);
  const replyTo = counterpart(message);

  const send = () => {
    if (!text.trim()) {
      toast.error("Write a reply first");
      return;
    }
    toast.success(`Reply sent to ${replyTo}`);
    setText("");
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center gap-1">
          <div className="lg:hidden">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <IconArrowLeft aria-hidden />
              Back
            </Button>
          </div>
          <ToolButton
            label="Archive"
            onClick={() => onMove("archive", "Archived")}
          >
            <IconArchive aria-hidden />
          </ToolButton>
          <ToolButton
            label="Move to junk"
            onClick={() => onMove("spam", "Moved to spam")}
          >
            <IconAlertOctagon aria-hidden />
          </ToolButton>
          <ToolButton
            label="Trash"
            onClick={() => onMove("trash", "Moved to trash")}
          >
            <IconTrash aria-hidden />
          </ToolButton>
          <SnoozeButton onSnooze={onSnooze} />
          <div className="ml-auto flex items-center gap-1">
            <ToolButton
              label="Reply"
              onClick={() => document.getElementById("reply-body")?.focus()}
            >
              <IconArrowBackUp aria-hidden />
            </ToolButton>
            <ToolButton
              label="Reply all"
              onClick={() => document.getElementById("reply-body")?.focus()}
            >
              <IconArrowBackUpDouble aria-hidden />
            </ToolButton>
            <ToolButton
              label="Forward"
              onClick={() => toast("Forwarding is not part of the demo")}
            >
              <IconArrowForwardUp aria-hidden />
            </ToolButton>
            <DropdownMenu>
              <WithTooltip label="More" side="bottom">
                <DropdownMenuTrigger
                  render={
                    <Button variant="ghost" size="icon" aria-label="More" />
                  }
                >
                  <IconDots aria-hidden />
                </DropdownMenuTrigger>
              </WithTooltip>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={onUnread}>
                  Mark as unread
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setMuted(true)}>
                  Mute thread
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => window.print()}>
                  Print
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  variant="destructive"
                  onClick={() => toast("Reported as phishing")}
                >
                  Report phishing
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </CardHeader>
      <Separator />
      <ScrollArea className="min-h-0 flex-1">
        <CardContent>
          <div className="grid gap-5">
            <div className="-mx-3">
              <Item size="sm">
                <ItemMedia>
                  <SenderAvatar message={message} size="lg" />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>{message.from}</ItemTitle>
                  <ItemDescription>{message.email}</ItemDescription>
                </ItemContent>
                <ItemActions>
                  <ItemDescription>{message.date}</ItemDescription>
                </ItemActions>
              </Item>
            </div>
            <div className="grid gap-2">
              <h2 className="text-xl font-medium tracking-tight">
                {message.subject}
              </h2>
              {message.labels.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {message.labels.map((id) => (
                    <Badge key={id} variant="soft" accent={labelOf(id).color}>
                      {labelOf(id).name}
                    </Badge>
                  ))}
                </div>
              ) : null}
            </div>
            <div className="grid gap-3 text-sm leading-relaxed font-normal">
              {message.body.map((p) => (
                <p key={p} className="whitespace-pre-line">
                  {p}
                </p>
              ))}
            </div>
            {message.attachments ? (
              <ItemGroup>
                {message.attachments.map((a) => (
                  <Item key={a.name} variant="outline" size="sm">
                    <ItemMedia variant="icon">
                      <IconFileText aria-hidden />
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle>{a.name}</ItemTitle>
                      <ItemDescription>{a.size}</ItemDescription>
                    </ItemContent>
                    <ItemActions>
                      <WithTooltip label="Download" side="bottom">
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`Download ${a.name}`}
                          onClick={() => toast(`Downloading ${a.name}`)}
                        >
                          <IconDownload aria-hidden />
                        </Button>
                      </WithTooltip>
                    </ItemActions>
                  </Item>
                ))}
              </ItemGroup>
            ) : null}
          </div>
        </CardContent>
      </ScrollArea>
      <CardFooter>
        <div className="grid w-full gap-3">
          <Field>
            <FieldLabel htmlFor="reply-body">Reply to {replyTo}</FieldLabel>
            <Textarea
              id="reply-body"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </Field>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Switch
                id="reply-mute"
                checked={muted}
                onCheckedChange={setMuted}
              />
              <Label htmlFor="reply-mute">Mute this thread</Label>
            </div>
            <Button onClick={send}>
              <IconSend aria-hidden />
              Send
            </Button>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}

export function Mail() {
  const [messages, setMessages] = useState<Message[]>(() =>
    MESSAGES.map((m) => (m.id === "m1" ? { ...m, unread: false } : m)),
  );
  const [selection, setSelection] = useState<Selection>({
    kind: "folder",
    id: "inbox",
  });
  const [selectedId, setSelectedId] = useState<string | null>("m1");
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<"all" | "unread">("all");

  const inSelection = (m: Message, s: Selection) =>
    s.kind === "folder"
      ? m.folder === s.id
      : m.labels.includes(s.id) && m.folder !== "trash" && m.folder !== "spam";
  const scoped = messages.filter((m) => inSelection(m, selection));
  const q = query.trim().toLowerCase();
  const visible = scoped.filter(
    (m) =>
      (tab === "all" || m.unread) &&
      (!q ||
        `${m.from} ${m.to} ${m.subject} ${m.preview}`
          .toLowerCase()
          .includes(q)),
  );
  const selected = visible.find((m) => m.id === selectedId) ?? null;
  const title =
    selection.kind === "folder"
      ? (FOLDERS.find((f) => f.id === selection.id)?.title ?? "")
      : labelOf(selection.id).name;

  const markRead = (id: string) =>
    setMessages((ms) =>
      ms.map((m) => (m.id === id && m.unread ? { ...m, unread: false } : m)),
    );

  const pick = (id: string) => {
    setSelectedId(id);
    setOpen(true);
    markRead(id);
  };
  const keyPick = (id: string) => {
    setSelectedId(id);
    markRead(id);
  };

  const changeSelection = (s: Selection) => {
    setSelection(s);
    setOpen(false);
    setQuery("");
    setTab("all");
    const first = messages.find((m) => inSelection(m, s));
    setSelectedId(first?.id ?? null);
  };

  const advance = (from: Message) => {
    const idx = visible.findIndex((m) => m.id === from.id);
    const next = visible[idx + 1] ?? visible[idx - 1] ?? null;
    setSelectedId(next?.id ?? null);
    setOpen(false);
  };

  const move = (to: Folder, label: string) => {
    if (!selected) return;
    const id = selected.id;
    advance(selected);
    setMessages((ms) =>
      ms.map((m) => (m.id === id ? { ...m, folder: to } : m)),
    );
    toast.success(label);
  };

  return (
    <div className="flex h-full overflow-hidden bg-background text-foreground">
      {/* Frame plumbing: the transform makes this box the containing block of
          the sidebar's fixed container; the descendant rules size it to the
          frame instead of the viewport. */}
      <div className="relative min-w-0 flex-1 [transform:translateZ(0)] [&_[data-slot=sidebar-container]]:h-full [&_[data-slot=sidebar-wrapper]]:h-full [&_[data-slot=sidebar-wrapper]]:min-h-0 [&_[data-slot=sidebar-inset]]:min-h-0 [&_[data-slot=sidebar-inset]]:overflow-hidden">
        <SidebarProvider>
          <MailSidebar
            selection={selection}
            onSelect={changeSelection}
            messages={messages}
          />
          <SidebarInset>
            <div className="flex min-h-0 flex-1 gap-4 p-2 md:p-4">
              <div
                className={cn(
                  "min-h-0 w-full shrink-0 grid-rows-[minmax(0,1fr)] lg:grid lg:w-[380px]",
                  open ? "hidden" : "grid",
                )}
              >
                <MessageList
                  title={title}
                  messages={visible}
                  total={scoped.length}
                  unreadCount={scoped.filter((m) => m.unread).length}
                  selectedId={selectedId}
                  query={query}
                  onQuery={setQuery}
                  tab={tab}
                  onTab={setTab}
                  onPick={pick}
                  onKeyPick={keyPick}
                />
              </div>
              <div
                className={cn(
                  "min-h-0 min-w-0 flex-1 grid-rows-[minmax(0,1fr)] lg:grid",
                  open ? "grid" : "hidden",
                )}
              >
                {selected ? (
                  <ReadingPane
                    key={selected.id}
                    message={selected}
                    onBack={() => setOpen(false)}
                    onMove={move}
                    onSnooze={(when) => {
                      advance(selected);
                      toast.success(`Snoozed until ${when}`);
                    }}
                    onUnread={() => {
                      setMessages((ms) =>
                        ms.map((m) =>
                          m.id === selected.id ? { ...m, unread: true } : m,
                        ),
                      );
                      setOpen(false);
                    }}
                  />
                ) : (
                  <Card>
                    <Empty>
                      <EmptyHeader>
                        <EmptyMedia variant="icon">
                          <IconMail aria-hidden />
                        </EmptyMedia>
                        <EmptyTitle>No message selected</EmptyTitle>
                        <EmptyDescription>
                          Pick a message from the list to read it.
                        </EmptyDescription>
                      </EmptyHeader>
                    </Empty>
                  </Card>
                )}
              </div>
            </div>
          </SidebarInset>
        </SidebarProvider>
      </div>
    </div>
  );
}
