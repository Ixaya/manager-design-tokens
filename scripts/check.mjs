#!/usr/bin/env node
/**
 * The gate that runs in CI and before publishing:
 *   1. every contrast pair is measured in both themes (AA minimum);
 *   2. the committed artefacts are byte-identical to what the JSON produces.
 * Either failure exits non-zero.
 */
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { generate } from './lib/generate.mjs';
import { contrastSummary } from './lib/render.mjs';

const root = path.resolve(import.meta.dirname, '..');
const { model, meta, measured, failures, files } = generate(root);

const problems = [...failures];
const lines = [];

for (const [relative, expected] of Object.entries(files)) {
  const target = path.join(root, relative);
  if (!existsSync(target)) {
    problems.push(`${relative} is missing — run npm run build`);
    continue;
  }
  const actual = readFileSync(target, 'utf8');
  if (actual !== expected) {
    const expectedLines = expected.split('\n');
    const actualLines = actual.split('\n');
    let index = 0;
    while (index < expectedLines.length && actualLines[index] === expectedLines[index]) index += 1;
    problems.push(
      `${relative} is out of sync with tokens/*.json at line ${index + 1}:\n` +
        `      json  -> ${JSON.stringify((expectedLines[index] ?? '').slice(0, 120))}\n` +
        `      disk  -> ${JSON.stringify((actualLines[index] ?? '').slice(0, 120))}`,
    );
  } else {
    lines.push(`${relative}: in sync (${Buffer.byteLength(actual)} bytes)`);
  }
}

const summary = contrastSummary(measured);
for (const line of lines) console.log(line);
console.log('');

if (problems.length) {
  console.error(`check failed:\n  - ${problems.join('\n  - ')}`);
  process.exit(1);
}

for (const pair of measured) {
  const mark = (theme) => `${pair[theme].ratio.toFixed(2)}:1${pair[theme].pass ? '' : ' FAIL'}`;
  console.log(`  ${pair.id.padEnd(22)} min ${String(pair.minimum).padEnd(4)} light ${mark('light').padEnd(9)} dark ${mark('dark')}`);
}

console.log(
  `\nok — ${meta.name} ${meta.version}: ${model.tokens.length} tokens, ${summary.total} measurements over ` +
    `${summary.pairs} pairs, all above AA; every generated file matches the JSON.`,
);
