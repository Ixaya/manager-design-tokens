# @ixaya/manager-design-tokens

The visual contract of Ixaya Manager: colour, typography, space, radius, shadow, motion and
breakpoints in one JSON source, generated into CSS custom properties and into TypeScript/JavaScript.

Ixaya Manager is implemented twice — `@ixaya/manager-ui-vue` and `@ixaya/manager-ui-react`. If the
tokens lived inside either of them, the other one would copy them, and six months later there would be
two different accents. This package is the neutral third piece: it depends on no framework, and both
implementations depend on it.

- **Source of truth**: `tokens/*.json`. Everything else in this repository is generated.
- **Values**: the identity manager.ixaya.org already publishes (its paper, ink, accent, scale and
  measure), not a new palette. The dark theme is the same ink and paper with the roles inverted.
- **No dependencies**: no framework, no build tool, no token library. `node` and nothing else.

## Install

```sh
npm install github:Ixaya/manager-design-tokens
```

```js
import '@ixaya/manager-design-tokens/tokens.css';        // :root, dark mode, reduced motion
import { cssVariables, light, dark } from '@ixaya/manager-design-tokens';
```

```css
.card {
  background: var(--color-paper-sunken);
  color: var(--color-ink);
  border: var(--border);
  border-radius: var(--radius);
  padding: var(--space-5);
}
```

Package version `0.x` while the Vue and React implementations are being written. `1.0.0` freezes the
API once both exist; until then a rename is a minor bump and the changelog says which token moved.

## Themes

Light is the default. Dark follows the operating system, and a page can force either theme:

```html
<html data-theme="dark">   <!-- forces dark, whatever the OS says -->
<html data-theme="light">  <!-- forces light, even on a dark OS -->
<html>                     <!-- follows prefers-color-scheme -->
```

`color-scheme` is set with each theme, so form controls and scrollbars follow too.

### Motion and reduced motion

The generated CSS zeroes the three durations under `prefers-reduced-motion: reduce`, so a consumer cannot
forget it. The selector is `:root, :root[data-theme]`, not a bare `:root`: the theme blocks are
`:root:not([data-theme="light"])` and `:root[data-theme="dark"]`, both specificity (0,2,0), and a bare
`:root` (0,1,0) would lose against them — a reduced-motion user with an explicit theme would keep the
120ms. That was measured in Chrome with `Emulation.setEmulatedMedia`, not reasoned about: the fix and
the measurement live in `scripts/lib/render.mjs` and the card that shipped this package.

## What the build produces

| File | For |
| --- | --- |
| `dist/tokens.css` | Every custom property, both themes, plus a `prefers-reduced-motion` block that zeroes the durations |
| `dist/tokens.js` | The same values in JavaScript, plus `cssVariables(theme)` |
| `dist/tokens.ts` | The same values with literal types (`as const`) |
| `dist/tokens.d.ts` | Declarations for the JS build |
| `dist/tokens.json` | Flat `custom-property → value` map per theme, for tools |
| `dist/contrast.json` | Every measured contrast pair, with the ratio and the verdict |
| `demo/index.html` | The published reference page, generated from the same JSON |

Commit the generated files: `npm run check` compares them with `tokens/*.json` byte by byte and fails
when they disagree, so a JSON edit that was never built cannot reach `main`.

## The contrast guard

`npm run build` and `npm run check` measure every pair in `tokens/contrast.json`, in **both** themes,
against WCAG 2.2 AA — 4.5:1 for text (1.4.3), 3:1 for control edges and focus indicators (1.4.11). A
pair below its minimum fails the build and nothing is written.

The pairs are data, not prose: adding a token that carries text or a border means adding its pair, and
the guard then measures it for ever after.

<!-- BEGIN GENERATED CONTRAST -->
| Pair | Minimum | Light | Dark | Where it is used |
| --- | --- | --- | --- | --- |
| `color.ink` on `color.paper` | 4.5:1 | 17.58:1 | 15.96:1 | Body text on the page |
| `color.ink-soft` on `color.paper` | 4.5:1 | 7.31:1 | 6.34:1 | Secondary text, meta line, caption on the page |
| `color.ink-soft` on `color.paper-sunken` | 4.5:1 | 6.70:1 | 6.75:1 | Secondary text inside a card, panel or doc sidebar |
| `color.ink` on `color.paper-sunken` | 4.5:1 | 16.12:1 | 16.99:1 | Body text inside a card or panel |
| `color.accent` on `color.paper` | 4.5:1 | 9.25:1 | 5.35:1 | Link text on the page |
| `color.accent-strong` on `color.paper` | 4.5:1 | 12.69:1 | 9.00:1 | Link text on hover |
| `color.accent` on `color.paper-sunken` | 4.5:1 | 8.48:1 | 5.70:1 | Link inside a card, panel or the doc sidebar |
| `color.accent-strong` on `color.paper-sunken` | 4.5:1 | 11.63:1 | 9.58:1 | Link on hover inside a card or panel |
| `color.paper` on `color.accent` | 4.5:1 | 9.25:1 | 5.35:1 | Label of a primary button |
| `color.paper` on `color.accent-strong` | 4.5:1 | 12.69:1 | 9.00:1 | Label of a primary button on hover |
| `color.code-ink` on `color.code-surface` | 4.5:1 | 16.12:1 | 16.99:1 | Inline code and code block text |
| `color.line-strong` on `color.paper` | 3:1 | 3.32:1 | 3.81:1 | Table cell border and control edge (UI component, 1.4.11) |
| `color.line-strong` on `color.paper-sunken` | 3:1 | 3.04:1 | 4.06:1 | Control edge inside a panel or card |
| `color.accent` on `color.paper` | 3:1 | 9.25:1 | 5.35:1 | Focus indicator on the page (1.4.11) |
| `color.accent` on `color.paper-sunken` | 3:1 | 8.48:1 | 5.70:1 | Focus indicator inside a panel |
| `color.danger` on `color.danger-surface` | 4.5:1 | 6.14:1 | 5.53:1 | Error message inside its banner |
| `color.danger` on `color.paper` | 4.5:1 | 6.97:1 | 7.15:1 | Error label outside a banner |
| `color.danger` on `color.paper` | 3:1 | 6.97:1 | 7.15:1 | Invalid field edge (UI component, 1.4.11) |
<!-- END GENERATED CONTRAST -->

## Tokens

Generated from `tokens/*.json`. Do not edit the table by hand: run `npm run build`.

<!-- BEGIN GENERATED TOKENS -->
| Token | Light | Dark | Role |
| --- | --- | --- | --- |
| `--color-paper` | `#fcfbf8` | `#11161b` | Page background |
| `--color-paper-sunken` | `#f3f1ec` | `#0a0e12` | Recessed surface: cards, panels, table headers, code blocks |
| `--color-ink` | `#11161b` | `#f2f0ea` | Body text and headings |
| `--color-ink-soft` | `#4c5560` | `#8f9aa3` | Secondary text, captions, table labels |
| `--color-line` | `#d6d2ca` | `#2a323a` | Decorative rule and card border. Exempt from WCAG 1.4.11 |
| `--color-line-strong` | `#8f8a80` | `#6a747c` | Structural border: table cells, control edges. Must reach 3:1 |
| `--color-accent` | `#0e4a67` | `#4a94b3` | Links, primary button fill, focus ring |
| `--color-accent-strong` | `#093449` | `#7cc0d8` | Hover and visited state of the accent |
| `--color-code-surface` | `#f3f1ec` | `#0a0e12` | Inline code and code block background |
| `--color-code-ink` | `#11161b` | `#f2f0ea` | Inline code and code block text |
| `--color-danger` | `#9c3323` | `#e58a7b` | Error text and error border |
| `--color-danger-surface` | `#f4ebe7` | `#33292a` | Error banner background: danger mixed 8% (light) / 16% (dark) over paper |
| `--font-sans` | `ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif` | `ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif` | Interface and body text. No webfont: the site ships system stacks and so does this package |
| `--font-mono` | `ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace` | `ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace` | Code, tokens and tabular identifiers |
| `--text-sm` | `clamp(0.85rem, 0.83rem + 0.1vw, 0.9rem)` | `clamp(0.85rem, 0.83rem + 0.1vw, 0.9rem)` | Meta, captions, table cells |
| `--text-base` | `clamp(1rem, 0.97rem + 0.15vw, 1.0625rem)` | `clamp(1rem, 0.97rem + 0.15vw, 1.0625rem)` | Body copy |
| `--text-lg` | `clamp(1.15rem, 1.09rem + 0.3vw, 1.3rem)` | `clamp(1.15rem, 1.09rem + 0.3vw, 1.3rem)` | Lead paragraph, card title, h3 |
| `--text-xl` | `clamp(1.4rem, 1.28rem + 0.6vw, 1.75rem)` | `clamp(1.4rem, 1.28rem + 0.6vw, 1.75rem)` | h2 |
| `--text-2xl` | `clamp(1.75rem, 1.5rem + 1.2vw, 2.35rem)` | `clamp(1.75rem, 1.5rem + 1.2vw, 2.35rem)` | Section headline |
| `--text-3xl` | `clamp(2.1rem, 1.65rem + 2.2vw, 3.1rem)` | `clamp(2.1rem, 1.65rem + 2.2vw, 3.1rem)` | Page h1 |
| `--leading-tight` | `1.2` | `1.2` | Headings and single-line labels |
| `--leading-body` | `1.65` | `1.65` | Body copy |
| `--tracking-tight` | `-0.02em` | `-0.02em` | Page h1 |
| `--tracking-snug` | `-0.01em` | `-0.01em` | Brand and card titles |
| `--weight-regular` | `400` | `400` | Body copy |
| `--weight-semibold` | `600` | `600` | Links, h2, emphasis |
| `--weight-strong` | `650` | `650` | Brand, table headers, current nav item |
| `--space-1` | `0.25rem` | `0.25rem` | Hairline gap: icon to label, badge inset |
| `--space-2` | `0.5rem` | `0.5rem` | Tight stack: list item to its note |
| `--space-3` | `0.75rem` | `0.75rem` | Control padding, inline gaps |
| `--space-4` | `1rem` | `1rem` | Default gap between blocks |
| `--space-5` | `1.5rem` | `1.5rem` | Card padding, paragraph to heading |
| `--space-6` | `2rem` | `2rem` | Section separation |
| `--space-7` | `3rem` | `3rem` | Page head to content |
| `--space-8` | `4rem` | `4rem` | End of a long page |
| `--radius` | `0.375rem` | `0.375rem` | Every rounded corner in the product |
| `--shadow-1` | `0 1px 2px rgb(17 22 27 / 8%)` | `0 1px 2px rgb(0 0 0 / 45%)` | Raised: sticky header, dropdown |
| `--shadow-2` | `0 4px 12px rgb(17 22 27 / 10%)` | `0 6px 16px rgb(0 0 0 / 55%)` | Floating: popover, tooltip |
| `--shadow-3` | `0 12px 32px rgb(17 22 27 / 14%)` | `0 16px 40px rgb(0 0 0 / 65%)` | Modal and dialog |
| `--motion-duration-fast` | `120ms` | `120ms` | Hover, focus, colour change |
| `--motion-duration-base` | `180ms` | `180ms` | Panel and menu open |
| `--motion-duration-slow` | `240ms` | `240ms` | Dialog enter, page-level reveal |
| `--motion-easing-standard` | `cubic-bezier(0.2, 0, 0, 1)` | `cubic-bezier(0.2, 0, 0, 1)` | Default for every transition |
| `--motion-easing-exit` | `cubic-bezier(0.4, 0, 1, 1)` | `cubic-bezier(0.4, 0, 1, 1)` | Leaving the screen |
| `--breakpoint-md` | `48rem` | `48rem` | One column to two: doc panel becomes sticky, header rows align |
| `--breakpoint-lg` | `64rem` | `64rem` | Two columns to three: sidebar and body sit side by side |
| `--measure` | `68ch` | `68ch` | Maximum length of a line of prose |
| `--shell` | `74rem` | `74rem` | Maximum width of the page content column |
| `--diagram` | `420px` | `420px` | Maximum width of an inline figure |
| `--border` | `1px solid var(--color-line)` | `1px solid var(--color-line)` | Card, panel and section rule |
| `--border-control` | `1px solid var(--color-line-strong)` | `1px solid var(--color-line-strong)` | Input and select edge |
| `--focus-ring` | `2px solid var(--color-accent)` | `2px solid var(--color-accent)` | Every :focus-visible outline |
| `--focus-ring-offset` | `2px` | `2px` | Gap between control and ring |
<!-- END GENERATED TOKENS -->

## Adding or changing a token

1. Edit the JSON in `tokens/`. Every token needs a `role` (what it is for) — a token nobody can explain
   is a token nobody uses. Every colour token needs both `light` and `dark`.
2. If the token carries text, a border or a focus ring, add its pair to `tokens/contrast.json`.
3. `npm run build` — it refuses to write if a pair is below AA.
4. `npm run check` — it fails if the generated files on disk do not match the JSON.
5. Commit the JSON **and** the regenerated files in the same change.

Deleting or renaming a token while the version is `0.x` is a minor bump with a line in the changelog.

## What this package deliberately does not do

- **No component code.** Buttons, tables and states belong to `@ixaya/manager-ui-vue` and
  `@ixaya/manager-ui-react`; this package only fixes the values they share.
- **No framework.** Vue and React are forbidden here — a token package that imports one has become a
  component library with extra steps, and the other stack can no longer use it.
- **No new hues beyond the product's palette.** The published identity has one accent and neutral paper.
  `color.danger` is the single addition, because the four UI states (empty, loading, error, no
  permission) need an error colour and the product had none; it is derived warm, measured, and kept in
  its own group so it is easy to audit.
- **No webfont.** The identity uses system stacks; shipping a font here would make the two
  implementations render differently while both claim to use the same tokens.

## Licence

MIT. The demo page is published at
[manager-design-tokens.pages.dev](https://manager-design-tokens.pages.dev/) and is generated by the same
build.
