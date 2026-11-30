"use client";

import {
  IconAlertCircle,
  IconAlertTriangle,
  IconCircleCheck,
  IconInfoCircle,
} from "@tabler/icons-react";
import type * as React from "react";
import { Toaster as Sonner, toast } from "sonner";

import { Spinner } from "@/registry/ortaui/ui/spinner";

/**
 * Sonner toasts styled like Alert: rounded-3xl bordered surface, with
 * semantic variants (success, error, warning, info) tinted in their variant
 * colour. Rises and fades over 200ms (the `base` item ships the
 * `[data-sonner-toast]` transition). Pass `theme="dark"` or `theme="light"` to
 * override the default system theme.
 */
const tinted =
  "data-[type]:!border-current/30 data-[type]:!bg-[color-mix(in_oklab,var(--popover)_92%,currentColor)] dark:data-[type]:!bg-[color-mix(in_oklab,var(--popover)_88%,currentColor)] data-[type]:[&_[data-description]]:!text-current/90";

function Toaster({ icons, ...props }: React.ComponentProps<typeof Sonner>) {
  return (
    <Sonner
      position="bottom-center"
      offset={{ bottom: "calc(24px + env(safe-area-inset-bottom, 0px))" }}
      gap={8}
      icons={{
        success: <IconCircleCheck className="size-4" />,
        info: <IconInfoCircle className="size-4" />,
        warning: <IconAlertTriangle className="size-4" />,
        error: <IconAlertCircle className="size-4" />,
        loading: <Spinner />,
        ...icons,
      }}
      toastOptions={{
        classNames: {
          toast:
            "!rounded-3xl !border !border-border !bg-overlay !px-5 !py-4 !text-left !text-sm !font-medium !text-overlay-foreground !shadow-overlay !font-sans !gap-3",
          title: "!font-medium",
          description: "!font-normal !text-muted-foreground !text-sm",
          success: `data-[type=success]:!text-emerald-700 dark:data-[type=success]:!text-emerald-400 ${tinted}`,
          error: `data-[type=error]:!text-destructive ${tinted}`,
          warning: `data-[type=warning]:!text-warning ${tinted}`,
          info: `data-[type=info]:!text-blue-700 dark:data-[type=info]:!text-blue-400 ${tinted}`,
          actionButton:
            "!rounded-full !bg-primary !text-primary-foreground !font-medium !px-3 !h-7 !text-xs",
          cancelButton:
            "!rounded-full !bg-default-hover !text-foreground !font-medium !px-3 !h-7 !text-xs",
          closeButton:
            "!border-border !bg-overlay !text-muted-foreground hover:!text-foreground",
        },
      }}
      {...props}
    />
  );
}

export { Toaster, toast };
