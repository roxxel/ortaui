/**
 * Surface-aware controls. Containers that paint a panel (card, popover, dialog,
 * Surface...) carry `data-surface`; filled controls inside them swap their muted
 * fill for the page fill plus a visible border (the "raised" look), in pure CSS.
 *
 * A control's `surface` prop is emitted as `data-surface-look`:
 *   undefined  auto: raised when inside a `[data-surface]` ancestor
 *   "raised"   raised anywhere
 *   "default"  default look, even inside a surface
 *
 * Precedence: the auto variant is `in-data-[surface]:not-in-data-[panel]:not-data-[surface-look=default]`
 * and the forced one is `data-[surface-look=raised]`, so the two never fight; an
 * explicit "default" simply switches the auto variant off. Both carry more
 * specificity than the control's own utilities. Interactive borders also exclude
 * `focus-visible` and `aria-invalid`, so the focus border (border-foreground/30) and error border still win.
 *
 * Every class below is a complete literal so Tailwind's scanner picks it up.
 */
type SurfaceLook = "default" | "raised";

/** Props for `surface` on a control: only emits the attribute when set. */
function surfaceLook(surface?: SurfaceLook) {
  return { "data-surface-look": surface } as const;
}

/** Page fill. */
const raisedFill =
  "in-data-[surface]:not-in-data-[panel]:not-data-[surface-look=default]:bg-surface data-[surface-look=raised]:bg-surface";

/** Visible border that gives way to focus and invalid states. */
const raisedBorder =
  "in-data-[surface]:not-in-data-[panel]:not-data-[surface-look=default]:not-focus-visible:not-aria-invalid:border-border data-[surface-look=raised]:not-focus-visible:not-aria-invalid:border-border";

/** Border for a wrapper whose focus and invalid state come from a descendant (input-group). */
const raisedGroupBorder =
  "in-data-[surface]:not-in-data-[panel]:not-data-[surface-look=default]:not-has-[[data-slot=input-group-control]:focus-visible]:not-has-[[data-slot][aria-invalid=true]]:border-border data-[surface-look=raised]:not-has-[[data-slot=input-group-control]:focus-visible]:not-has-[[data-slot][aria-invalid=true]]:border-border";

/** Border for a wrapper that holds its own focus (focus-within) and invalid descendants, e.g. combobox chips. */
const raisedWithinBorder =
  "in-data-[surface]:not-in-data-[panel]:not-data-[surface-look=default]:not-focus-within:not-has-[[aria-invalid=true]]:border-border data-[surface-look=raised]:not-focus-within:not-has-[[aria-invalid=true]]:border-border";

/** Visible border on controls that have no focus or invalid border of their own. */
const raisedBorderStatic =
  "in-data-[surface]:not-in-data-[panel]:not-data-[surface-look=default]:border-border data-[surface-look=raised]:border-border";

/** Border drawn as an inset outline, for clipped tracks whose content must keep its size. */
const raisedOutline =
  "in-data-[surface]:not-in-data-[panel]:not-data-[surface-look=default]:outline-1 in-data-[surface]:not-in-data-[panel]:not-data-[surface-look=default]:-outline-offset-1 in-data-[surface]:not-in-data-[panel]:not-data-[surface-look=default]:outline-border data-[surface-look=raised]:outline-1 data-[surface-look=raised]:-outline-offset-1 data-[surface-look=raised]:outline-border";

/** Hover tint that still reads on the raised fill. */
const raisedHover =
  "in-data-[surface]:not-in-data-[panel]:not-data-[surface-look=default]:hover:bg-default-hover data-[surface-look=raised]:hover:bg-default-hover";

/** Input-like field: page fill + visible border. */
const raisedField = `${raisedFill} ${raisedBorder}`;

export type { SurfaceLook };
export {
  raisedBorder,
  raisedBorderStatic,
  raisedField,
  raisedFill,
  raisedGroupBorder,
  raisedHover,
  raisedOutline,
  raisedWithinBorder,
  surfaceLook,
};
