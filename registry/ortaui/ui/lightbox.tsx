"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { IconChevronLeft, IconChevronRight, IconX } from "@tabler/icons-react";
import type * as React from "react";

import { cn } from "@/registry/ortaui/lib/utils";
import { Button } from "@/registry/ortaui/ui/button";
import {
  Dialog,
  DialogOverlay,
  DialogPortal,
} from "@/registry/ortaui/ui/dialog";

type LightboxProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Accessible name of the dialog (visually hidden). */
  title: string;
  /** Current index, 0-based. */
  index: number;
  onIndexChange: (index: number) => void;
  /** Total number of items; prev/next and the arrow keys wrap around. */
  count: number;
  /** Side panel content (title, chips, palette ...). Omit for a stage-only lightbox. */
  info?: React.ReactNode;
  /** The stage: render the current item. */
  children: React.ReactNode;
  className?: string;
};

function isTextField(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    target.matches("input,textarea,select,[contenteditable='true']")
  );
}

/** Dialog + prev/next buttons, arrow-key cycling, info panel slot and counter. */
function Lightbox({
  open,
  onOpenChange,
  title,
  index,
  onIndexChange,
  count,
  info,
  children,
  className,
}: LightboxProps) {
  const go = (delta: number) => {
    if (count > 0) onIndexChange((index + delta + count) % count);
  };
  return (
    <Dialog open={open} onOpenChange={(o) => onOpenChange(o)}>
      <DialogPortal>
        <DialogOverlay />
        <DialogPrimitive.Popup
          data-slot="lightbox"
          aria-describedby={undefined}
          onKeyDown={(e) => {
            if (isTextField(e.target)) return;
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              go(-1);
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              go(1);
            }
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onOpenChange(false);
          }}
          className={cn(
            "fixed inset-0 z-50 grid items-center gap-4 px-6 pt-[max(24px,env(safe-area-inset-top,0px))] pb-[max(24px,env(safe-area-inset-bottom,0px))] outline-none",
            "data-open:animate-in data-open:fade-in-0 data-open:duration-200 data-closed:animate-out data-closed:fade-out-0 data-closed:duration-200",
            info
              ? "grid-cols-[56px_minmax(0,1fr)_300px_56px]"
              : "grid-cols-[56px_minmax(0,1fr)_56px]",
            "max-[1000px]:grid-cols-1 max-[1000px]:content-start max-[1000px]:overflow-auto max-[1000px]:pt-16 max-[1000px]:pb-24",
            className,
          )}
        >
          <DialogPrimitive.Title className="sr-only">
            {title}
          </DialogPrimitive.Title>
          <NavButton
            label="Previous"
            onClick={() => go(-1)}
            className="max-[1000px]:fixed max-[1000px]:bottom-5 max-[1000px]:left-6 max-[1000px]:z-10"
          >
            <IconChevronLeft aria-hidden className="size-5" />
          </NavButton>
          <div
            data-slot="lightbox-stage"
            data-panel=""
            className={cn(
              "max-h-[calc(100svh-48px)] overflow-auto rounded-3xl border border-border bg-overlay p-2.5 shadow-overlay [&_img]:block [&_img]:w-full [&_img]:rounded-2xl [&_svg]:block [&_svg]:h-auto [&_svg]:w-full [&_svg]:rounded-2xl",
              "animate-in fade-in-0 zoom-in-[0.985] slide-in-from-bottom-[10px] duration-300 ease-out-soft",
              "max-[1000px]:max-h-none",
            )}
          >
            {children}
          </div>
          {info ? (
            <aside
              data-slot="lightbox-info"
              className="mt-[8vh] grid gap-3.5 self-start max-[1000px]:mt-0"
            >
              {info}
            </aside>
          ) : null}
          <NavButton
            label="Next"
            onClick={() => go(1)}
            className="max-[1000px]:fixed max-[1000px]:right-6 max-[1000px]:bottom-5 max-[1000px]:z-10"
          >
            <IconChevronRight aria-hidden className="size-5" />
          </NavButton>
          <span
            data-slot="lightbox-counter"
            aria-live="polite"
            className="absolute top-[max(28px,env(safe-area-inset-top,0px))] left-6 text-sm font-medium text-muted-foreground/80 tabular-nums"
          >
            {index + 1} / {count}
          </span>
          <DialogPrimitive.Close
            aria-label="Close"
            render={
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-[max(20px,env(safe-area-inset-top,0px))] right-5"
              />
            }
          >
            <IconX aria-hidden className="size-4" />
          </DialogPrimitive.Close>
        </DialogPrimitive.Popup>
      </DialogPortal>
    </Dialog>
  );
}

function NavButton({
  label,
  className,
  children,
  ...props
}: React.ComponentProps<typeof Button> & { label: string }) {
  return (
    <Button
      variant="outline"
      aria-label={label}
      className={cn("size-11 justify-self-center p-0", className)}
      {...props}
    >
      {children}
    </Button>
  );
}

export type { LightboxProps };
export { Lightbox };
