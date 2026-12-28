// Writes the registry: one JSON file for each part, which the shadcn command copies into an app. node registry.mjs <folder> [address]
// Everything comes from src/. What a part needs is read from its imports, so nothing here can fall behind it.
import fs from 'node:fs';
import path from 'node:path';

const [folder = 'r', home = 'https://victorfrederiknielsen.github.io/intent-design/r'] = process.argv.slice(2);
const read = (f) => fs.readFileSync(new URL(`src/${f}`, import.meta.url), 'utf8');
// An app may have an --ink or a --radius-md of its own, as Tailwind does. So ours get a name in front.
const own = (text) => text.replace(/--(?=[a-z])/g, '--in-');
// A layer keeps its place where it is first named, and the CSS of a part can be there before the page's own. `properties` is where Tailwind says what its own values begin with, for an older browser.
const LAYERS = '@layer properties, theme, base, components, utilities;\n';
// In an app all of it is in one folder, so it is never in the way of a button that is there already.
const file = (name, content) => ({ path: `intent/${name}`, type: 'registry:component', target: `@components/intent/${name}`, content });

// The page of an app may style every button or heading itself, and it has no base.css. So each element that a part draws first goes back to what the browser gives.
// Each has a data-slot, see check-classes.mjs, so theme.css puts them all back together. It stands in a layer, as what stands in none would win from the classes of the part.
const bare = (text) => text.replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$|(?<=\s)data-slot="[^"]*"/gm, '');
// The names of ours in the code of a part. They only say which CSS has to come along, as a name such as the one in @in-narrow: is no class.
const written = (code) => new Set(bare(code).match(/(?<![\w@-])in-[a-z][\w-]*(?<!-)(?![\w-])/g));
const styled = (css) => new Set([...bare(css).matchAll(/\.(in-[a-z][\w-]*)/g)].map((m) => m[1]));
// What is built without tags in the code has no data-slot, as the words of a Markdown. The part names it after `registry:`, and it goes back in the CSS of that part.
const nameless = (source) => [...source.matchAll(/^\s*\/\/ registry: (.+)$/gm)].map((m) => m[1]);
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
const shared = styled(read('css/shared.css'));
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
${read('css/shared.css')}`);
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
  const below = [...under(name)];
  for (const c of classes) if (!styles.has(c)) for (const [other, o] of parts) if (!below.includes(other) && other !== name && new RegExp(`(^|[}\\n,] ?)\\.${c} \\{`).test(bare(o.css))) throw new Error(`${name} writes .${c}, and its CSS is in ${other}.css: put it in shared.css, or let ${name} use ${other}`);
  const first = nameless(source), look = own((first.length ? `@layer components {\n${back(`:is(${first.join(', ')}):where(:not(svg))`)}}\n` : '') + css), layered = /@layer/.test(bare(look)) ? LAYERS + look : look;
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
