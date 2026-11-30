"use client";

import {
  IconArrowBackUp,
  IconArrowForwardUp,
  IconArrowsShuffle,
  IconCheck,
  IconCode,
  IconCopy,
  IconLink,
  IconRotate,
} from "@tabler/icons-react";
import {
  type ReactNode,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from "react";
import { toast } from "sonner";

import { Button } from "@/registry/ortaui/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/registry/ortaui/ui/dialog";
import { Separator } from "@/registry/ortaui/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/registry/ortaui/ui/tabs";
import { WithTooltip } from "@/registry/ortaui/ui/tooltip";

import { Customizer } from "./customizer";
import { Dashboard } from "./dashboard";
import { Mail } from "./mail";
import {
  generateCss,
  initialHistory,
  reducer,
  scopedCss,
  type Theme,
  themeFromParams,
  themeToParams,
} from "./theme";

const STORAGE_KEY = "ortaui-playground-theme";
const FRAME_ID = "theme-frame";

const VIEWS = [
  { id: "dashboard", label: "Dashboard" },
  { id: "components", label: "Components" },
  { id: "mail", label: "Mail" },
  { id: "chat", label: "Chat" },
  { id: "finances", label: "Finances" },
  { id: "crm", label: "CRM" },
];

const ENABLED_VIEWS = ["dashboard", "mail"];

function viewFromParams(params: URLSearchParams) {
  const v = params.get("view");
  return v && ENABLED_VIEWS.includes(v) ? v : "dashboard";
}

function IconAction({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <WithTooltip label={label} side="bottom">
      <Button
        variant="ghost"
        size="icon"
        aria-label={label}
        disabled={disabled}
        onClick={onClick}
      >
        {children}
      </Button>
    </WithTooltip>
  );
}

function CodeDialog({
  open,
  onOpenChange,
  css,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  css: string;
}) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(css);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      toast.error("Could not copy");
    }
  };
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Theme code</DialogTitle>
          <DialogDescription>
            Paste into your global CSS, after the ortaui style.
          </DialogDescription>
        </DialogHeader>
        <pre className="max-h-[50vh] overflow-auto rounded-2xl border border-border bg-surface-secondary p-4 font-mono text-xs leading-relaxed">
          <code>{css}</code>
        </pre>
        <div className="flex justify-end">
          <Button variant="secondary" size="sm" onClick={copy}>
            {copied ? (
              <IconCheck aria-hidden className="size-4" />
            ) : (
              <IconCopy aria-hidden className="size-4" />
            )}
            {copied ? "Copied" : "Copy CSS"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function PlaygroundShell() {
  const [history, dispatch] = useReducer(reducer, undefined, () =>
    initialHistory(),
  );
  const [hydrated, setHydrated] = useState(false);
  const [codeOpen, setCodeOpen] = useState(false);
  const [view, setView] = useState("dashboard");
  const theme: Theme = history.present;

  // Restore: share URL first, then the last saved theme.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setView(viewFromParams(params));
    let restored: Theme | null = themeFromParams(params);
    if (!restored) {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) restored = themeFromParams(new URLSearchParams(raw));
      } catch {}
    }
    if (restored) dispatch({ type: "load", theme: restored });
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, themeToParams(theme).toString());
    } catch {}
  }, [theme, hydrated]);

  const scoped = useMemo(() => scopedCss(theme, `#${FRAME_ID}`), [theme]);
  const css = useMemo(() => generateCss(theme), [theme]);

  const changeView = (next: string) => {
    setView(next);
    const params = new URLSearchParams(window.location.search);
    params.set("view", next);
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}?${params}`,
    );
  };

  const share = async () => {
    const params = themeToParams(theme);
    params.set("view", view);
    const url = `${window.location.origin}${window.location.pathname}?${params}`;
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Share link copied");
    } catch {
      toast.error("Could not copy the link");
    }
  };

  return (
    <div className="flex h-[calc(100svh-3.5rem-1px)] min-h-[620px] flex-col bg-background text-foreground">
      <div className="mx-auto grid w-full max-w-screen-2xl shrink-0 grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-4 py-3 md:grid-cols-[1fr_auto_1fr] md:px-6">
        <div className="flex items-center gap-1">
          <IconAction
            label="Undo"
            disabled={history.past.length === 0}
            onClick={() => dispatch({ type: "undo" })}
          >
            <IconArrowBackUp aria-hidden className="size-4" />
          </IconAction>
          <IconAction
            label="Redo"
            disabled={history.future.length === 0}
            onClick={() => dispatch({ type: "redo" })}
          >
            <IconArrowForwardUp aria-hidden className="size-4" />
          </IconAction>
          <Separator orientation="vertical" className="mx-1 h-5" />
          <IconAction label="Reset" onClick={() => dispatch({ type: "reset" })}>
            <IconRotate aria-hidden className="size-4" />
          </IconAction>
          <IconAction
            label="Shuffle"
            onClick={() => dispatch({ type: "shuffle" })}
          >
            <IconArrowsShuffle aria-hidden className="size-4" />
          </IconAction>
        </div>

        <div className="order-last col-span-2 flex justify-center overflow-x-auto md:order-none md:col-span-1">
          <Tabs value={view} onValueChange={(v) => changeView(String(v))}>
            <TabsList aria-label="Views">
              {VIEWS.map((v) =>
                ENABLED_VIEWS.includes(v.id) ? (
                  <TabsTrigger key={v.id} value={v.id}>
                    {v.label}
                  </TabsTrigger>
                ) : (
                  <WithTooltip key={v.id} label="Soon" side="bottom">
                    <TabsTrigger value={v.id} disabled>
                      {v.label}
                    </TabsTrigger>
                  </WithTooltip>
                ),
              )}
            </TabsList>
          </Tabs>
        </div>

        <div className="flex items-center justify-end gap-1">
          <IconAction label="Copy share link" onClick={share}>
            <IconLink aria-hidden className="size-4" />
          </IconAction>
          <IconAction label="Code" onClick={() => setCodeOpen(true)}>
            <IconCode aria-hidden className="size-4" />
          </IconAction>
        </div>
      </div>

      <main className="mx-auto min-h-0 w-full max-w-screen-2xl flex-1 px-4 md:px-6">
        <div className="h-full overflow-hidden rounded-3xl border border-border">
          <style>{scoped}</style>
          <div
            id={FRAME_ID}
            style={{ fontFamily: "var(--font-sans)" }}
            className="h-full bg-background text-foreground"
          >
            {hydrated ? view === "mail" ? <Mail /> : <Dashboard /> : null}
          </div>
        </div>
      </main>

      <Customizer theme={theme} dispatch={dispatch} />
      <CodeDialog open={codeOpen} onOpenChange={setCodeOpen} css={css} />
    </div>
  );
}
