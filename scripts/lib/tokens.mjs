/**
 * @ixaya/manager-design-tokens — the declared variables.
 *
 * One place decides a token's CSS name, and every artefact (stylesheet, README,
 * reference page, docs page) reads that same list. A table typed by hand is a
 * second source of truth, and the day it disagrees with the CSS nobody notices,
 * because a table cannot fail a build.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';

export const SOURCE = 'tokens/tokens.json';

export function loadTokens(repoRoot) {
  return JSON.parse(readFileSync(path.join(repoRoot, SOURCE), 'utf8'));
}

export function flatten(value, trail = [], into = new Map()) {
  if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
    for (const [key, child] of Object.entries(value)) flatten(child, [...trail, key], into);
    return into;
  }
  into.set(trail.join('.'), value);
  return into;
}

const kebab = (value) => value.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

/** Sections whose shape is `section.group.key` → `--mgr-<group>-<key>`. */
const GROUPED = [
  ['typography', 'family', 'font-family', 'typography'],
  ['typography', 'size', 'font-size', 'typography'],
  ['typography', 'weight', 'font-weight', 'typography'],
  ['typography', 'line', 'line-height', 'typography'],
  ['typography', 'tracking', 'tracking', 'typography'],
  ['motion', 'duration', 'duration', 'motion'],
  ['motion', 'easing', 'easing', 'motion'],
];

/**
 * Every declared variable.
 *
 * Returns { prefix, modes, static, colour, shadow, rows }:
 *   static   [[name, value, path, group]]              — theme-independent
 *   colour   { light: [[name, value, path]], dark: … } — same order in both modes
 *   shadow   { light: [[name, value, path]], dark: … }
 *   rows     [{ name, path, group, light, dark }]      — flat, for tables
 */
export function declare(tokens) {
  const prefix = tokens.meta?.prefix ?? 'ix';
  const modes = tokens.meta.modes;
  const name = (...parts) => `--${prefix}-${parts.map(kebab).join('-')}`;

  const staticEntries = [];
  for (const [section, group, cssGroup, label] of GROUPED) {
    for (const [key, value] of Object.entries(tokens[section][group])) {
      staticEntries.push([name(cssGroup, key), value, `${section}.${group}.${key}`, label]);
    }
  }
  for (const [key, value] of Object.entries(tokens.space)) {
    staticEntries.push([name('space', key), value, `space.${key}`, 'space']);
  }
  for (const [key, value] of Object.entries(tokens.radius)) {
    staticEntries.push([name('radius', key), value, `radius.${key}`, 'radius']);
  }
  for (const [key, value] of Object.entries(tokens.breakpoint)) {
    staticEntries.push([name('breakpoint', key), value, `breakpoint.${key}`, 'breakpoint']);
  }
  // `size` has groups (`control.md`, `icon.sm`): flatten, or a nested group ships
  // as the string "[object Object]" and every control falls back to its default.
  for (const [path, value] of flatten(tokens.size, [], new Map())) {
    staticEntries.push([name('size', path.replace(/\./g, '-')), value, `size.${path}`, 'size']);
  }
  for (const [key, value] of Object.entries(tokens.z)) {
    staticEntries.push([name('z', key), value, `z.${key}`, 'layer']);
  }

  const colour = {};
  const shadow = {};
  const catalog = {};
  for (const mode of modes) {
    colour[mode] = [...flatten(tokens.color[mode], [], new Map())].map(([role, value]) => [
      name('color', role.split('.').join('-')),
      value,
      `color.${mode}.${role}`,
    ]);
    shadow[mode] = [...flatten(tokens.shadow[mode], [], new Map())].map(([role, value]) => [
      name('shadow', role),
      value,
      `shadow.${mode}.${role}`,
    ]);
    // `catalog.<category>.<ink|field>`: the colour of a module category. It is a
    // themed role like the rest (same modes, same contract), but its names are
    // the vocabulary of the module catalog, not of the schema: `--mgr-catalog-<slug>-ink`.
    catalog[mode] = [...flatten(tokens.catalog[mode], [], new Map())].map(([role, value]) => [
      name('catalog', role.split('.').join('-')),
      value,
      `catalog.${mode}.${role}`,
    ]);
  }

  const rows = [
    ...staticEntries.map(([variable, value, path, group]) => ({ variable, path, group, light: value, dark: value })),
    ...colour[modes[0]].map(([variable, value, path], index) => {
      const darkValue = colour[modes[1]]?.[index]?.[1] ?? value;
      const darkPath = colour[modes[1]]?.[index]?.[2] ?? path;
      return { variable, path: path.replace(`color.${modes[0]}.`, 'color.'), group: 'colour', light: value, dark: darkValue, darkPath };
    }),
    ...shadow[modes[0]].map(([variable, value, path], index) => {
      const darkValue = shadow[modes[1]]?.[index]?.[1] ?? value;
      return { variable, path: path.replace(`shadow.${modes[0]}.`, 'shadow.'), group: 'shadow', light: value, dark: darkValue };
    }),
    ...catalog[modes[0]].map(([variable, value, path], index) => {
      const darkValue = catalog[modes[1]]?.[index]?.[1] ?? value;
      return { variable, path: path.replace(`catalog.${modes[0]}.`, 'catalog.'), group: 'catalog', light: value, dark: darkValue };
    }),
  ];

  return { prefix, modes, static: staticEntries, colour, shadow, catalog, rows };
}

/** Rows of one table group, in declaration order. */
export function groupRows(declared, group) {
  return declared.rows.filter((row) => row.group === group);
}
