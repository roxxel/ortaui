"use client";

import { OTPField as OTPFieldPrimitive } from "@base-ui/react/otp-field";
import { IconMinus } from "@tabler/icons-react";
import type * as React from "react";
import {
  raisedField,
  type SurfaceLook,
  surfaceLook,
} from "@/registry/ortaui/lib/surface-look";
import { cn } from "@/registry/ortaui/lib/utils";

/**
 * One-time code field on Base UI's OTPField. Pass `length` and render exactly
 * that many `InputOTPSlot`s (slots are indexed by order).
 */
function InputOTP({ className, ...props }: OTPFieldPrimitive.Root.Props) {
  return (
    <OTPFieldPrimitive.Root
      data-slot="input-otp"
      className={cn(
        "flex items-center gap-2 data-[disabled]:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-group"
      className={cn("flex items-center gap-1.5", className)}
      {...props}
    />
  );
}

function InputOTPSlot({
  className,
  surface,
  ...props
}: OTPFieldPrimitive.Input.Props & {
  /** Look on a surface: unset = auto (raised inside `[data-surface]`), "raised" forces it, "default" opts out. */
  surface?: SurfaceLook;
}) {
  return (
    <OTPFieldPrimitive.Input
      data-slot="input-otp-slot"
      {...surfaceLook(surface)}
      className={cn(
        "size-12 rounded-2xl border border-transparent bg-field text-center font-medium text-foreground text-base",
        "transition-[border-color,background-color] duration-200",
        "outline-none focus-visible:border-foreground/30 focus-visible:bg-field-focus aria-invalid:border-destructive",
        "disabled:cursor-not-allowed",
        raisedField,
        className,
      )}
      {...props}
    />
  );
}

function InputOTPSeparator({ ...props }: React.ComponentProps<"div">) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: an hr would carry browser margins
    <div
      data-slot="input-otp-separator"
      role="separator"
      className="flex items-center text-muted-foreground [&_svg:not([class*='size-'])]:size-4"
      {...props}
    >
      <IconMinus aria-hidden />
    </div>
  );
}

export { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot };
