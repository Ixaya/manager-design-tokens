# Changelog

All notable changes to this package. While the version is `0.x` a rename or a removal is a **minor** bump
and it is listed here with the token that moved, so the two implementations can follow.

## 0.1.0 — 2026-12-16

First version. The values are the identity `manager.ixaya.org` already publishes; nothing was redrawn.

- Colour: `paper`, `paper-sunken`, `ink`, `ink-soft`, `line`, `line-strong`, `accent`, `accent-strong`,
  `code-surface`, `code-ink`, in light and dark.
- Added `danger` and `danger-surface`: the product had no error colour and the four UI states (empty,
  loading, error, no permission) need one. It is the only hue in this package that was not already on
  the site, and it is measured against its own surface in both themes.
- Type: `font-sans`, `font-mono`, the fluid `text-*` scale, `leading-*`, `tracking-*` and `weight-*`.
- Space (8 steps), one `radius`, `measure`/`shell`/`diagram` (unprefixed, as published), `border`,
  `border-control`, `focus-ring`/`focus-ring-offset`.
- Shadows 1-3 for overlays only, motion durations and easings, breakpoints `md` (48rem) and `lg` (64rem).
- Generated artefacts: `dist/tokens.css`, `dist/tokens.js`, `dist/tokens.ts`, `dist/tokens.d.ts`,
  `dist/tokens.json`, `dist/contrast.json`, the reference page in `demo/`, and the tables in this README.
- Guard: 18 contrast pairs measured in both themes (36 measurements), WCAG 2.2 AA. A pair below its
  minimum fails `npm run build` and nothing is written.
- Guard: `npm run check` fails when the committed artefacts differ from what `tokens/*.json` produces.

### Known margin

`line-strong` on `paper-sunken` in the light theme is **3.04:1** against a 3:1 minimum. The value is the
published one and is not changed here; the pair is kept in `tokens/contrast.json` so the thin margin is
visible to the next person instead of being discovered in production.
