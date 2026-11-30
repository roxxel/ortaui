"use client";

import { IconBell, IconPlus } from "@tabler/icons-react";
import * as React from "react";
import type { DateRange } from "react-day-picker";
import { AppBar, AppBarNav, AppBarNavLink } from "@/registry/ortaui/ui/app-bar";
import { Badge } from "@/registry/ortaui/ui/badge";
import { Button } from "@/registry/ortaui/ui/button";
import { Calendar } from "@/registry/ortaui/ui/calendar";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
} from "@/registry/ortaui/ui/combobox";
import { Lightbox } from "@/registry/ortaui/ui/lightbox";
import { SearchInput } from "@/registry/ortaui/ui/search-input";

export const frameworks = [
  "Next.js",
  "SvelteKit",
  "Nuxt.js",
  "Remix",
  "Astro",
  "Eleventy",
];

const groupedItems = [
  { value: "Frontend", items: ["React", "Svelte", "Vue", "Solid"] },
  { value: "Backend", items: ["Node", "Deno", "Bun"] },
];

/** Controlled single and range Calendars. */
export function CalendarSingleDemo() {
  const [date, setDate] = React.useState<Date | undefined>(
    new Date(2026, 10, 12),
  );
  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      defaultMonth={date}
      className="rounded-3xl border border-border"
    />
  );
}

export function CalendarRangeDemo() {
  const [range, setRange] = React.useState<DateRange | undefined>({
    from: new Date(2026, 10, 9),
    to: new Date(2026, 10, 16),
  });
  return (
    <Calendar
      mode="range"
      selected={range}
      onSelect={setRange}
      defaultMonth={range?.from}
      numberOfMonths={2}
      className="rounded-3xl border border-border"
    />
  );
}

export function CalendarDropdownDemo() {
  const [date, setDate] = React.useState<Date | undefined>(
    new Date(2026, 10, 12),
  );
  return (
    <Calendar
      mode="single"
      captionLayout="dropdown"
      startMonth={new Date(2020, 0)}
      endMonth={new Date(2030, 11)}
      selected={date}
      onSelect={setDate}
      defaultMonth={date}
      disabled={{ dayOfWeek: [0, 6] }}
      className="rounded-3xl border border-border"
    />
  );
}

/** Lightbox over a few inline SVG scenes, with and without an info panel. */
const scenes = [
  ["#3548fe", "#8f9bff", "Dusk"],
  ["#0e9f8e", "#3fcfbd", "Lagoon"],
  ["#c43d8f", "#ee7ab8", "Bloom"],
].map(([a, b, name]) => ({
  name,
  src: `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 100"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="160" height="100" fill="url(#g)"/><circle cx="116" cy="34" r="16" fill="#fff" opacity=".7"/></svg>`,
  )}`,
}));

export function LightboxDemo({ withInfo }: { withInfo?: boolean }) {
  const [open, setOpen] = React.useState(false);
  const [index, setIndex] = React.useState(0);
  const scene = scenes[index];
  return (
    <>
      {scenes.map((s, i) => (
        <button
          key={s.name}
          type="button"
          aria-label={`Open ${s.name}`}
          onClick={() => {
            setIndex(i);
            setOpen(true);
          }}
          className="cursor-pointer overflow-hidden rounded-2xl outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          {/* biome-ignore lint/performance/noImgElement: inline demo image */}
          <img src={s.src} alt="" className="block h-20 w-32 object-cover" />
        </button>
      ))}
      <Lightbox
        open={open}
        onOpenChange={setOpen}
        title="Gallery"
        index={index}
        onIndexChange={setIndex}
        count={scenes.length}
        info={
          withInfo ? (
            <>
              <h2 className="text-xl font-medium tracking-tight">
                {scene.name}
              </h2>
              <p className="text-sm text-muted-foreground">
                Arrow keys cycle, Escape closes.
              </p>
              <div className="flex gap-2">
                <Badge>SVG</Badge>
                <Badge>16:10</Badge>
              </div>
            </>
          ) : undefined
        }
      >
        {/* biome-ignore lint/performance/noImgElement: inline demo image */}
        <img src={scene.src} alt={scene.name} />
      </Lightbox>
    </>
  );
}

const filler = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const links = ["Overview", "Components", "Motion", "Changelog"];

/** AppBar inside a scrolling frame so its sticky behaviour is visible. */
export function AppBarDemo() {
  const [active, setActive] = React.useState("Components");
  return (
    <div className="relative h-72 w-full overflow-auto rounded-2xl border border-border bg-surface">
      <AppBar
        logo="ortaui"
        nav={
          <AppBarNav>
            {links.map((l) => (
              <AppBarNavLink
                key={l}
                href={`#${l}`}
                active={l === active}
                onClick={(e) => {
                  e.preventDefault();
                  setActive(l);
                }}
              >
                {l}
              </AppBarNavLink>
            ))}
          </AppBarNav>
        }
        search={<SearchInput placeholder="Search" shortcut="⌘K" />}
        actions={
          <>
            <Button variant="ghost" size="icon" aria-label="Notifications">
              <IconBell aria-hidden className="size-4" />
            </Button>
            <Button size="sm">
              <IconPlus aria-hidden className="size-4" /> New
            </Button>
          </>
        }
      />
      <div className="grid gap-3 p-6 text-sm font-medium text-muted-foreground">
        <p>Page content. Scroll: the bar stays, blurred over the page.</p>
        {filler.map((n) => (
          <p key={n}>Line {n}</p>
        ))}
      </div>
    </div>
  );
}

export function SearchControlledDemo() {
  const [q, setQ] = React.useState("quiet");
  return (
    <div className="grid w-full max-w-sm gap-2">
      <SearchInput
        value={q}
        onValueChange={setQ}
        placeholder="Search components"
        aria-label="Controlled search"
      />
      <span className="text-sm text-muted-foreground">Query: "{q}"</span>
    </div>
  );
}

/** Combobox demos. */
export function ComboboxBasicDemo({ showClear }: { showClear?: boolean }) {
  return (
    <Combobox items={frameworks}>
      <ComboboxInput
        placeholder="Select a framework"
        aria-label="Framework"
        showClear={showClear}
        className="w-60"
      />
      <ComboboxContent>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}

export function ComboboxGroupedDemo() {
  return (
    <Combobox items={groupedItems}>
      <ComboboxInput
        placeholder="Pick a tool"
        aria-label="Tool"
        className="w-60"
      />
      <ComboboxContent>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(group: (typeof groupedItems)[number], index: number) => (
            <React.Fragment key={group.value}>
              <ComboboxGroup items={group.items}>
                <ComboboxLabel>{group.value}</ComboboxLabel>
                <ComboboxCollection>
                  {(item: string) => (
                    <ComboboxItem key={item} value={item}>
                      {item}
                    </ComboboxItem>
                  )}
                </ComboboxCollection>
              </ComboboxGroup>
              {index < groupedItems.length - 1 ? <ComboboxSeparator /> : null}
            </React.Fragment>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}

/** Input lives inside the popup; a button shows the value. */
export function ComboboxPopupInputDemo() {
  return (
    <Combobox items={frameworks} defaultValue="Astro">
      <ComboboxTrigger
        render={<Button variant="outline" className="w-60 justify-between" />}
      >
        <ComboboxValue />
      </ComboboxTrigger>
      <ComboboxContent>
        <ComboboxInput
          showTrigger={false}
          placeholder="Search frameworks"
          aria-label="Search frameworks"
        />
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}

export function ComboboxMultipleDemo() {
  const anchor = useComboboxAnchor();
  return (
    <Combobox
      multiple
      items={frameworks}
      defaultValue={[frameworks[0], frameworks[3]]}
    >
      <ComboboxChips ref={anchor} className="w-96 max-w-full">
        <ComboboxValue>
          {(values: string[]) => (
            <>
              {values.map((v) => (
                <ComboboxChip key={v}>{v}</ComboboxChip>
              ))}
              <ComboboxChipsInput
                placeholder={values.length ? "" : "Add frameworks"}
                aria-label="Frameworks"
              />
            </>
          )}
        </ComboboxValue>
      </ComboboxChips>
      <ComboboxContent anchor={anchor}>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}

export function ComboboxStatesDemo() {
  return (
    <>
      <Combobox items={frameworks}>
        <ComboboxInput disabled placeholder="Disabled" className="w-60" />
      </Combobox>
      <Combobox items={frameworks}>
        <ComboboxInput aria-invalid placeholder="Invalid" className="w-60" />
        <ComboboxContent>
          <ComboboxEmpty>No items found.</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </>
  );
}

/** Chips field forced raised, to show the look outside a surface. */
export function ComboboxChipsSurfaceDemo() {
  const anchor = useComboboxAnchor();
  return (
    <Combobox multiple items={frameworks} defaultValue={["Astro"]}>
      <ComboboxChips ref={anchor} className="w-72">
        <ComboboxValue>
          {(values: string[]) => (
            <>
              {values.map((v) => (
                <ComboboxChip key={v}>{v}</ComboboxChip>
              ))}
              <ComboboxChipsInput aria-label="Frameworks on a surface" />
            </>
          )}
        </ComboboxValue>
      </ComboboxChips>
      <ComboboxContent anchor={anchor}>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
