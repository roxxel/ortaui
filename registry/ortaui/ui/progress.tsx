"use client";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import {
  raisedFill,
  raisedOutline,
  type SurfaceLook,
  surfaceLook,
} from "@/registry/ortaui/lib/surface-look";
import { cn } from "@/registry/ortaui/lib/utils";

/** Track and indicator are built in; put `ProgressLabel` / `ProgressValue` in the children. */
function Progress({
  className,
  children,
  value,
  surface,
  ...props
}: ProgressPrimitive.Root.Props & {
  /** Track look on a surface: unset = auto (raised inside `[data-surface]`), "raised" forces it, "default" opts out. */
  surface?: SurfaceLook;
}) {
  return (
    <ProgressPrimitive.Root
      value={value}
      data-slot="progress"
      className={cn(
        "flex w-full flex-wrap items-center gap-x-3 gap-y-2",
        className,
      )}
      {...props}
    >
      {children}
      <ProgressTrack surface={surface}>
        <ProgressIndicator />
      </ProgressTrack>
    </ProgressPrimitive.Root>
  );
}

function ProgressTrack({
  className,
  surface,
  ...props
}: ProgressPrimitive.Track.Props & {
  /** Look on a surface: unset = auto (raised inside `[data-surface]`), "raised" forces it, "default" opts out. */
  surface?: SurfaceLook;
}) {
  return (
    <ProgressPrimitive.Track
      data-slot="progress-track"
      {...surfaceLook(surface)}
      className={cn(
        "relative block h-2 w-full basis-full overflow-hidden rounded-full bg-default",
        // on a surface: page fill + a border drawn as an inset outline (keeps the indicator height)
        raisedFill,
        raisedOutline,
        className,
      )}
      {...props}
    />
  );
}

function ProgressIndicator({
  className,
  ...props
}: ProgressPrimitive.Indicator.Props) {
  return (
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      className={cn(
        "block h-full rounded-full bg-primary transition-[width] duration-300 ease-out-soft data-[indeterminate]:w-2/5 data-[indeterminate]:animate-[progress-indeterminate_1.4s_ease-in-out_infinite]",
        className,
      )}
      {...props}
    />
  );
}

function ProgressLabel({ className, ...props }: ProgressPrimitive.Label.Props) {
  return (
    <ProgressPrimitive.Label
      data-slot="progress-label"
      className={cn("font-medium text-sm", className)}
      {...props}
    />
  );
}

function ProgressValue({ className, ...props }: ProgressPrimitive.Value.Props) {
  return (
    <ProgressPrimitive.Value
      data-slot="progress-value"
      className={cn(
        "ml-auto font-normal text-muted-foreground text-sm tabular-nums",
        className,
      )}
      {...props}
    />
  );
}

export {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
};
