// Keeps the static English text in index.html in sync with `translations.en` in data.js.
//
//   node tools/i18n.mjs sync   writes the English strings into index.html
//   node tools/i18n.mjs check  fails if index.html and data.js disagree
//
// Supported markers:
//   data-i18n="key"       element text (the element must contain only text)
//   data-i18n-aria="key"  aria-label attribute
//   data-i18n-alt="key"   alt attribute

import { readFile, writeFile } from 'node:fs/promises';
import { translations } from '../data.js';

const mode = process.argv[2] ?? 'check';
if (!['sync', 'check'].includes(mode)) {
  console.error('Usage: node tools/i18n.mjs <sync|check>');
  process.exit(2);
}

const file = new URL('../index.html', import.meta.url);
const { en, pt } = translations;
const problems = [];

const escapeText = (value) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escapeAttribute = (value) => escapeText(value).replace(/"/g, '&quot;');
const decode = (value) =>
  value
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');
const normalize = (value) => decode(value).replace(/\s+/g, ' ').trim();

function lookup(key) {
  if (!(key in en)) {
    problems.push(`Missing English translation for "${key}"`);
    return null;
  }
  if (!(key in pt)) problems.push(`Missing Portuguese translation for "${key}"`);
  return en[key];
}

for (const key of Object.keys(pt)) {
  if (!(key in en)) problems.push(`Portuguese key "${key}" has no English counterpart`);
}

let html = await readFile(file, 'utf8');
const original = html;

const textMarkers = html.match(/\sdata-i18n="[^"]+"/g)?.length ?? 0;
let textMatches = 0;

html = html.replace(
  /(<([a-z][a-z0-9]*)\b[^>]*\sdata-i18n="([^"]+)"[^>]*>)([^<]*)(<\/\2\s*>)/g,
  (match, open, _tag, key, text, close) => {
    textMatches += 1;
    const value = lookup(key);
    if (value === null) return match;
    if (normalize(text) === normalize(escapeText(value))) return match;
    if (mode === 'check') problems.push(`Text for "${key}" does not match data.js`);
    return `${open}${escapeText(value)}${close}`;
  }
);

if (textMatches !== textMarkers) {
  problems.push(
    `${textMarkers - textMatches} data-i18n element(s) contain markup; use data-i18n only on text-only elements`
  );
}

const attributes = { aria: 'aria-label', alt: 'alt' };

html = html.replace(/<[a-z][a-z0-9]*\b[^>]*\sdata-i18n-(aria|alt)="[^"]+"[^>]*>/g, (tag) => {
  let updated = tag;
  for (const [marker, attribute] of Object.entries(attributes)) {
    const key = tag.match(new RegExp(`\\sdata-i18n-${marker}="([^"]+)"`))?.[1];
    if (!key) continue;
    const value = lookup(key);
    if (value === null) continue;
    const pattern = new RegExp(`(\\s${attribute}=")([^"]*)(")`);
    const current = updated.match(pattern);
    if (!current) {
      problems.push(`Element with data-i18n-${marker}="${key}" has no ${attribute} attribute`);
      continue;
    }
    if (normalize(current[2]) === normalize(escapeAttribute(value))) continue;
    if (mode === 'check') problems.push(`${attribute} for "${key}" does not match data.js`);
    updated = updated.replace(pattern, `$1${escapeAttribute(value)}$3`);
  }
  return updated;
});

html = html.replace(/(<title>)([^<]*)(<\/title>)/, (match, open, text, close) => {
  const value = en['meta.title'];
  if (normalize(text) === normalize(escapeText(value))) return match;
  if (mode === 'check') problems.push('<title> does not match meta.title');
  return `${open}${escapeText(value)}${close}`;
});

if (problems.length) {
  console.error(problems.map((problem) => `- ${problem}`).join('\n'));
  if (mode === 'check') console.error('\nRun `npm run i18n:sync` to update index.html.');
  process.exit(1);
}

if (mode === 'sync' && html !== original) {
  await writeFile(file, html);
  console.log('index.html updated from data.js');
} else {
  console.log('index.html matches data.js');
}
