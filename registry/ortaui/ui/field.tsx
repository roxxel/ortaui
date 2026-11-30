"use client";

import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/registry/ortaui/lib/utils";
import { Label } from "@/registry/ortaui/ui/label";

function FieldSet({ className, ...props }: React.ComponentProps<"fieldset">) {
  return (
    <fieldset
      data-slot="field-set"
      className={cn("flex flex-col gap-4", className)}
      {...props}
    />
  );
}

function FieldLegend({
  className,
  variant = "legend",
  ...props
}: React.ComponentProps<"legend"> & { variant?: "legend" | "label" }) {
  return (
    <legend
      data-slot="field-legend"
      data-variant={variant}
      className={cn(
        "mb-1.5 text-foreground data-[variant=label]:text-sm data-[variant=legend]:text-lg font-medium",
        className,
      )}
      {...props}
    />
  );
}

function FieldGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-group"
      className={cn(
        "group/field-group @container/field-group flex w-full flex-col gap-5",
        className,
      )}
      {...props}
    />
  );
}

const fieldVariants = cva(
  "group/field flex w-full gap-2 data-[invalid=true]:text-destructive",
  {
    variants: {
      orientation: {
        vertical: "flex-col *:w-full [&>.sr-only]:w-auto",
        horizontal:
          "flex-row items-center has-[>[data-slot=field-content]]:items-start *:data-[slot=field-label]:flex-auto",
        responsive:
          "flex-col *:w-full @md/field-group:flex-row @md/field-group:items-center @md/field-group:*:w-auto @md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:*:data-[slot=field-label]:flex-auto [&>.sr-only]:w-auto",
      },
      labelPosition: {
        inset: "",
        top: "",
      },
    },
    compoundVariants: [
      {
        // Label lives inside the control: small and muted above the value,
        // the control grows to make room. Applies when the control is an
        // Input or Textarea; other controls keep the label on top.
        orientation: "vertical",
        labelPosition: "inset",
        className: [
          "relative",
          "[&:has(>[data-slot=input],>[data-slot=textarea])>[data-slot=field-label]]:pointer-events-none [&:has(>[data-slot=input],>[data-slot=textarea])>[data-slot=field-label]]:absolute [&:has(>[data-slot=input],>[data-slot=textarea])>[data-slot=field-label]]:top-2 [&:has(>[data-slot=input],>[data-slot=textarea])>[data-slot=field-label]]:left-5 [&:has(>[data-slot=input],>[data-slot=textarea])>[data-slot=field-label]]:z-10 [&:has(>[data-slot=input],>[data-slot=textarea])>[data-slot=field-label]]:w-auto! [&:has(>[data-slot=input],>[data-slot=textarea])>[data-slot=field-label]]:text-xs [&:has(>[data-slot=input],>[data-slot=textarea])>[data-slot=field-label]]:leading-4 [&:has(>[data-slot=input],>[data-slot=textarea])>[data-slot=field-label]]:text-muted-foreground",
          "[&:has(>[data-slot=input],>[data-slot=textarea])>[data-slot=field-label]]:origin-left [&:has(>[data-slot=input],>[data-slot=textarea])>[data-slot=field-label]]:transition-[top,font-size,line-height] [&:has(>[data-slot=input],>[data-slot=textarea])>[data-slot=field-label]]:duration-200 [&:has(>[data-slot=input],>[data-slot=textarea])>[data-slot=field-label]]:ease-out-soft",
          // Empty, unfocused and no real placeholder: the label rests where the value goes.
          "[&:has(>[data-slot=input][data-no-placeholder]:placeholder-shown:not(:focus))>[data-slot=field-label]]:top-4 [&:has(>[data-slot=input][data-no-placeholder]:placeholder-shown:not(:focus))>[data-slot=field-label]]:text-sm [&:has(>[data-slot=input][data-no-placeholder]:placeholder-shown:not(:focus))>[data-slot=field-label]]:leading-6 [&:has(>[data-slot=textarea][data-no-placeholder]:placeholder-shown:not(:focus))>[data-slot=field-label]]:top-3.5 [&:has(>[data-slot=textarea][data-no-placeholder]:placeholder-shown:not(:focus))>[data-slot=field-label]]:text-sm [&:has(>[data-slot=textarea][data-no-placeholder]:placeholder-shown:not(:focus))>[data-slot=field-label]]:leading-6",
          "has-[[aria-invalid=true]]:[&>[data-slot=field-label]]:text-destructive",
          "[&>[data-slot=input]]:h-14 [&>[data-slot=input]]:pt-4 [&>[data-slot=textarea]]:pt-7",
        ],
      },
    ],
    defaultVariants: { orientation: "vertical", labelPosition: "inset" },
  },
);

function Field({
  className,
  orientation = "vertical",
  labelPosition = "inset",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof fieldVariants>) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: shadcn Field API; a div keeps flex layout predictable
    <div
      role="group"
      data-slot="field"
      data-orientation={orientation}
      data-label-position={labelPosition}
      className={cn(fieldVariants({ orientation, labelPosition }), className)}
      {...props}
    />
  );
}

function FieldContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-content"
      className={cn("flex flex-1 flex-col gap-0.5", className)}
      {...props}
    />
  );
}

function FieldLabel({
  className,
  ...props
}: React.ComponentProps<typeof Label>) {
  return (
    <Label
      data-slot="field-label"
      className={cn(
        "group/field-label peer/field-label flex w-fit gap-2 group-data-[disabled=true]/field:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

function FieldTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-label"
      className={cn(
        "flex w-fit items-center gap-2 text-foreground text-sm font-medium group-data-[disabled=true]/field:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

function FieldDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="field-description"
      className={cn(
        "text-left font-normal text-xs tracking-wide text-muted-foreground/80 normal-case",
        "[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
        className,
      )}
      {...props}
    />
  );
}

function FieldSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<"div"> & { children?: React.ReactNode }) {
  return (
    <div
      data-slot="field-separator"
      data-content={!!children}
      className={cn("relative -my-2 h-5 text-sm font-medium", className)}
      {...props}
    >
      <div className="absolute inset-x-0 top-1/2 h-px bg-border" />
      {children && (
        <span
          className="relative mx-auto block w-fit bg-surface px-2 text-muted-foreground"
          data-slot="field-separator-content"
        >
          {children}
        </span>
      )}
    </div>
  );
}

function FieldError({
  className,
  children,
  errors,
  ...props
}: React.ComponentProps<"div"> & {
  errors?: Array<{ message?: string } | undefined>;
}) {
  const content = React.useMemo(() => {
    if (children) return children;
    if (!errors?.length) return null;
    const unique = [...new Map(errors.map((e) => [e?.message, e])).values()];
    if (unique.length === 1) return unique[0]?.message;
    return (
      <ul className="ml-4 flex list-disc flex-col gap-1">
        {unique.map((e) => e?.message && <li key={e.message}>{e.message}</li>)}
      </ul>
    );
  }, [children, errors]);

  if (!content) return null;

  return (
    <div
      role="alert"
      data-slot="field-error"
      className={cn("font-normal text-destructive text-sm", className)}
      {...props}
    >
      {content}
    </div>
  );
}

export {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
};
