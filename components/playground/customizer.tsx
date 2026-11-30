"use client";

import { IconCheck } from "@tabler/icons-react";
import { type ReactNode, useEffect, useState } from "react";

import { cn } from "@/registry/ortaui/lib/utils";
import { Button } from "@/registry/ortaui/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/registry/ortaui/ui/input-group";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/ortaui/ui/popover";
import { SelectField } from "@/registry/ortaui/ui/select";

import {
  type Action,
  FONTS,
  type FontId,
  normalizeHex,
  PRESETS,
  RADII,
  type RadiusId,
  SWATCHES,
  type Theme,
} from "./theme";

const fontOptions = Object.entries(FONTS).map(([value, f]) => ({
  value,
  label: f.label,
}));
const radiusOptions = Object.entries(RADII).map(([value, r]) => ({
  value,
  label: `${r.label} (${r.value === "0" ? "0" : r.value})`,
}));
const presetOptions = Object.entries(PRESETS).map(([value, p]) => ({
  value,
  label: p.label,
}));

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="px-1 font-medium text-muted-foreground text-xs tracking-wide">
        {label}
      </span>
      {children}
    </div>
  );
}

function Swatch({
  color,
  selected,
  label,
  onClick,
}: {
  color: string;
  selected: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        "grid size-6 cursor-pointer place-items-center rounded-full outline-none transition-shadow duration-200",
        "focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-focus",
        selected &&
          "ring-[1.5px] ring-foreground ring-offset-2 ring-offset-overlay",
      )}
      style={{ background: color }}
    >
      {selected ? (
        <IconCheck
          aria-hidden
          className="size-3 text-white mix-blend-difference"
        />
      ) : null}
    </button>
  );
}

function AccentPicker({
  theme,
  dispatch,
}: {
  theme: Theme;
  dispatch: (a: Action) => void;
}) {
  const [text, setText] = useState(theme.accent?.slice(1) ?? "");
  // Sync from outside changes (swatch, preset, undo), but leave the text alone
  // when it already means the current accent, so "fff" isn't expanded mid-typing.
  useEffect(
    () =>
      setText((prev) =>
        normalizeHex(prev) === theme.accent
          ? prev
          : (theme.accent?.slice(1) ?? ""),
      ),
    [theme.accent],
  );
  const set = (accent: string | null) =>
    dispatch({ type: "set", patch: { accent } });
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            size="md"
            className="h-[38px] w-40 justify-start"
          />
        }
        aria-label="Accent colour"
      >
        <span
          aria-hidden
          className="size-5 shrink-0 rounded-full border border-border"
          style={{ background: theme.accent ?? "var(--foreground)" }}
        />
        <span className="text-sm">{theme.accent ?? "Neutral"}</span>
      </PopoverTrigger>
      <PopoverContent className="w-64">
        <div className="grid gap-4">
          <Button
            variant={theme.accent === null ? "secondary" : "outline"}
            size="sm"
            aria-pressed={theme.accent === null}
            onClick={() => set(null)}
          >
            <span
              aria-hidden
              className="size-4 rounded-full border border-border bg-foreground"
            />
            Neutral
          </Button>
          <div className="grid grid-cols-6 justify-items-center gap-3">
            {SWATCHES.map((sw) => (
              <Swatch
                key={sw.hex}
                color={sw.hex}
                label={sw.name}
                selected={theme.accent === sw.hex}
                onClick={() => set(sw.hex)}
              />
            ))}
          </div>
          <InputGroup>
            <InputGroupAddon>
              <InputGroupText>#</InputGroupText>
            </InputGroupAddon>
            <InputGroupInput
              aria-label="Hex colour"
              placeholder="3548fe"
              maxLength={7}
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                const hex = normalizeHex(e.target.value);
                if (hex) set(hex);
              }}
            />
          </InputGroup>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export function Customizer({
  theme,
  dispatch,
}: {
  theme: Theme;
  dispatch: (a: Action) => void;
}) {
  return (
    <div className="mx-auto flex w-full max-w-screen-2xl flex-wrap items-end justify-center gap-x-6 gap-y-3 px-4 pt-4 pb-5 md:px-6">
      <Field label="Accent">
        <AccentPicker theme={theme} dispatch={dispatch} />
      </Field>

      <Field label="Font family">
        <SelectField
          aria-label="Font family"
          className="w-40"
          options={fontOptions}
          value={theme.font}
          onValueChange={(v) =>
            v && dispatch({ type: "set", patch: { font: v as FontId } })
          }
        />
      </Field>

      <Field label="Radius">
        <SelectField
          aria-label="Radius"
          className="w-44"
          options={radiusOptions}
          value={theme.radius}
          onValueChange={(v) =>
            v && dispatch({ type: "set", patch: { radius: v as RadiusId } })
          }
        />
      </Field>

      <Field label="Theme preset">
        <SelectField
          aria-label="Theme preset"
          className="w-40"
          placeholder="Custom"
          options={presetOptions}
          value={theme.preset}
          onValueChange={(v) => v && dispatch({ type: "preset", id: v })}
        />
      </Field>
    </div>
  );
}
