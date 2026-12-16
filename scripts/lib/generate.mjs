/**
 * One function that produces every artefact in memory. `build` writes them,
 * `check` compares them with what is on disk — that is the whole drift guard,
 * and it is why neither script can disagree with the other.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { readTokens, packageMeta } from './resolve.mjs';
import {
  gate,
  measure,
  renderContrastJson,
  renderContrastTable,
  renderCss,
  renderDts,
  renderJs,
  renderJson,
  renderTokenTable,
  renderTs,
} from './render.mjs';
import { renderDemo } from './render-demo.mjs';

const MARKER = (name) => ({
  start: `<!-- BEGIN GENERATED ${name} -->`,
  end: `<!-- END GENERATED ${name} -->`,
});

export function injectGenerated(readme, name, contents) {
  const { start, end } = MARKER(name);
  const from = readme.indexOf(start);
  const to = readme.indexOf(end);
  if (from === -1 || to === -1 || to < from) {
    throw new Error(
      `README.md must contain "${start}" and "${end}" so the table can be generated instead of typed`,
    );
  }
  return `${readme.slice(0, from + start.length)}\n${contents}\n${readme.slice(to)}`;
}

export function generate(root) {
  const model = readTokens(root);
  const meta = packageMeta(root);
  const measured = measure(model);
  const failures = gate(measured);

  const files = {
    'dist/tokens.css': renderCss(model, meta),
    'dist/tokens.js': renderJs(model, meta),
    'dist/tokens.ts': renderTs(model, meta),
    'dist/tokens.d.ts': renderDts(model, meta),
    'dist/tokens.json': renderJson(model, meta),
    'dist/contrast.json': renderContrastJson(measured, meta),
    'demo/index.html': renderDemo(model, measured, meta),
  };
  // The demo folder is what gets published, so it carries its own copy of the
  // generated CSS. Same bytes as dist/tokens.css, produced by the same call.
  files['demo/tokens.css'] = files['dist/tokens.css'];

  const readme = readFileSync(path.join(root, 'README.md'), 'utf8');
  const withTokens = injectGenerated(readme, 'TOKENS', renderTokenTable(model));
  files['README.md'] = injectGenerated(withTokens, 'CONTRAST', renderContrastTable(measured));

  return { model, meta, measured, failures, files };
}
