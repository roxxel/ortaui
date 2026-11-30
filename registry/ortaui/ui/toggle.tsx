"use client";

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/registry/ortaui/lib/utils";

const toggleVariants = cva(
  [
    "inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-full border font-semibold text-sm",
    "transition-[background-color,border-color,color] duration-200",
    "outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-focus",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-transparent text-muted-foreground hover:bg-default-hover hover:text-foreground data-[pressed]:bg-default-hover data-[pressed]:text-foreground",
        outline:
          "border-border bg-surface text-muted-foreground hover:bg-default-hover hover:text-foreground data-[pressed]:border-foreground data-[pressed]:bg-foreground data-[pressed]:text-background",
      },
      size: {
        sm: "h-9 px-4",
        md: "h-[42px] px-[18px]",
        icon: "size-9 p-0",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
);

function Toggle({
  className,
  variant,
  size,
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Toggle, toggleVariants };
