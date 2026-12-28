// Writes the registry: one JSON file for each part, which the shadcn command copies into an app. node registry.mjs <folder> [address]
// Everything comes from src/. What a part needs is read from its imports, so nothing here can fall behind it.
import fs from 'node:fs';
import path from 'node:path';
import postcss from 'postcss';
import { parseSync } from 'vite';

const [folder = 'r', home = 'https://victorfrederiknielsen.github.io/intent-design/r'] = process.argv.slice(2);
const read = (f) => fs.readFileSync(new URL(`src/${f}`, import.meta.url), 'utf8');
// An app may have an --ink or a --radius-md of its own, as Tailwind does. So ours get a name in front.
const own = (text) => text.replace(/--(?=[a-z])/g, '--in-');
// A layer keeps its place where it is first named, and the CSS of a part can be there before the page's own. `properties` is where Tailwind says what its own values begin with, for an older browser.
const LAYERS = '@layer properties, theme, base, components, utilities;\n';
// In an app all of it is in one folder, so it is never in the way of a button that is there already.
const file = (name, content) => ({ path: `intent/${name}`, type: 'registry:component', target: `@components/intent/${name}`, content });

// The page of an app may style every button or heading itself, and it has no base.css. So each part first goes back to what the browser gives,
// for the elements that are its own: those with a class that its code writes, and those without one, as `.in-dialog > h2`, where the code says what they stand in.
// All of it weighs one class, so it wins from a page and loses from the CSS of the part.
const bare = (text) => text.replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$|(?<=\s)data-slot="[^"]*"/gm, '');
// A part with Tailwind classes has a data-slot on each element that it draws. What stands in no layer would win from those classes, so all of these go back together, in a layer, in theme.css.
const slotsOf = (code) => [...code.matchAll(/(?<=\s)data-slot="(in-[\w-]+)"/g)].map((m) => m[1]);
const slots = new Set(fs.readdirSync(new URL('src/ui', import.meta.url)).filter((f) => f.endsWith('.tsx')).flatMap((f) => slotsOf(read(`ui/${f}`))));
// The name itself, and one that only says which kind it is, such as in-btn-sm: other CSS and the checks look for those. What :has() looks for gets no look from it.
const slotted = (name) => slots.has(name) || [...slots].some((x) => name.startsWith(`${x}-`) && !lookFor.has(name));
const written = (code) => new Set(bare(code).match(/(?<![\w-])in-[a-z][\w-]*(?<!-)(?![\w-])/g));
const styled = (css) => new Set([...bare(css).matchAll(/\.(in-[a-z][\w-]*)/g)].map((m) => m[1]));
function nameless(source, css, own) {
  const { program, errors } = parseSync('part.tsx', source), out = new Set(), lost = new Set();
  if (errors.length) throw new Error(errors[0].message);
  // over: how to reach what this stands in, or nothing when the code does not say.
  (function walk(node, over) {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) return node.forEach((n) => walk(n, over));
    let here = over;
    if (node.type === 'JSXElement') {
      const { name, attributes } = node.openingElement, look = attributes.find((x) => x.name?.name === 'className'), names = look ? [...written(source.slice(look.start, look.end))] : [], mine = names.find((c) => own.has(c));
      const slot = attributes.some((x) => x.name?.name === 'data-slot'), plain = /^[a-z]/.test(name.name || '') && !names.length && !slot;
      // Only what has no class at all, as one with a class beside it can be of another part.
      const tag = look || attributes.some((x) => x.type === 'JSXSpreadAttribute') ? name.name : `${name.name}:not([class])`;
      here = mine ? `.${mine}` : plain && over ? `${over} > :where(${tag})` : undefined;
      if (plain) here ? out.add(here) : lost.add(name.name);
    } else if (/Function/.test(node.type) && !over) here = undefined;
    for (const k in node) if (k !== 'parent') walk(node[k], here);
  })(program);
  // What stands in nothing that the code shows here can still be named by the CSS, as `.in-dialog h2`.
  for (const m of bare(css).matchAll(/\.(in-[a-z][\w-]*)(?::[^\s>{},]*)? (?:> )?([a-z][a-z0-9]*)(?![\w-])/g)) if (own.has(m[1]) && lost.has(m[2])) out.add(`.${m[1]} :where(${m[2]}:not([class]))`);
  // What is built without tags in the code is named there, after `registry:`.
  for (const m of source.matchAll(/^\s*\/\/ registry: (.+)$/gm)) out.add(m[1]);
  return [...out].filter((x) => !/:where\((svg|path|br|title)(:not\(\[class\]\))?\)$/.test(x));
}
// Classes that share an element with one of another part, as `in-menu in-popover`. That one puts the element back, and doing it twice would undo its CSS.
const guests = (source, others) => new Set([...source.matchAll(/className="([^"]*)"|\bcx\(([^;]*?)\)/g)].map((m) => [...written(m[0])]).filter((l) => l.some((c) => others.has(c))).flat());
const reset = (names, more = []) => names.length + more.length ? back(`:is(${[...names.map((n) => `.${n}`), ...more].join(', ')}):where(:not(svg))`) : '';
const back = (which) => `${which} {
  all: revert; box-sizing: border-box;
  &::before, &::after { box-sizing: border-box; }
  &:where(h1, h2, h3, h4, p, ol, ul) { margin: 0; }
  &:where(ol, ul) { padding: 0; list-style: none; }
  &:where(a) { color: inherit; text-decoration: none; }
  &:where(button, input, select, textarea) { font: inherit; color: inherit; }
  &:where(button) { padding: 0; border: 0; background: none; text-align: left; cursor: pointer; }
  &:where(:is(a, button, input, select, textarea, summary, [tabindex]):focus-visible) { outline: 2px solid var(--edge); outline-offset: 2px; }
  @media (prefers-reduced-motion: reduce) { &, &::before, &::after { transition: none !important; } }
}
`;

globalThis.window = undefined;
(0, eval)(fs.readFileSync(new URL('theme.js', import.meta.url), 'utf8'));
const [light, dark] = ['zinc', 'zinc-dark'].map((id) => globalThis.Theme.THEMES.find((t) => t.id === id).values);
const relations = read('css/theme.css'), from = relations.indexOf(':root, [data-scope] {');
const terms = fs.readFileSync(new URL('LICENSE', import.meta.url), 'utf8').trim();
const shared = styled(read('css/shared.css')), lookFor = new Set([...shared, ...fs.readdirSync(new URL('src/ui', import.meta.url)).filter((f) => f.endsWith('.css')).flatMap((f) => [...styled(read(`ui/${f}`).replace(/:has\((?:[^()]|\([^()]*\))*\)/g, ''))])]);
const theme = `/*
${terms}
*/
${LAYERS}` + own(`/* The theme and the relations of the Intent design system. Change the values in the first block to make it yours.
   It is light or dark as \`color-scheme\` says, or a class or data-theme with that name. An element with data-scope can carry values of its own. */
:root {
${Object.keys(light).map((k) => `  --${k}: light-dark(${light[k]}, ${dark[k]});`).join('\n')}
  --text: 14px; --ratio: 1.25; --unit: 4px; --corner: 8px;
  --mono: ui-monospace, SFMono-Regular, Menlo, monospace; --face: ui-sans-serif, system-ui, sans-serif; --face-read: ui-serif, Georgia, serif;
}

${relations.slice(from)}
${read('css/alone.css')}
@layer components {
/* Each element of a part with Tailwind classes goes back to what the browser gives. It weighs nothing, so any class wins from it. */
${back(':where([data-slot^="in-"]:not(svg))')}}
${reset([...shared].filter((c) => !slotted(c)).sort())}${read('css/shared.css')}`);
// What a class such as bg-in-fill stands for. Only the values get their name in front, as each name has it already.
const names = read('css/names.css').replace(/var\(--/g, 'var(--in-'), named = Object.fromEntries([...bare(names).matchAll(/--([\w\\.-]+): ([^;]+);/g)].map((m) => [m[1], m[2]]));
// The states of a part, such as part-hover:. In their order, as the later one wins.
const states = Object.fromEntries([...bare(names).matchAll(/^(@custom-variant [^;]+);/gm)].map((m) => [m[1], {}]));

const lib = { system: fs.readdirSync(new URL('src/lib', import.meta.url)).filter((f) => !['icons.ts', 'editor.ts'].includes(f)).sort(), icon: ['icons.ts'], document: ['editor.ts'] };
// The icons are Lucide's, and their license goes where they go.
const license = fs.readFileSync(new URL('NOTICE', import.meta.url), 'utf8').split('\nThe marks of Linear')[0].trim();
const helper = (f) => file(`lib/${f}`, f === 'icons.ts' ? `/*\n${license}\n*/\n${read(`lib/${f}`).replace('From Lucide, see NOTICE. ', '')}` : read(`lib/${f}`));
const items = [{
  name: 'system', type: 'registry:component', title: 'The theme', description: 'What every part needs: the theme, its relations, and a few small helpers.',
  dependencies: ['clsx@^2.1.1', 'tailwind-merge@^3.7.0'],
  // The command writes the names in the CSS of the app, in @theme inline, as Tailwind reads them only there. Its `css` cannot say that, but it can say the states. names.css is the same, for an app that copies the files itself: import it after Tailwind.
  cssVars: { theme: named }, css: states, files: [file('theme.css', theme), file('names.css', names), ...lib.system.map(helper)],
}];
const parts = new Map(fs.readdirSync(new URL('src/ui', import.meta.url)).filter((f) => f.endsWith('.tsx')).map((f) => f.slice(0, -4)).sort().map((name) => {
  const source = read(`ui/${name}.tsx`), helpers = (lib[name] || []).map((f) => read(`lib/${f}`)).join('\n'), css = fs.existsSync(new URL(`src/ui/${name}.css`, import.meta.url)) ? read(`ui/${name}.css`) : '';
  return [name, { source, css, classes: [...written(source + '\n' + helpers)].filter((c) => !shared.has(c)), styles: styled(css), imports: [...source.matchAll(/from '\.\/([\w-]+)'/g)].map((m) => m[1]) }];
}));
// A class that a part writes and another one styles: that other one has to come along.
for (const [name, part] of parts) {
  part.looks = new Set();
  for (const c of part.classes) if (!part.styles.has(c)) for (const [other, o] of parts) if (o.classes.includes(c) && o.styles.has(c)) part.looks.add(other);
  part.needs = [...new Set([...part.imports, ...part.looks])].filter((n) => n !== name);
}
const under = (name, seen = new Set()) => { for (const n of parts.get(name).needs) if (!seen.has(n)) { seen.add(n); under(n, seen); } return seen; };
for (const [name, { source, css, classes, styles, looks, needs }] of parts) {
  const below = [...under(name)].filter((n) => n !== name), theirs = new Set(below.flatMap((n) => parts.get(n).classes.filter((c) => parts.get(n).styles.has(c))));
  for (const c of classes) if (!styles.has(c)) for (const [other, o] of parts) if (!below.includes(other) && other !== name && new RegExp(`(^|[}\\n,] ?)\\.${c} \\{`).test(bare(o.css))) throw new Error(`${name} writes .${c}, and its CSS is in ${other}.css: put it in shared.css, or let ${name} use ${other}`);
  const beside = guests(source, new Set([...theirs, ...shared])), mine = classes.filter((c) => !theirs.has(c) && !beside.has(c) && !slotted(c)).sort();
  // Two parts that put back the same class, and do not know of each other, would undo each other's CSS.
  for (const [other, o] of parts) if (other !== name && !below.includes(other) && !under(other).has(name)) for (const c of mine) if (o.classes.includes(c) && o.styles.has(c)) throw new Error(`${name} and ${other} both write .${c}: put its CSS in shared.css, or let one use the other`);
  // When the CSS of a part is in a layer, what puts its elements back goes there too, or it would win from that CSS.
  const first = reset(mine, nameless(source, css, new Set([...mine, ...written(source)].filter((c) => shared.has(c) || !theirs.has(c)))).sort()), inLayer = first && css && postcss.parse(css).nodes.every((x) => x.type === 'comment' || x.type === 'atrule' && /^(layer|keyframes)$/.test(x.name));
  const look = css || mine.length ? own((inLayer ? `@layer components {\n${first}}\n` : first) + css) : '', layered = /@layer/.test(bare(css)) ? LAYERS + look : look;
  const code = `'use client';\n\n${['theme', ...looks, ...(look ? [name] : [])].map((f) => `import './${f}.css';\n`).join('')}${own(source).replaceAll("'../lib/", "'./lib/")}`;
  items.push({
    name, type: 'registry:component', title: name[0].toUpperCase() + name.slice(1), description: `${name[0].toUpperCase() + name.slice(1)} of the Intent design system.`,
    registryDependencies: ['system', ...needs].map((n) => `${home}/${n}.json`),
    files: [file(`${name}.tsx`, code), ...(look ? [file(`${name}.css`, layered)] : []), ...(lib[name] || []).map(helper)],
  });
}
fs.mkdirSync(folder, { recursive: true });
const write = (name, what) => fs.writeFileSync(path.join(folder, `${name}.json`), JSON.stringify(what, null, 2) + '\n');
for (const item of items) write(item.name, { $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...item });
write('registry', { $schema: 'https://ui.shadcn.com/schema/registry.json', name: 'intent', homepage: home.replace(/\/r$/, '/'), items: items.map((i) => ({ ...i, files: i.files.map(({ content, ...f }) => f) })) });
console.log(`${items.length} items in ${folder}: ${items.map((i) => i.name).join(', ')}`);
