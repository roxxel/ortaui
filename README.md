# ortaui

Quiet, accessible components for shadcn, built on [Base UI](https://base-ui.com): soft surfaces, corners from square to pill, and calm motion. A copy-the-source registry, MIT licensed. It is not a drop-in replacement for shadcn's own styles.

The name comes from Lake Orta, a small, still lake in northern Italy.

Docs: https://orta.roxxel.me

v1 covers every shadcn primitive plus `sidebar` (`npx shadcn add @ortaui/sidebar` also installs the `use-mobile` hook).

## Install

1. Initialise shadcn in your Tailwind v4 project (`npx shadcn@latest init`).
2. Add the registry to `components.json`:

   ```json
   "registries": { "@ortaui": "https://orta.roxxel.me/r/{name}.json" }
   ```

3. Add the style (base + theme + utils), then components:

   ```sh
   npx shadcn add @ortaui/style
   npx shadcn add @ortaui/button @ortaui/select
   ```

Ortaui follows shadcn's variable and utility structure (colour variables, `--radius` scale, Tailwind text sizes and shadows, `tw-animate-css`); the only additions are `--warning`, `--ease-out-soft` and a `progress-indeterminate` keyframe. `@ortaui/base` adds `tw-animate-css` and `shadcn` as dependencies.

Dark mode uses the `.dark` class. Fonts are inherited from `font-sans` / `font-mono` (Onest and IBM Plex Mono recommended).

### Surfaces

Hierarchy (light): page `background` (light grey) → white `surface` cards and `overlay` popovers/dialogs with a soft shadow → grey areas inside them (`Surface variant="secondary"`, `surface-secondary`). Grey containers (`sidebar`, `SidebarInset`, `Surface` secondary/tertiary) set `data-surface`; white ones (card, popover, dialog, alert-dialog, sheet, drawer, hover-card, combobox popup, lightbox) set `data-panel`, which resets the surface look for controls inside them (`in-data-[surface]:not-in-data-[panel]:`), since muted controls already read on white. Item has a `raised` variant (white + card shadow) for a selected row on a grey area. Filled controls inside them (input, textarea, input-group, input-otp, select trigger, secondary button, chip, neutral badge, kbd, tabs list, toggle-group, progress track) switch to the page fill with a visible border, in pure CSS. Each takes `surface="default" | "raised"`: unset follows the container, `raised` forces the look anywhere, `default` opts out inside a surface. Shared class constants live in `@ortaui/surface-look`.

### Focus

No glow rings. Non-text controls show a keyboard-only `1.5px` outline (`outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-ring`), and `--ring` is the foreground ink. Text fields have no outline: focus switches to the page fill and `border-foreground/30`. Menu and list items rely on the sliding highlight.

## Develop

```sh
pnpm install
pnpm dev            # docs app
pnpm typecheck && pnpm lint && pnpm test
pnpm registry:build # registry.json -> public/r
pnpm smoke          # build registry, `shadcn add` every item into a fresh Next app, typecheck + build
```

Sources live in `registry/ortaui/{ui,lib,hooks}`; items are declared in `registry.json` (including the `base` and `theme` CSS). `app/tokens.css` is generated from it by `pnpm tokens`.
