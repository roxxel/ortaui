"use client";

import { Slider as SliderPrimitive } from "@base-ui/react/slider";

import {
  raisedOutline,
  type SurfaceLook,
  surfaceLook,
} from "@/registry/ortaui/lib/surface-look";
import { cn } from "@/registry/ortaui/lib/utils";

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  surface,
  ...props
}: SliderPrimitive.Root.Props & {
  /** Look on a surface: unset = auto (raised inside `[data-surface]`), "raised" forces it, "default" opts out. */
  surface?: SurfaceLook;
}) {
  const values = Array.isArray(value)
    ? value
    : Array.isArray(defaultValue)
      ? defaultValue
      : [min];

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      className={cn(
        "data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full",
        className,
      )}
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      thumbAlignment="edge"
      {...props}
    >
      <SliderPrimitive.Control className="relative flex w-full overflow-hidden rounded-full touch-none select-none items-center data-[disabled]:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-40 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col">
        <SliderPrimitive.Track
          data-slot="slider-track"
          {...surfaceLook(surface)}
          className={cn(
            "relative grow select-none overflow-hidden rounded-full bg-default data-[orientation=horizontal]:h-5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-5",
            raisedOutline,
          )}
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className="select-none rounded-full bg-primary data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
          />
        </SliderPrimitive.Track>
        {Array.from({ length: values.length }, (_, i) => (
          <SliderPrimitive.Thumb
            // biome-ignore lint/suspicious/noArrayIndexKey: thumbs are positional
            key={i}
            data-slot="slider-thumb"
            // The thumb is the end of the fill: a fill-coloured shell, flat on the
            // side the fill comes from, with the knob inset 3px. The control clips it.
            data-edge={values.length > 1 && i === 0 ? "start" : "end"}
            className={cn(
              "relative block h-5 w-8 shrink-0 select-none bg-primary outline-none data-[disabled]:pointer-events-none",
              "rounded-r-full data-[edge=start]:rounded-r-none data-[edge=start]:rounded-l-full",
              "data-[orientation=vertical]:h-8 data-[orientation=vertical]:w-5 data-[orientation=vertical]:rounded-none data-[orientation=vertical]:rounded-t-full data-[orientation=vertical]:data-[edge=start]:rounded-t-none data-[orientation=vertical]:data-[edge=start]:rounded-b-full",
              "before:absolute before:inset-[3px] before:rounded-full before:bg-primary-foreground before:shadow-sm",
              // press: only the knob shrinks; the shell stays flush with the fill
              "before:transition-transform before:duration-200 active:before:scale-90 active:before:duration-50",
              // keyboard focus: a thin ring around the knob, in the knob colour, 1px off it
              "focus-visible:before:outline-[1.5px] focus-visible:before:outline-offset-1 focus-visible:before:outline-primary-foreground",
            )}
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  );
}

export { Slider };
