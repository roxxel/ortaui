import {
  AppBarDemo,
  CalendarDropdownDemo,
  CalendarRangeDemo,
  CalendarSingleDemo,
  ComboboxBasicDemo,
  ComboboxChipsSurfaceDemo,
  ComboboxGroupedDemo,
  ComboboxMultipleDemo,
  ComboboxPopupInputDemo,
  ComboboxStatesDemo,
  LightboxDemo,
  SearchControlledDemo,
} from "@/components/docs/extras-demos";
import { Preview, type PropRow, surfaceProp } from "@/components/docs/preview";
import type { Doc } from "@/content/components";
import { Calendar } from "@/registry/ortaui/ui/calendar";
import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/registry/ortaui/ui/carousel";
import { DatePicker, DateRangePicker } from "@/registry/ortaui/ui/date-picker";
import { DirectionProvider } from "@/registry/ortaui/ui/direction";
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/registry/ortaui/ui/native-select";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/registry/ortaui/ui/resizable";
import { SearchInput } from "@/registry/ortaui/ui/search-input";
import { Slider } from "@/registry/ortaui/ui/slider";
import { Surface } from "@/registry/ortaui/ui/surface";
import { Tabs, TabsList, TabsTrigger } from "@/registry/ortaui/ui/tabs";

const className: PropRow = {
  name: "className",
  type: "string",
  description: "Merged with the component classes via cn().",
};

const slide = (n: number) => (
  <div className="grid aspect-[16/9] place-items-center rounded-2xl border border-border bg-surface-secondary text-2xl font-medium tabular-nums">
    {n}
  </div>
);

const slides = [1, 2, 3, 4, 5];

const panel = (label: string, className = "") => (
  <div
    className={`flex size-full items-center justify-center p-4 text-sm font-medium text-muted-foreground ${className}`}
  >
    {label}
  </div>
);

const calendarPropRows: PropRow[] = [
  {
    name: "mode",
    type: '"single" | "multiple" | "range"',
    description: "Selection model; pair with selected / onSelect.",
  },
  {
    name: "captionLayout",
    type: '"label" | "dropdown" | "dropdown-months" | "dropdown-years"',
    default: '"label"',
    description: "Month caption as text or native dropdowns.",
  },
  {
    name: "numberOfMonths",
    type: "number",
    default: "1",
    description: "Months side by side (stacked under md).",
  },
  {
    name: "buttonVariant",
    type: "ButtonProps['variant']",
    default: '"ghost"',
    description: "Variant of the month navigation buttons.",
  },
  {
    name: "disabled / hidden",
    type: "Matcher | Matcher[]",
    description: "react-day-picker matchers for days to disable or hide.",
  },
];

export const extrasDocs: Doc[] = [
  {
    slug: "calendar",
    title: "Calendar",
    description:
      "A calendar that allows users to select a date or a range of dates.",
    notes: ["Built using React DayPicker."],
    previews: (
      <>
        <Preview title="Single">
          <CalendarSingleDemo />
        </Preview>
        <Preview title="Range, two months">
          <CalendarRangeDemo />
        </Preview>
        <Preview title="Dropdown caption, weekends disabled">
          <CalendarDropdownDemo />
        </Preview>
        <Preview title="Outside days hidden, week numbers" className="flex">
          <Calendar
            mode="single"
            showOutsideDays={false}
            showWeekNumber
            defaultMonth={new Date(2026, 10)}
            className="rounded-3xl border border-border"
          />
        </Preview>
      </>
    ),
    props: [...calendarPropRows, className],
  },
  {
    slug: "date-picker",
    title: "Date Picker",
    description: "A date picker with single and range selection.",
    notes: [
      "Exports `DatePicker` and `DateRangePicker`, which open a Calendar in a popover.",
    ],
    previews: (
      <>
        <Preview title="Single">
          <DatePicker aria-label="Date" />
          <DatePicker
            aria-label="Date with value"
            defaultValue={new Date(2026, 10, 12)}
          />
        </Preview>
        <Preview title="Range">
          <DateRangePicker
            aria-label="Date range"
            defaultValue={{
              from: new Date(2026, 10, 9),
              to: new Date(2026, 10, 16),
            }}
          />
        </Preview>
        <Preview title="Disabled and invalid">
          <DatePicker disabled aria-label="Disabled date" />
          <DatePicker aria-invalid aria-label="Invalid date" />
        </Preview>
        <Preview title="On a surface" className="grid gap-3">
          <Surface className="flex flex-wrap items-center gap-3">
            <DatePicker aria-label="Surface date" />
            <DateRangePicker aria-label="Surface range" />
          </Surface>
        </Preview>
      </>
    ),
    props: [
      surfaceProp,
      {
        name: "value / defaultValue",
        type: "Date | DateRange",
        description:
          "Controlled or uncontrolled. DateRange is { from?, to? } from react-day-picker.",
      },
      {
        name: "onValueChange",
        type: "(value) => void",
        description: "Called when the selection changes.",
      },
      {
        name: "format",
        type: "(date: Date) => string",
        default: "medium date",
        description: "Formats the trigger label.",
      },
      {
        name: "placeholder",
        type: "string",
        description: "Trigger text while empty.",
      },
      {
        name: "name",
        type: "string",
        description:
          "Adds hidden ISO inputs (name, or name-from and name-to for a range).",
      },
      {
        name: "calendarProps",
        type: "CalendarProps",
        description: "Forwarded to Calendar (disabled days, locale, caption).",
      },
      {
        name: "numberOfMonths",
        type: "number",
        default: "2",
        description: "DateRangePicker only.",
      },
    ],
  },
  {
    slug: "carousel",
    title: "Carousel",
    description: "A carousel with motion and swipe built using Embla.",
    notes: ["Arrow keys scroll while it has focus."],
    previews: (
      <>
        <Preview title="Default" className="block px-16">
          <Carousel className="mx-auto w-full max-w-sm">
            <CarouselContent>
              {slides.map((n) => (
                <CarouselItem key={n}>{slide(n)}</CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </Preview>
        <Preview title="With dots, several per view" className="block px-16">
          <Carousel
            opts={{ align: "start", loop: true }}
            className="mx-auto w-full max-w-md"
          >
            <CarouselContent>
              {slides.map((n) => (
                <CarouselItem key={n} className="basis-1/2 md:basis-1/3">
                  {slide(n)}
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
            <CarouselDots className="mt-4" />
          </Carousel>
        </Preview>
        <Preview title="Vertical" className="flex justify-center py-16">
          <Carousel
            orientation="vertical"
            opts={{ align: "start" }}
            className="w-full max-w-48"
          >
            <CarouselContent className="h-40">
              {slides.map((n) => (
                <CarouselItem key={n} className="basis-1/2">
                  {slide(n)}
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </Preview>
      </>
    ),
    props: [
      {
        name: "opts",
        type: "EmblaOptionsType",
        description: "embla options (align, loop, slidesToScroll ...).",
      },
      {
        name: "plugins",
        type: "EmblaPluginType[]",
        description: "embla plugins (autoplay ...).",
      },
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        default: '"horizontal"',
        description: "Scroll axis.",
      },
      {
        name: "setApi",
        type: "(api: CarouselApi) => void",
        description: "Receives the embla API.",
      },
      {
        name: "CarouselDots",
        type: "component",
        description:
          "One dot per snap point; the current dot stretches into a pill.",
      },
    ],
  },
  {
    slug: "resizable",
    title: "Resizable",
    description:
      "Accessible resizable panel groups and layouts with keyboard support.",
    notes: ["Built using react-resizable-panels."],
    previews: (
      <>
        <Preview title="Horizontal with grip" className="block">
          <ResizablePanelGroup
            orientation="horizontal"
            className="h-40 rounded-3xl border border-border"
          >
            <ResizablePanel defaultSize="40%">{panel("One")}</ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize="60%">{panel("Two")}</ResizablePanel>
          </ResizablePanelGroup>
        </Preview>
        <Preview title="Vertical and nested, plain handle" className="block">
          <ResizablePanelGroup
            orientation="horizontal"
            className="h-64 rounded-3xl border border-border"
          >
            <ResizablePanel defaultSize="30%" minSize="15%">
              {panel("Sidebar")}
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel defaultSize="70%">
              <ResizablePanelGroup orientation="vertical">
                <ResizablePanel defaultSize="60%">
                  {panel("Header")}
                </ResizablePanel>
                <ResizableHandle withHandle />
                <ResizablePanel defaultSize="40%">
                  {panel("Content")}
                </ResizablePanel>
              </ResizablePanelGroup>
            </ResizablePanel>
          </ResizablePanelGroup>
        </Preview>
      </>
    ),
    props: [
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        default: '"horizontal"',
        description: "On ResizablePanelGroup.",
      },
      {
        name: "defaultSize / minSize / maxSize",
        type: "number | string",
        description:
          'On ResizablePanel. Numbers are pixels, strings are percent ("40%").',
      },
      {
        name: "withHandle",
        type: "boolean",
        description: "ResizableHandle: show a pill grip.",
      },
    ],
  },
  {
    slug: "lightbox",
    title: "Lightbox",
    description: "Displays images full screen with navigation between them.",
    notes: ["Arrow keys cycle through images and wrap around."],
    previews: (
      <>
        <Preview title="Stage only">
          <LightboxDemo />
        </Preview>
        <Preview title="With info panel">
          <LightboxDemo withInfo />
        </Preview>
      </>
    ),
    props: [
      {
        name: "open / onOpenChange",
        type: "boolean / (open) => void",
        description: "Controlled open state.",
      },
      {
        name: "title",
        type: "string",
        description: "Accessible name (visually hidden).",
      },
      {
        name: "index / onIndexChange",
        type: "number / (index) => void",
        description: "Current item, 0-based.",
      },
      {
        name: "count",
        type: "number",
        description: "Total items; prev/next and arrow keys wrap.",
      },
      {
        name: "info",
        type: "ReactNode",
        description: "Side panel content. Omit for a stage-only lightbox.",
      },
      {
        name: "children",
        type: "ReactNode",
        description: "The stage: render the current item.",
      },
    ],
  },
  {
    slug: "app-bar",
    title: "App Bar",
    description:
      "A top bar for an app or site with logo, navigation, search and actions.",
    notes: [
      "Below the `md` breakpoint the navigation becomes a menu button that opens a sheet.",
    ],
    previews: (
      <Preview title="Full" className="flex">
        <AppBarDemo />
      </Preview>
    ),
    props: [
      {
        name: "logo / nav / search / actions",
        type: "ReactNode",
        description: "Slots. Every one is optional.",
      },
      {
        name: "AppBarNav",
        type: "component",
        description:
          "Wrap AppBarNavLinks. Renders them inline and, under md, in a sheet. menuLabel names the menu button.",
      },
      {
        name: "AppBarNavLink active",
        type: "boolean",
        description:
          "Marks the current page (aria-current, highlight rests here). Accepts render for router links.",
      },
      className,
    ],
  },
  {
    slug: "search-input",
    title: "Search Input",
    description:
      "A search field with a clear button and an optional shortcut hint.",
    previews: (
      <>
        <Preview title="Default" className="grid max-w-sm gap-3">
          <SearchInput placeholder="Search" aria-label="Search" />
          <SearchInput
            placeholder="Search"
            shortcut="⌘K"
            aria-label="Search with shortcut"
          />
        </Preview>
        <Preview title="Controlled, with clear" className="block">
          <SearchControlledDemo />
        </Preview>
        <Preview title="Disabled and invalid" className="grid max-w-sm gap-3">
          <SearchInput disabled placeholder="Search" aria-label="Disabled" />
          <SearchInput aria-invalid defaultValue="oops" aria-label="Invalid" />
        </Preview>
        <Preview title="On a surface" className="grid gap-3">
          <Surface className="grid max-w-sm gap-3">
            <SearchInput
              placeholder="Auto: raised on a surface"
              shortcut="⌘K"
              aria-label="Surface search"
            />
            <SearchInput
              surface="default"
              placeholder="surface=default opts out"
              aria-label="Default search"
            />
          </Surface>
          <SearchInput
            surface="raised"
            placeholder="surface=raised off a surface"
            className="max-w-sm"
            wrapperClassName="max-w-sm"
            aria-label="Raised search"
          />
        </Preview>
      </>
    ),
    props: [
      surfaceProp,
      {
        name: "value / defaultValue / onValueChange",
        type: "string / string / (value) => void",
        description: "Controlled or uncontrolled value.",
      },
      {
        name: "clearable",
        type: "boolean",
        default: "true",
        description: "Show the clear button while there is text.",
      },
      {
        name: "onClear",
        type: "() => void",
        description: "Called after the clear button empties the field.",
      },
      {
        name: "shortcut",
        type: "string",
        description: "Hint shown while empty, e.g. ⌘K. Display only.",
      },
      {
        name: "wrapperClassName",
        type: "string",
        description: "Classes for the pill; className goes to the input.",
      },
    ],
  },
  {
    slug: "combobox",
    title: "Combobox",
    description: "Autocomplete input with a list of suggestions.",
    notes: [
      "Supports single and multiple selection; multiple selections show as chips.",
    ],
    previews: (
      <>
        <Preview title="Single">
          <ComboboxBasicDemo />
          <ComboboxBasicDemo showClear />
        </Preview>
        <Preview title="Grouped">
          <ComboboxGroupedDemo />
        </Preview>
        <Preview title="Input inside the popup">
          <ComboboxPopupInputDemo />
        </Preview>
        <Preview title="Multiple (chips)" className="block">
          <ComboboxMultipleDemo />
        </Preview>
        <Preview title="Disabled and invalid">
          <ComboboxStatesDemo />
        </Preview>
        <Preview title="On a surface" className="grid gap-3">
          <Surface className="flex flex-wrap gap-3">
            <ComboboxBasicDemo />
            <ComboboxChipsSurfaceDemo />
          </Surface>
        </Preview>
      </>
    ),
    props: [
      surfaceProp,
      {
        name: "items",
        type: "T[] | { value, items }[]",
        description: "Root: items to filter and render (flat or grouped).",
      },
      {
        name: "multiple",
        type: "boolean",
        description:
          "Root: several values. Use ComboboxChips, ComboboxChip and ComboboxChipsInput.",
      },
      {
        name: "value / defaultValue / onValueChange",
        type: "T | T[]",
        description: "Controlled or uncontrolled value (Base UI).",
      },
      {
        name: "showTrigger / showClear",
        type: "boolean",
        default: "true / false",
        description: "ComboboxInput: chevron and clear buttons.",
      },
      {
        name: "anchor",
        type: "RefObject",
        description:
          "ComboboxContent: position against the chips field; get the ref from useComboboxAnchor().",
      },
    ],
  },
  {
    slug: "native-select",
    title: "Native Select",
    description: "A styled native HTML select element.",
    notes: [
      "Use it where the platform picker is the better choice, such as on mobile or for long lists.",
    ],
    previews: (
      <>
        <Preview title="Default and small">
          <NativeSelect aria-label="Fruit" defaultValue="">
            <NativeSelectOption value="" disabled>
              Select a fruit
            </NativeSelectOption>
            <NativeSelectOption value="apple">Apple</NativeSelectOption>
            <NativeSelectOption value="banana">Banana</NativeSelectOption>
          </NativeSelect>
          <NativeSelect aria-label="Small" size="sm">
            <NativeSelectOption value="a">Small</NativeSelectOption>
            <NativeSelectOption value="b">Other</NativeSelectOption>
          </NativeSelect>
        </Preview>
        <Preview title="Groups">
          <NativeSelect aria-label="Role">
            <NativeSelectOptGroup label="Team">
              <NativeSelectOption value="eng">Engineering</NativeSelectOption>
              <NativeSelectOption value="design">Design</NativeSelectOption>
            </NativeSelectOptGroup>
            <NativeSelectOptGroup label="Other">
              <NativeSelectOption value="ops">Operations</NativeSelectOption>
            </NativeSelectOptGroup>
          </NativeSelect>
        </Preview>
        <Preview title="Disabled and invalid">
          <NativeSelect aria-label="Disabled" disabled>
            <NativeSelectOption>Disabled</NativeSelectOption>
          </NativeSelect>
          <NativeSelect aria-label="Invalid" aria-invalid>
            <NativeSelectOption>Invalid</NativeSelectOption>
          </NativeSelect>
        </Preview>
        <Preview title="On a surface" className="grid gap-3">
          <Surface className="flex flex-wrap gap-3">
            <NativeSelect aria-label="Surface select">
              <NativeSelectOption>Raised on a surface</NativeSelectOption>
            </NativeSelect>
          </Surface>
        </Preview>
      </>
    ),
    props: [
      surfaceProp,
      {
        name: "size",
        type: '"default" | "sm"',
        default: '"default"',
        description: "42px or 36px tall.",
      },
      {
        name: "className",
        type: "string",
        description: "Applied to the wrapper (set widths here).",
      },
    ],
  },
  {
    slug: "direction",
    title: "Direction",
    description:
      "A provider component that sets the text direction for your application.",
    notes: ["Set `dir` on your markup too."],
    previews: (
      <Preview title="Right to left" className="block">
        <DirectionProvider direction="rtl">
          <div dir="rtl" className="grid max-w-sm gap-4">
            <Tabs defaultValue="a">
              <TabsList>
                <TabsTrigger value="a">One</TabsTrigger>
                <TabsTrigger value="b">Two</TabsTrigger>
                <TabsTrigger value="c">Three</TabsTrigger>
              </TabsList>
            </Tabs>
            <Slider defaultValue={[30]} aria-label="Volume" />
          </div>
        </DirectionProvider>
      </Preview>
    ),
    props: [
      {
        name: "direction",
        type: '"ltr" | "rtl"',
        default: '"ltr"',
        description: "DirectionProvider: direction for Base UI descendants.",
      },
      {
        name: "useDirection()",
        type: "() => { direction }",
        description: "Reads the current direction.",
      },
    ],
  },
];
