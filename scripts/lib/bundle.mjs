/**
 * @ixaya/manager-design-tokens — the full artefact set.
 *
 * Everything the repository publishes is produced here, from `tokens/tokens.json`
 * plus the two templates and the README prose. `build.mjs` writes the map and
 * `check.mjs` compares it with the files on disk, so "generated" is a fact the CI
 * can test rather than a claim in a comment.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';

import { declare, loadTokens } from './tokens.mjs';
import { asJson, measure } from './contrast.mjs';
import {
  renderCss,
  renderDocs,
  renderDemo,
  renderDts,
  renderJs,
  renderReadme,
} from './artifacts.mjs';

export const GENERATED = [
  'dist/index.css',
  'dist/index.js',
  'dist/index.d.ts',
  'dist/tokens.json',
  'dist/contrast.json',
  'README.md',
  'demo/index.html',
  'demo/tokens.css',
  'demo/contrast.json',
  'demo/tokens.json',
  'docs/design-tokens.md',
];

const read = (root, relative) => readFileSync(path.join(root, relative), 'utf8');

export function renderAll(root) {
  const tokens = loadTokens(root);
  const declared = declare(tokens);
  const result = measure(tokens);

  const css = renderCss(tokens, declared);
  const files = new Map();

  files.set('dist/index.css', css);
  files.set('dist/index.js', renderJs(tokens, declared));
  files.set('dist/index.d.ts', renderDts(tokens, declared));
  files.set('dist/tokens.json', JSON.stringify(tokens, null, 2));
  files.set('dist/contrast.json', `${JSON.stringify(asJson(result), null, 2)}\n`);
  files.set(
    'README.md',
    renderReadme(read(root, 'README.md'), tokens, declared, result),
  );
  files.set('demo/index.html', renderDemo(read(root, 'templates/demo.html'), tokens, declared, result));
  files.set('demo/tokens.css', css);
  files.set('demo/contrast.json', files.get('dist/contrast.json'));
  files.set('demo/tokens.json', files.get('dist/tokens.json'));
  files.set('docs/design-tokens.md', renderDocs(read(root, 'templates/design-tokens.md'), tokens, declared, result));

  return { tokens, declared, result, files };
}
