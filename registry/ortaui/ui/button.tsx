import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import {
  raisedBorder,
  raisedFill,
  raisedHover,
  type SurfaceLook,
  surfaceLook,
} from "@/registry/ortaui/lib/surface-look";
import { cn } from "@/registry/ortaui/lib/utils";

const buttonVariants = cva(
  [
    "inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-full border font-semibold text-sm",
    "outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-focus",
    "disabled:pointer-events-none disabled:opacity-50",
    // press: 50ms with an inset shadow; release: 180ms ease-out
    "transition-[transform,box-shadow,filter,background-color,border-color,color] duration-180 ease-out",
    "active:translate-y-px active:scale-[.99] active:shadow-[inset_0_2px_5px_rgb(0_0_0/0.35),inset_0_1px_1px_rgb(0_0_0/0.2)] active:duration-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        primary:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary/85",
        secondary: [
          "border-transparent bg-default text-secondary-foreground hover:bg-default-hover active:bg-foreground/10",
          // on a surface: page fill + border (see lib/surface)
          raisedFill,
          raisedBorder,
          raisedHover,
        ],
        ghost:
          "border-transparent bg-transparent text-foreground hover:bg-default-hover active:bg-foreground/10",
        outline:
          "border-border bg-surface text-foreground hover:bg-default-hover active:bg-default-hover",
        destructive:
          "border-transparent bg-destructive/10 text-destructive hover:bg-destructive/20 active:bg-destructive/25",
        link: "rounded-none border-transparent bg-transparent px-0 text-primary underline-offset-4 hover:underline active:translate-y-0 active:scale-100 active:shadow-none",
      },
      size: {
        // xs: chip-sized; a lighter press shadow so it doesn't swallow 28px
        xs: "h-7 gap-1.5 px-3 text-xs [&_svg:not([class*='size-'])]:size-3.5 active:shadow-[inset_0_1px_3px_rgb(0_0_0/0.3)]",
        sm: "h-9 px-4",
        md: "h-[42px] px-[18px]",
        icon: "size-9 p-0",
        "icon-xs":
          "size-7 p-0 [&_svg:not([class*='size-'])]:size-3.5 active:shadow-[inset_0_1px_3px_rgb(0_0_0/0.3)]",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonProps = ButtonPrimitive.Props &
  VariantProps<typeof buttonVariants> & {
    /** Secondary only. Unset = auto (raised inside `[data-surface]`), "raised" forces it, "default" opts out. */
    surface?: SurfaceLook;
  };

function Button({ className, variant, size, surface, ...props }: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      data-variant={variant ?? "primary"}
      {...surfaceLook(surface)}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export type { ButtonProps };
export { Button, buttonVariants };
