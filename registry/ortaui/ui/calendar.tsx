"use client";

import {
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
} from "@tabler/icons-react";
import * as React from "react";
import {
  type ChevronProps,
  type DayButton,
  DayPicker,
  getDefaultClassNames,
  type RootProps,
  type WeekNumberProps,
} from "react-day-picker";

import { cn } from "@/registry/ortaui/lib/utils";
import { Button, buttonVariants } from "@/registry/ortaui/ui/button";

type CalendarProps = React.ComponentProps<typeof DayPicker> & {
  /** Variant of the month navigation buttons. */
  buttonVariant?: React.ComponentProps<typeof Button>["variant"];
};

/**
 * react-day-picker styled like the rest of Ortaui: rounded-xl day cells,
 * selected = primary, range middle = accent, today marked with a dot and an
 * accent fill, pill ghost navigation.
 */
function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "ghost",
  locale,
  formatters,
  components,
  ...props
}: CalendarProps) {
  const defaultClassNames = getDefaultClassNames();

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(
        "group/calendar bg-surface p-3 [--cell-radius:var(--radius-xl)] [--cell-size:--spacing(9)] in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent",
        String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
        String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
        className,
      )}
      captionLayout={captionLayout}
      locale={locale}
      formatters={{
        formatMonthDropdown: (date) =>
          date.toLocaleString(locale?.code, { month: "short" }),
        ...formatters,
      }}
      classNames={{
        root: cn("w-fit", defaultClassNames.root),
        months: cn(
          "relative flex flex-col gap-4 md:flex-row",
          defaultClassNames.months,
        ),
        month: cn("flex w-full flex-col gap-4", defaultClassNames.month),
        nav: cn(
          "absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1",
          defaultClassNames.nav,
        ),
        button_previous: cn(
          buttonVariants({ variant: buttonVariant, size: "icon" }),
          "size-(--cell-size) p-0 select-none aria-disabled:opacity-50",
          defaultClassNames.button_previous,
        ),
        button_next: cn(
          buttonVariants({ variant: buttonVariant, size: "icon" }),
          "size-(--cell-size) p-0 select-none aria-disabled:opacity-50",
          defaultClassNames.button_next,
        ),
        month_caption: cn(
          "flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)",
          defaultClassNames.month_caption,
        ),
        dropdowns: cn(
          "flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium",
          defaultClassNames.dropdowns,
        ),
        dropdown_root: cn(
          "relative rounded-full border border-border has-[select:focus-visible]:outline-[1.5px] has-[select:focus-visible]:outline-offset-2 has-[select:focus-visible]:outline-focus",
          defaultClassNames.dropdown_root,
        ),
        dropdown: cn(
          "absolute inset-0 bg-overlay opacity-0",
          defaultClassNames.dropdown,
        ),
        caption_label: cn(
          "font-medium select-none",
          captionLayout === "label"
            ? "text-sm"
            : "flex items-center gap-1 whitespace-nowrap rounded-full py-1.5 pr-2 pl-3 text-sm [&>svg]:size-3.5 [&>svg]:text-muted-foreground",
          defaultClassNames.caption_label,
        ),
        month_grid: cn("w-full border-collapse", defaultClassNames.month_grid),
        weekdays: cn("flex", defaultClassNames.weekdays),
        weekday: cn(
          "flex-1 text-xs font-medium tracking-wide text-muted-foreground/80 select-none",
          defaultClassNames.weekday,
        ),
        week: cn("mt-1 flex w-full", defaultClassNames.week),
        week_number_header: cn(
          "w-(--cell-size) select-none",
          defaultClassNames.week_number_header,
        ),
        week_number: cn(
          "text-xs text-muted-foreground select-none",
          defaultClassNames.week_number,
        ),
        day: cn(
          "group/day relative aspect-square h-full w-full p-0 text-center select-none",
          // range ends: accent fills the half-cell towards the middle, behind the primary pill
          "has-[[data-range-start=true]:not([data-range-end=true])]:after:absolute has-[[data-range-start=true]:not([data-range-end=true])]:after:inset-y-0 has-[[data-range-start=true]:not([data-range-end=true])]:after:end-0 has-[[data-range-start=true]:not([data-range-end=true])]:after:w-1/2 has-[[data-range-start=true]:not([data-range-end=true])]:after:bg-default-hover",
          "has-[[data-range-end=true]:not([data-range-start=true])]:after:absolute has-[[data-range-end=true]:not([data-range-start=true])]:after:inset-y-0 has-[[data-range-end=true]:not([data-range-start=true])]:after:start-0 has-[[data-range-end=true]:not([data-range-start=true])]:after:w-1/2 has-[[data-range-end=true]:not([data-range-start=true])]:after:bg-default-hover",
          defaultClassNames.day,
        ),
        range_start: cn("isolate z-0", defaultClassNames.range_start),
        range_middle: cn(defaultClassNames.range_middle),
        range_end: cn("isolate z-0", defaultClassNames.range_end),
        today: cn(defaultClassNames.today),
        outside: cn(
          "text-muted-foreground aria-selected:text-muted-foreground",
          defaultClassNames.outside,
        ),
        disabled: cn(
          "text-muted-foreground opacity-50",
          defaultClassNames.disabled,
        ),
        hidden: cn("invisible", defaultClassNames.hidden),
        ...classNames,
      }}
      components={{
        Root: CalendarRoot,
        Chevron: CalendarChevron,
        DayButton: CalendarDayButton,
        WeekNumber: CalendarWeekNumber,
        ...components,
      }}
      {...props}
    />
  );
}

const CalendarRoot = ({ className, rootRef, ...props }: RootProps) => (
  <div data-slot="calendar" ref={rootRef} className={className} {...props} />
);

const CalendarChevron = ({
  className,
  orientation,
  ...props
}: ChevronProps) => {
  const Icon =
    orientation === "left"
      ? IconChevronLeft
      : orientation === "right"
        ? IconChevronRight
        : IconChevronDown;
  return <Icon className={cn("size-4", className)} {...props} />;
};

const CalendarWeekNumber = ({ children, ...props }: WeekNumberProps) => (
  <td {...props}>
    <div className="flex size-(--cell-size) items-center justify-center text-center">
      {children}
    </div>
  </td>
);

function CalendarDayButton({
  className,
  day,
  modifiers,
  ...props
}: React.ComponentProps<typeof DayButton>) {
  const ref = React.useRef<HTMLButtonElement>(null);
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus();
  }, [modifiers.focused]);

  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      data-day={day.isoDate}
      data-today={modifiers.today}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      className={cn(
        "relative isolate z-10 flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 rounded-(--cell-radius) border-0 font-normal leading-none [&>span]:text-xs [&>span]:opacity-70",
        // today: accent fill and a dot
        "data-[today=true]:bg-default-hover data-[today=true]:font-medium data-[today=true]:after:absolute data-[today=true]:after:bottom-1.5 data-[today=true]:after:size-1 data-[today=true]:after:rounded-full data-[today=true]:after:bg-current",
        // selected: primary
        "data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground data-[selected-single=true]:hover:bg-primary data-[selected-single=true]:hover:brightness-[1.06]",
        "data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[range-start=true]:hover:bg-primary data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-end=true]:hover:bg-primary",
        // range middle: accent, square so the band is continuous
        "data-[range-middle=true]:rounded-none data-[range-middle=true]:bg-default-hover data-[range-middle=true]:text-foreground",
        "group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:outline-[1.5px] group-data-[focused=true]/day:outline-offset-2 group-data-[focused=true]/day:outline-focus",
        className,
      )}
      {...props}
    />
  );
}

export type { CalendarProps };
export { Calendar, CalendarDayButton };
