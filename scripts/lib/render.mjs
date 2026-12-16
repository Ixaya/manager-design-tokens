/**
 * Renderers. Every artefact is a pure function of the token model, so build
 * (write) and check (compare) produce the same bytes.
 */
import { contrast } from './contrast.mjs';

const IDENTIFIER = /^[A-Za-z_$][A-Za-z0-9_$]*$/;
const key = (name) => (IDENTIFIER.test(name) ? name : JSON.stringify(name));
const indent = (level) => '  '.repeat(level);

/* --------------------------------------------------------------- measuring */

export function measure(model) {
  return model.pairs.map((pair) => {
    const fg = model.byId.get(pair.foreground);
    const bg = model.byId.get(pair.background);
    const result = { ...pair, light: null, dark: null };
    for (const theme of ['light', 'dark']) {
      const ratio = contrast(fg[theme], bg[theme]);
      result[theme] = { ratio, pass: ratio >= pair.minimum };
    }
    return result;
  });
}

export function gate(measured) {
  const failures = [];
  for (const pair of measured) {
    for (const theme of ['light', 'dark']) {
      if (!pair[theme].pass) {
        failures.push(
          `${theme}: ${pair.foreground} on ${pair.background} is ${pair[theme].ratio.toFixed(2)}:1, ` +
            `below ${pair.minimum}:1 (${pair.id})`,
        );
      }
    }
  }
  return failures;
}

/* -------------------------------------------------------------------- css */

const header = (meta, generator) =>
  `/* ${generator} — do not edit by hand.\n` +
  ` * ${meta.name} ${meta.version} · ${meta.license} · ${meta.repository}\n` +
  ` * Source: tokens/*.json. Run \`npm run build\` after editing them. */\n`;

function declarations(model, theme, level) {
  const lines = [];
  let current = null;
  for (const token of model.tokens) {
    if (token.group !== current) {
      if (current !== null) lines.push('');
      current = token.group;
      lines.push(`${indent(level)}/* ${token.group} */`);
    }
    lines.push(`${indent(level)}${token.cssVar}: ${token[theme]};`);
  }
  return lines.join('\n');
}

export function renderCss(model, meta) {
  const parts = [header(meta, 'Generated from tokens/*.json by scripts/build.mjs')];
  parts.push(`:root {\n  color-scheme: light;\n\n${declarations(model, 'light', 1)}\n}\n`);
  parts.push(
    `@media (prefers-color-scheme: dark) {\n` +
      `  :root:not([data-theme="light"]) {\n    color-scheme: dark;\n\n${declarations(model, 'dark', 2)}\n  }\n}\n`,
  );
  parts.push(
    `:root[data-theme="dark"] {\n  color-scheme: dark;\n\n${declarations(model, 'dark', 1)}\n}\n`,
  );
  const durations = model.tokens.filter((token) => token.group === 'motion' && token.key.startsWith('duration-'));
  if (durations.length) {
    const lines = durations.map((token) => `    ${token.cssVar}: 0ms;`).join('\n');
    // The selector list is not decoration: the theme blocks above are
    // `:root:not([data-theme="light"])` and `:root[data-theme="dark"]`, both
    // (0,2,0). A bare `:root` here would lose the cascade against them and a
    // reduced-motion user with an explicit theme would keep the 120ms. Measured,
    // not guessed: see the note in README.
    parts.push(
      `/* Reduced motion: the states stay, the movement goes. Done here so no consumer can forget it. */\n` +
        `@media (prefers-reduced-motion: reduce) {\n  :root,\n  :root[data-theme] {\n${lines}\n  }\n}\n`,
    );
  }
  return parts.join('\n');
}

/* --------------------------------------------------------------- js and ts */

function nested(model, theme) {
  const groups = [];
  for (const group of model.groups) {
    groups.push([group.name, group.tokens.map((token) => [token.key, token[theme]])]);
  }
  return groups;
}

function objectLiteral(groups, level, asType) {
  const body = groups
    .map(([name, entries]) => {
      const inner = entries
        .map(([entryKey, value]) =>
          asType
            ? `${indent(level + 1)}readonly ${key(entryKey)}: ${JSON.stringify(value)};`
            : `${indent(level + 1)}${key(entryKey)}: ${JSON.stringify(value)},`,
        )
        .join('\n');
      return `${indent(level)}${key(name)}: {\n${inner}\n${indent(level)}},`;
    })
    .join('\n');
  return `{\n${body}\n}`;
}

function flatEntries(model, theme) {
  return model.tokens.map((token) => `${indent(2)}${JSON.stringify(token.cssVar)}: ${JSON.stringify(token[theme])},`).join('\n');
}

const runtime = (signature) => `export const variableNames = Object.keys(variables.light);

/**
 * Every custom property for one theme, ready to be written on a style
 * attribute or injected into a stylesheet.
 */
export function cssVariables(${signature}) {
  if (!Object.hasOwn(variables, theme)) {
    throw new TypeError(\`unknown theme "\${theme}": expected "light" or "dark"\`);
  }
  return { ...variables[theme] };
}`;

export function renderJs(model, meta) {
  return [
    header(meta, 'Generated from tokens/*.json by scripts/build.mjs'),
    `export const variables = {\n  light: {\n${flatEntries(model, 'light')}\n  },\n  dark: {\n${flatEntries(model, 'dark')}\n  },\n};\n`,
    `export const light = ${objectLiteral(nested(model, 'light'), 0, false)};\n`,
    `export const dark = ${objectLiteral(nested(model, 'dark'), 0, false)};\n`,
    `export const themes = { light, dark };\n`,
    runtime('theme = "light"') + '\n',
  ].join('\n');
}

const TYPES = `export type ThemeName = 'light' | 'dark';
export type Tokens = typeof light;
export type GroupName = keyof Tokens;
export type TokenName = { [G in GroupName]: keyof Tokens[G] }[GroupName];
export type VariableName = keyof typeof variables.light;`;

export function renderTs(model, meta) {
  return [
    header(meta, 'Generated from tokens/*.json by scripts/build.mjs'),
    `export const variables = {\n  light: {\n${flatEntries(model, 'light')}\n  },\n  dark: {\n${flatEntries(model, 'dark')}\n  },\n} as const;\n`,
    `export const light = ${objectLiteral(nested(model, 'light'), 0, false)} as const;\n`,
    `export const dark = ${objectLiteral(nested(model, 'dark'), 0, false)} as const;\n`,
    `export const themes = { light, dark } as const;\n`,
    runtime('theme: ThemeName = "light"') + '\n',
    TYPES + '\n',
  ].join('\n');
}

export function renderDts(model, meta) {
  return [
    header(meta, 'Generated from tokens/*.json by scripts/build.mjs'),
    `export declare const variables: {\n  readonly light: {\n${flatEntries(model, 'light')}\n  };\n  readonly dark: {\n${flatEntries(model, 'dark')}\n  };\n};\n`,
    `export declare const light: ${objectLiteral(nested(model, 'light'), 0, true)};\n`,
    `export declare const dark: ${objectLiteral(nested(model, 'dark'), 0, true)};\n`,
    `export declare const themes: {\n  readonly light: typeof light;\n  readonly dark: typeof dark;\n};\n`,
    `export declare const variableNames: string[];\n`,
    `export declare function cssVariables(theme?: ThemeName): Record<string, string>;\n`,
    TYPES + '\n',
  ].join('\n');
}

export function renderJson(model, meta) {
  const doc = {
    name: meta.name,
    version: meta.version,
    license: meta.license,
    themes: {
      light: Object.fromEntries(model.tokens.map((token) => [token.cssVar, token.light])),
      dark: Object.fromEntries(model.tokens.map((token) => [token.cssVar, token.dark])),
    },
    tokens: model.tokens.map((token) => ({
      variable: token.cssVar,
      group: token.group,
      role: token.role,
      light: token.light,
      dark: token.dark,
    })),
  };
  return JSON.stringify(doc, null, 2) + '\n';
}

export function renderContrastJson(measured, meta) {
  return (
    JSON.stringify(
      {
        name: meta.name,
        version: meta.version,
        standard: 'WCAG 2.2 AA (1.4.3 text 4.5:1, 1.4.11 UI 3:1)',
        pairs: measured.map((pair) => ({
          id: pair.id,
          role: pair.role,
          foreground: pair.foreground,
          background: pair.background,
          minimum: pair.minimum,
          light: { ratio: Number(pair.light.ratio.toFixed(2)), pass: pair.light.pass },
          dark: { ratio: Number(pair.dark.ratio.toFixed(2)), pass: pair.dark.pass },
        })),
      },
      null,
      2,
    ) + '\n'
  );
}

/* ----------------------------------------------------------------- tables */

const ratio = (value) => `${value.toFixed(2)}:1`;

export function renderTokenTable(model) {
  const rows = model.tokens.map(
    (token) => `| \`${token.cssVar}\` | \`${token.light}\` | \`${token.dark}\` | ${token.role} |`,
  );
  return [
    '| Token | Light | Dark | Role |',
    '| --- | --- | --- | --- |',
    ...rows,
  ].join('\n');
}

export function renderContrastTable(measured) {
  const rows = measured.map(
    (pair) =>
      `| \`${pair.foreground}\` on \`${pair.background}\` | ${pair.minimum}:1 | ${ratio(pair.light.ratio)} | ${ratio(
        pair.dark.ratio,
      )} | ${pair.role} |`,
  );
  return [
    '| Pair | Minimum | Light | Dark | Where it is used |',
    '| --- | --- | --- | --- | --- |',
    ...rows,
  ].join('\n');
}

export function contrastSummary(measured) {
  const total = measured.length * 2;
  const worst = measured
    .flatMap((pair) => [
      { id: pair.id, theme: 'light', ratio: pair.light.ratio, minimum: pair.minimum },
      { id: pair.id, theme: 'dark', ratio: pair.dark.ratio, minimum: pair.minimum },
    ])
    .sort((a, b) => a.ratio - a.minimum - (b.ratio - b.minimum));
  return { total, worst: worst[0], pairs: measured.length };
}
