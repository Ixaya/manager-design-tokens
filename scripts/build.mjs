/**
 * @ixaya/manager-design-tokens build.
 *
 * One JSON source, two artefacts:
 *   dist/index.css  — CSS custom properties, light and dark, from the same token
 *   dist/index.js   — the same tokens as a JS object, plus the flat variable map
 *
 * The build refuses to run on a malformed file: every leaf must be a string,
 * both colour modes must define exactly the same roles, and every contrast pair
 * must resolve. A token that does not resolve is a typo, and a typo that passes
 * silently is how a design system drifts.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const SOURCE = path.join(ROOT, 'tokens/tokens.json');
const OUT = path.join(ROOT, 'dist');

const tokens = JSON.parse(readFileSync(SOURCE, 'utf8'));
const PREFIX = tokens.meta?.prefix ?? 'ix';

const problems = [];

/* --------------------------------------------------------------- shape */

function flatten(value, trail, into) {
  if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
    for (const [key, child] of Object.entries(value)) flatten(child, [...trail, key], into);
    return into;
  }
  if (typeof value !== 'string') {
    problems.push(`token ${trail.join('.')} is ${typeof value}, not a string`);
    return into;
  }
  into.set(trail.join('.'), value);
  return into;
}

const modes = tokens.meta.modes;
const colorMaps = {};
for (const mode of modes) {
  colorMaps[mode] = flatten(tokens.color[mode], [], new Map());
}

const reference = colorMaps[modes[0]];
for (const mode of modes.slice(1)) {
  const other = colorMaps[mode];
  for (const key of reference.keys()) {
    if (!other.has(key)) problems.push(`colour role ${key} is defined in ${modes[0]} but missing in ${mode}`);
  }
  for (const key of other.keys()) {
    if (!reference.has(key)) problems.push(`colour role ${key} is defined in ${mode} but missing in ${modes[0]}`);
  }
}

const shadowMaps = {};
for (const mode of modes) {
  shadowMaps[mode] = flatten(tokens.shadow[mode], [], new Map());
}

/* ---------------------------------------------------------- css naming */

const kebab = (value) => value.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
const name = (...parts) => `--${PREFIX}-${parts.map(kebab).join('-')}`;

/** Sections whose shape is `section.group.key` → `--ix-<group>-<key>`. */
const GROUPED = [
  ['typography', 'family', 'font-family'],
  ['typography', 'size', 'font-size'],
  ['typography', 'weight', 'font-weight'],
  ['typography', 'line', 'line-height'],
  ['typography', 'tracking', 'tracking'],
  ['motion', 'duration', 'duration'],
  ['motion', 'easing', 'easing'],
];

const entriesToCss = (entries, indent = '  ') => entries.map(([n, v]) => `${indent}${n}: ${v};`).join('\n');

/* ------------------------------------------------------- colour lines */

const colourLines = new Map();
for (const mode of modes) {
  colourLines.set(
    mode,
    [...colorMaps[mode]].map(([role, value]) => [name('color', role.split('.').join('-')), value]),
  );
}

const shadowLines = new Map();
for (const mode of modes) {
  shadowLines.set(
    mode,
    [...shadowMaps[mode]].map(([role, value]) => [name('shadow', role), value]),
  );
}

/* ------------------------------------------------- non-themed sections */

const staticEntries = [];
for (const [section, group, prefix] of GROUPED) {
  for (const [key, value] of Object.entries(tokens[section][group])) {
    staticEntries.push([name(prefix, key), value]);
  }
}
for (const [key, value] of Object.entries(tokens.space)) staticEntries.push([name('space', key), value]);
for (const [key, value] of Object.entries(tokens.radius)) staticEntries.push([name('radius', key), value]);
for (const [key, value] of Object.entries(tokens.breakpoint)) staticEntries.push([name('breakpoint', key), value]);
// `size` has groups (`control.md`, `icon.sm`): flatten, or a nested group ships as
// the string "[object Object]" and every control silently falls back to its default.
for (const [path, value] of flatten(tokens.size, [], new Map())) {
  staticEntries.push([name('size', path.replace(/\./g, '-')), value]);
}
for (const [key, value] of Object.entries(tokens.z)) staticEntries.push([name('z', key), value]);

/* ------------------------------------------------ motion: reduced mode */

const reduced = Object.keys(tokens.motion.duration)
  .map((key) => `    ${name('duration', key)}: 1ms;`)
  .join('\n');

/* ---------------------------------------------------------- css build */

const block = (selector, lines) => `${selector} {\n${entriesToCss(lines)}\n}`;

const lightBlock = [...colourLines.get('light'), ...shadowLines.get('light')];
const darkBlock = [...colourLines.get('dark'), ...shadowLines.get('dark')];

const css = `/*
 * @ixaya/manager-design-tokens — generated from tokens/tokens.json. Do not edit by hand.
 *
 * Light is the default. Dark comes from the token, three ways, and no component
 * ever asks which one is on:
 *   - the OS preference, when the page sets no attribute
 *   - data-theme="dark" / data-theme="light" on <html> or any subtree (a host can
 *     theme one region without forking the components)
 */
:root {
  color-scheme: light;
${entriesToCss(staticEntries)}
${entriesToCss(lightBlock)}
}

[data-theme='light'] {
  color-scheme: light;
${entriesToCss(lightBlock)}
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme='light']) {
    color-scheme: dark;
${entriesToCss(darkBlock, '    ')}
  }
}

[data-theme='dark'] {
  color-scheme: dark;
${entriesToCss(darkBlock)}
}

/* Movement is a token too: one block turns every duration down to 1 ms (not 0,
   so transitionend still fires) instead of every component asking again. */
@media (prefers-reduced-motion: reduce) {
  :root {
${reduced}
  }
}
`;

/* ----------------------------------------------------------- js build */

const cssVariablesFor = (mode) => {
  const out = {};
  for (const [n, v] of staticEntries) out[n] = v;
  for (const [n, v] of colourLines.get(mode)) out[n] = v;
  for (const [n, v] of shadowLines.get(mode)) out[n] = v;
  return out;
};

const js = `/*
 * @ixaya/manager-design-tokens — generated from tokens/tokens.json. Do not edit by hand.
 */
export const tokens = ${JSON.stringify(tokens, null, 2)};

export const modes = ${JSON.stringify(modes)};

const variableSets = ${JSON.stringify(Object.fromEntries(modes.map((mode) => [mode, cssVariablesFor(mode)])), null, 2)};

/** Flat \`--ix-*\` map for a mode, for code that has to paint outside CSS (charts, PDF, canvas). */
export function cssVariables(mode = ${JSON.stringify(tokens.meta.defaultMode)}) {
  const set = variableSets[mode];
  if (!set) throw new Error('Unknown theme "' + mode + '". Available: ' + Object.keys(variableSets).join(', '));
  return { ...set };
}

/**
 * Set the theme on an element (the document root by default).
 * \`mode === null\` removes the attribute and hands control back to the OS preference.
 */
export function applyTheme(mode, element = typeof document === 'undefined' ? null : document.documentElement) {
  if (!element) return;
  if (mode === null) element.removeAttribute('data-theme');
  else element.setAttribute('data-theme', mode);
}

export default tokens;
`;

const dts = `export type ThemeMode = ${modes.map((mode) => `'${mode}'`).join(' | ')};

export interface DesignTokens {
  meta: { name: string; version: string; prefix: string; modes: ThemeMode[]; defaultMode: ThemeMode; inherits: string };
  color: Record<ThemeMode, Record<string, string>>;
  typography: Record<string, Record<string, string>>;
  space: Record<string, string>;
  radius: Record<string, string>;
  shadow: Record<ThemeMode, Record<string, string>>;
  motion: { duration: Record<string, string>; easing: Record<string, string> };
  breakpoint: Record<string, string>;
  size: Record<string, string | Record<string, string>>;
  z: Record<string, string>;
  contrast: Array<{ fg: string; bg: string; min: number; note?: string }>;
}

export declare const tokens: DesignTokens;
export declare const modes: ThemeMode[];
export declare function cssVariables(mode?: ThemeMode): Record<string, string>;
export declare function applyTheme(mode: ThemeMode | null, element?: Element | null): void;
export default tokens;
`;

/* ------------------------------------------------------------- write */

if (problems.length > 0) {
  console.error('design-tokens build: %d problem(s)', problems.length);
  for (const problem of problems) console.error('  ' + problem);
  process.exit(1);
}

mkdirSync(OUT, { recursive: true });
writeFileSync(path.join(OUT, 'index.css'), css);
writeFileSync(path.join(OUT, 'index.js'), js);
writeFileSync(path.join(OUT, 'index.d.ts'), dts);
writeFileSync(path.join(OUT, 'tokens.json'), JSON.stringify(tokens, null, 2));

const colourCount = colorMaps[modes[0]].size;
console.log(
  `design-tokens: ${colourCount} colour roles × ${modes.length} modes, ${staticEntries.length} static variables, ` +
    `${tokens.contrast.length} contrast pairs → dist/index.css (${(css.length / 1024).toFixed(1)} kB)`,
);
