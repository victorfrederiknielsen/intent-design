// Finds source that steps outside the system. BREAK: a rule is broken. LOOK: may be fine, read it.
// node scan.mjs <files or folders>
import fs from 'node:fs';
import path from 'node:path';
import { Intent, tokens, tones, tonesOf, variants, sizes, ROOT } from './system.mjs';

const TYPES = /\.(css|js|mjs|jsx|ts|tsx|html|vue|svelte)$/;
const SKIP = /(^|\/)(node_modules|target|dist|shots|\.git|\.claude|vendor)(\/|$)|\.min\.js$/;
const args = process.argv.slice(2);
if (!args.length) { console.error('Give the files or folders to scan.'); process.exit(2); }
const files = [];
(function walk(list) {
  for (const f of list) {
    if (!fs.existsSync(f)) { console.error(`Not found: ${f}`); process.exit(2); }
    if (fs.statSync(f).isDirectory()) walk(fs.readdirSync(f).map((x) => path.join(f, x)).filter((x) => !SKIP.test(x)));
    else if (TYPES.test(f)) files.push(f);
  }
})(args);

const blank = (s) => s.replace(/[^\n]/g, ' ');
const text = new Map(files.map((f) => {
  let s = fs.readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, blank).replace(/<!--[\s\S]*?-->/g, blank).replace(/(^|\s)\/\/.*$/gm, blank);
  // What Tailwind says its own values begin with, such as a shadow that is not there. No part draws those.
  if (f.endsWith('.css')) s = s.replace(/@property [^{]*\{[^}]*\}|@layer properties \{[\s\S]*?\n\}/g, blank);
  // The guide shows mistakes on purpose.
  if (path.resolve(f) === path.join(ROOT, 'content.js')) s = s.replace(/\bno: \[.*?(?=, rules: \[|\] \},?$|$)/gm, blank);
  return [f, s];
}));
/** The part that a prop is given to, or something in its list: the nearest tag or call around it with the name of a part. */
function partAt(s, i) {
  for (let j = i - 1, deep = 0; j >= 0 && i - j < 4000; j--) {
    if (/[)\]}]/.test(s[j])) deep++;
    else if (/[(\[{]/.test(s[j])) { if (deep) deep--; else { const call = s[j] === '(' && s.slice(j + 1, i).match(/^\s*(?:['"]([A-Z]\w*)['"]|(?:\w+\.)?([A-Z]\w*))\s*,/); if (call) return call[1] || call[2]; } }
    else if (s[j] === '<' && !deep) { const tag = s.slice(j, i).match(/^<(?:\w+\.)?([A-Z]\w*)\s/); if (tag) return tag[1]; }
  }
}
const known = new Set(tokens);
for (const s of text.values()) for (const m of s.matchAll(/(--[\w.-]+)['"]?\s*:/g)) known.add(m[1]);

const found = [];
const GIVEN = /--(ground|ink|active|asks|done|failed)['"]?\s*:\s*['"]?$/;
const COLOUR = /(?<![\w&])#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b(?!['"]?\s*[{,.:]\s*[a-z-]+\s*[:{])|\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\([^)]*\)/gi;
const LENGTH = /(?<![\w.-])(\d*\.?\d+)(px|rem)\b/g;

for (const [f, s] of text) {
  const isSystem = path.dirname(path.resolve(f)) === ROOT;
  const own = isSystem && ['system.css', 'components.js', 'theme.js'].includes(path.basename(f));
  const isCss = f.endsWith('.css');
  const add = (level, i, goal, what) => found.push({ level, f, line: s.slice(0, i).split('\n').length, goal, what });
  const before = (i, n = 60) => s.slice(Math.max(0, i - n), i);

  if (path.basename(f) !== 'theme.js' || !isSystem) for (const m of s.matchAll(COLOUR)) {
    if (GIVEN.test(before(m.index)) || /--shadow-[\w-]+:[^;]*$/.test(before(m.index, 400))) continue;
    if (/href=["']?$|href: ["']$|url\([^)]*$/.test(before(m.index))) continue;
    add('BREAK', m.index, 'any-theme', `fixed colour ${m[0]}`);
  }
  for (const m of s.matchAll(/(?:^|[;{\s"'])(color|background(?:-color|Color)?|fill|stroke|border(?:-color|Color)?)['"]?\s*[:=]\s*['"]?[^;,}'"]*?\b(white|black|gr[ae]y|red|green|blue|orange|yellow|purple|silver)\b/g)) add('BREAK', m.index, 'any-theme', `fixed colour ${m[2]}`);
  for (const m of s.matchAll(/var\((--[\w.\\-]+)/g)) {
    const name = m[1].replace(/\\/g, '');
    if (!known.has(name) && !name.endsWith('-') && !/['"]\s*\+/.test(s.slice(m.index + m[0].length, m.index + m[0].length + 4))) add('BREAK', m.index, 'any-theme', `${name} is not in the system, so it does nothing`);
  }
  for (const m of s.matchAll(/(font-size|fontSize)['"]?\s*:\s*['"]?([^;,}'"]+(?:\([^;}'"]*\))?[^;,}'"]*)/g)) if (/\d(px|rem)\b/.test(m[2]) || /^\d+$/.test(m[2].trim())) add(own ? 'BREAK' : 'LOOK', m.index, 'type', `font size ${m[2].trim()} is not counted from --text`);
  for (const m of s.matchAll(/(border-radius|borderRadius)['"]?\s*:\s*['"]?([^;,}'"]+)/g)) if (/\d(px|rem)\b/.test(m[2])) add('LOOK', m.index, 'shape', `corner ${m[2].trim()} is not counted from --corner`);
  for (const m of s.matchAll(/(box-shadow|boxShadow)['"]?\s*:\s*['"]?([^;}'"]+)/g)) if (!/var\(--(shadow|tw-)|none/.test(m[2])) add('BREAK', m.index, 'edge-to-edge', `shadow ${m[2].trim()}`);
  for (const m of s.matchAll(/(?<![\w-])((?:padding|margin|gap|row-gap|column-gap|width|height|min-width|min-height|max-width|max-height|grid-template-columns|line-height|minHeight|minWidth|maxWidth|marginTop|marginLeft|marginBottom)(?:-[a-z]+)*)['"]?\s*:\s*['"]?([^;}'"]+)/g)) {
    if (/@media[^{]*$/.test(before(m.index, 80))) continue;
    const off = [...m[2].matchAll(LENGTH)].filter((x) => !(x[2] === 'px' && +x[1] <= 3)).map((x) => x[0]);
    if (off.length) add('LOOK', m.index, 'space', `${m[1]} ${off.join(' ')} is not a number of units`);
  }
  for (const m of s.matchAll(/(?<![\w-])opacity['"]?\s*:\s*['"]?(0?\.\d+)/g)) if (!/:disabled[^{}]*\{[^{}]*$/.test(before(m.index, 200))) add('LOOK', m.index, 'any-theme', `opacity ${m[1]}: a tone should be a relation`);
  for (const m of s.matchAll(/(?<![\w-])(animation|transition)['"]?\s*:\s*['"]?([^;}'"]+)/g)) if (!/none/.test(m[2]) && !(m[1] === 'transition' && /var\(--duration/.test(m[2]))) add('LOOK', m.index, 'motion', `${m[1]} ${m[2].trim()}`);
  // By its class or by its data-slot, in CSS or in a class such as [&_[data-slot=in-bar]]:p-0. The parts themselves may.
  if (isCss && !own) for (const m of s.matchAll(/(?<=^|[{},;])(\s*)([^{},;]*(?:\.in-[\w-]+|\[data-slot[~|^$*]?=\s*["']?in-[^\]]*\])[^{},;]*)(?=[,{])/g)) add('LOOK', m.index + m[1].length, 'one-shape', `restyles a part: ${m[2].trim()}`);
  if (!isCss && !own && !path.resolve(f).startsWith(path.join(ROOT, 'src') + path.sep)) for (const m of s.matchAll(/(?<![^\s'"`])[^\s'"`]*\[[^\s'"`]*&[^\s'"`]*\[data-slot[~|^$*]?=["']?in-[\w-]*["']?\][^\s'"`]*\]:[^\s'"`]+/g)) add('LOOK', m.index, 'one-shape', `restyles a part: ${m[0]}`);
  if (isCss) for (const m of s.matchAll(/outline\s*:\s*(0|none)/g)) add('LOOK', m.index, 'readable', 'focus ring removed: something else must show it');

  if (!isCss) {
    for (const m of s.matchAll(/\bIntent\.(\w+)/g)) if (!(m[1] in Intent)) add('BREAK', m.index, 'one-shape', `Intent.${m[1]} does not exist`);
    for (const m of s.matchAll(/\bicon['"]?\s*[:=]\s*\{?['"]([\w-]+)['"]/g)) if (!Intent.iconNames.includes(m[1]) && !/^(text|bg|fill|stroke)-in-/.test(m[1])) add('BREAK', m.index, 'icons', `icon "${m[1]}" does not exist and draws nothing`);
    for (const m of s.matchAll(/\btone['"]?\s*[:=]\s*\{?['"]([\w-]+)['"]/g)) {
      const part = partAt(s, m.index), can = tonesOf.get(part) || tones;
      if (!can.has(m[1])) add('BREAK', m.index, 'calm', `tone "${m[1]}" does not exist${tonesOf.has(part) ? ` for ${part}` : ''}. Use: ${[...can].join(' ')}`);
    }
    for (const m of s.matchAll(/\bvariant['"]?\s*[:=]\s*\{?['"]([\w-]+)['"]/g)) if (!variants.has(m[1])) add('BREAK', m.index, 'one-shape', `variant "${m[1]}" does not exist. Use: ${[...variants].join(' ')}`);
    for (const m of s.matchAll(/\bsize['"]?\s*[:=]\s*\{?['"]([a-z]+)['"]/g)) if (!sizes.has(m[1])) add('BREAK', m.index, 'one-shape', `size "${m[1]}" does not exist. Use: ${[...sizes].join(' ')}`);
    if (!own) for (const m of s.matchAll(/(?:<|h\(['"]|createElement\(['"])(button|input|select|textarea|dialog|table)\b(?!-)/g)) add('LOOK', m.index, 'one-shape', `plain <${m[1]}>: is there a part for it?`);
  }
}
const order = { BREAK: 0, LOOK: 1 };
found.sort((a, b) => order[a.level] - order[b.level] || a.f.localeCompare(b.f) || a.line - b.line);
for (const x of found) console.log(`${x.level.padEnd(5)} ${x.f}:${x.line}  [${x.goal}] ${x.what}`);
const n = (l) => found.filter((x) => x.level === l).length;
console.log(`${files.length} files. ${n('BREAK')} BREAK, ${n('LOOK')} LOOK.`);
process.exitCode = n('BREAK') ? 1 : 0;
