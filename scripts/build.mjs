/**
 * @ixaya/manager-design-tokens — build.
 *
 * Order matters and is the contract:
 *   1. validate the JSON shape (every leaf a string, both modes with the same roles)
 *   2. measure every contrast pair — a pair below its minimum stops the build here,
 *      before anything is written, so a failing stylesheet never reaches dist/
 *   3. render and write the artefacts
 *
 * `npm run check` re-runs all three and compares the result with the committed
 * files; `npm run build` is the only thing that writes.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { renderAll } from './lib/bundle.mjs';
import { flatten, loadTokens } from './lib/tokens.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const tokens = loadTokens(ROOT);

/* ------------------------------------------------------------- 1. shape */

const problems = [];

if (!tokens.meta?.name || !tokens.meta?.version || !tokens.meta?.prefix) {
  problems.push('meta.name, meta.version and meta.prefix are required');
}
if (!Array.isArray(tokens.meta?.modes) || tokens.meta.modes.length !== 2) {
  problems.push('meta.modes must list exactly the two modes this package ships');
}
for (const [section, value] of Object.entries(tokens)) {
  if (['meta', 'contrast'].includes(section)) continue;
  for (const [trail, leaf] of flatten(value, [], new Map())) {
    if (typeof leaf !== 'string') problems.push(`${section}.${trail} is ${typeof leaf}, not a string`);
  }
}

const modes = tokens.meta.modes;
const colourMaps = Object.fromEntries(modes.map((mode) => [mode, flatten(tokens.color[mode], [], new Map())]));
const [first, ...rest] = modes;
for (const mode of rest) {
  for (const key of colourMaps[first].keys()) {
    if (!colourMaps[mode].has(key)) problems.push(`colour role ${key} is defined in ${first} but missing in ${mode}`);
  }
  for (const key of colourMaps[mode].keys()) {
    if (!colourMaps[first].has(key)) problems.push(`colour role ${key} is defined in ${mode} but missing in ${first}`);
  }
}
for (const mode of modes) {
  if (Object.keys(tokens.shadow?.[mode] ?? {}).length === 0) problems.push(`shadow.${mode} is empty`);
}

if (problems.length > 0) {
  console.error('design-tokens build: %d problem(s) in tokens/tokens.json', problems.length);
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}

/* --------------------------------------------------------- 2 and 3. render */

let rendered;
try {
  rendered = renderAll(ROOT);
} catch (error) {
  console.error(`design-tokens build: ${error.message}`);
  process.exit(1);
}

const { result, declared } = rendered;

for (const row of result.rows) {
  const mark = row.ok ? 'ok  ' : 'FAIL';
  console.log(
    `  ${mark} ${row.mode.padEnd(5)} ${`${row.fg} on ${row.bg}`.padEnd(40)} ${row.ratio.toFixed(2).padStart(5)}:1  (min ${row.min})`,
  );
}

if (!result.ok) {
  console.error(
    `\ncontrast: ${result.failed.length} pair(s) below AA and ${result.problems.length} unresolved reference(s) — the build stops here; nothing was written.`,
  );
  for (const problem of result.problems) console.error(`  ${problem}`);
  for (const row of result.failed) {
    console.error(`  ${row.mode}: ${row.fg} on ${row.bg} is ${row.ratio.toFixed(2)}:1, below ${row.min}:1`);
  }
  process.exit(1);
}

for (const [relative, content] of rendered.files) {
  const target = path.join(ROOT, relative);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, content);
}

console.log(
  `\ndesign-tokens: ${declared.rows.length} variables (${declared.colour[first].length} colour roles × ${modes.length} modes), ` +
    `${result.pairs} contrast pairs → ${result.measurements} measurements, all at or above AA.`,
);
console.log(`written: ${[...rendered.files.keys()].join(', ')}`);
