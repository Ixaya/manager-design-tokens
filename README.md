# `@ixaya/manager-design-tokens`

The design tokens of Ixaya Manager: one JSON source, light and dark resolved in the token, and two
guards that fail the build — a contrast gate and a drift check between the JSON and every generated
file. No framework appears here, neither Vue nor React, because both consume this package and neither
of them owns it.

<!-- BEGIN GENERATED:counts -->
**131 CSS custom properties · 39 pairs · 78 measurements · 2 modes · version 0.1.0**
<!-- END GENERATED:counts -->

## Install

```bash
npm install github:Ixaya/manager-design-tokens
```

That is the command that works today: the package is not on the npm registry yet (card `t_bd18d2e0`).
When `0.1.0` is published it becomes `npm install @ixaya/manager-design-tokens`, and the import paths
below do not change.

```ts
import '@ixaya/manager-design-tokens/css';                  // the custom properties, --mgr-*
import { tokens, cssVariables } from '@ixaya/manager-design-tokens';  // the same values, for code
```

| Export | File | What it is |
| --- | --- | --- |
| `@ixaya/manager-design-tokens` | `dist/index.js`, `dist/index.d.ts` | The token tree as a typed object, plus `cssVariables(mode)` and `applyTheme(mode)`, generated from the JSON |
| `@ixaya/manager-design-tokens/css` | `dist/index.css` | CSS custom properties, `--mgr-*`, light and dark |
| `@ixaya/manager-design-tokens/tokens.json` | `tokens/tokens.json` | The source of truth |
| `@ixaya/manager-design-tokens/contrast.json` | `dist/contrast.json` | Every declared pair, measured in both modes |

A component asks for a role, never for a hue: `var(--mgr-color-text-secondary)`, not `#4c5560`. If a
component needs a value that is not here, the value belongs in `tokens/tokens.json` first — the
component packages refuse a colour, a shadow or a duration typed outside this file.

## The catalog family

`--mgr-catalog-<category>-ink` and `--mgr-catalog-<category>-field` paint a module category: the five
of the house are `content`, `identity`, `security`, `operations` and `platform`. They are declared in
`tokens.catalog` for both modes, like any other themed role — same `data-theme` contract, same
`prefers-color-scheme` fallback — so a chip asks for its category's colour and gets the right one in
light, in dark, and in a region themed by its host.

The five inks share one lightness and change hue, and each field is its own ink at 30 % chroma. Every
ink is measured against its field at 4.5:1 (it carries the chip's two initials) and against
`surface.base` (the dense row draws the glyph with no field): 6.30–7.20:1 and 6.81–8.00:1 in light,
8.63–9.14:1 and 9.62–10.45:1 in dark. A category the token does not know is not painted at all — the
chip goes back to `surface.sunken` and `border.control`, because a colour borrowed from a neighbour
lies about what the module is.

## Where the values come from

They are not a new palette. They are the identity Ixaya Manager already publishes on
`manager.ixaya.org` — paper `#fcfbf8`, ink `#11161b`, accent `#0e4a67`, hairline rules, 6 px radius —
formalised into semantic roles. Dark is derived from the same hues and declared in the token, not
filtered in a component. The only role the site did not already have is the `status.*` family, which the
four UI states (empty, loading, error, no permission) need; each one is measured against its own surface
in both themes.

## What the build produces

```bash
npm run build      # contrast gate → then every artefact below
npm run check      # the same, compared with the committed files; exits 1 on any drift
npm run contrast   # the measurement table; --md for Markdown, --json for dist/contrast.json
```

`npm run build` writes, from `tokens/tokens.json` and the two templates:

| File | What it is |
| --- | --- |
| `dist/index.css` | The custom properties: `:root`, `[data-theme='light']`, the OS dark query, `[data-theme='dark']`, and the reduced-motion block |
| `dist/index.js` | The token tree plus the flat `--mgr-*` map per mode |
| `dist/index.d.ts` | The types for the above |
| `dist/tokens.json` | The JSON, copied so a consumer can read it without a build step |
| `dist/contrast.json` | Every measurement, machine-readable |
| `demo/index.html`, `demo/tokens.css` | The reference page: every table on it is generated |
| `docs/design-tokens.md` | The page published on `manager.ixaya.org`, tables generated |
| `README.md` | The regions marked `BEGIN GENERATED` in this file |

None of these are hand-written, and `npm run check` enforces it: it renders the whole set in memory
and compares it byte for byte with what is committed, so a JSON edit without a rebuild fails the branch
instead of shipping a stylesheet that disagrees with its own source.

## The two guards

**Contrast.** Every pair listed under `contrast` in the JSON is measured in both modes with the WCAG
2.x relative-luminance formula the Manager site's `scripts/check-build.mjs` already uses. A pair below
its minimum stops the build *before* anything is written: the stylesheet is never left on disk in a
state that fails AA. A pair that references a role that does not exist, or a value that is not a
6-digit hex and therefore cannot be measured, is also a failure — a gate that silently skips what it
cannot measure reports green for a pair nobody checked.

**Drift.** `npm run check` also refuses a framework in the tree: the dependency list must stay empty
and no source file may import Vue, React or any other renderer. The package is the contract both
implementations read; the day one of them lives here, it owns the other's tokens.

## Themes

Three ways in, and no component asks which one is on:

- The OS preference, when the page sets no attribute.
- `data-theme="dark"` (or `"light"`) on `<html>` or on any subtree — a host can theme one region
  without forking a component.
- Nothing else. There is no per-component dark hack.

`color-scheme` is set with each theme, so native controls follow. Under `prefers-reduced-motion:
reduce` the generated CSS turns every duration down to 1 ms — not 0, so `transitionend` still fires. A
theme is chosen and stored by the host; this package stores nothing.

## Versioning

`0.x` while the two implementations are still finding their edges: a rename or a removal is a minor
bump and it is listed in `CHANGELOG.md` with the token that moved. `1.0.0` once both `manager-ui-vue`
and `manager-ui-react` ship against it, and from there the API is frozen — the variable names and the
export paths are the promise, not the values inside them.

## Consumers

- `@ixaya/manager-ui-vue` — declares this package as a peer dependency and contains no colour, radius,
  duration or breakpoint of its own.
- `@ixaya/manager-ui-react` — the same contract, so the two implementations cannot drift into two blues.

## License

MIT. © 2026 Ixaya.

## Tokens

<!-- BEGIN GENERATED:tokens -->
**Colour** — 39 variables

| Variable | Light | Dark | Source |
| --- | --- | --- | --- |
| `--mgr-color-surface-base` | `#fcfbf8` | `#0e1216` | `color.surface.base` |
| `--mgr-color-surface-sunken` | `#f3f1ec` | `#090c0f` | `color.surface.sunken` |
| `--mgr-color-surface-raised` | `#ffffff` | `#171d24` | `color.surface.raised` |
| `--mgr-color-surface-hover` | `#f0ede6` | `#1c232b` | `color.surface.hover` |
| `--mgr-color-surface-selected` | `#e6eef2` | `#16262f` | `color.surface.selected` |
| `--mgr-color-surface-overlay` | `rgba(9, 14, 18, 0.56)` | `rgba(2, 4, 6, 0.68)` | `color.surface.overlay` |
| `--mgr-color-text-primary` | `#11161b` | `#eef1f4` | `color.text.primary` |
| `--mgr-color-text-secondary` | `#4c5560` | `#b9c2cb` | `color.text.secondary` |
| `--mgr-color-text-tertiary` | `#5c6874` | `#939da7` | `color.text.tertiary` |
| `--mgr-color-text-disabled` | `#959ca3` | `#636d77` | `color.text.disabled` |
| `--mgr-color-text-on-accent` | `#ffffff` | `#06131a` | `color.text.on-accent` |
| `--mgr-color-text-on-solid` | `#ffffff` | `#06131a` | `color.text.on-solid` |
| `--mgr-color-border-subtle` | `#d6d2ca` | `#2a333c` | `color.border.subtle` |
| `--mgr-color-border-control` | `#7d838a` | `#6f7d8a` | `color.border.control` |
| `--mgr-color-border-strong` | `#8f8a80` | `#6f7d8a` | `color.border.strong` |
| `--mgr-color-border-focus` | `#0e4a67` | `#6fb8dd` | `color.border.focus` |
| `--mgr-color-accent-base` | `#0e4a67` | `#6fb8dd` | `color.accent.base` |
| `--mgr-color-accent-hover` | `#0b3c54` | `#8cc8e6` | `color.accent.hover` |
| `--mgr-color-accent-active` | `#093449` | `#a6d4ec` | `color.accent.active` |
| `--mgr-color-accent-subtle` | `#e6eef2` | `#14262f` | `color.accent.subtle` |
| `--mgr-color-accent-on-subtle` | `#093449` | `#bfe0f2` | `color.accent.on-subtle` |
| `--mgr-color-status-success-ink` | `#15603d` | `#6fd3a0` | `color.status.success.ink` |
| `--mgr-color-status-success-surface` | `#e9f4ee` | `#0f2419` | `color.status.success.surface` |
| `--mgr-color-status-success-border` | `#a5c9b7` | `#2c5642` | `color.status.success.border` |
| `--mgr-color-status-success-solid` | `#15603d` | `#6fd3a0` | `color.status.success.solid` |
| `--mgr-color-status-warning-ink` | `#7a4a00` | `#e3b062` | `color.status.warning.ink` |
| `--mgr-color-status-warning-surface` | `#fdf3e2` | `#241c0c` | `color.status.warning.surface` |
| `--mgr-color-status-warning-border` | `#dcc39a` | `#5c4a22` | `color.status.warning.border` |
| `--mgr-color-status-warning-solid` | `#7a4a00` | `#e3b062` | `color.status.warning.solid` |
| `--mgr-color-status-danger-ink` | `#9c2118` | `#f0968c` | `color.status.danger.ink` |
| `--mgr-color-status-danger-surface` | `#fbeceb` | `#241413` | `color.status.danger.surface` |
| `--mgr-color-status-danger-border` | `#dfb3ae` | `#66302b` | `color.status.danger.border` |
| `--mgr-color-status-danger-solid` | `#9c2118` | `#f0968c` | `color.status.danger.solid` |
| `--mgr-color-status-danger-solid-hover` | `#821b13` | `#f6b3ab` | `color.status.danger.solid-hover` |
| `--mgr-color-status-danger-solid-active` | `#6b150f` | `#f9c9c3` | `color.status.danger.solid-active` |
| `--mgr-color-status-info-ink` | `#0e4a67` | `#7cc4e4` | `color.status.info.ink` |
| `--mgr-color-status-info-surface` | `#e6eef2` | `#10262e` | `color.status.info.surface` |
| `--mgr-color-status-info-border` | `#a9c2cf` | `#2b525f` | `color.status.info.border` |
| `--mgr-color-status-info-solid` | `#0e4a67` | `#7cc4e4` | `color.status.info.solid` |

**Catalog** — 10 variables

| Variable | Light | Dark | Source |
| --- | --- | --- | --- |
| `--mgr-catalog-content-ink` | `#006367` | `#5ed2d6` | `catalog.content.ink` |
| `--mgr-catalog-content-field` | `#daf8f9` | `#092323` | `catalog.content.field` |
| `--mgr-catalog-identity-ink` | `#364f8c` | `#9dbdff` | `catalog.identity.ink` |
| `--mgr-catalog-identity-field` | `#e7f1ff` | `#171e2d` | `catalog.identity.field` |
| `--mgr-catalog-security-ink` | `#773865` | `#eca3d3` | `catalog.security.ink` |
| `--mgr-catalog-security-field` | `#ffe9f8` | `#281823` | `catalog.security.field` |
| `--mgr-catalog-operations-ink` | `#565615` | `#c1c382` | `catalog.operations.ink` |
| `--mgr-catalog-operations-field` | `#f2f3e0` | `#1f1f11` | `catalog.operations.field` |
| `--mgr-catalog-platform-ink` | `#4f5357` | `#babec3` | `catalog.platform.ink` |
| `--mgr-catalog-platform-field` | `#f0f1f3` | `#1a1f24` | `catalog.platform.field` |

**Shadow** — 4 variables

| Variable | Light | Dark | Source |
| --- | --- | --- | --- |
| `--mgr-shadow-xs` | `0 1px 2px rgba(17, 22, 27, 0.06)` | `0 1px 2px rgba(0, 0, 0, 0.5)` | `shadow.xs` |
| `--mgr-shadow-sm` | `0 2px 6px rgba(17, 22, 27, 0.08)` | `0 2px 8px rgba(0, 0, 0, 0.55)` | `shadow.sm` |
| `--mgr-shadow-md` | `0 10px 28px -10px rgba(17, 22, 27, 0.22)` | `0 12px 32px -12px rgba(0, 0, 0, 0.72)` | `shadow.md` |
| `--mgr-shadow-lg` | `0 28px 56px -20px rgba(17, 22, 27, 0.28)` | `0 32px 64px -24px rgba(0, 0, 0, 0.82)` | `shadow.lg` |

**Typography** — 19 variables

| Variable | Value | Source |
| --- | --- | --- |
| `--mgr-font-family-sans` | `ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif` | `typography.family.sans` |
| `--mgr-font-family-mono` | `ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace` | `typography.family.mono` |
| `--mgr-font-size-xs` | `0.75rem` | `typography.size.xs` |
| `--mgr-font-size-sm` | `0.8125rem` | `typography.size.sm` |
| `--mgr-font-size-md` | `0.875rem` | `typography.size.md` |
| `--mgr-font-size-lg` | `1rem` | `typography.size.lg` |
| `--mgr-font-size-xl` | `1.1875rem` | `typography.size.xl` |
| `--mgr-font-size-2xl` | `1.5rem` | `typography.size.2xl` |
| `--mgr-font-size-3xl` | `1.875rem` | `typography.size.3xl` |
| `--mgr-font-weight-regular` | `400` | `typography.weight.regular` |
| `--mgr-font-weight-medium` | `500` | `typography.weight.medium` |
| `--mgr-font-weight-semibold` | `600` | `typography.weight.semibold` |
| `--mgr-line-height-tight` | `1.25` | `typography.line.tight` |
| `--mgr-line-height-snug` | `1.4` | `typography.line.snug` |
| `--mgr-line-height-normal` | `1.5` | `typography.line.normal` |
| `--mgr-line-height-relaxed` | `1.65` | `typography.line.relaxed` |
| `--mgr-tracking-tight` | `-0.011em` | `typography.tracking.tight` |
| `--mgr-tracking-normal` | `0` | `typography.tracking.normal` |
| `--mgr-tracking-wide` | `0.02em` | `typography.tracking.wide` |

**Space** — 14 variables

| Variable | Value | Source |
| --- | --- | --- |
| `--mgr-space-0` | `0px` | `space.0` |
| `--mgr-space-1` | `1px` | `space.1` |
| `--mgr-space-2` | `2px` | `space.2` |
| `--mgr-space-4` | `4px` | `space.4` |
| `--mgr-space-6` | `6px` | `space.6` |
| `--mgr-space-8` | `8px` | `space.8` |
| `--mgr-space-12` | `12px` | `space.12` |
| `--mgr-space-16` | `16px` | `space.16` |
| `--mgr-space-20` | `20px` | `space.20` |
| `--mgr-space-24` | `24px` | `space.24` |
| `--mgr-space-32` | `32px` | `space.32` |
| `--mgr-space-40` | `40px` | `space.40` |
| `--mgr-space-48` | `48px` | `space.48` |
| `--mgr-space-64` | `64px` | `space.64` |

**Radius** — 5 variables

| Variable | Value | Source |
| --- | --- | --- |
| `--mgr-radius-none` | `0` | `radius.none` |
| `--mgr-radius-sm` | `3px` | `radius.sm` |
| `--mgr-radius-md` | `6px` | `radius.md` |
| `--mgr-radius-lg` | `10px` | `radius.lg` |
| `--mgr-radius-pill` | `999px` | `radius.pill` |

**Breakpoint** — 5 variables

| Variable | Value | Source |
| --- | --- | --- |
| `--mgr-breakpoint-sm` | `480px` | `breakpoint.sm` |
| `--mgr-breakpoint-md` | `768px` | `breakpoint.md` |
| `--mgr-breakpoint-lg` | `1024px` | `breakpoint.lg` |
| `--mgr-breakpoint-xl` | `1280px` | `breakpoint.xl` |
| `--mgr-breakpoint-2xl` | `1440px` | `breakpoint.2xl` |

**Size** — 21 variables

| Variable | Value | Source |
| --- | --- | --- |
| `--mgr-size-control-sm` | `26px` | `size.control.sm` |
| `--mgr-size-control-md` | `32px` | `size.control.md` |
| `--mgr-size-control-lg` | `40px` | `size.control.lg` |
| `--mgr-size-icon-sm` | `14px` | `size.icon.sm` |
| `--mgr-size-icon-md` | `16px` | `size.icon.md` |
| `--mgr-size-icon-lg` | `20px` | `size.icon.lg` |
| `--mgr-size-border` | `1px` | `size.border` |
| `--mgr-size-focus-ring` | `2px` | `size.focus-ring` |
| `--mgr-size-focus-offset` | `2px` | `size.focus-offset` |
| `--mgr-size-row` | `42px` | `size.row` |
| `--mgr-size-row-compact` | `34px` | `size.row-compact` |
| `--mgr-size-badge` | `20px` | `size.badge` |
| `--mgr-size-sidebar` | `264px` | `size.sidebar` |
| `--mgr-size-drawer` | `420px` | `size.drawer` |
| `--mgr-size-drawer-sm` | `320px` | `size.drawer-sm` |
| `--mgr-size-drawer-lg` | `560px` | `size.drawer-lg` |
| `--mgr-size-modal-sm` | `400px` | `size.modal-sm` |
| `--mgr-size-modal-md` | `560px` | `size.modal-md` |
| `--mgr-size-modal-lg` | `760px` | `size.modal-lg` |
| `--mgr-size-measure` | `68ch` | `size.measure` |
| `--mgr-size-container` | `1440px` | `size.container` |

**Stacking order** — 6 variables

| Variable | Value | Source |
| --- | --- | --- |
| `--mgr-z-base` | `0` | `z.base` |
| `--mgr-z-sticky` | `10` | `z.sticky` |
| `--mgr-z-dropdown` | `100` | `z.dropdown` |
| `--mgr-z-overlay` | `1000` | `z.overlay` |
| `--mgr-z-modal` | `1010` | `z.modal` |
| `--mgr-z-toast` | `1100` | `z.toast` |
<!-- END GENERATED:tokens -->

## Contrast, measured

<!-- BEGIN GENERATED:contrast -->
| Pair | Minimum | Light | Dark |
| --- | ---: | ---: | ---: |
| `text.primary` on `surface.base` | 4.5:1 | 17.58:1 pass | 16.59:1 pass |
| `text.primary` on `surface.sunken` | 4.5:1 | 16.12:1 pass | 17.29:1 pass |
| `text.primary` on `surface.raised` | 4.5:1 | 18.19:1 pass | 14.97:1 pass |
| `text.primary` on `surface.selected` | 4.5:1 | 15.49:1 pass | 13.70:1 pass |
| `text.primary` on `surface.hover` | 4.5:1 | 15.56:1 pass | 13.98:1 pass |
| `text.secondary` on `surface.base` | 4.5:1 | 7.31:1 pass | 10.42:1 pass |
| `text.secondary` on `surface.sunken` | 4.5:1 | 6.70:1 pass | 10.87:1 pass |
| `text.secondary` on `surface.raised` | 4.5:1 | 7.57:1 pass | 9.41:1 pass |
| `text.tertiary` on `surface.base` | 4.5:1 | 5.50:1 pass | 6.82:1 pass |
| `text.tertiary` on `surface.sunken` | 4.5:1 | 5.05:1 pass | 7.12:1 pass |
| `accent.base` on `surface.base` | 4.5:1 | 9.25:1 pass | 8.57:1 pass |
| `accent.base` on `surface.sunken` | 4.5:1 | 8.48:1 pass | 8.94:1 pass |
| `accent.base` on `surface.raised` | 4.5:1 | 9.57:1 pass | 7.74:1 pass |
| `accent.on-subtle` on `accent.subtle` | 4.5:1 | 11.18:1 pass | 11.25:1 pass |
| `text.on-accent` on `accent.base` | 4.5:1 | 9.57:1 pass | 8.58:1 pass |
| `text.on-accent` on `accent.hover` | 4.5:1 | 11.74:1 pass | 10.32:1 pass |
| `text.on-accent` on `accent.active` | 4.5:1 | 13.13:1 pass | 11.87:1 pass |
| `text.on-solid` on `status.danger.solid` | 4.5:1 | 7.94:1 pass | 8.47:1 pass |
| `text.on-solid` on `status.danger.solid-hover` | 4.5:1 | 9.93:1 pass | 10.71:1 pass |
| `text.on-solid` on `status.danger.solid-active` | 4.5:1 | 12.07:1 pass | 12.70:1 pass |
| `status.success.ink` on `status.success.surface` | 4.5:1 | 6.72:1 pass | 8.94:1 pass |
| `status.warning.ink` on `status.warning.surface` | 4.5:1 | 6.80:1 pass | 8.55:1 pass |
| `status.danger.ink` on `status.danger.surface` | 4.5:1 | 6.92:1 pass | 7.98:1 pass |
| `status.info.ink` on `status.info.surface` | 4.5:1 | 8.15:1 pass | 8.12:1 pass |
| `border.control` on `surface.base` | 3:1 | 3.70:1 pass | 4.46:1 pass |
| `border.control` on `surface.raised` | 3:1 | 3.83:1 pass | 4.02:1 pass |
| `border.strong` on `surface.base` | 3:1 | 3.32:1 pass | 4.46:1 pass |
| `accent.base` on `surface.base` | 3:1 | 9.25:1 pass | 8.57:1 pass |
| `status.danger.ink` on `surface.base` | 3:1 | 7.67:1 pass | 8.46:1 pass |
| `catalog.content.ink` on `catalog.content.field` | 4.5:1 | 6.30:1 pass | 9.14:1 pass |
| `catalog.identity.ink` on `catalog.identity.field` | 4.5:1 | 6.94:1 pass | 8.85:1 pass |
| `catalog.security.ink` on `catalog.security.field` | 4.5:1 | 7.20:1 pass | 8.63:1 pass |
| `catalog.operations.ink` on `catalog.operations.field` | 4.5:1 | 6.82:1 pass | 9.03:1 pass |
| `catalog.platform.ink` on `catalog.platform.field` | 4.5:1 | 6.86:1 pass | 8.88:1 pass |
| `catalog.content.ink` on `surface.base` | 4.5:1 | 6.81:1 pass | 10.45:1 pass |
| `catalog.identity.ink` on `surface.base` | 4.5:1 | 7.65:1 pass | 9.99:1 pass |
| `catalog.security.ink` on `surface.base` | 4.5:1 | 8.00:1 pass | 9.62:1 pass |
| `catalog.operations.ink` on `surface.base` | 4.5:1 | 7.41:1 pass | 10.20:1 pass |
| `catalog.platform.ink` on `surface.base` | 4.5:1 | 7.50:1 pass | 10.07:1 pass |

- **text.primary / surface.base** — body copy and table cells
- **text.primary / surface.sunken** — table header, page gutter
- **text.primary / surface.raised** — card and modal body
- **text.primary / surface.selected** — selected table row
- **text.primary / surface.hover** — hovered row
- **text.secondary / surface.base** — labels, hints
- **text.tertiary / surface.base** — placeholder and meta: placeholders are text, so AA applies
- **accent.base / surface.base** — links and text in accent
- **accent.on-subtle / accent.subtle** — text on tinted accent surface
- **text.on-accent / accent.base** — primary button label
- **text.on-solid / status.danger.solid** — destructive button label
- **border.control / surface.base** — WCAG 1.4.11: the boundary of an input is what makes it visible
- **border.strong / surface.base** — table rules carry the structure of the data
- **accent.base / surface.base** — focus ring, same value as the link colour
- **status.danger.ink / surface.base** — invalid field outline: the meaningful colour, not the soft tint. status.*.border is a decorative hairline inside a tinted surface and is deliberately not gated — it is never the only signal.
- **catalog.content.ink / catalog.content.field** — chip initials are text: the glyph and the two letters sit on the category's own field (catalog-tokens: five categories, content/identity/security/operations/platform)
- **catalog.content.ink / surface.base** — the same gliph with no chip around it: the `bare` size paints the ink on the page
- **Tightest margin today** — border.strong on surface.base (light) is 3.32:1 against a 3:1 minimum; it is in the list so the next person sees it before production does.
<!-- END GENERATED:contrast -->
