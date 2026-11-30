"use client";

import { IconCalendar } from "@tabler/icons-react";
import * as React from "react";
import type { DateRange } from "react-day-picker";

import {
  type SurfaceLook,
  surfaceLook,
} from "@/registry/ortaui/lib/surface-look";
import { cn } from "@/registry/ortaui/lib/utils";
import { Calendar, type CalendarProps } from "@/registry/ortaui/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/ortaui/ui/popover";

/** Same pill as the Select trigger. */
const triggerClassName = [
  "group inline-flex min-h-[38px] w-60 cursor-pointer select-none items-center justify-start gap-2 whitespace-nowrap rounded-full border border-border bg-surface py-0 pr-4 pl-4 text-foreground text-sm font-medium",
  "transition-[background-color,border-color] duration-200 hover:bg-default-hover data-[popup-open]:bg-default-hover",
  // on a surface, muted would melt into the panel: hover and open step to accent
  "in-data-[surface]:not-in-data-[panel]:not-data-[surface-look=default]:hover:bg-default-hover in-data-[surface]:not-in-data-[panel]:not-data-[surface-look=default]:data-[popup-open]:bg-default-hover data-[surface-look=raised]:hover:bg-default-hover data-[surface-look=raised]:data-[popup-open]:bg-default-hover",
  "outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-focus",
  "data-[placeholder]:text-muted-foreground aria-invalid:border-destructive disabled:cursor-not-allowed disabled:opacity-50",
].join(" ");

const defaultFormat = (date: Date) =>
  date.toLocaleDateString(undefined, { dateStyle: "medium" });

type CommonProps = {
  placeholder?: string;
  disabled?: boolean;
  /** Renders a hidden input with the ISO date (YYYY-MM-DD) for native form posts. */
  name?: string;
  className?: string;
  /** Hover fill on a surface: unset = auto (accent inside `[data-surface]`), "raised" forces it, "default" opts out. */
  surface?: SurfaceLook;
  /** Extra Calendar props (disabled days, locale, captionLayout, ...). */
  calendarProps?: Omit<CalendarProps, "mode" | "selected" | "onSelect">;
  "aria-label"?: string;
  "aria-invalid"?: boolean;
};

const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

type DatePickerProps = CommonProps & {
  value?: Date;
  defaultValue?: Date;
  onValueChange?: (value: Date | undefined) => void;
  /** Formats the trigger label. */
  format?: (date: Date) => string;
};

/** Select-like trigger that opens a single-date Calendar in a popover. */
function DatePicker({
  value,
  defaultValue,
  onValueChange,
  format = defaultFormat,
  placeholder = "Pick a date",
  disabled,
  name,
  className,
  surface,
  calendarProps,
  "aria-label": ariaLabel,
  "aria-invalid": ariaInvalid,
}: DatePickerProps) {
  const [inner, setInner] = React.useState<Date | undefined>(defaultValue);
  const [open, setOpen] = React.useState(false);
  const date = value !== undefined ? value : inner;
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        data-slot="date-picker-trigger"
        {...surfaceLook(surface)}
        data-placeholder={date ? undefined : ""}
        disabled={disabled}
        aria-label={ariaLabel}
        aria-invalid={ariaInvalid}
        className={cn(triggerClassName, className)}
      >
        <IconCalendar aria-hidden className="size-4 text-muted-foreground/80" />
        {date ? format(date) : placeholder}
      </PopoverTrigger>
      {name ? (
        <input type="hidden" name={name} value={date ? iso(date) : ""} />
      ) : null}
      <PopoverContent className="w-auto p-0">
        <Calendar
          {...calendarProps}
          mode="single"
          selected={date}
          defaultMonth={date ?? calendarProps?.defaultMonth}
          onSelect={(next) => {
            setInner(next);
            onValueChange?.(next);
            if (next) setOpen(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}

type DateRangePickerProps = CommonProps & {
  value?: DateRange;
  defaultValue?: DateRange;
  onValueChange?: (value: DateRange | undefined) => void;
  format?: (date: Date) => string;
  /** Months shown side by side (stacked under md). */
  numberOfMonths?: number;
};

/** Same trigger, opening a range Calendar. Stays open until you click away. */
function DateRangePicker({
  value,
  defaultValue,
  onValueChange,
  format = defaultFormat,
  placeholder = "Pick a date range",
  numberOfMonths = 2,
  disabled,
  name,
  className,
  surface,
  calendarProps,
  "aria-label": ariaLabel,
  "aria-invalid": ariaInvalid,
}: DateRangePickerProps) {
  const [inner, setInner] = React.useState<DateRange | undefined>(defaultValue);
  const range = value !== undefined ? value : inner;
  const label = range?.from
    ? range.to
      ? `${format(range.from)} - ${format(range.to)}`
      : format(range.from)
    : undefined;
  return (
    <Popover>
      <PopoverTrigger
        data-slot="date-picker-trigger"
        {...surfaceLook(surface)}
        data-placeholder={label ? undefined : ""}
        disabled={disabled}
        aria-label={ariaLabel}
        aria-invalid={ariaInvalid}
        className={cn(triggerClassName, "w-auto min-w-60", className)}
      >
        <IconCalendar aria-hidden className="size-4 text-muted-foreground/80" />
        {label ?? placeholder}
      </PopoverTrigger>
      {name && range?.from ? (
        <>
          <input type="hidden" name={`${name}-from`} value={iso(range.from)} />
          <input
            type="hidden"
            name={`${name}-to`}
            value={range.to ? iso(range.to) : ""}
          />
        </>
      ) : null}
      <PopoverContent className="w-auto p-0">
        <Calendar
          {...calendarProps}
          mode="range"
          numberOfMonths={numberOfMonths}
          selected={range}
          defaultMonth={range?.from ?? calendarProps?.defaultMonth}
          onSelect={(next) => {
            setInner(next);
            onValueChange?.(next);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}

export type { DatePickerProps, DateRangePickerProps };
export { DatePicker, DateRangePicker };
