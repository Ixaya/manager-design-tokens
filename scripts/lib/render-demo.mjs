/**
 * The demo page. Generated from the same model as every other artefact, so
 * the numbers a visitor reads on manager-design-tokens.pages.dev are the
 * numbers the build measured — not a copy pasted into HTML.
 */
import { contrastSummary } from './render.mjs';

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

const ratio = (value) => `${value.toFixed(2)}:1`;

function swatchRows(model) {
  return model.tokens
    .map((token) => {
      const isColour = token.group === 'color';
      const lightCell = isColour
        ? `<span class="swatch" style="background:${token.light}"></span><code>${token.light}</code>`
        : `<code>${escapeHtml(token.light)}</code>`;
      const darkCell = isColour
        ? `<span class="swatch" style="background:${token.dark}"></span><code>${token.dark}</code>`
        : `<code>${escapeHtml(token.dark)}</code>`;
      return (
        `<tr data-token="${escapeHtml(token.cssVar)}" data-search="${escapeHtml(
          `${token.cssVar} ${token.group} ${token.role}`.toLowerCase(),
        )}">` +
        `<th scope="row"><button class="copy" type="button" data-var="${escapeHtml(token.cssVar)}" ` +
        `title="Copy var(${escapeHtml(token.cssVar)})"><code>${escapeHtml(token.cssVar)}</code></button></th>` +
        `<td class="value">${lightCell}</td><td class="value">${darkCell}</td>` +
        `<td class="role">${escapeHtml(token.role)}</td></tr>`
      );
    })
    .join('\n');
}

function contrastRows(measured) {
  return measured
    .map(
      (pair) =>
        `<tr><th scope="row"><code>${escapeHtml(pair.foreground)}</code> on <code>${escapeHtml(
          pair.background,
        )}</code><span class="pair-role">${escapeHtml(pair.role)}</span></th>` +
        `<td class="num">${pair.minimum}:1</td>` +
        `<td class="num ${pair.light.pass ? 'pass' : 'fail'}">${ratio(pair.light.ratio)}</td>` +
        `<td class="num ${pair.dark.pass ? 'pass' : 'fail'}">${ratio(pair.dark.ratio)}</td></tr>`,
    )
    .join('\n');
}

function typeSpecimens() {
  const scale = [
    ['--text-3xl', 'Page headline'],
    ['--text-2xl', 'Section headline'],
    ['--text-xl', 'Subsection'],
    ['--text-lg', 'Lead paragraph or card title'],
    ['--text-base', 'Body copy. The line you are reading now has this size and a 1.65 line height, capped at 68 characters.'],
    ['--text-sm', 'Meta, captions and table cells'],
  ];
  return scale
    .map(
      ([token, sample]) =>
        `<div class="spec"><code class="spec__name">${token}</code><p class="spec__sample" style="font-size:var(${token})">${escapeHtml(
          sample,
        )}</p></div>`,
    )
    .join('\n');
}

function spaceSpecimens(model) {
  return model.groups
    .find((group) => group.name === 'space')
    .tokens.map(
      (token) =>
        `<li><code>${token.cssVar}</code><span class="space-bar" style="width:var(${token.cssVar})"></span><span class="role">${escapeHtml(
          token.role,
        )}</span></li>`,
    )
    .join('\n');
}

export function renderDemo(model, measured, meta) {
  const summary = contrastSummary(measured);
  const breakpoints = Object.fromEntries(
    model.groups.find((group) => group.name === 'breakpoint').tokens.map((token) => [token.key, token.light]),
  );
  // Media queries cannot read a custom property, so the token value is inlined
  // here by the generator, not typed by hand: change tokens/breakpoint.json and
  // this page follows on the next build.
  const md = breakpoints.md;
  const lg = breakpoints.lg;

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(meta.name)} ${escapeHtml(meta.version)} · reference</title>
<meta name="description" content="Design tokens of Ixaya Manager: the colour, type, space and motion contract shared by the Vue and React implementations. Generated from tokens/*.json, with every contrast pair measured.">
<link rel="stylesheet" href="./tokens.css">
<style>
/* Everything below is built from the tokens. No literal colour, size or radius. */
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--color-paper);color:var(--color-ink);font-family:var(--font-sans);
  font-size:var(--text-base);line-height:var(--leading-body);text-rendering:optimizeLegibility;
  transition:background var(--motion-duration-fast) var(--motion-easing-standard),color var(--motion-duration-fast) var(--motion-easing-standard)}
.skip{position:absolute;left:var(--space-3);top:var(--space-3);z-index:10;transform:translateY(-200%);
  background:var(--color-paper);border:var(--border);border-radius:var(--radius);padding:var(--space-2) var(--space-3)}
.skip:focus{transform:none}
:focus-visible{outline:var(--focus-ring);outline-offset:var(--focus-ring-offset);border-radius:var(--radius)}
a{color:var(--color-accent);text-underline-offset:.18em;text-decoration-thickness:1px}
a:hover{color:var(--color-accent-strong);text-decoration-thickness:2px}
code{font-family:var(--font-mono);font-size:.9em}
.shell{width:100%;max-width:var(--shell);margin-inline:auto;padding-inline:var(--space-4)}
@media (width>=${md}){.shell{padding-inline:var(--space-5)}}
header.topbar{border-bottom:var(--border);background:var(--color-paper)}
.bar__inner{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--space-2) var(--space-4);padding-block:var(--space-3)}
.brand{display:inline-flex;align-items:baseline;gap:var(--space-2);margin:0;font-weight:var(--weight-strong);letter-spacing:var(--tracking-snug)}
.brand span{font-weight:var(--weight-regular);color:var(--color-ink-soft);font-size:var(--text-sm)}
.pill{font-family:var(--font-mono);font-size:var(--text-sm);color:var(--color-ink-soft);border:var(--border);
  border-radius:var(--radius);padding:0 var(--space-1)}
main{padding-block:var(--space-7) var(--space-8)}
.page-head{max-width:var(--measure)}
h1{font-size:var(--text-3xl);line-height:var(--leading-tight);letter-spacing:var(--tracking-tight);margin:0 0 var(--space-3)}
.lead{font-size:var(--text-lg);color:var(--color-ink-soft);margin:0}
h2{font-size:var(--text-xl);line-height:var(--leading-tight);margin:var(--space-7) 0 var(--space-2)}
h2+.meta{margin-top:0}
.meta{color:var(--color-ink-soft);font-size:var(--text-sm);margin:0 0 var(--space-4)}
section{max-width:var(--shell)}
.card{background:var(--color-paper-sunken);border:var(--border);border-radius:var(--radius);padding:var(--space-5)}
.card h3{margin:0 0 var(--space-2);font-size:var(--text-lg);letter-spacing:var(--tracking-snug)}
.card p{margin:0 0 var(--space-3);color:var(--color-ink-soft)}
.btn{font:inherit;font-weight:var(--weight-semibold);color:var(--color-paper);background:var(--color-accent);
  border:0;border-radius:var(--radius);padding:var(--space-2) var(--space-4);cursor:pointer;
  transition:background var(--motion-duration-fast) var(--motion-easing-standard)}
.btn:hover{background:var(--color-accent-strong)}
.btn.ghost{background:transparent;color:var(--color-accent);border:var(--border-control)}
.btn.ghost:hover{color:var(--color-accent-strong);background:var(--color-paper-sunken)}
label{display:block;font-weight:var(--weight-semibold);margin-bottom:var(--space-1)}
input[type=text],input[type=search]{width:100%;font:inherit;color:var(--color-ink);background:var(--color-paper);
  border:var(--border-control);border-radius:var(--radius);padding:var(--space-2) var(--space-3)}
.field{margin-bottom:var(--space-4)}
.field--invalid input{border-color:var(--color-danger);border-width:2px}
.hint{font-size:var(--text-sm);color:var(--color-ink-soft);margin:var(--space-1) 0 0}
.error{color:var(--color-danger);font-size:var(--text-sm);margin:var(--space-1) 0 0;font-weight:var(--weight-semibold)}
.banner{display:flex;gap:var(--space-2);align-items:flex-start;background:var(--color-danger-surface);
  border:1px solid var(--color-danger);border-radius:var(--radius);padding:var(--space-3) var(--space-4);margin-bottom:var(--space-4)}
.banner strong{display:block}
.banner p{margin:0;color:var(--color-ink)}
.screen{display:grid;gap:var(--space-5)}
@media (width>=${md}){.screen{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}
/* A table must stay a table: display:block on <table> kills the column layout
   and squeezes the role column. Horizontal scroll lives on a wrapper. */
.table-wrap{overflow-x:auto}
table{border-collapse:collapse;width:100%;table-layout:fixed;font-size:var(--text-sm)}
[hidden]{display:none!important}
caption{text-align:left;color:var(--color-ink-soft);padding-bottom:var(--space-2)}
th,td{border:1px solid var(--color-line-strong);padding:var(--space-2) var(--space-3);text-align:left;vertical-align:top}
@media (width<${md}){th,td{padding:var(--space-1) var(--space-2)}}
thead th{background:var(--color-paper-sunken);font-weight:var(--weight-strong);position:sticky;top:0}
tbody th{font-weight:var(--weight-regular)}
td.value{font-variant-numeric:tabular-nums;word-break:break-word}
#token-table th:nth-child(1){width:24%}
#token-table th:nth-child(2),#token-table th:nth-child(3){width:21%}
#token-table th:nth-child(4){width:34%}
td.role,span.role{color:var(--color-ink-soft)}
.pair-role{display:block;margin-top:var(--space-1);font-weight:var(--weight-regular);color:var(--color-ink-soft);font-size:var(--text-sm)}
#contrast-table td:first-child,#contrast-table th:first-child{width:42%}
td.num{font-variant-numeric:tabular-nums;white-space:nowrap}
td.pass{color:var(--color-accent);font-weight:var(--weight-semibold)}
td.fail{color:var(--color-danger);font-weight:var(--weight-semibold)}
.swatch{display:inline-block;width:1.25rem;height:1.25rem;border:1px solid var(--color-line-strong);
  border-radius:calc(var(--radius) / 2);vertical-align:-.35rem;margin-right:var(--space-2)}
.copy{font:inherit;background:none;border:0;padding:0;color:var(--color-accent);cursor:pointer;text-align:left}
.copy:hover code{text-decoration:underline;text-decoration-thickness:2px}
.toolbar{display:grid;gap:var(--space-2);margin-bottom:var(--space-3)}
@media (width>=${md}){.toolbar{grid-template-columns:minmax(0,22rem) minmax(0,1fr);align-items:end}}
.status{margin:0;color:var(--color-ink-soft);font-size:var(--text-sm);min-height:1.4em}
.empty{border:1px dashed var(--color-line-strong);border-radius:var(--radius);padding:var(--space-5);text-align:center;color:var(--color-ink-soft)}
.spec{border-top:var(--border);padding-block:var(--space-3)}
.spec__name{color:var(--color-ink-soft)}
.spec__sample{margin:var(--space-1) 0 0;line-height:var(--leading-tight);letter-spacing:var(--tracking-tight)}
ul.space-scale{list-style:none;margin:0;padding:0}
ul.space-scale li{display:flex;align-items:center;gap:var(--space-3);padding-block:var(--space-1);flex-wrap:wrap}
ul.space-scale code{color:var(--color-ink-soft);min-width:6.5rem}
.space-bar{display:inline-block;height:.75rem;background:var(--color-accent);border-radius:calc(var(--radius) / 2)}
.demo-grid{display:grid;gap:var(--space-4)}
@media (width>=${md}){.demo-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
.raised{background:var(--color-paper);border:var(--border);border-radius:var(--radius);padding:var(--space-4)}
.raised--1{box-shadow:var(--shadow-1)}
.raised--2{box-shadow:var(--shadow-2)}
.raised--3{box-shadow:var(--shadow-3)}
pre{background:var(--color-code-surface);color:var(--color-code-ink);border:var(--border);border-radius:var(--radius);
  padding:var(--space-4);overflow-x:auto;line-height:1.5;margin:0 0 var(--space-3)}
@media (width<${md}){pre{white-space:pre-wrap;overflow-wrap:anywhere}}
footer{border-top:var(--border);padding-block:var(--space-5);color:var(--color-ink-soft);font-size:var(--text-sm)}
.visually-hidden{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="topbar">
  <div class="shell bar__inner">
    <p class="brand">Ixaya Manager <span>design tokens</span> <span class="pill">${escapeHtml(meta.version)}</span></p>
    <button class="btn ghost" type="button" id="theme-toggle" aria-pressed="false">Dark theme</button>
  </div>
</header>
<main id="main" class="shell">
  <div class="page-head">
    <h1>The visual contract of Ixaya Manager</h1>
    <p class="lead">Colour, type, space, radius, shadow, motion and breakpoints in one JSON file, generated into CSS, TypeScript and JavaScript. The Vue and the React implementation read these same values, so a token change shows up in both — this page is generated from the JSON, and every contrast ratio below was measured by the build.</p>
  </div>

  <h2 id="use">Use it</h2>
  <p class="meta">MIT · no runtime dependencies · no framework in the dependency tree</p>
<pre><code>npm install github:Ixaya/manager-design-tokens
import '@ixaya/manager-design-tokens/tokens.css';
/* or, from code */
import { cssVariables } from '@ixaya/manager-design-tokens';</code></pre>

  <h2 id="screen">One screen, built only with tokens</h2>
  <p class="meta">Sign-in form, error banner, primary action and the empty state: the four states the product has to keep consistent across both implementations.</p>
  <div class="screen">
    <form class="card" onsubmit="return false">
      <h3>Sign in</h3>
      <div class="banner" role="alert"><span aria-hidden="true">!</span><div><strong>That password is not correct.</strong><p>Check the last character and try again, or reset it.</p></div></div>
      <div class="field field--invalid">
        <label for="demo-password">Password</label>
        <input id="demo-password" type="text" value="••••••••" aria-invalid="true" aria-describedby="demo-password-error">
        <p class="error" id="demo-password-error">Use at least 12 characters.</p>
      </div>
      <div class="field">
        <label for="demo-user">User</label>
        <input id="demo-user" type="text" value="gmoya">
        <p class="hint">The same email you use in the panel.</p>
      </div>
      <button class="btn" type="submit">Sign in</button>
    </form>
    <div class="card">
      <h3>No modules yet</h3>
      <p>This project has no modules installed. A module adds pages, endpoints and migrations at once.</p>
      <div class="empty" role="status">
        <p><strong>Nothing to show</strong></p>
        <p>Install a module to see it listed here.</p>
        <p><button class="btn" type="button">Browse modules</button></p>
      </div>
    </div>
  </div>

  <h2 id="tokens">Tokens</h2>
  <p class="meta">${model.tokens.length} token${model.tokens.length === 1 ? '' : 's'} · light and dark resolved in the token · click a name to copy <code>var(...)</code></p>
  <div class="toolbar">
    <div>
      <label for="token-filter">Filter tokens</label>
      <input id="token-filter" type="search" placeholder="colour, space, role…" autocomplete="off" aria-describedby="token-status">
    </div>
    <p class="status" id="token-status" role="status" aria-live="polite">Showing all ${model.tokens.length} tokens.</p>
  </div>
  <div class="table-wrap">
  <table id="token-table">
    <caption>Design tokens: name, value in each theme, and what the token is for</caption>
    <thead><tr><th scope="col">Token</th><th scope="col">Light</th><th scope="col">Dark</th><th scope="col">Role</th></tr></thead>
    <tbody>
${swatchRows(model)}
    </tbody>
  </table>
  </div>
  <div class="empty" id="token-empty" role="status" hidden>
    <p><strong>No token matches that filter</strong></p>
    <p>Try <em>colour</em>, <em>space</em> or <em>focus</em>.</p>
  </div>

  <h2 id="contrast">Contrast, measured</h2>
  <p class="meta">${summary.total} measurements over ${summary.pairs} pairs · WCAG 2.2 AA: 4.5:1 for text, 3:1 for borders and focus. The build fails if any of them drops below its minimum; the tightest margin today is <strong>${escapeHtml(
    summary.worst.id,
  )}</strong> in ${summary.worst.theme} at ${ratio(summary.worst.ratio)} against ${summary.worst.minimum}:1.</p>
  <div class="table-wrap">
  <table id="contrast-table">
    <caption>Every foreground/background pair the product needs, in both themes</caption>
    <thead><tr><th scope="col">Pair</th><th scope="col">Minimum</th><th scope="col">Light</th><th scope="col">Dark</th></tr></thead>
    <tbody>
${contrastRows(measured)}
    </tbody>
  </table>
  </div>

  <h2 id="type">Type</h2>
  <p class="meta">System sans, no webfont, fluid scale between 375px and 1440px</p>
${typeSpecimens()}

  <h2 id="space">Space</h2>
  <p class="meta">Eight steps in rem</p>
  <ul class="space-scale">
${spaceSpecimens(model)}
  </ul>

  <h2 id="radius-shadow">Radius and elevation</h2>
  <p class="meta">One radius for the whole product; shadows only for things that leave the page plane</p>
  <div class="demo-grid">
    <div class="raised raised--1"><strong>shadow-1</strong><p class="role">Sticky header, dropdown</p></div>
    <div class="raised raised--2"><strong>shadow-2</strong><p class="role">Popover, tooltip</p></div>
    <div class="raised raised--3"><strong>shadow-3</strong><p class="role">Modal and dialog</p></div>
  </div>

  <h2 id="motion">Motion</h2>
  <p class="meta">A transition explains where an element came from; it never decorates. With <code>prefers-reduced-motion: reduce</code> every duration is 0ms — the generated CSS does it, a consumer cannot forget it.</p>
  <p><button class="btn" type="button" id="motion-sample">Hover me</button> <span class="role">duration-fast · easing-standard</span></p>

  <h2 id="breakpoints">Breakpoints</h2>
  <p class="meta">The two the product uses, mobile-first</p>
  <p id="breakpoint-readout" role="status" aria-live="polite">Measuring the viewport…</p>
</main>
<footer>
  <div class="shell">
    <p>${escapeHtml(meta.name)} ${escapeHtml(meta.version)} · ${escapeHtml(meta.license)} · <a href="${escapeHtml(
      meta.repository.replace(/^git\+/, '').replace(/\.git$/, ''),
    )}">repository</a></p>
    <p>Generated from <code>tokens/*.json</code> by <code>scripts/build.mjs</code>. Editing this page by hand would not survive the next build.</p>
  </div>
</footer>
<script>
(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const stored = localStorage.getItem('ixaya-theme');
  const system = matchMedia('(prefers-color-scheme: dark)');
  const current = () => (root.dataset.theme ? root.dataset.theme : (system.matches ? 'dark' : 'light'));
  const paint = () => {
    const dark = current() === 'dark';
    toggle.setAttribute('aria-pressed', String(dark));
    toggle.textContent = dark ? 'Light theme' : 'Dark theme';
  };
  if (stored === 'dark' || stored === 'light') root.dataset.theme = stored;
  paint();
  toggle.addEventListener('click', () => {
    const next = current() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    localStorage.setItem('ixaya-theme', next);
    paint();
  });
  system.addEventListener('change', () => { if (!root.dataset.theme) paint(); });

  const status = document.getElementById('token-status');
  const filter = document.getElementById('token-filter');
  const rows = [...document.querySelectorAll('#token-table tbody tr')];
  const empty = document.getElementById('token-empty');
  filter.addEventListener('input', () => {
    const query = filter.value.trim().toLowerCase();
    let shown = 0;
    for (const row of rows) {
      const match = !query || row.dataset.search.includes(query);
      row.hidden = !match;
      if (match) shown += 1;
    }
    empty.hidden = shown !== 0;
    document.getElementById('token-table').hidden = shown === 0;
    status.textContent = query
      ? shown + ' of ' + rows.length + ' tokens match “' + filter.value.trim() + '”.'
      : 'Showing all ' + rows.length + ' tokens.';
  });

  document.querySelectorAll('.copy').forEach((button) => {
    button.addEventListener('click', async () => {
      const name = button.dataset.var;
      const text = 'var(' + name + ')';
      try {
        await navigator.clipboard.writeText(text);
        status.textContent = 'Copied ' + text;
      } catch {
        status.textContent = 'Copy failed. Select the name and copy it by hand: ' + text;
      }
    });
  });

  const readout = document.getElementById('breakpoint-readout');
  const md = matchMedia('(width >= ${md})');
  const lg = matchMedia('(width >= ${lg})');
  const measure = () => {
    const width = window.innerWidth;
    const band = lg.matches ? 'lg and up (≥${lg})' : md.matches ? 'md and up (≥${md})' : 'below md (<${md})';
    readout.textContent = width + 'px wide — ' + band + '; ' +
      (md.matches ? 'two columns' : 'one column') + (lg.matches ? ', sidebar visible.' : '.');
  };
  measure();
  addEventListener('resize', measure);
})();
</script>
</body>
</html>
`;
}
