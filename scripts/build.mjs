#!/usr/bin/env node
/**
 * Generates dist/, the demo page and the README tables from tokens/*.json and
 * refuses to write anything if a contrast pair is below its minimum.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { generate } from './lib/generate.mjs';
import { contrastSummary } from './lib/render.mjs';

const root = path.resolve(import.meta.dirname, '..');

const { model, meta, measured, failures, files } = generate(root);

if (failures.length) {
  console.error(`contrast gate: ${failures.length} pair(s) below AA, nothing written.\n  - ${failures.join('\n  - ')}`);
  process.exit(1);
}

for (const [relative, contents] of Object.entries(files)) {
  const target = path.join(root, relative);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, contents);
  console.log(`wrote ${relative} (${Buffer.byteLength(contents)} bytes)`);
}

const summary = contrastSummary(measured);
console.log(
  `\n${meta.name} ${meta.version}: ${model.tokens.length} tokens, ${summary.total} contrast measurements ` +
    `over ${summary.pairs} pairs, all at or above AA.`,
);
console.log(`tightest margin: ${summary.worst.id} (${summary.worst.theme}) ${summary.worst.ratio.toFixed(2)}:1 vs ${summary.worst.minimum}:1`);
