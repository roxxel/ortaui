import { IconLoader2 } from "@tabler/icons-react";
import type * as React from "react";

import { cn } from "@/registry/ortaui/lib/utils";

const IOS_BLADES = [0, 45, 90, 135, 180, 225, 270, 315] as const;

type SpinnerProps = Omit<React.ComponentProps<"svg">, "stroke"> & {
  variant?: "default" | "ios";
  size?: string | number;
  stroke?: string | number;
};

function Spinner({
  className,
  variant = "default",
  size,
  stroke,
  ...props
}: SpinnerProps) {
  if (variant === "ios") {
    return (
      <svg
        data-slot="spinner"
        data-variant="ios"
        role="status"
        aria-label="Loading"
        viewBox="0 0 24 24"
        fill="currentColor"
        width={size}
        height={size}
        className={cn("size-4 shrink-0", className)}
        {...props}
      >
        {IOS_BLADES.map((deg, i) => (
          <rect
            key={deg}
            x="10.8"
            y="1.5"
            width="2.4"
            height="6.2"
            rx="1.2"
            transform={`rotate(${deg} 12 12)`}
            style={{
              animation: "spinner-fade 1s linear infinite",
              animationDelay: `${(i - IOS_BLADES.length) * 0.125}s`,
            }}
          />
        ))}
      </svg>
    );
  }

  return (
    <IconLoader2
      data-slot="spinner"
      data-variant="default"
      role="status"
      aria-label="Loading"
      size={size}
      stroke={stroke}
      className={cn("size-4 animate-spin", className)}
      {...props}
    />
  );
}

export { Spinner };
