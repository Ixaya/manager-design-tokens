/**
 * @ixaya/manager-design-tokens — the contrast gate.
 *
 * The same WCAG 2.x relative-luminance formula the Manager site's
 * `scripts/check-build.mjs` already runs. Kept dependency-free on purpose: a
 * colour library would be the only dependency in the package, and "no
 * dependencies" is part of what makes it safe for two implementations to share.
 */

function channel(value) {
  return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

export function relativeLuminance(hex) {
  const clean = String(hex).trim().replace('#', '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
  const [r, g, b] = [0, 2, 4]
    .map((offset) => parseInt(clean.slice(offset, offset + 2), 16) / 255)
    .map(channel);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(foreground, background) {
  const a = relativeLuminance(foreground);
  const b = relativeLuminance(background);
  if (a === null || b === null) return null;
  const [lighter, darker] = [a, b].sort((x, y) => y - x);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Resolve `pair.fg` / `pair.bg` in one mode.
 *
 * A dotted path is relative to `color` unless it names another themed section —
 * `catalog.<category>.<ink|field>` lives in `tokens.catalog`, because the chip's
 * colours are the module catalog's vocabulary and not a schema role.
 */
function resolve(tokens, mode, dotted) {
  const parts = dotted.split('.');
  const themed = parts[0] === 'catalog' ? tokens.catalog?.[mode] : tokens.color[mode];
  if (parts[0] === 'catalog') parts.shift();
  let node = themed;
  for (const part of parts) {
    if (node === undefined || node === null) return undefined;
    node = node[part];
  }
  return typeof node === 'string' ? node : undefined;
}

/**
 * Measure every declared pair in every mode.
 *
 * A pair that is below its minimum, references a role that does not exist, or
 * names a value that is not a 6-digit hex (so it cannot be measured) is a
 * problem: the build stops and the stylesheet is never written. A translucent
 * colour cannot be measured against itself, and a gate that silently skips it is
 * a gate that reports green for a pair nobody checked.
 */
export function measure(tokens) {
  const modes = tokens.meta.modes;
  const rows = [];
  const problems = [];

  for (const mode of modes) {
    for (const pair of tokens.contrast) {
      const fg = resolve(tokens, mode, pair.fg);
      const bg = resolve(tokens, mode, pair.bg);
      if (!fg) problems.push(`${mode}: pair references ${pair.fg}, which is not a colour token`);
      if (!bg) problems.push(`${mode}: pair references ${pair.bg}, which is not a colour token`);
      if (!fg || !bg) continue;
      const ratio = contrast(fg, bg);
      if (ratio === null) {
        problems.push(`${mode}: ${pair.fg} on ${pair.bg} — ${relativeLuminance(fg) === null ? fg : bg} is not a 6-digit hex, so it cannot be measured`);
        continue;
      }
      rows.push({
        mode,
        fg: pair.fg,
        bg: pair.bg,
        fgValue: fg,
        bgValue: bg,
        ratio,
        min: pair.min,
        note: pair.note ?? '',
        ok: ratio >= pair.min,
      });
    }
  }

  const failed = rows.filter((row) => !row.ok);
  return {
    ok: failed.length === 0 && problems.length === 0,
    rows,
    failed,
    problems,
    pairs: tokens.contrast.length,
    modes,
    measurements: rows.length,
    tightest: rows.reduce((best, row) => (best === null || row.ratio - row.min < best.ratio - best.min ? row : best), null),
  };
}

/** `dist/contrast.json`: machine-readable, so the site and CI read the same numbers. */
export function asJson(result) {
  const round = (value) => Number(value.toFixed(2));
  return {
    ok: result.ok,
    pairs: result.pairs,
    measurements: result.measurements,
    modes: result.modes,
    failed: result.failed.map((row) => ({ mode: row.mode, fg: row.fg, bg: row.bg, ratio: round(row.ratio), min: row.min })),
    unresolved: result.problems,
    rows: result.rows.map((row) => ({ ...row, ratio: round(row.ratio) })),
  };
}
