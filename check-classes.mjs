// The classes of Tailwind in the parts: whether each one exists and has one of the few sizes, whether the names say the same everywhere, which class wins, and that no other CSS wins from them by accident. Needs no network and no browser.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import tailwind from '@tailwindcss/postcss';
import postcss from 'postcss';
import { createServer, parseSync } from 'vite';

const at = (f) => new URL(f, import.meta.url), read = (f) => fs.readFileSync(at(f), 'utf8'), bad = []; let n = 0;
const is = (what, got, want) => { n++; if (JSON.stringify(got) !== JSON.stringify(want)) bad.push(`${what}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`); };
const plain = (t) => t.replace(/\/\*[\s\S]*?\*\//g, ''), here = fileURLToPath(at('src'));
const compile = async (css) => (await postcss([tailwind({ base: here, optimize: false })]).process(css, { from: fileURLToPath(at('src/css/tailwind.css')) })).root;
// Each class with its rules. A rule that names more classes than its own comes from a class with a state or a selector in front.
const known = (root) => { const l = new Map(); root.walkRules((r) => { const all = [...new Set([...r.selector.matchAll(/\.((?:\\.|[\w-])+)/g)].map((m) => m[1].replace(/\\(.)/g, '$1')))]; for (const c of all.length > 1 ? all.filter((x) => x.includes(':')) : all) l.set(c, [...l.get(c) || [], r]); }); return l; };

/* ---- The names: a value of the theme for each, and the same ones for tailwind-merge */
const names = [...plain(read('src/css/names.css')).matchAll(/--([\w\\.-]+?)-(in-[\w\\.-]+): var\(--([\w\\.-]+)\);/g)].map((m) => m.slice(1).map((x) => x.replaceAll('\\', '')));
// The widths at which a part changes its layout. A container query cannot read a value of the theme, so these are written out.
const widths = [...plain(read('src/css/names.css')).matchAll(/--container-(in-[\w-]+): ([\d.]+em);/g)].map((m) => m.slice(1));
is('Every size has a name in one of two ways', plain(read('src/css/names.css')).match(/--(?!color)[\w\\.-]+?-in-[\w\\.-]+:/g).length, names.filter(([s]) => s !== 'color').length + widths.length);
const values = new Set([...plain(read('src/css/theme.css')).matchAll(/--([\w\\.-]+)\s*:/g)].map((m) => m[1].replaceAll('\\', '')));
is('A name for a value that is not in the theme', names.filter(([, , v]) => !values.has(v)).map((x) => x.join(' ')), []);
// What the relations are made of, and what a shadow is made of, is for no class.
const INSIDE = 'ratio unit corner shadow-glint shadow-well shadow-well-over'.split(' ');
// Only the CSS that is not in classes yet has these sizes. A part in classes takes the nearest one with a name, and the value goes when the last CSS with it does.
const OLD = 'strong prose-in space-1.5 space-5 space-16 radius-lg radius-2xl'.split(' ');
// Each is the measure of one thing, and no step of a scale. In a class it is a measure of its own: w-[var(--sidebar)], with the reason.
const OWN = 'header-height bar-height sidebar rail aside measure mark lift'.split(' ');
is('A value of the theme without a name in names.css', [...values].filter((v) => ![...INSIDE, ...OLD, ...OWN].includes(v) && !names.some((x) => x[2] === v)), []);
const server = await createServer({ root: fileURLToPath(at('.')), configFile: false, server: { middlewareMode: true, ws: false, hmr: false, watch: null }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true, include: [] } });
const { NAMES } = await server.ssrLoadModule('/src/lib/names.ts'), { cx } = await server.ssrLoadModule('/src/lib/cx.ts'); await server.close();
const sorted = (o) => Object.fromEntries(Object.entries(o).map(([k, l]) => [k, [...l].sort()]).sort()), groups = {};
for (const [space, name] of names) if (space !== 'color') (groups[space] ||= []).push(name);
groups.container = widths.map(([name]) => name);
is('names.ts and names.css have the same names', sorted({ ...NAMES.extend.theme, 'transition-duration': NAMES.extend.classGroups.duration[0].duration }), sorted(groups));

/* ---- Which class wins: the last, also between our names and those of Tailwind, and only from one that says the same */
const [text, colour] = ['text', 'color'].map((s) => names.filter((x) => x[0] === s).map((x) => x[1]));
const pairs = { text: ['text', 'lg'], font: ['font', 'mono'], spacing: ['p', '4'], leading: ['leading', 'tight'], radius: ['rounded', 'lg'], shadow: ['shadow', 'xl'], ease: ['ease', 'in'], 'transition-duration': ['duration', '300'], color: ['bg', 'red-500'] };
for (const [space, name] of names) { const [use, theirs] = pairs[space], a = `${use}-${name}`, b = `${use}-${theirs}`; is(`${b} wins from ${a}`, cx(a, b), b); is(`${a} wins from ${b}`, cx(b, a), a); }
is('A colour drops no size, and no shadow', [text.every((s) => colour.every((c) => cx(`text-${s}`, `text-${c}`) === `text-${s} text-${c}`)), cx('shadow-in-raise bg-in-fill font-medium font-in-mono')], [true, 'shadow-in-raise bg-in-fill font-medium font-in-mono']);
is('A class for one state drops none for another', cx('bg-in-fill hover:bg-in-hover', 'bg-red-500'), 'hover:bg-in-hover bg-red-500');
// The states of a part, and what narrows them. Each of an app takes the place of the same one of the part, whatever narrowed that.
const variants = [...plain(read('src/css/names.css')).matchAll(/@custom-variant (part-([\w-]+)) /g)].map((m) => [m[1], m[2] === 'aria-current' ? 'aria-[current]' : m[2]]), narrow = ['part-can-hover', 'part-not-disabled'], states = variants.filter(([v]) => !narrow.includes(v)), order = [...narrow, ...'first last disabled aria-disabled aria-invalid open aria-expanded checked aria-checked aria-pressed aria-selected data-on aria-current focus-within hover focus-visible active'.split(' ').map((x) => `part-${x}`)];
is('The states of a part, the later one wins', variants.map(([v]) => v), order);
for (const [part, state] of states) {
  for (const own of [part, `part-not-disabled:${part}`, `part-can-hover:part-not-disabled:${part}`]) is(`${state}: of an app wins from ${own}:`, cx(`bg-in-press ${own}:bg-in-fill`, `${state}:bg-red-500`), `bg-in-press ${state}:bg-red-500`);
  for (const of of ['group', 'peer', 'has']) for (const name of of === 'has' ? [''] : ['', '/row']) is(`${of}-${state}${name}: of an app wins`, cx(`${of}-${part}${name}:bg-in-fill`, `${of}-${state}${name}:bg-red-500`), `${of}-${state}${name}:bg-red-500`);
  is(`${part}: stays beside a class without a state, and one for something else`, cx(`${part}:bg-in-fill`, `bg-red-500 ${state}:text-red-500 md:${state}:bg-red-500`), `${part}:bg-in-fill bg-red-500 ${state}:text-red-500 md:${state}:bg-red-500`);
}
is('The names of a part stay, and what is not there goes', cx('in-row', 'in-row-status', false, null, undefined, 'is-small', { 'is-on': true, 'is-off': false }, ['in-row']), 'in-row in-row-status is-small is-on in-row');

/* ---- Each name gives a class with the value of the theme in it */
const USE = { color: 'bg', text: 'text', font: 'font', spacing: 'p', leading: 'leading', radius: 'rounded', shadow: 'shadow', 'transition-duration': 'duration', ease: 'ease' };
const each = await compile(`${read('src/css/tailwind.css').replace(/@source[^;]*;/, '')}\n${names.map(([s, name]) => `@source inline("${USE[s]}-${name}");`).join('\n')}`), gives = new Map();
each.walkRules((r) => gives.set(r.selector.replaceAll('\\', '').slice(1), r.toString().replaceAll('\\', '')));
is('A name without its value', names.filter(([s, name, v]) => !gives.get(`${USE[s]}-${name}`)?.includes(`var(--${v})`)).map((x) => x.join(' ')), []);

/* ---- A state of a part weighs more than a class without one, by an element, and less than a state of Tailwind. So it does not matter where the CSS of an app comes */
const weighs = await compile(`${read('src/css/tailwind.css').replace(/@source[^;]*;/, '')}\n${variants.flatMap(([v]) => [v, ...narrow.includes(v) ? [] : [`group-${v}/row`, `peer-${v}/row`, `has-${v}`]]).map((v) => `@source inline("${v}:bg-in-fill");`).join('\n')}`), light = [];
weighs.walkRules((r) => { if (/part-/.test(r.selector)) light.push([r.selector, r.selector.replace(/:where\((?:[^()]|\([^()]*\))*\)/g, '').replace(/\.(?:\\.|[\w-])+/, '').replace(/:is\(|:has\(|[\s~*)]/g, '')]); });
is('A state that weighs too much or too little', light.filter(([s, left]) => left !== (narrow.some((v) => s.includes(`.${v}\\:`)) ? '' : ':not(part')), []); is('Each state gives a class', light.length, variants.length + 3 * states.length);

/* ---- What one class in a part may be */
// Without what is in :where(), which weighs nothing.
const light0 = (s) => { for (let i; (i = s.indexOf(':where(')) >= 0;) { let j = i + 7, deep = 1; while (deep && j < s.length) deep += { '(': 1, ')': -1 }[s[j++]] || 0; s = s.slice(0, i) + s.slice(j); } return s; };
// What the class asks of its own element and of what is around it. A state of an app weighs a class more, so only a state that weighs less loses from it. What it says of an element inside is something else.
const weighsAsState = (selector, c) => {
  const s = light0(selector.replace(/\\(.)/g, (_, x) => /[\w-]/.test(x) ? x : '_')).replaceAll(':not(part)', ''), own = c.replace(/[^\w-]/g, '_'), at = s.indexOf(`.${own}`); if (at < 0) return false;
  let end = at + own.length + 1, deep = 0; for (; end < s.length && (deep || !/[\s>+~]/.test(s[end])); end++) deep += { '(': 1, ')': -1 }[s[end]] || 0;
  return /\[|\.|(?<!:):(?!:|is\(|has\()/.test(s.slice(0, at) + s.slice(at + own.length + 1, end).replace(/::[\w-]+/g, ''));
};
// Colours, lines, shadows and what moves have no scale here. A line is 1px or 2px as Tailwind says it.
const SIZE = /^(?:(?:min-|max-)?(?:width|height|inline-size|block-size)|(?:scroll-)?(?:margin|padding)(?:-.+)?|inset(?:-.+)?|(?:row-|column-)?gap|top|right|bottom|left|font|font-size|line-height|border(?:-.+)?-radius|flex|flex-basis|grid-(?:template|auto)-(?:columns|rows)|columns|text-indent|border-spacing|translate|--(?!tw-).+|--tw-(?:leading|translate-.|border-spacing-.))$/;
const COLOURS = new Set(names.filter(([s]) => s === 'color').map((x) => x[2]));
const SCALE = new Set(names.filter(([s]) => ['spacing', 'text', 'leading', 'radius', 'font'].includes(s)).map((x) => x[2])), SCREEN = ['48rem', ...widths.map((x) => x[1])];
/** Whether a class has a size that is not one of the few: another scale, a number of its own, or another width for the layout. */
const ownSize = (c, rules) => {
  const free = /[[(]/.test(c.split(/:(?![^[(]*[\])])/).at(-1)); let found = false;
  for (const r of rules) {
    for (let x = r.parent; x; x = x.parent) if (x.type === 'atrule' && /^(media|container)$/.test(x.name) && /width|height|inline-size|block-size/.test(x.params) && !SCREEN.some((w) => [`(width < ${w})`, `(width >= ${w})`].includes(x.params))) found = true;
    r.walkDecls((d) => {
      // A value that a part hands on, such as --resting, can be a colour.
      if (!SIZE.test(d.prop) || d.prop.startsWith('--') && COLOURS.has(d.value.match(/^var\(--([\w-]+)\)$/)?.[1])) return; const v = d.value.replace(/var\(--([\w\\.-]+)\)/g, (all, x) => !free && SCALE.has(x.replaceAll('\\', '')) ? '' : all).replace('infinity * 1px', '').replace(/var\(--tw-border-spacing-[xy]\)/g, '');
      // Between brackets a share of the room (%, fr) is no size. Without them neither is a line of 1px, the screen, or a width of the layout.
      const lengths = [...v.matchAll(/(?<![\w.-])-?(\d*\.?\d+)([a-z]+)/g)].filter(([, n, unit]) => +n && unit !== 'fr' && (free || /^(px|r?em|ch|ex|cm|mm|in|pt|pc|q)$/.test(unit) && `${n}${unit}` !== '1px' && !widths.some((w) => w[1] === n + unit)));
      if (v.includes('var(--') || lengths.length || /line-height|--tw-leading/.test(d.prop) && /^[\d.]+$/.test(v.trim())) found = true;
    });
  }
  return found;
};

/* ---- The classes that the code of a part joins. cx drops one of two that say the same, so a part may not write both: which one stays is then hard to see, and one that differs only by a condition is lost */
// Each string that can be there, in its order, and when: the same question has one answer. What comes from elsewhere, as the className of an app, is not the part's own.
function joined(node, file, source, when = {}, deep = 0) {
  const on = (x, more) => joined(x, file, source, { ...when, ...more }, deep + 1), text = (x) => source.slice(x.start, x.end).replace(/\s+/g, ' '); if (!node || deep > 20) return [];
  const answer = (x, yes) => { let t = x; while (t.type === 'UnaryExpression' && t.operator === '!' || t.type === 'ParenthesizedExpression') { if (t.type === 'UnaryExpression') yes = !yes; t = t.argument || t.expression; } return { [text(t)]: yes }; };
  const nameOf = (p) => p.key?.name ?? String(p.key?.value), fits = (more) => Object.entries(more).every(([k, v]) => !(k in when) || when[k] === v);
  const given = (x, more) => fits(more) ? on(x, more) : [];
  switch (node.type) {
    case 'Literal': return typeof node.value === 'string' ? [[node.value, when]] : [];
    case 'TemplateLiteral': return node.quasis.flatMap((q, i) => [[q.value.cooked, when], ...on(node.expressions[i])]);
    case 'ConditionalExpression': return [...given(node.consequent, answer(node.test, true)), ...given(node.alternate, answer(node.test, false))];
    case 'LogicalExpression': return node.operator === '&&' ? given(node.right, answer(node.left, true)) : [...given(node.left, answer(node.left, true)), ...given(node.right, answer(node.left, false))];
    case 'ArrayExpression': return node.elements.flatMap((x) => on(x));
    case 'ObjectExpression': return node.properties.flatMap((p) => p.value && fits(answer(p.value, true)) ? [[nameOf(p), { ...when, ...answer(p.value, true) }]] : []);
    case 'Identifier': return on(file.get(node.name));
    case 'MemberExpression': { let o = file.get(node.object.name); while (o?.expression) o = o.expression; if (o?.type !== 'ObjectExpression') return []; return o.properties.flatMap((p) => !p.value ? [] : node.computed ? given(p.value, { [`which ${text(node.property)}`]: nameOf(p) }) : nameOf(p) === node.property.name ? on(p.value) : []); }
    case 'CallExpression': return /^(cx|clsx)$/.test(node.callee.name) ? node.arguments.flatMap((x) => on(x)) : on(file.get(`${node.callee.name}()`));
    default: return node.expression && typeof node.expression === 'object' ? on(node.expression) : [];
  }
}
const neat = (s) => s.split(/\s+/).filter(Boolean).join(' ');
const dropped = (s) => { const left = cx(s).split(' '); return neat(s).split(' ').filter((c) => { const i = left.lastIndexOf(c); if (i < 0) return true; left.splice(i, 1); return false; }); };

/* ---- The classes in the parts */
/** What the parts say to each other: the strings of classes that they share, and which names registry.mjs puts back by a data-slot, as `slotted` there says. */
function between(sources, css = '') {
  const strings = new Map(), slots = new Set(sources.flatMap((s) => [...s.matchAll(/\sdata-slot="(in-[\w-]+)"/g)].map((m) => m[1]))), looks = new Set([...css.matchAll(/\.(in-[a-z][\w-]*)/g)].map((m) => m[1]));
  for (const s of sources) for (const x of parseSync('a.tsx', s).program.body) if (x.type === 'ExportNamedDeclaration') for (const d of x.declaration?.declarations || []) strings.set(d.id.name, d.init);
  return { strings, slotted: (c) => slots.has(c) || !looks.has(c) && [...slots].some((x) => c.startsWith(`${x}-`)) };
}
/** What is wrong with the classes in the code of a part, and how many there are. */
function lookAt(f, source, have, { strings, slotted } = between([source])) {
  const bad = new Set(), { program } = parseSync(f, source), drawn = [], bare = [], file = new Map(), calls = []; let classes = 0;
  // The reason for a measure of its own: `own measure <class>: why`, in a comment on the same line or right above it.
  const lines = source.split('\n'), reasons = lines.flatMap((l, i) => [...l.matchAll(/(?:\/\/|\/\*)\s*own measure (\S+): (?=\S+ \S+ \S+)/g)].map((m) => ({ c: m[1], i, used: false })));
  const reasoned = (c, at) => { const line = source.slice(0, at).split('\n').length - 1; let top = line; while (top && /^\s*\{?(\/\/|\/\*)/.test(lines[top - 1])) top--; const l = reasons.filter((r) => r.c === c && r.i >= top && r.i <= line); for (const r of l) r.used = true; return l.length > 0; };
  (function walk(x, inside) {
    if (!x || typeof x !== 'object') return; if (Array.isArray(x)) return x.forEach((y) => walk(y, inside));
    if (x.type === 'VariableDeclarator' && x.id.name) file.set(x.id.name, x.init);
    if (x.type === 'FunctionDeclaration' && x.id) file.set(`${x.id.name}()`, x.body.body.find((y) => y.type === 'ReturnStatement')?.argument);
    if (x.type === 'CallExpression' && x.callee.name === 'cx') calls.push(x);
    const word = x.type === 'Literal' && typeof x.value === 'string' ? x.value : x.type === 'TemplateElement' ? x.value.cooked : '', words = word.split(/\s+/).filter(Boolean), look = inside || words.some((c) => have.has(c));
    // One of our names behind a utility, or a value between brackets: that is a class, and nothing else looks like it.
    for (const c of words) {
      if (/^(?:\S+:)?-?[a-z]+(?:-[a-z]+)*-in-[\w.-]*$/.test(c) || /^\S*[-:]\[[^\]\s]+\]\S*$|^\[[^\]\s]*:[^\]\s]*\]\S*$/.test(c)) { classes++; if (!have.has(c)) bad.add(`${f}: Tailwind makes nothing of ${c}. Is it whole, and is the name in names.css?`); }
      if (look && (/^(group|peer)$/.test(c) || /(^|:)(group|peer)-(?:[^/:[]|\[[^\]]*\])*:/.test(c))) bad.add(`${f}: ${c} needs a name, as in group/row and group-part-hover/row:, or the group of an app reaches it`);
      if (!have.has(c)) continue; if (inside) drawn.push(c);
      if (have.get(c).some((r) => r.selectors.some((s) => weighsAsState(s, c)))) bad.add(`${f}: ${c} wins from the state that an app gives. Write it with part- in front, see names.css`);
      if (ownSize(c, have.get(c)) && !reasoned(c, x.start + source.slice(x.start, x.end).indexOf(c))) bad.add(`${f}: ${c} is not one of the few sizes in names.css. Take the nearest, or say why in a comment beside it: own measure ${c}: ...`);
    }
    if (look) for (const c of dropped(word)) bad.add(`${f}: cx drops ${c}, as a later class in the same string says the same`);
    for (const k in x) if (k !== 'parent' && !(x.type === 'JSXElement' && k === 'openingElement')) walk(x[k], inside && !/^(JSXElement|BinaryExpression)$/.test(x.type));
    if (x.type !== 'JSXElement') return;
    const { name, attributes } = x.openingElement, own = (l) => l.some((y) => y.name?.name === 'data-slot'); drawn.length = 0;
    for (const y of attributes) walk(y, y.name?.name === 'className');
    if (!/^[a-z]/.test(name.name || '') || own(attributes)) return;
    if (!drawn.length) bare.push([name.name, attributes.find((y) => y.name?.name === 'className')?.value]); else bad.add(`${f}: <${name.name}> with ${drawn.join(' ')} needs a data-slot, or an installed copy does not put it back first`);
  })(program, false);
  // The same for a class that comes from a variable, and for a name of ours that only a data-slot puts back. One with CSS of its own is put back by its name.
  for (const [tag, value] of bare) {
    const all = joined(value, new Map([...strings, ...file]), source).flatMap(([s]) => neat(s).split(' ')), ours = all.filter((c) => c.startsWith('in-'));
    if (all.some((c) => have.has(c)) || ours.length && ours.every(slotted)) bad.add(`${f}: <${tag}> with ${all.join(' ')} needs a data-slot, or an installed copy does not put it back first`);
  }
  for (const call of calls) {
    const all = joined(call, file, source);
    // Two by two: a class goes because of one other.
    all.forEach(([a, x], i) => { for (const [b, y] of all.slice(i + 1)) if (Object.keys(x).every((k) => !(k in y) || x[k] === y[k])) for (const c of dropped(`${a} ${b}`)) bad.add(`${f}: cx drops ${c}, as a later class of the part says the same: ${neat(b)}`); });
  }
  for (const r of reasons) if (!r.used) bad.add(`${f}: a reason for ${r.c}, and no such measure stands beside it`);
  return { bad: [...bad], classes };
}
const have = known(await compile(read('src/css/tailwind.css'))), files = fs.readdirSync(at('src/ui')).filter((f) => f.endsWith('.tsx'));
const styles = ['css/shared.css', ...fs.readdirSync(at('src/ui')).filter((f) => f.endsWith('.css')).map((f) => `ui/${f}`)].map((f) => plain(read(`src/${f}`)).replace(/:has\((?:[^()]|\([^()]*\))*\)/g, '')).join('\n');
const all = between(files.map((f) => read(`src/ui/${f}`)), styles); let classes = 0;
for (const f of files) { const l = lookAt(f, read(`src/ui/${f}`), have, all); classes += l.classes; bad.push(...l.bad); }
if (classes < 40) bad.push(`only ${classes} classes found`);

/* ---- What it has to find, and what it has to leave alone, each in a part of one line */
const span = (c) => `const A = () => <span data-slot="in-a" className="${c}" />;`, why = (c) => `// own measure ${c}: as wide as its longest word\n${span(c)}`;
const SIZES = 'p-3 border-spacing-2 -mt-2 text-sm rounded-lg leading-none leading-6 max-w-md size-4 max-w-prose p-[7px] p-[var(--space-2)] h-[60vh] w-(--sidebar) leading-[1.4] [padding:7px] [--side:7px] grid-cols-[12px_1fr] part-hover:p-[7px] sm:flex max-sm:flex @md:flex @max-[40em]:flex min-[900px]:flex max-md:p-3'.split(' ');
const STATES = 'hover:underline aria-pressed:underline aria-[current]:underline data-on:underline data-[on]:underline has-checked:underline has-[:checked]:underline open:underline first:underline focus-visible:underline not-disabled:underline [&:hover]:underline group-hover/row:underline group-data-on/row:underline [&[data-on]]:underline part-hover:first:underline'.split(' ');
const FINE = 'p-0 border-spacing-0 p-px -m-px gap-0 w-full w-1/2 h-screen size-auto rounded-full border-2 underline-offset-3 p-in-2 -mt-in-1 leading-in-wide rounded-in-full h-in-control max-md:p-in-2 md:flex @in-narrow:flex @max-in-wide:p-in-2 grid-cols-[auto_minmax(0,1fr)] w-[40%] part-hover:underline part-aria-current:underline has-part-checked:underline group-part-hover/row:underline group-part-data-on/row:underline part-hover:[--resting:var(--ground)] peer-part-checked/row:underline [&:where(:has([data-slot=in-seg]))]:underline [&_svg:first-child]:underline before:block'.split(' ');
const OLDER = 'p-in-1.5 p-in-5 text-in-strong rounded-in-lg h-in-mark max-w-in-measure'.split(' ');
const JOINED = [
  ['two of one kind in a string', 'const A = "p-in-2 p-in-3";', 'p-in-2'], ['two hovers that differ by a condition', 'const A = cx("part-hover:bg-in-fill part-not-disabled:part-hover:bg-in-hover");', 'part-hover:bg-in-fill'],
  ['a map after its base', 'const B = "p-in-2", S = { a: "p-in-3", b: "flex" }; const A = (s) => cx(B, S[s || "a"], className);', 'p-in-2'], ['through a function', 'const B = "p-in-2"; function look() { return cx(B, "flex"); } const A = cx(look(), "p-in-3");', 'p-in-2'], ['two that can both be so', 'const A = (a, b) => cx(a && "p-in-2", b && "p-in-3");', 'p-in-2'],
  ['either of two', 'const A = (a) => cx(a ? "p-in-2" : "p-in-3", !a && "flex");', null], ['the same question twice', 'const A = (a) => cx(a && "p-in-2", !a && "p-in-3");', null], ['two maps with one key', 'const S = { a: "p-in-2", b: "flex" }, T = { a: "flex", b: "p-in-3" }; const A = (s) => cx(S[s], T[s]);', null], ['the class of an app', 'const A = ({ className }) => cx("p-in-2", className);', null],
];
const sample = known(await compile(`${read('src/css/tailwind.css').replace(/@source[^;]*;/, '')}\n${[...SIZES, ...STATES, ...FINE, ...OLDER, 'p-in-3', 'flex', 'part-hover:bg-in-fill', 'part-not-disabled:part-hover:bg-in-hover'].map((c) => `@source inline("${c}");`).join('\n')}`)), found = (code) => lookAt('a.tsx', code, sample).bad.map((x) => x.replace('a.tsx: ', ''));
for (const c of SIZES) { is(`${c} is no size of ours`, found(span(c)).map((x) => x.startsWith(`${c} is not one of the few sizes`)), [true]); is(`${c} with its reason`, found(why(c)), []); }
for (const c of STATES) is(`${c} is a bare state`, found(span(c)).map((x) => x.startsWith(`${c} wins from the state`)), [true]);
for (const c of FINE) is(`${c} is fine`, found(span(c)), []);
for (const c of OLDER) is(`${c} is no name any more`, found(span(c)).map((x) => x.startsWith(`Tailwind makes nothing of ${c}.`)), [true]);
for (const [what, code, drops] of JOINED) is(`cx, ${what}`, found(code).map((x) => x.split(',')[0]), drops ? [`cx drops ${drops}`] : []);
for (const c of ['group', 'peer', 'group-part-hover:underline']) is(`${c} has no name`, found(span(`flex ${c}`)).some((x) => x.startsWith(`${c} needs a name`)), true);
const META = between(['export const META = "in-a-meta p-in-2"; const A = () => <b data-slot="in-a" />;'], '.in-a-old { color: red }');
for (const [what, tag, lost] of [
  ['a shared string', '<span className={META} />', true], ['a shared string in cx', '<span className={cx(a && META)} />', true], ['only a name of ours', '<span className="in-a-lost" />', true],
  ['a shared string and a data-slot', '<span data-slot="in-a-meta" className={META} />', false], ['a name with CSS of its own', '<span className="in-a-old" />', false], ['a name of a part that has no data-slot yet', '<span className="in-b" />', false], ['a part', '<Part className={META} />', false], ['the class of an app', '<span className={className} />', false],
]) is(`A data-slot, ${what}`, lookAt('a.tsx', `const A = ({ a, className }) => ${tag};`, sample, META).bad.map((x) => / needs a data-slot/.test(x)), lost ? [true] : []);
is('A reason that is too short, or for another class, is none', [found(why('p-3').replace('as wide as its longest word', 'fits')).length, found(why('p-3').replace('measure p-3', 'measure p-4')).length], [1, 2]);

/* ---- What stands in no layer wins from every class. So it may only be a value of the theme, or name a part */
const system = postcss.parse(read('system.css')), loose = [];
is('system.css says the order of the layers first', system.nodes.find((x) => x.type !== 'comment').toString(), '@layer properties, theme, base, components, utilities');
system.walkRules((r) => {
  for (let x = r.parent; x; x = x.parent) if (x.type === 'atrule' && /^(layer|keyframes|property)$/.test(x.name)) return;
  if (r.selectors.some((s) => !/\.(in|is)-|::highlight\(in-/.test(s)) && r.nodes.some((d) => d.type === 'decl' && !/^(--|color-scheme$)/.test(d.prop))) loose.push(r.selector);
});
is('CSS in no layer that names no part', loose, []);

console.log(bad.join('\n')); console.log(`${names.length + widths.length} names, ${classes} classes in ${files.length} parts, ${n} comparisons; ${bad.length} problems`);
process.exit(bad.length ? 1 : 0);
