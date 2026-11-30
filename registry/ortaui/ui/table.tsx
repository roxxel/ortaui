import type * as React from "react";

import { cn } from "@/registry/ortaui/lib/utils";

/**
 * primary (default): a grey tray holding a white card-style body.
 * secondary: flat, with grey header pills and transparent rows.
 */
function Table({
  className,
  variant = "primary",
  ...props
}: React.ComponentProps<"table"> & { variant?: "primary" | "secondary" }) {
  return (
    <div
      data-slot="table-container"
      data-variant={variant}
      className={cn(
        "group/table relative grid w-full grid-cols-[minmax(0,1fr)] overflow-clip",
        "data-[variant=primary]:rounded-[min(32px,calc(var(--radius)*2.5))] data-[variant=primary]:bg-surface-secondary data-[variant=primary]:px-1 data-[variant=primary]:pb-1",
      )}
    >
      <div data-slot="table-scroll" className="overflow-x-auto">
        <table
          data-slot="table"
          className={cn(
            "w-full caption-bottom border-separate border-spacing-0 text-sm font-medium",
            className,
          )}
          {...props}
        />
      </div>
    </div>
  );
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return <thead data-slot="table-header" className={className} {...props} />;
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn(
        // Round the body's outer cells so it reads as one card in the tray.
        "group-data-[variant=primary]/table:[&>tr:first-child>td:first-child]:rounded-ss-2xl group-data-[variant=primary]/table:[&>tr:first-child>td:last-child]:rounded-se-2xl",
        "group-data-[variant=primary]/table:[&>tr:last-child>td:first-child]:rounded-es-2xl group-data-[variant=primary]/table:[&>tr:last-child>td:last-child]:rounded-ee-2xl",
        "[&>tr:last-child>td]:border-b-0",
        className,
      )}
      {...props}
    />
  );
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "font-medium [&_td]:border-b-0 [&_td]:bg-transparent [&_td]:py-2.5",
        className,
      )}
      {...props}
    />
  );
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "*:transition-colors *:duration-160",
        // Hover and selection belong to body rows only, never header or footer rows.
        "in-data-[slot=table-body]:hover:*:bg-surface/40 in-data-[slot=table-body]:data-[state=selected]:*:bg-surface/10",
        "group-data-[variant=secondary]/table:in-data-[slot=table-body]:hover:*:bg-default/50 group-data-[variant=secondary]/table:in-data-[slot=table-body]:data-[state=selected]:*:bg-default",
        className,
      )}
      {...props}
    />
  );
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "relative whitespace-nowrap px-4 py-2.5 text-start align-middle font-medium text-muted-foreground text-xs [&:has([role=checkbox])]:pr-0",
        // Short column divider on the right edge, none after the last column.
        "after:pointer-events-none after:absolute after:end-0 after:top-1/2 after:h-4 after:w-px after:-translate-y-1/2 after:rounded-sm after:bg-separator last:after:hidden",
        "group-data-[variant=secondary]/table:bg-surface-secondary group-data-[variant=secondary]/table:first:rounded-s-2xl group-data-[variant=secondary]/table:last:rounded-e-2xl",
        className,
      )}
      {...props}
    />
  );
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "whitespace-nowrap border-separator border-b bg-surface px-4 py-3 align-middle font-normal [&:has([role=checkbox])]:pr-0",
        "group-data-[variant=secondary]/table:bg-transparent",
        className,
      )}
      {...props}
    />
  );
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn(
        "mt-4 font-normal text-muted-foreground text-sm",
        className,
      )}
      {...props}
    />
  );
}

export {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
};
