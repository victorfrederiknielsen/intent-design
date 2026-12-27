// Writes the registry: one JSON file for each part, which the shadcn command copies into an app. node registry.mjs <folder> [address]
// Everything comes from src/. What a part needs is read from its imports, so nothing here can fall behind it.
import fs from 'node:fs';
import path from 'node:path';

const [folder = 'r', home = 'https://victorfrederiknielsen.github.io/intent-design/r'] = process.argv.slice(2);
const read = (f) => fs.readFileSync(new URL(`src/${f}`, import.meta.url), 'utf8');
// An app may have an --ink or a --radius-md of its own, as Tailwind does. So ours get a name in front.
const own = (text) => text.replace(/--(?=[a-z])/g, '--in-');
// In an app all of it is in one folder, so it is never in the way of a button that is there already.
const file = (name, content) => ({ path: `intent/${name}`, type: 'registry:component', target: `@components/intent/${name}`, content });

globalThis.window = undefined;
(0, eval)(fs.readFileSync(new URL('theme.js', import.meta.url), 'utf8'));
const [light, dark] = ['zinc', 'zinc-dark'].map((id) => globalThis.Theme.THEMES.find((t) => t.id === id).values);
const relations = read('css/theme.css'), from = relations.indexOf(':root, [data-scope] {');
const terms = fs.readFileSync(new URL('LICENSE', import.meta.url), 'utf8').trim();
const theme = `/*
${terms}
*/
` + own(`/* The theme and the relations of the Intent design system. Change the values in the first block to make it yours.
   It is light or dark as \`color-scheme\` says, or a class or data-theme with that name. An element with data-scope can carry values of its own. */
:root {
${Object.keys(light).map((k) => `  --${k}: light-dark(${light[k]}, ${dark[k]});`).join('\n')}
  --text: 14px; --ratio: 1.25; --unit: 4px; --corner: 8px;
}

${relations.slice(from)}
${read('css/alone.css')}
${read('css/shared.css')}`);

const lib = { system: fs.readdirSync(new URL('src/lib', import.meta.url)).filter((f) => f !== 'icons.ts').sort(), icon: ['icons.ts'] };
// The icons are Lucide's, and their license goes where they go.
const license = fs.readFileSync(new URL('NOTICE', import.meta.url), 'utf8').split('\nThe marks of Linear')[0].trim();
const helper = (f) => file(`lib/${f}`, f === 'icons.ts' ? `/*\n${license}\n*/\n${read(`lib/${f}`).replace('From Lucide, see NOTICE. ', '')}` : read(`lib/${f}`));
const items = [{
  name: 'system', type: 'registry:component', title: 'The theme', description: 'What every part needs: the theme, its relations, and a few small helpers.',
  files: [file('theme.css', theme), ...lib.system.map(helper)],
}];
for (const name of fs.readdirSync(new URL('src/ui', import.meta.url)).filter((f) => f.endsWith('.tsx')).map((f) => f.slice(0, -4)).sort()) {
  const source = read(`ui/${name}.tsx`), look = fs.existsSync(new URL(`src/ui/${name}.css`, import.meta.url));
  const needs = [...source.matchAll(/from '\.\/([\w-]+)'/g)].map((m) => m[1]);
  const code = `'use client';\n\nimport './theme.css';\n${look ? `import './${name}.css';\n` : ''}${own(source).replaceAll("'../lib/", "'./lib/")}`;
  items.push({
    name, type: 'registry:component', title: name[0].toUpperCase() + name.slice(1), description: `${name[0].toUpperCase() + name.slice(1)} of the Intent design system.`,
    registryDependencies: ['system', ...new Set(needs)].map((n) => `${home}/${n}.json`),
    files: [file(`${name}.tsx`, code), ...(look ? [file(`${name}.css`, own(read(`ui/${name}.css`)))] : []), ...(lib[name] || []).map(helper)],
  });
}
fs.mkdirSync(folder, { recursive: true });
const write = (name, what) => fs.writeFileSync(path.join(folder, `${name}.json`), JSON.stringify(what, null, 2) + '\n');
for (const item of items) write(item.name, { $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...item });
write('registry', { $schema: 'https://ui.shadcn.com/schema/registry.json', name: 'intent', homepage: home.replace(/\/r$/, '/'), items: items.map((i) => ({ ...i, files: i.files.map(({ content, ...f }) => f) })) });
console.log(`${items.length} items in ${folder}: ${items.map((i) => i.name).join(', ')}`);
