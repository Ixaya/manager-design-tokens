# Changelog

All notable changes to this package. While the version is `0.x`, a rename or a removal is a **minor**
bump and it is listed here with the token that moved, so the two implementations can follow.

## Unreleased

- **Catalog**: `catalog.{light,dark}.{content,identity,security,operations,platform}.{ink,field}`,
  published as `--mgr-catalog-<slug>-ink` and `--mgr-catalog-<slug>-field`. Themed roles like the
  rest — `:root`, `[data-theme]` on any subtree, and `prefers-color-scheme` when no attribute is set —
  so a module chip asks for its category's colour and never for a hex. Ten new contrast pairs (each ink
  on its own field, and on `surface.base` for the glyph drawn without a chip): 39 pairs, 78
  measurements. Nothing existing moved.

## 0.1.0 — 2026-12-16

First version. The values are the identity `manager.ixaya.org` already publishes; nothing was redrawn.

- **Colour**, semantic, in light and dark: `surface.{base,sunken,raised,hover,selected,overlay}`,
  `text.{primary,secondary,tertiary,disabled,on-accent,on-solid}`, `border.{subtle,control,strong,focus}`,
  `accent.{base,hover,active,subtle,on-subtle}` and `status.{success,warning,danger,info}.{ink,surface,`
  `border,solid}`.
- **Typography**: `font-family.{sans,mono}`, `font-size.{xs…3xl}`, `font-weight.{regular,medium,`
  `semibold}`, `line-height.{tight,snug,normal,relaxed}`, `tracking.{tight,normal,wide}`.
- **Space**: a 4 px-derived scale named after its value (`--mgr-space-16` is 16 px), 14 steps.
- **Radius** `{none,sm,md,lg,pill}`, **shadow** `{xs,sm,md,lg}` resolved per theme, **motion**
  `duration.{instant,fast,base,slow,spin}` and `easing.{standard,enter,exit}`, **breakpoint**
  `{sm,md,lg,xl,2xl}`, **size** (control heights, icon sizes, row heights, sidebar, drawer and modal
  widths, measure, container) and **z** (the stacking order, named once).
- **Generated artefacts**: `dist/index.css` (custom properties), `dist/index.js` + `dist/index.d.ts`
  (the same values for code), `dist/tokens.json`, `dist/contrast.json`, the reference page in `demo/`,
  the site page in `docs/` and the tables in this README.
- **Contrast gate**: 29 pairs measured in both themes — 58 measurements, WCAG 2.2 AA. A pair below its
  minimum stops `npm run build` before anything is written; a pair that cannot be measured also fails.
- **Drift check**: `npm run check` re-renders every artefact and compares it with the committed file;
  it also refuses a framework in the dependency list or in the source.
- **Naming**: `--mgr-*`, package `@ixaya/manager-design-tokens`, export `./css`. The vocabulary
  `--color-*` from the first draft was **not** published: two names for the same role is the drift this
  package exists to prevent.

### Known margin

The tightest pair is `border.strong` on `surface.base` in the light theme, at **3.32:1 against a 3:1
minimum**. It is in the JSON on purpose, so the next person sees the margin before production does; the
measurement is in `dist/contrast.json` and in the table above.
