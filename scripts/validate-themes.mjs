#!/usr/bin/env node
// Validates the theme files and the extension manifest. No dependencies.
//   node scripts/validate-themes.mjs
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const fail = (msg) => errors.push(msg);
const read = (rel) => readFileSync(join(root, rel), 'utf8');

const colorIds = JSON.parse(read('scripts/theme-color-ids.json'));
const validIds = new Set([...colorIds.reference, ...colorIds.sourceRegistered]);

const HEX = /^#[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$/;
const FONT_STYLES = new Set(['italic', 'bold', 'underline', 'strikethrough']);
const SEMANTIC_SELECTOR = /^(\*|[A-Za-z]+)(\.[A-Za-z]+)*(:[A-Za-z]+)?$/;
const ANSI = ['Black', 'Red', 'Green', 'Yellow', 'Blue', 'Magenta', 'Cyan', 'White'].flatMap((n) => [
  `terminal.ansi${n}`,
  `terminal.ansiBright${n}`,
]);
const REQUIRED_COLORS = [
  'editor.background', 'editor.foreground', 'editor.selectionBackground', 'editorCursor.foreground',
  'editorLineNumber.foreground', 'editorError.foreground', 'editorWarning.foreground', 'editorInfo.foreground',
  'sideBar.background', 'activityBar.background', 'statusBar.background', 'titleBar.activeBackground',
  'panel.background', 'tab.activeBackground', 'tab.inactiveBackground', 'list.activeSelectionBackground',
  'button.background', 'input.background', 'dropdown.background', 'badge.background', 'scrollbarSlider.background',
  'peekView.border', 'diffEditor.insertedLineBackground', 'diffEditor.removedLineBackground',
  'gitDecoration.modifiedResourceForeground', 'minimap.background', 'breadcrumb.foreground',
  'notifications.background', 'quickInput.background', 'menu.background', 'editorBracketHighlight.foreground1',
  'terminal.background', 'terminal.foreground', 'modernUI.shellBackground', 'surface.background', ...ANSI,
];

function loadJson(rel) {
  let text;
  try {
    text = read(rel);
  } catch {
    fail(`${rel}: file is missing`);
    return null;
  }
  try {
    return { text, data: JSON.parse(text) };
  } catch (e) {
    fail(`${rel}: invalid JSON (${e.message})`);
    return null;
  }
}

function duplicateColorKeys(text) {
  const start = text.indexOf('"colors": {');
  if (start < 0) return [];
  const end = text.indexOf('\n  }', start);
  const seen = new Set();
  const dupes = [];
  for (const m of text.slice(start, end).matchAll(/^\s*"([^"]+)":/gm)) {
    if (seen.has(m[1])) dupes.push(m[1]);
    seen.add(m[1]);
  }
  return dupes;
}

function checkColors(rel, colors) {
  for (const [key, value] of Object.entries(colors ?? {})) {
    if (!validIds.has(key)) fail(`${rel}: unknown workbench color key "${key}"`);
    if (typeof value !== 'string' || !HEX.test(value)) fail(`${rel}: invalid color for "${key}": ${JSON.stringify(value)}`);
  }
}

function checkStyle(where, style) {
  for (const prop of ['foreground', 'background']) {
    if (prop in style && !HEX.test(style[prop])) fail(`${where}: invalid ${prop} ${JSON.stringify(style[prop])}`);
  }
  if ('fontStyle' in style) {
    const parts = style.fontStyle === '' ? [] : String(style.fontStyle).split(' ');
    for (const p of parts) if (!FONT_STYLES.has(p)) fail(`${where}: invalid fontStyle "${style.fontStyle}"`);
  }
}

function checkTheme(rel, expectedName) {
  const file = loadJson(rel);
  if (!file) return null;
  const { text, data } = file;
  if (data.$schema !== 'vscode://schema/color-theme' && data.$schema !== 'vscode://schemas/color-theme') {
    fail(`${rel}: $schema must be "vscode://schemas/color-theme"`);
  }
  if (data.name !== expectedName) fail(`${rel}: name must be "${expectedName}", found "${data.name}"`);
  if (data.type !== 'dark') fail(`${rel}: type must be "dark"`);
  if (data.semanticHighlighting !== true) fail(`${rel}: semanticHighlighting must be true`);
  for (const key of duplicateColorKeys(text)) fail(`${rel}: duplicate color key "${key}"`);
  checkColors(rel, data.colors);

  (data.tokenColors ?? []).forEach((rule, i) => {
    const where = `${rel}: tokenColors[${i}]${rule.name ? ` (${rule.name})` : ''}`;
    const scopes = Array.isArray(rule.scope) ? rule.scope : [rule.scope];
    if (!scopes.length || scopes.some((s) => typeof s !== 'string' || !s.trim())) fail(`${where}: invalid scope`);
    if (!rule.settings || typeof rule.settings !== 'object') return fail(`${where}: missing settings`);
    const extra = Object.keys(rule.settings).filter((k) => !['foreground', 'background', 'fontStyle'].includes(k));
    if (extra.length) fail(`${where}: unknown settings ${extra.join(', ')}`);
    if (!Object.keys(rule.settings).length) fail(`${where}: empty settings`);
    checkStyle(where, rule.settings);
  });

  for (const [selector, value] of Object.entries(data.semanticTokenColors ?? {})) {
    const where = `${rel}: semanticTokenColors["${selector}"]`;
    if (!SEMANTIC_SELECTOR.test(selector)) fail(`${where}: invalid selector`);
    if (typeof value === 'string') {
      if (!HEX.test(value)) fail(`${where}: invalid color ${JSON.stringify(value)}`);
    } else if (value && typeof value === 'object') {
      const extra = Object.keys(value).filter(
        (k) => !['foreground', 'fontStyle', 'bold', 'italic', 'underline', 'strikethrough'].includes(k),
      );
      if (extra.length) fail(`${where}: unknown properties ${extra.join(', ')}`);
      checkStyle(where, value);
    } else {
      fail(`${where}: must be a color string or style object`);
    }
  }
  return data;
}

/** Resolves "include" chains the way VS Code does: included values first, then this file's values on top. */
function resolve_(rel, seen = []) {
  if (seen.includes(rel)) throw new Error(`include cycle: ${[...seen, rel].join(' -> ')}`);
  const file = loadJson(rel);
  if (!file) return { colors: {}, tokenColors: [], semanticTokenColors: {} };
  const { data } = file;
  let base = { colors: {}, tokenColors: [], semanticTokenColors: {} };
  if (data.include) {
    const target = join(dirname(rel), data.include).split('\\').join('/');
    if (!existsSync(join(root, target))) fail(`${rel}: include "${data.include}" does not exist`);
    else base = resolve_(target, [...seen, rel]);
  }
  return {
    colors: { ...base.colors, ...data.colors },
    tokenColors: [...base.tokenColors, ...(data.tokenColors ?? [])],
    semanticTokenColors: { ...base.semanticTokenColors, ...data.semanticTokenColors },
  };
}

// --- package.json --------------------------------------------------------------------------------
const pkgFile = loadJson('package.json');
const pkg = pkgFile?.data ?? {};
const expectedThemes = { 'Dark Purple Islands': null, 'Dark Purple': null };
const resolved = {};

if (pkgFile) {
  const expect = {
    name: 'vscode-dark-purple-theme',
    displayName: 'Dark Purple Islands',
    publisher: 'lazerg',
    version: '1.0.1',
    license: 'MIT',
  };
  for (const [k, v] of Object.entries(expect)) if (pkg[k] !== v) fail(`package.json: "${k}" must be "${v}"`);
  for (const k of ['description', 'icon', 'repository', 'bugs', 'homepage', 'keywords', 'galleryBanner', 'engines']) {
    if (!pkg[k]) fail(`package.json: missing "${k}"`);
  }
  if (!/^\^\d+\.\d+\.\d+$/.test(pkg.engines?.vscode ?? '')) fail('package.json: engines.vscode must look like ^1.x.y');
  if (!(pkg.categories ?? []).includes('Themes')) fail('package.json: categories must include "Themes"');
  if (!/theme/i.test(pkg.description ?? '')) fail('package.json: description should contain the word "theme"');
  if (pkg.main || pkg.activationEvents) fail('package.json: a theme-only extension must not declare main/activationEvents');
  const themes = pkg.contributes?.themes ?? [];
  if (themes.length !== 2) fail(`package.json: expected 2 contributed themes, found ${themes.length}`);
  for (const t of themes) {
    if (!(t.label in expectedThemes)) fail(`package.json: unexpected theme label "${t.label}"`);
    if (t.uiTheme !== 'vs-dark') fail(`package.json: theme "${t.label}" must use uiTheme "vs-dark"`);
    if (!existsSync(join(root, t.path))) fail(`package.json: theme path ${t.path} does not exist`);
    else if (t.label in expectedThemes) {
      checkTheme(t.path.replace(/^\.\//, ''), t.label);
      resolved[t.label] = resolve_(t.path.replace(/^\.\//, ''));
    }
  }
  for (const label of Object.keys(expectedThemes)) if (!resolved[label]) fail(`package.json: theme "${label}" is not contributed`);

  // Icon must be a PNG of at least 128x128 (SVG icons are rejected by the Marketplace).
  if (pkg.icon) {
    if (!pkg.icon.endsWith('.png')) fail('package.json: icon must be a PNG');
    else if (!existsSync(join(root, pkg.icon))) fail(`package.json: icon ${pkg.icon} does not exist`);
    else {
      const buf = readFileSync(join(root, pkg.icon));
      const isPng = buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
      const [w, h] = [buf.readUInt32BE(16), buf.readUInt32BE(20)];
      if (!isPng) fail('icon is not a valid PNG');
      else if (w < 128 || h < 128) fail(`icon is ${w}x${h}, must be at least 128x128`);
    }
  }
  if (!HEX.test(pkg.galleryBanner?.color ?? '')) fail('package.json: galleryBanner.color must be a hex color');
  if (!['dark', 'light'].includes(pkg.galleryBanner?.theme)) fail('package.json: galleryBanner.theme must be dark or light');
}

// --- merged theme checks -------------------------------------------------------------------------
for (const [label, theme] of Object.entries(resolved)) {
  for (const key of REQUIRED_COLORS) if (!(key in theme.colors)) fail(`${label}: required color "${key}" is not defined`);
  if (!theme.tokenColors.length) fail(`${label}: no tokenColors after resolving includes`);
  if (!Object.keys(theme.semanticTokenColors).length) fail(`${label}: no semanticTokenColors after resolving includes`);
}
if (resolved['Dark Purple'] && resolved['Dark Purple Islands']) {
  const a = JSON.stringify(resolved['Dark Purple'].tokenColors) + JSON.stringify(resolved['Dark Purple'].semanticTokenColors);
  const b = JSON.stringify(resolved['Dark Purple Islands'].tokenColors) + JSON.stringify(resolved['Dark Purple Islands'].semanticTokenColors);
  if (a !== b) fail('the two variants must share identical syntax colors');
  if (resolved['Dark Purple'].colors['editor.background'] !== resolved['Dark Purple Islands'].colors['editor.background']) {
    fail('both variants must use the same editor background');
  }
}

// --- repository files ----------------------------------------------------------------------------
for (const f of ['README.md', 'CHANGELOG.md', 'LICENSE', '.vscodeignore', '.gitignore', '.vscode/launch.json']) {
  if (!existsSync(join(root, f))) fail(`${f}: file is missing`);
}
if (existsSync(join(root, 'README.md')) && pkg.description) {
  const readme = read('README.md');
  if (!readme.startsWith('# Dark Purple Islands')) fail('README.md: must start with "# Dark Purple Islands"');
  if (!readme.includes(pkg.description)) fail('README.md: must contain the package.json description verbatim');
  if (!readme.includes('Olga Berdnikova')) fail('README.md: credit to Olga Berdnikova is missing');
}
if (existsSync(join(root, 'LICENSE'))) {
  const license = read('LICENSE');
  if (!license.includes('MIT License')) fail('LICENSE: not an MIT license');
  if (!license.includes('lazerg')) fail('LICENSE: missing lazerg copyright line');
}
if (existsSync(join(root, 'CHANGELOG.md')) && !/## \[1\.0\.1\]/.test(read('CHANGELOG.md'))) {
  fail('CHANGELOG.md: missing a [1.0.1] entry');
}

if (errors.length) {
  console.error(`Validation failed with ${errors.length} problem(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
const summary = Object.entries(resolved)
  .map(([n, t]) => `${n}: ${Object.keys(t.colors).length} colors, ${t.tokenColors.length} token rules, ${Object.keys(t.semanticTokenColors).length} semantic rules`)
  .join('\n  ');
console.log(`OK\n  ${summary}`);
