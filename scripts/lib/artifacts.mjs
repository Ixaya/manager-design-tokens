/**
 * @ixaya/manager-design-tokens — every generated file, rendered in memory.
 *
 * `build.mjs` writes what this module returns; `check.mjs` compares it byte for
 * byte with what is committed. That is the only reason a generated table, a
 * stylesheet and the JSON cannot disagree: they are the same function call, and
 * the drift check fails the branch when a committed file is older than the JSON.
 *
 * The stylesheet's shape is frozen: `dist/index.css`, imported by consumers as
 * `@ixaya/manager-design-tokens/css`. Renaming it would break `ui-vue` and
 * `ui-react` at the same time, for no gain.
 */

const escapeHtml = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const escapePipes = (value) => String(value).replace(/\|/g, '\\|');
const code = (value) => `\`${escapePipes(value)}\``;

const entriesToCss = (entries, indent = '  ') => entries.map(([n, v]) => `${indent}${n}: ${v};`).join('\n');

/* ------------------------------------------------------------ stylesheet */

export function renderCss(tokens, declared) {
  const { prefix, modes } = declared;
  const name = (...parts) => `--${prefix}-${parts.join('-')}`;

  const lightBlock = [
    ...declared.colour[modes[0]].map(([n, v]) => [n, v]),
    ...declared.catalog[modes[0]].map(([n, v]) => [n, v]),
    ...declared.shadow[modes[0]].map(([n, v]) => [n, v]),
  ];
  const darkBlock = [
    ...declared.colour[modes[1]].map(([n, v]) => [n, v]),
    ...declared.catalog[modes[1]].map(([n, v]) => [n, v]),
    ...declared.shadow[modes[1]].map(([n, v]) => [n, v]),
  ];
  const staticBlock = declared.static.map(([n, v]) => [n, v]);

  const reduced = Object.keys(tokens.motion.duration)
    .map((key) => `    ${name('duration', key)}: 1ms;`)
    .join('\n');

  return `/*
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
${entriesToCss(staticBlock)}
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
}

/* -------------------------------------------------------- code artefacts */

function variablesFor(declared, mode) {
  const out = {};
  for (const [n, v] of declared.static) out[n] = v;
  for (const [n, v] of declared.colour[mode]) out[n] = v;
  for (const [n, v] of declared.catalog[mode]) out[n] = v;
  for (const [n, v] of declared.shadow[mode]) out[n] = v;
  return out;
}

export function renderJs(tokens, declared) {
  const { modes } = declared;
  return `/*
 * @ixaya/manager-design-tokens — generated from tokens/tokens.json. Do not edit by hand.
 */
export const tokens = ${JSON.stringify(tokens, null, 2)};

export const modes = ${JSON.stringify(modes)};

const variableSets = ${JSON.stringify(Object.fromEntries(modes.map((mode) => [mode, variablesFor(declared, mode)])), null, 2)};

/** Flat \`--${declared.prefix}-*\` map for a mode, for code that has to paint outside CSS (charts, PDF, canvas). */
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
}

export function renderDts(tokens, declared) {
  const { modes } = declared;
  return `export type ThemeMode = ${modes.map((mode) => `'${mode}'`).join(' | ')};

export interface DesignTokens {
  meta: { name: string; version: string; prefix: string; modes: ThemeMode[]; defaultMode: ThemeMode; inherits: string };
  color: Record<ThemeMode, Record<string, string>>;
  /** Generated --mgr-catalog-<category>-<ink|field>: the colour of a module category, per mode. */
  catalog: Record<ThemeMode, Record<string, Record<string, string>>>;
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
}

/* -------------------------------------------------------------- markdown */

const ratio = (value) => `${value.toFixed(2)}:1`;

function themedTable(rows, { withSwatch = false } = {}) {
  const body = rows
    .map((row) => {
      const swatch = withSwatch
        ? `<span aria-hidden="true" style="display:inline-block;width:.75rem;height:.75rem;border:1px solid #8888;border-radius:2px;vertical-align:-.1rem;margin-right:.4rem;background:${escapeHtml(row.light)}"></span>`
        : '';
      return `| ${code(row.variable)} | ${swatch}${code(row.light)} | ${swatch.replace(row.light, row.dark)}${code(row.dark)} | ${code(row.path)} |`;
    })
    .join('\n');
  return (
    `| Variable | Light | Dark | Source |\n` +
    `| --- | --- | --- | --- |\n` +
    body
  );
}

function flatTable(rows) {
  return (
    `| Variable | Value | Source |\n` +
    `| --- | --- | --- |\n` +
    rows.map((row) => `| ${code(row.variable)} | ${code(row.light)} | ${code(row.path)} |`).join('\n')
  );
}

export function tokenTablesMarkdown(declared) {
  const section = (title, group) => {
    const rows = declared.rows.filter((row) => row.group === group);
    if (rows.length === 0) return '';
    const table = ['colour', 'shadow', 'catalog'].includes(group) ? themedTable(rows) : flatTable(rows);
    return `**${title}** — ${rows.length} variables\n\n${table}\n`;
  };
  return [
    section('Colour', 'colour'),
    section('Catalog', 'catalog'),
    section('Shadow', 'shadow'),
    section('Typography', 'typography'),
    section('Space', 'space'),
    section('Radius', 'radius'),
    section('Breakpoint', 'breakpoint'),
    section('Size', 'size'),
    section('Stacking order', 'layer'),
  ]
    .filter(Boolean)
    .join('\n');
}

/**
 * One row per pair, one column per mode. The same 29 pairs measured twice is a
 * wall of repeated names if written as 58 rows; the pairs are the unit a designer
 * argues about, so the pair is the row.
 */
export function contrastMarkdown(tokens, result) {
  const modes = result.modes;
  const pairs = tokens.contrast;
  const byPair = new Map();
  for (const row of result.rows) {
    const key = `${row.fg}|${row.bg}|${row.min}`;
    if (!byPair.has(key)) byPair.set(key, { fg: row.fg, bg: row.bg, min: row.min, note: row.note, modes: {} });
    byPair.get(key).modes[row.mode] = row;
  }
  const heads = modes.map((mode) => mode[0].toUpperCase() + mode.slice(1)).join(' | ');
  const rules = modes.map(() => '---:').join(' | ');
  const body = [...byPair.values()]
    .map((pair) => {
      const cells = modes
        .map((mode) => {
          const row = pair.modes[mode];
          if (!row) return '—';
          return `${ratio(row.ratio)} ${row.ok ? 'pass' : '**FAIL**'}`;
        })
        .join(' | ');
      return `| ${code(pair.fg)} on ${code(pair.bg)} | ${pair.min}:1 | ${cells} |`;
    })
    .join('\n');
  void pairs;
  return `| Pair | Minimum | ${heads} |\n| --- | ---: | ${rules} |\n${body}`;
}

export function contrastNotes(tokens, result) {
  const seen = new Set();
  const lines = [];
  for (const pair of tokens.contrast) {
    if (!pair.note || seen.has(pair.note)) continue;
    seen.add(pair.note);
    lines.push(`- **${pair.fg} / ${pair.bg}** — ${pair.note}`);
  }
  const tight = result.tightest;
  if (tight) {
    lines.push(
      `- **Tightest margin today** — ${tight.fg} on ${tight.bg} (${tight.mode}) is ${ratio(tight.ratio)} ` +
        `against a ${tight.min}:1 minimum; it is in the list so the next person sees it before production does.`,
    );
  }
  return lines.join('\n');
}

/* --------------------------------------------------------------- demo */

function swatchTable(rows) {
  const body = rows
    .map(
      (row) =>
        `<tr data-token="${escapeHtml(row.variable)}" data-search="${escapeHtml(`${row.variable} ${row.path} colour`)}">` +
        `<th scope="row"><button class="copy" type="button" data-var="${escapeHtml(row.variable)}" title="Copy var(${escapeHtml(row.variable)})"><code>${escapeHtml(row.variable)}</code></button></th>` +
        `<td class="value"><span class="swatch" style="background:${escapeHtml(row.light)}" aria-hidden="true"></span><code>${escapeHtml(row.light)}</code></td>` +
        `<td class="value"><span class="swatch" style="background:${escapeHtml(row.dark)}" aria-hidden="true"></span><code>${escapeHtml(row.dark)}</code></td>` +
        `<td class="source"><code>${escapeHtml(row.path)}</code></td>` +
        `</tr>`,
    )
    .join('\n');
  return body;
}

/** Themed rows without a swatch: a shadow string is not a colour to paint. */
function themedCodeTable(rows) {
  return rows
    .map(
      (row) =>
        `<tr data-token="${escapeHtml(row.variable)}" data-search="${escapeHtml(`${row.variable} ${row.path} shadow`)}">` +
        `<th scope="row"><button class="copy" type="button" data-var="${escapeHtml(row.variable)}" title="Copy var(${escapeHtml(row.variable)})"><code>${escapeHtml(row.variable)}</code></button></th>` +
        `<td class="value"><code>${escapeHtml(row.light)}</code></td>` +
        `<td class="value"><code>${escapeHtml(row.dark)}</code></td>` +
        `<td class="source"><code>${escapeHtml(row.path)}</code></td>` +
        `</tr>`,
    )
    .join('\n');
}

function referenceTable(rows) {
  return rows
    .map(
      (row) =>
        `<tr data-token="${escapeHtml(row.variable)}" data-search="${escapeHtml(`${row.variable} ${row.path} ${row.group}`)}">` +
        `<th scope="row"><button class="copy" type="button" data-var="${escapeHtml(row.variable)}" title="Copy var(${escapeHtml(row.variable)})"><code>${escapeHtml(row.variable)}</code></button></th>` +
        `<td class="value"><code>${escapeHtml(row.light)}</code></td>` +
        `<td class="source"><code>${escapeHtml(row.path)}</code></td>` +
        `</tr>`,
    )
    .join('\n');
}

function contrastRowsHtml(tokens, result) {
  const modes = result.modes;
  const byPair = new Map();
  for (const row of result.rows) {
    const key = `${row.fg}|${row.bg}|${row.min}`;
    if (!byPair.has(key)) byPair.set(key, { fg: row.fg, bg: row.bg, min: row.min, note: row.note, modes: {} });
    byPair.get(key).modes[row.mode] = row;
  }
  const head = `<tr><th scope="col">Pair</th><th scope="col" class="num">Minimum</th>${modes
    .map((mode) => `<th scope="col" class="num">${escapeHtml(mode[0].toUpperCase() + mode.slice(1))}</th>`)
    .join('')}</tr>`;
  const body = [...byPair.values()]
    .map((pair) => {
      const cells = modes
        .map((mode) => {
          const row = pair.modes[mode];
          if (!row) return '<td class="num">—</td>';
          // No colour coding: a ratio is a number, and red/green would make the
          // only signal a hue. The line above the table states that all of them
          // pass, and a failing pair never reaches a built page.
          return `<td class="num">${ratio(row.ratio)}</td>`;
        })
        .join('');
      return (
        `<tr><th scope="row"><code>${escapeHtml(pair.fg)}</code> on <code>${escapeHtml(pair.bg)}</code>` +
        (pair.note ? `<span class="pair-role">${escapeHtml(pair.note)}</span>` : '') +
        `</th><td class="num">${pair.min}:1</td>${cells}</tr>`
      );
    })
    .join('\n');
  return { head, body };
}

const TYPE_SAMPLES = [
  ['xs', 'Caption, footnote, badge label'],
  ['sm', 'Meta line, table cell'],
  ['md', 'Control label, dense paragraph'],
  ['lg', 'Body copy'],
  ['xl', 'Lead paragraph, card title'],
  ['2xl', 'Section headline'],
  ['3xl', 'Page headline'],
];

function typeSpecimens(tokens) {
  return Object.keys(tokens.typography.size)
    .map((key) => {
      const sample = TYPE_SAMPLES.find(([size]) => size === key)?.[1] ?? 'Sample text';
      return (
        `<div class="spec"><code class="spec__name">--mgr-font-size-${escapeHtml(key)} · ${escapeHtml(tokens.typography.size[key])}</code>` +
        `<p class="spec__sample" style="font-size:var(--mgr-font-size-${escapeHtml(key)})">${escapeHtml(sample)}</p></div>`
      );
    })
    .join('\n');
}

function spaceScale(tokens) {
  return Object.keys(tokens.space)
    .map(
      (key) =>
        `<li><code>--mgr-space-${escapeHtml(key)}</code>` +
        `<span class="space-bar" style="width:var(--mgr-space-${escapeHtml(key)})" aria-hidden="true"></span>` +
        `<span class="role">${escapeHtml(tokens.space[key])}</span></li>`,
    )
    .join('\n');
}

function radiusChips(tokens) {
  return Object.keys(tokens.radius)
    .map(
      (key) =>
        `<div class="chip"><span class="chip__box" style="border-radius:var(--mgr-radius-${escapeHtml(key)})" aria-hidden="true"></span>` +
        `<code>--mgr-radius-${escapeHtml(key)}</code><span class="role">${escapeHtml(tokens.radius[key])}</span></div>`,
    )
    .join('\n');
}

function shadowCards(rows) {
  return rows
    .map(
      (row) =>
        `<div class="raised" style="box-shadow:var(${escapeHtml(row.variable)})">` +
        `<strong>${escapeHtml(row.variable)}</strong>` +
        `<p>light ${escapeHtml(row.light)}</p><p>dark ${escapeHtml(row.dark)}</p></div>`,
    )
    .join('\n');
}

function breakpointList(tokens) {
  return Object.keys(tokens.breakpoint)
    .map(
      (key) =>
        `<li><code>--mgr-breakpoint-${escapeHtml(key)}</code> <span class="role">${escapeHtml(tokens.breakpoint[key])}</span></li>`,
    )
    .join('\n');
}

/** Durations and easings, and the 1 ms substitution the stylesheet applies. */
function motionRows(tokens) {
  const rows = [
    ...Object.entries(tokens.motion.duration).map(([key, value]) => [
      `--mgr-duration-${key}`,
      value,
      '1 ms',
    ]),
    ...Object.entries(tokens.motion.easing).map(([key, value]) => [`--mgr-easing-${key}`, value, 'unchanged']),
  ];
  return rows
    .map(
      ([variable, value, reduced]) =>
        `<tr><th scope="row"><code>${escapeHtml(variable)}</code></th>` +
        `<td class="value"><code>${escapeHtml(value)}</code></td>` +
        `<td class="value"><code>${escapeHtml(reduced)}</code></td></tr>`,
    )
    .join('\n');
}

/** The reduced-motion block, exactly as the stylesheet ships it. */
function reducedMotionBlock(tokens, declared) {
  const lines = Object.keys(tokens.motion.duration)
    .map((key) => `    --${declared.prefix}-duration-${key}: 1ms;`)
    .join('\n');
  return `@media (prefers-reduced-motion: reduce) {\n  :root {\n${lines}\n  }\n}`;
}

const fill = (template, values, label) => {
  const missing = [...template.matchAll(/\{\{([A-Z_]+)\}\}/g)].map((match) => match[1]).filter((key) => !(key in values));
  if (missing.length > 0) {
    throw new Error(`${label}: template placeholder(s) without a value: ${[...new Set(missing)].join(', ')}`);
  }
  return template.replace(/\{\{([A-Z_]+)\}\}/g, (_, key) => values[key]);
};

export function renderDemo(template, tokens, declared, result) {
  const contrast = contrastRowsHtml(tokens, result);
  return fill(
    template,
    {
      VERSION: escapeHtml(tokens.meta.version),
      PREFIX: escapeHtml(declared.prefix),
      TOKEN_COUNT: String(declared.rows.length),
      REFERENCE_COUNT: String(declared.rows.filter((row) => !['colour', 'shadow', 'catalog'].includes(row.group)).length),
      PAIR_COUNT: String(result.pairs),
      MEASUREMENT_COUNT: String(result.measurements),
      COLOUR_ROWS: swatchTable(declared.rows.filter((row) => ['colour', 'catalog'].includes(row.group))),
      SHADOW_ROWS: themedCodeTable(declared.rows.filter((row) => row.group === 'shadow')),
      REFERENCE_ROWS: referenceTable(declared.rows.filter((row) => !['colour', 'shadow', 'catalog'].includes(row.group))),
      CONTRAST_HEAD: contrast.head,
      CONTRAST_BODY: contrast.body,
      TIGHTEST: result.tightest
        ? `${escapeHtml(result.tightest.fg)} on ${escapeHtml(result.tightest.bg)} in ${escapeHtml(result.tightest.mode)}, ${ratio(result.tightest.ratio)} against a ${result.tightest.min}:1 minimum`
        : 'none',
      TYPE_SPECIMENS: typeSpecimens(tokens),
      SPACE_SCALE: spaceScale(tokens),
      RADIUS_CHIPS: radiusChips(tokens),
      SHADOW_CARDS: shadowCards(declared.rows.filter((row) => row.group === 'shadow')),
      MOTION_ROWS: motionRows(tokens),
      MOTION_REDUCED: escapeHtml(reducedMotionBlock(tokens, declared)),
      BREAKPOINTS: breakpointList(tokens),
    },
    'demo',
  );
}

export function renderDocs(template, tokens, declared, result) {
  return fill(
    template,
    {
      VERSION: tokens.meta.version,
      PREFIX: declared.prefix,
      TOKEN_COUNT: String(declared.rows.length),
      PAIR_COUNT: String(result.pairs),
      MEASUREMENT_COUNT: String(result.measurements),
      TOKEN_TABLES: tokenTablesMarkdown(declared),
      CONTRAST_TABLE: contrastMarkdown(tokens, result),
      CONTRAST_NOTES: contrastNotes(tokens, result),
    },
    'docs',
  );
}

/* -------------------------------------------------------------- README */

const REGION = (name) => ({ begin: `<!-- BEGIN GENERATED:${name} -->`, end: `<!-- END GENERATED:${name} -->` });

export function replaceRegion(markdown, name, body) {
  const { begin, end } = REGION(name);
  const start = markdown.indexOf(begin);
  const stop = markdown.indexOf(end);
  if (start === -1 || stop === -1 || stop < start) {
    throw new Error(`README: the "${name}" generated region is missing (${begin} … ${end})`);
  }
  return `${markdown.slice(0, start + begin.length)}\n${body.trim()}\n${markdown.slice(stop)}`;
}

export function renderReadme(readme, tokens, declared, result) {
  let out = readme;
  out = replaceRegion(
    out,
    'counts',
    `**${declared.rows.length} CSS custom properties · ${result.pairs} pairs · ${result.measurements} measurements · ` +
      `${declared.modes.length} modes · version ${tokens.meta.version}**`,
  );
  out = replaceRegion(out, 'tokens', tokenTablesMarkdown(declared));
  out = replaceRegion(
    out,
    'contrast',
    `${contrastMarkdown(tokens, result)}\n\n${contrastNotes(tokens, result)}`,
  );
  return out;
}
