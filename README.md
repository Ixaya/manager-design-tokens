# `@ixaya/manager-design-tokens`

The design tokens of Ixaya Manager: one JSON source, light and dark resolved in the token, and a
contrast gate that fails the build when a declared pair drops below WCAG AA. No framework appears
here — neither Vue nor React — because both consume this package and neither owns it.

## Install

```bash
npm install @ixaya/manager-design-tokens
```

```ts
import '@ixaya/manager-design-tokens/css';                  // the custom properties
import { tokens } from '@ixaya/manager-design-tokens';      // the same values, for code
```

| Export | File | What it is |
| --- | --- | --- |
| `@ixaya/manager-design-tokens` | `dist/index.js`, `dist/index.d.ts` | The token tree as a typed object, generated from the JSON |
| `@ixaya/manager-design-tokens/css` | `dist/index.css` | CSS custom properties, `--mgr-*`, light and dark |
| `@ixaya/manager-design-tokens/tokens.json` | `tokens/tokens.json` | The source of truth |

## Where the values come from

They are not a new palette. They are the identity Ixaya Manager already publishes on
`manager.ixaya.org` — paper `#fcfbf8`, ink `#11161b`, accent `#0e4a67`, hairline rules, 6 px radius —
formalised into semantic roles so a component can ask for `text.secondary` and never for a hue. Dark
is derived from the same hues and declared in the token, not filtered in a component.

The JSON has one top-level group per kind of decision:

```
meta        name, version, prefix (mgr), modes, defaultMode, inheritance note
color       light / dark → surface, text, border, accent, status.{success,warning,danger,info}
typography  family, size scale, weight, line-height, measure
space       the 4 px-derived scale the layout uses
radius      control, card, pill
shadow      raised, overlay
motion      duration and easing, plus the reduced-motion substitution
breakpoint  sm, md, lg, xl
size        control heights, icon sizes, table row height
z           the stacking order, named once
contrast    the pairs the gate measures, each with its minimum
```

## Dark mode

Three ways in, and no component asks which one is on:

- The OS preference, when the page sets no attribute.
- `data-theme="dark"` (or `"light"`) on `<html>` or on any subtree — a host can theme one region
  without forking a component.
- Nothing else. There is no per-component dark hack, and `check-no-magic-values` in the component
  packages refuses a colour, shadow or duration typed outside this file.

A theme is stored by the host (the gallery uses `localStorage` plus a `?theme=dark` URL for
reproducible screenshots), never by the tokens package.

## The contrast gate

```bash
npm run contrast        # measure every pair in every mode; exit 1 if one fails
npm run contrast --md   # the same measurement as a markdown table
npm run build           # contrast gate first, then generate dist/
```

Every pair listed under `contrast` in the JSON is measured in both modes with the WCAG 2.x formula
the Manager site's `scripts/check-build.mjs` already uses. A pair below its minimum breaks the build —
the stylesheet is never written. The current state is **58 measurements (29 pairs × 2 modes), all at
or above AA**; the table is printed by `npm run contrast` and pasted in the delivery of the card that
ships this package.

## Consumers

- `@ixaya/manager-ui-vue` — declares this package as a peer dependency and contains no colour, radius,
  duration or breakpoint of its own.
- `@ixaya/manager-ui-react` — the same contract, so the two implementations cannot drift into two blues.

## License

MIT. © 2026 Ixaya.
