"use client";

import {
  IconDeviceDesktop,
  IconMoon,
  IconPalette,
  IconSun,
} from "@tabler/icons-react";
import { useTheme } from "next-themes";
import * as React from "react";

import {
  loadSiteTheme,
  type SiteTheme,
  saveSiteTheme,
} from "@/components/docs/site-theme";
import { RADII, type RadiusId, SWATCHES } from "@/components/playground/theme";
import { Button } from "@/registry/ortaui/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/registry/ortaui/ui/dropdown-menu";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/registry/ortaui/ui/toggle-group";

const NEUTRAL = "neutral";

function Swatch({ color }: { color: string | null }) {
  return (
    <span
      aria-hidden
      className="size-3.5 shrink-0 rounded-full border border-border"
      style={{ background: color ?? "var(--foreground)" }}
    />
  );
}

/** Header menu: colour mode, plus the radius and accent the docs render with. */
export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [site, setSite] = React.useState<SiteTheme | null>(null);
  const current = site ?? loadSiteTheme();

  const update = (patch: Partial<SiteTheme>) => {
    const next = { ...current, ...patch };
    setSite(next);
    saveSiteTheme(next);
  };

  const accentName =
    SWATCHES.find((s) => s.hex === current.accent)?.name ?? "Neutral";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="secondary" size="sm" />}>
        <IconPalette aria-hidden className="size-4" />
        Theme
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <div className="pb-1">
          <ToggleGroup
            size="md"
            aria-label="Theme"
            className="w-full border-0 *:flex-1"
            value={[theme ?? "system"]}
            onValueChange={(v) => v[0] && setTheme(v[0] as string)}
          >
            <ToggleGroupItem value="system" aria-label="System">
              <IconDeviceDesktop aria-hidden />
            </ToggleGroupItem>
            <ToggleGroupItem value="light" aria-label="Light">
              <IconSun aria-hidden />
            </ToggleGroupItem>
            <ToggleGroupItem value="dark" aria-label="Dark">
              <IconMoon aria-hidden />
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            Radius
            <span className="flex-1 text-right text-muted-foreground">
              {RADII[current.radius].label}
            </span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuRadioGroup
              value={current.radius}
              onValueChange={(v) => update({ radius: v as RadiusId })}
            >
              {Object.entries(RADII).map(([id, r]) => (
                <DropdownMenuRadioItem key={id} value={id}>
                  {r.label}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            Accent
            <span className="flex-1 text-right text-muted-foreground">
              {accentName}
            </span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent className="max-h-80">
            <DropdownMenuRadioGroup
              value={current.accent ?? NEUTRAL}
              onValueChange={(v) =>
                update({ accent: v === NEUTRAL ? null : (v as string) })
              }
            >
              <DropdownMenuRadioItem value={NEUTRAL}>
                <Swatch color={null} /> Neutral
              </DropdownMenuRadioItem>
              {SWATCHES.map((s) => (
                <DropdownMenuRadioItem key={s.hex} value={s.hex}>
                  <Swatch color={s.hex} /> {s.name}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
