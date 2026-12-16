/**
 * Reads tokens/*.json, validates it and flattens it into one ordered list.
 *
 * The order of FILES below is the order of the generated CSS and of the
 * tables in the README, so the output is byte-stable across runs: build and
 * check compare the same bytes.
 */
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { isHex } from './contrast.mjs';

export const FILES = [
  'color',
  'typography',
  'space',
  'radius',
  'shadow',
  'motion',
  'breakpoint',
  'layout',
  'border',
  'focus',
];

const HEX_GROUPS = new Set(['color']);

export function cssVarName(prefix, key) {
  if (key === 'default') return `--${prefix}`;
  return prefix ? `--${prefix}-${key}` : `--${key}`;
}

export function readTokens(root) {
  const dir = path.join(root, 'tokens');
  const problems = [];
  const groups = [];

  for (const name of FILES) {
    const file = path.join(dir, `${name}.json`);
    let doc;
    try {
      doc = JSON.parse(readFileSync(file, 'utf8'));
    } catch (error) {
      problems.push(`tokens/${name}.json: ${error.message}`);
      continue;
    }
    if (!doc.group || typeof doc.group !== 'string') problems.push(`tokens/${name}.json: missing "group"`);

    const blocks = Array.isArray(doc.tokens)
      ? doc.tokens
      : [{ group: doc.group, description: doc.description, tokens: doc.tokens, cssPrefix: doc.cssPrefix }];

    for (const block of blocks) {
      const tokens = [];
      // A group keeps its own name as the prefix ("color.paper" -> --color-paper);
      // a group whose published names carry no prefix (--measure, --shell) sets
      // "cssPrefix": "" so adopting this package renames nothing in the product.
      const prefix = block.cssPrefix ?? doc.cssPrefix ?? block.group;
      for (const [key, entry] of Object.entries(block.tokens || {})) {
        const where = `${block.group}.${key}`;
        if (!entry || typeof entry !== 'object') {
          problems.push(`${where}: token must be an object`);
          continue;
        }
        const themed = 'light' in entry || 'dark' in entry;
        if (themed) {
          for (const theme of ['light', 'dark']) {
            if (typeof entry[theme] !== 'string' || entry[theme].trim() === '') {
              problems.push(`${where}: needs a non-empty "${theme}"`);
            } else if (HEX_GROUPS.has(block.group) && !isHex(entry[theme])) {
              problems.push(`${where}: ${theme} must be a #rrggbb colour — the contrast guard cannot measure anything else`);
            }
          }
        } else if (typeof entry.value !== 'string' || entry.value.trim() === '') {
          problems.push(`${where}: needs a non-empty "value" (or both "light" and "dark")`);
        }
        if (typeof entry.role !== 'string' || entry.role.trim() === '') {
          problems.push(`${where}: needs a "role" — a token nobody can explain is a token nobody uses`);
        }
        if (HEX_GROUPS.has(block.group) && !themed) {
          problems.push(`${where}: every colour token is themed (light + dark)`);
        }
        tokens.push({
          cssVar: cssVarName(prefix, key),
          group: block.group,
          key,
          role: entry.role || '',
          themed,
          light: themed ? entry.light : entry.value,
          dark: themed ? entry.dark : entry.value,
        });
      }
      groups.push({ name: block.group, description: block.description || '', tokens });
    }
  }

  const seen = new Map();
  for (const token of groups.flatMap((group) => group.tokens)) {
    if (seen.has(token.cssVar)) problems.push(`${token.cssVar}: declared twice`);
    seen.set(token.cssVar, token);
  }

  const all = groups.flatMap((group) => group.tokens);
  const byId = new Map(all.map((token) => [`${token.group}.${token.key}`, token]));

  const contrastDoc = JSON.parse(readFileSync(path.join(dir, 'contrast.json'), 'utf8'));
  const pairs = [];
  for (const pair of contrastDoc.pairs || []) {
    const fg = byId.get(pair.foreground);
    const bg = byId.get(pair.background);
    if (!fg) problems.push(`contrast ${pair.id}: unknown token ${pair.foreground}`);
    if (!bg) problems.push(`contrast ${pair.id}: unknown token ${pair.background}`);
    if (!(pair.minimum >= 3 && pair.minimum <= 21)) problems.push(`contrast ${pair.id}: minimum must be 3..21`);
    if (fg && !fg.themed) problems.push(`contrast ${pair.id}: ${pair.foreground} is not a colour token`);
    if (bg && !bg.themed) problems.push(`contrast ${pair.id}: ${pair.background} is not a colour token`);
    pairs.push({ ...pair });
  }
  if (problems.length) {
    const error = new Error(`token validation failed:\n  - ${problems.join('\n  - ')}`);
    error.problems = problems;
    throw error;
  }

  return { groups, tokens: all, byId, pairs, dir };
}

export function packageMeta(root) {
  const pkg = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'));
  return {
    name: pkg.name,
    version: pkg.version,
    description: pkg.description,
    license: pkg.license,
    repository: (pkg.repository && pkg.repository.url) || '',
  };
}

export function tokenFilesOnDisk(root) {
  return readdirSync(path.join(root, 'tokens')).filter((file) => file.endsWith('.json')).sort();
}
