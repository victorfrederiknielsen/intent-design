// What check-install.mjs cannot see, as it puts every part in one page: whether a part has all of its styles when it is alone, and whether it can be drawn without a browser. Needs no network.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createServer, transformWithOxc } from 'vite';

const root = import.meta.dirname, tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'intent-registry-')), bad = [];
execFileSync('node', ['registry.mjs', tmp], { cwd: root });
const items = fs.readdirSync(tmp).filter((f) => f !== 'registry.json').map((f) => JSON.parse(fs.readFileSync(path.join(tmp, f), 'utf8'))), files = new Map(items.flatMap((i) => i.files.map((f) => [f.path.replace('intent/', ''), f.content])));
fs.rmSync(tmp, { recursive: true });
const bare = (t) => t.replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$|:has\((?:[^()]|\([^()]*\))*\)/gm, ''), names = (t) => bare(t).match(/(?<![\w@-])in-[a-z][\w-]*(?<!-)(?![\w-])/g) || [], styled = (t) => new Set([...bare(t).matchAll(/\.(in-[a-z][\w-]*)/g)].map((m) => m[1]));
// A part with Tailwind classes has them in its code, and what other CSS says of it is only for where it stands. check-classes.mjs looks at the classes.
const slots = new Set([...files.values()].flatMap((t) => [...t.matchAll(/\sdata-slot="(in-[\w-]+)"/g)].map((m) => m[1])));
const all = new Set([...files].filter(([f]) => f.endsWith('.css')).flatMap(([, t]) => [...styled(t)]));

// Every file that the page of an app gets when it imports only this one.
function reached(name, seen = new Set()) {
  if (seen.has(name)) return seen;
  if (!files.has(name)) { bad.push(`${name} is imported and does not come along`); return seen; }
  seen.add(name);
  if (!name.endsWith('.css')) for (const [, to] of files.get(name).matchAll(/^(?:import|export) (?!type )(?:[^;]*? from )?'(\.[^']+)';/gm)) {
    const at = path.posix.join(path.posix.dirname(name), to); reached([at, `${at}.tsx`, `${at}.ts`].find((f) => files.has(f)) || at, seen);
  }
  return seen;
}
// The names go to an app in two ways, and Tailwind needs a value for each one that a copied class uses.
const system = items.find((i) => i.name === 'system'), theme = files.get('theme.css'), named = system.cssVars?.theme || {};
if (Object.keys(named).length < 90) bad.push('the names of Tailwind do not come along');
for (const [k, v] of Object.entries(named)) {
  if (!files.get('names.css').includes(`--${k}: ${v};`)) bad.push(`--${k} is not in names.css`);
  // A width is a number, as a container query cannot read a value of the theme.
  if (!(k.startsWith('container-') ? /^\d+em$/.test(v) : theme.includes(`${v.slice(4, -1)}:`))) bad.push(`--${k} is ${v}, and theme.css has no such value`);
}
const states = files.get('names.css').match(/^@custom-variant [^;]+(?=;)/gm) || [];
if (!states.length || JSON.stringify(Object.keys(system.css || {})) !== JSON.stringify(states)) bad.push('the states of a part, such as part-hover, do not come along, or not in their order');
for (const d of ['clsx', 'tailwind-merge']) if (!system.dependencies?.some((x) => x.startsWith(`${d}@`))) bad.push(`${d} does not come along`);
if (!/^\/\*[\s\S]*?\*\/\s*@layer properties, theme, base, components, utilities;/.test(theme)) bad.push('theme.css does not say the order of the layers first');
// A file that does nothing, and a name that is put back and is no class: such a name has no CSS anywhere else.
for (const [f, t] of files) if (f.endsWith('.css') && !/[^{};]\{/.test(bare(t))) bad.push(`${f} does nothing`);
const BACK = /([^{}]+)\{\s*all: revert;/g, looks = new Set([...files].filter(([f]) => f.endsWith('.css')).flatMap(([, t]) => [...styled(t.replace(BACK, '{'))]));
for (const [f, t] of files) if (f.endsWith('.css')) for (const [, which] of bare(t).matchAll(BACK)) for (const c of styled(which)) if (!looks.has(c)) bad.push(`${f} puts back .${c}, and that is no class`);
let parts = 0;
for (const name of files.keys()) if (/^[\w-]+\.tsx$/.test(name)) {
  parts++;
  const got = [...reached(name)], css = new Set(got.filter((f) => f.endsWith('.css')).flatMap((f) => [...styled(files.get(f))]));
  for (const c of new Set(got.filter((f) => !f.endsWith('.css') && f !== 'lib/names.ts').flatMap((f) => names(files.get(f))))) if (all.has(c) && !css.has(c) && !slots.has(c)) bad.push(`${name} alone: .${c} has no style`);
}

// As a server draws it: no window, no document. check-install.jsx has every part once.
const server = await createServer({ root, configFile: false, server: { middlewareMode: true, ws: false, hmr: false, watch: null }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true, include: [] } });
const Intent = await server.ssrLoadModule('/src/index.ts'), React = (await import('react')).default, { renderToString } = await import('react-dom/server');
// React 18 says of each useLayoutEffect that a server does not run it. That is what we want, and React 19 no longer says it.
const say = console.error; console.error = (t, ...more) => { if (!/useLayoutEffect does nothing on the server/.test(t)) say(t, ...more); };
const draw = (what, el) => { try { return renderToString(el); } catch (e) { bad.push(`${what} without a browser: ${e.message}`); return ''; } };
const page = fs.readFileSync(path.join(root, 'check-install.jsx'), 'utf8').trim(), { code } = await transformWithOxc(`globalThis.PAGE = () => (${page});`, 'page.jsx', { jsx: { runtime: 'classic' } });
if (typeof window !== 'undefined' || typeof document !== 'undefined') bad.push('there is a browser here');
new Function('React', ...Object.keys(Intent), code)(React, ...Object.values(Intent));
// One by one, so that the first that fails does not hide the others.
const each = globalThis.PAGE().props.children; let drawn = 0;
for (const el of [each].flat(9)) if (React.isValidElement(el)) { drawn++; draw(el.type.name || String(el.type), el); }
await server.close();
if (parts < 60 || drawn < 60) bad.push(`only ${parts} parts and ${drawn} drawings`);
console.log([...new Set(bad)].join('\n')); console.log(`${parts} parts alone, ${drawn} drawn without a browser; ${bad.length} problems`);
process.exit(bad.length ? 1 : 0);
