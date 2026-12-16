/**
 * Smoke test for the JavaScript artefacts: the module loads, exposes the API
 * the README promises, and rejects an unknown theme instead of silently
 * returning nothing.
 */
import * as mod from '../dist/tokens.js';
import { readFileSync } from 'node:fs';

const checks = [];
const expect = (label, condition) => checks.push({ label, ok: Boolean(condition) });

expect('variableNames is populated', mod.variableNames.length > 20);
expect('light and dark are present', 'light' in mod.themes && 'dark' in mod.themes);
expect('a colour token reads as a hex value', /^#[0-9a-f]{6}$/.test(mod.light.color.paper));
expect('the dark theme differs from the light one', mod.dark.color.paper !== mod.light.color.paper);
expect('cssVariables returns one entry per token', Object.keys(mod.cssVariables('dark')).length === mod.variableNames.length);
expect('cssVariables defaults to light', mod.cssVariables()['--color-paper'] === mod.light.color.paper);

let rejected = false;
try {
  mod.cssVariables('sepia');
} catch (error) {
  rejected = error instanceof TypeError;
}
expect('an unknown theme throws a TypeError', rejected);

const dts = readFileSync(new URL('../dist/tokens.d.ts', import.meta.url), 'utf8');
expect('tokens.d.ts declares the public API', ['light', 'dark', 'variables', 'cssVariables', 'ThemeName'].every((name) => dts.includes(name)));

for (const check of checks) console.log(`${check.ok ? 'ok  ' : 'FAIL'} ${check.label}`);
const failed = checks.filter((check) => !check.ok);
if (failed.length) {
  console.error(`\n${failed.length} smoke check(s) failed`);
  process.exit(1);
}
console.log(`\nok — ${checks.length} smoke checks over the JavaScript build`);
