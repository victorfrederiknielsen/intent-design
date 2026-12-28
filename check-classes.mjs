// The classes of Tailwind in the parts: whether each one exists, whether the names say the same everywhere, which class wins, and that no other CSS wins from them by accident. Needs no network and no browser.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import tailwind from '@tailwindcss/postcss';
import postcss from 'postcss';
import { createServer, parseSync } from 'vite';

const at = (f) => new URL(f, import.meta.url), read = (f) => fs.readFileSync(at(f), 'utf8'), bad = []; let n = 0;
const is = (what, got, want) => { n++; if (JSON.stringify(got) !== JSON.stringify(want)) bad.push(`${what}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`); };
const plain = (t) => t.replace(/\/\*[\s\S]*?\*\//g, ''), here = fileURLToPath(at('src'));
const compile = async (css) => (await postcss([tailwind({ base: here, optimize: false })]).process(css, { from: fileURLToPath(at('src/css/tailwind.css')) })).root;
const known = (root) => { const l = new Set(); root.walkRules((r) => { for (const m of r.selector.matchAll(/\.((?:\\.|[\w-])+)/g)) l.add(m[1].replace(/\\(.)/g, '$1')); }); return l; };

/* ---- The names: a value of the theme for each, and the same ones for tailwind-merge */
const names = [...plain(read('src/css/names.css')).matchAll(/--([\w\\.-]+?)-(in-[\w\\.-]+): var\(--([\w\\.-]+)\);/g)].map((m) => m.slice(1).map((x) => x.replaceAll('\\', '')));
const values = new Set([...plain(read('src/css/theme.css')).matchAll(/--([\w\\.-]+)\s*:/g)].map((m) => m[1].replaceAll('\\', '')));
is('A name for a value that is not in the theme', names.filter(([, , v]) => !values.has(v)).map((x) => x.join(' ')), []);
// What the relations are made of, and what a shadow is made of, is for no class.
const INSIDE = 'ratio unit corner shadow-glint shadow-well shadow-well-over'.split(' ');
is('A value of the theme without a name in names.css', [...values].filter((v) => !INSIDE.includes(v) && !names.some((x) => x[2] === v)), []);
const server = await createServer({ root: fileURLToPath(at('.')), configFile: false, server: { middlewareMode: true, ws: false, hmr: false, watch: null }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true, include: [] } });
const { NAMES } = await server.ssrLoadModule('/src/lib/names.ts'), { cx } = await server.ssrLoadModule('/src/lib/cx.ts'); await server.close();
const sorted = (o) => Object.fromEntries(Object.entries(o).map(([k, l]) => [k, [...l].sort()]).sort()), groups = {};
for (const [space, name] of names) if (space !== 'color') (groups[space] ||= []).push(name);
is('names.ts and names.css have the same names', sorted({ ...NAMES.extend.theme, 'transition-duration': NAMES.extend.classGroups.duration[0].duration }), sorted(groups));

/* ---- Which class wins: the last, also between our names and those of Tailwind, and only from one that says the same */
const [text, colour] = ['text', 'color'].map((s) => names.filter((x) => x[0] === s).map((x) => x[1]));
const pairs = { text: ['text', 'lg'], font: ['font', 'mono'], spacing: ['p', '4'], container: ['max-w', 'md'], radius: ['rounded', 'lg'], shadow: ['shadow', 'xl'], ease: ['ease', 'in'], 'transition-duration': ['duration', '300'], color: ['bg', 'red-500'] };
for (const [space, name] of names) { const [use, theirs] = pairs[space], a = `${use}-${name}`, b = `${use}-${theirs}`; is(`${b} wins from ${a}`, cx(a, b), b); is(`${a} wins from ${b}`, cx(b, a), a); }
is('A colour drops no size, and no shadow', [text.every((s) => colour.every((c) => cx(`text-${s}`, `text-${c}`) === `text-${s} text-${c}`)), cx('shadow-in-raise bg-in-fill font-medium font-in-mono')], [true, 'shadow-in-raise bg-in-fill font-medium font-in-mono']);
is('A class for one state drops none for another', cx('bg-in-fill hover:bg-in-hover', 'bg-red-500'), 'hover:bg-in-hover bg-red-500');
is('The names of a part stay, and what is not there goes', cx('in-row', 'in-row-status', false, null, undefined, 'is-small', { 'is-on': true, 'is-off': false }, ['in-row']), 'in-row in-row-status is-small is-on in-row');

/* ---- Each name gives a class with the value of the theme in it */
const USE = { color: 'bg', text: 'text', font: 'font', spacing: 'p', container: 'max-w', radius: 'rounded', shadow: 'shadow', 'transition-duration': 'duration', ease: 'ease' };
const each = await compile(`${read('src/css/tailwind.css').replace(/@source[^;]*;/, '')}\n${names.map(([s, name]) => `@source inline("${USE[s]}-${name}");`).join('\n')}`), gives = new Map();
each.walkRules((r) => gives.set(r.selector.replaceAll('\\', '').slice(1), r.toString().replaceAll('\\', '')));
is('A name without its value', names.filter(([s, name, v]) => !gives.get(`${USE[s]}-${name}`)?.includes(`var(--${v})`)).map((x) => x.join(' ')), []);

/* ---- The classes in the parts */
const have = known(await compile(read('src/css/tailwind.css'))), files = fs.readdirSync(at('src/ui')).filter((f) => f.endsWith('.tsx'));
let classes = 0;
for (const f of files) {
  const source = read(`src/ui/${f}`), { program } = parseSync(f, source), drawn = [];
  (function walk(x, inside) {
    if (!x || typeof x !== 'object') return; if (Array.isArray(x)) return x.forEach((y) => walk(y, inside));
    const word = x.type === 'Literal' && typeof x.value === 'string' ? x.value : x.type === 'TemplateElement' ? x.value.cooked : '';
    // One of our names behind a utility, or a value between brackets: that is a class, and nothing else looks like it.
    for (const c of word.split(/\s+/)) {
      if (/^(?:\S+:)?-?[a-z]+(?:-[a-z]+)*-in-[\w.-]*$/.test(c) || /^\S*[-:]\[[^\]\s]+\]\S*$|^\[[^\]\s]*:[^\]\s]*\]\S*$/.test(c)) { classes++; if (!have.has(c)) bad.push(`${f}: Tailwind makes nothing of ${c}. Is it whole, and is the name in names.css?`); }
      if (inside && have.has(c)) drawn.push(c);
    }
    for (const k in x) if (k !== 'parent' && !(x.type === 'JSXElement' && k === 'openingElement')) walk(x[k], inside && !/^(JSXElement|BinaryExpression)$/.test(x.type));
    if (x.type !== 'JSXElement') return;
    const { name, attributes } = x.openingElement, own = (l) => l.some((y) => y.name?.name === 'data-slot'); drawn.length = 0;
    for (const y of attributes) walk(y, y.name?.name === 'className');
    if (/^[a-z]/.test(name.name || '') && drawn.length && !own(attributes)) bad.push(`${f}: <${name.name}> with ${drawn.join(' ')} needs a data-slot, or an installed copy does not put it back first`);
  })(program, false);
}
if (classes < 40) bad.push(`only ${classes} classes found`);

/* ---- What stands in no layer wins from every class. So it may only be a value of the theme, or name a part */
const system = postcss.parse(read('system.css')), loose = [];
is('system.css says the order of the layers first', system.nodes.find((x) => x.type !== 'comment').toString(), '@layer properties, theme, base, components, utilities');
system.walkRules((r) => {
  for (let x = r.parent; x; x = x.parent) if (x.type === 'atrule' && /^(layer|keyframes|property)$/.test(x.name)) return;
  if (r.selectors.some((s) => !/\.(in|is)-|::highlight\(in-/.test(s)) && r.nodes.some((d) => d.type === 'decl' && !/^(--|color-scheme$)/.test(d.prop))) loose.push(r.selector);
});
is('CSS in no layer that names no part', loose, []);

console.log(bad.join('\n')); console.log(`${names.length} names, ${classes} classes in ${files.length} parts, ${n} comparisons; ${bad.length} problems`);
process.exit(bad.length ? 1 : 0);
