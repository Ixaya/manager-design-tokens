/**
 * @ixaya/manager-design-tokens — drift check.
 *
 * Two promises this package makes, and this file is where they are tested:
 *
 *   1. Every generated file matches `tokens/tokens.json`. Someone edits the JSON
 *      and forgets to commit `dist/`, or edits `dist/` by hand: the check fails
 *      and prints which file and how big the difference is. A stale stylesheet is
 *      how two implementations end up with two different blues.
 *   2. No framework lives here. The package is the contract both implementations
 *      read; the day Vue or React appears in it, one of them owns the other's
 *      tokens. The dependency list must stay empty and no source may import either.
 *
 *   npm run check
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { GENERATED, renderAll } from './lib/bundle.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const problems = [];

/* ------------------------------------------------------- 1. no framework */

const pkg = JSON.parse(readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
for (const field of ['dependencies', 'peerDependencies', 'optionalDependencies']) {
  const declared = Object.keys(pkg[field] ?? {});
  if (declared.length > 0) problems.push(`package.json ${field} must stay empty, found: ${declared.join(', ')}`);
}
const devDeps = Object.keys(pkg.devDependencies ?? {});
if (devDeps.length > 0) problems.push(`package.json devDependencies must stay empty, found: ${devDeps.join(', ')}`);

const FRAMEWORK = /\b(?:from\s+|require\()\s*['"](?:vue|react|react-dom|svelte|preact|@angular\/core)['"]/;
const SKIP = new Set(['node_modules', '.git', 'dist', 'demo', 'docs', '.wrangler']);

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    if (SKIP.has(entry)) continue;
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) {
      walk(full);
      continue;
    }
    if (!/\.(mjs|js|ts|json|css)$/.test(entry)) continue;
    if (entry === 'package-lock.json') continue;
    const text = readFileSync(full, 'utf8');
    if (FRAMEWORK.test(text)) problems.push(`${path.relative(ROOT, full)} imports a framework`);
  }
}
walk(ROOT);

/* -------------------------------------------------- 2. the prefix is ours */

const tokens = JSON.parse(readFileSync(path.join(ROOT, 'tokens/tokens.json'), 'utf8'));
if (tokens.meta?.prefix !== 'mgr') {
  problems.push(`tokens.meta.prefix must stay "mgr" (found "${tokens.meta?.prefix}"): the components consume --mgr-*`);
}

/* ------------------------------------------------------ 3. artefacts match */

let rendered;
try {
  rendered = renderAll(ROOT);
} catch (error) {
  console.error(`design-tokens check: ${error.message}`);
  process.exit(1);
}

const { result, declared } = rendered;

if (!result.ok) {
  problems.push(
    `contrast gate: ${result.failed.length} pair(s) below their minimum, ${result.problems.length} unresolved reference(s)`,
  );
  for (const row of result.failed) {
    problems.push(`  ${row.mode}: ${row.fg} on ${row.bg} is ${row.ratio.toFixed(2)}:1, below ${row.min}:1`);
  }
  for (const problem of result.problems) problems.push(`  ${problem}`);
}

const drifted = [];
for (const relative of GENERATED) {
  const target = path.join(ROOT, relative);
  if (!existsSync(target)) {
    drifted.push(`${relative} is missing`);
    continue;
  }
  const onDisk = readFileSync(target, 'utf8');
  const expected = rendered.files.get(relative);
  if (onDisk === expected) continue;
  const firstDiff = [...onDisk].findIndex((char, index) => char !== expected[index]);
  drifted.push(
    `${relative} differs from tokens/tokens.json (${onDisk.length} bytes on disk, ${expected.length} generated, ` +
      `first difference at character ${firstDiff === -1 ? 'end of file' : firstDiff})`,
  );
}

for (const entry of drifted) {
  problems.push(`${entry} — run npm run build and commit the result`);
}

/* ------------------------------------------- 4. every var() is a token */

const defined = new Set(
  [...rendered.files.get('dist/index.css').matchAll(/^\s+(--[a-z0-9-]+):/gm)].map((match) => match[1]),
);
const consumed = new Set(
  [...rendered.files.get('demo/index.html').matchAll(/var\((--[a-z0-9-]+)\)/g)].map((match) => match[1]),
);
for (const variable of consumed) {
  if (!defined.has(variable)) {
    problems.push(`demo/index.html uses var(${variable}), which no token in dist/index.css defines`);
  }
}

/* ---------------------------------------------------------------- report */

if (problems.length > 0) {
  console.error(`design-tokens check: ${problems.length} problem(s)`);
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}

console.log(
  `design-tokens check ok: ${declared.rows.length} variables, ${result.pairs} pairs, ${result.measurements} measurements ` +
    `(${result.tightest.fg} on ${result.tightest.bg} in ${result.tightest.mode} is the tightest at ` +
    `${result.tightest.ratio.toFixed(2)}:1 against ${result.tightest.min}:1); ` +
    `${GENERATED.length} generated files match the JSON; no framework in the tree.`,
);
