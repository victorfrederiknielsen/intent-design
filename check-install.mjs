// Installs every part of the registry in new Vite apps, one with Tailwind and one with page styles of its own, and compares each part with the guide.
// It needs a network, so it is not a part of `npm run check`. Run it after a change in registry.mjs, src/css or how a part is built.
import { exec } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { chromium } from 'playwright';

const root = path.dirname(fileURLToPath(import.meta.url)), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'intent-install-')), bad = [];
const run = async (cmd, cwd) => { try { return (await promisify(exec)(cmd, { cwd, maxBuffer: 1e8, env: { ...process.env, CI: '1' } })).stdout; } catch (e) { throw new Error(`${cmd}\n${e.stdout}\n${e.stderr}`); } };
const TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json' };
const serve = (dir) => new Promise((done) => { const s = http.createServer((q, r) => { const f = path.join(dir, path.normalize(q.url === '/' ? '/index.html' : q.url)); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.setHeader('content-type', TYPES[path.extname(f).slice(1)] || 'application/octet-stream'); r.end(fs.readFileSync(f)); }).listen(0, '127.0.0.1', () => done({ url: `http://127.0.0.1:${s.address().port}`, close: () => s.close() })); });

const site = await serve(tmp), browser = await chromium.launch();
await run(`node registry.mjs ${path.join(tmp, 'r')} ${site.url}/r`, root);
const parts = JSON.parse(fs.readFileSync(path.join(tmp, 'r/registry.json'), 'utf8')).items.map((i) => i.name).filter((n) => n !== 'system');

// The same parts in both: here as an app writes them, there with window.Intent.
const PAGE = `<div id="t" style={{ width: 600 }}>
  <Button icon="plus">a</Button><Button variant="outline" size="sm">b</Button><Button variant="ghost" size="xs" disabled>c</Button><Button href="#x">d</Button><TextButton>e</TextButton><IconButton icon="copy" label="f" />
  <Form label="g" onCancel={() => {}} error="h"><Field label="i" hint="j" defaultValue="k" /><Field label="l" error="m" multiline /><Field label="n" disabled /></Form>
  <Select label="o" options={['p', { value: 'q', label: 'Q' }]} /><Select label="r" quiet options={['s']} /><Switch defaultChecked>t</Switch><Switch disabled>u</Switch>
  <Setting title="v" text="w" meta="x" /><Segmented label="y" options={['one', 'two']} /><Choices label="z" options={[{ value: 'me', label: 'I', text: 'do' }, 'you']} />
  <Status>1</Status><Status tone="running" since={Date.now() - 400000} /><Status tone="done">2</Status><Status tone="fail">3</Status><Status tone="you" href="#y">4</Status><Working label="5" /><Loading now>6</Loading>
  <Badge>7</Badge><Badge tone="running" works>8</Badge><Badge tone="you">9</Badge><Progress done={3} total={8} /><Progress done={8} total={8} /><Blocks items={[{ state: 'done' }, { state: 'open' }, { state: 'working' }, { state: 'todo' }]} /></div>`;
const BODY = 'body { margin: 0; font: 400 14px/1.45 Arial, sans-serif; }';
const RUDE = `${BODY} button { padding: .6em 1.2em; border: 3px solid red; border-radius: 20px; background: pink; color: red; font-size: 2em; } input, select, textarea { margin: 9px; font-size: 2em; color: red; } p { margin: 2em; color: red; } a { color: red; text-decoration: underline; } label { font-size: 2em; margin: 1em; }`;

// Left out: what Tailwind sets on a whole page and nobody sees here, such as the style of a border that has no width.
const looks = () => [...document.querySelectorAll('#t *:not(svg *, option)')].flatMap((e) => [null, '::before'].filter((s) => !s || getComputedStyle(e, s).content !== 'none').map((s) => { const c = getComputedStyle(e, s); return [`${e.tagName}.${e.getAttribute('class') || ''}${s || ''}`, Object.fromEntries([...c].filter((k) => !k.startsWith('--') && !/^(animation|transition|color-scheme$|background-position|appearance$|tab-size$|text-size-adjust$|-webkit-tap|vertical-align$)/.test(k) && !(/^border-.*-style$/.test(k) && c.getPropertyValue(k.replace('style', 'width')) === '0px') && !(k === 'box-sizing' && e.tagName === 'svg')).map((k) => [k, c.getPropertyValue(k)]))]; }));
const open = async (url, colorScheme) => { const p = await browser.newPage({ viewport: { width: 1200, height: 900 }, colorScheme, reducedMotion: 'reduce' }); p.on('pageerror', (e) => bad.push(`${url}: ${e.message}`)); await p.goto(url); return p; };
const guide = await serve(root), here = {};
await Promise.all(['light', 'dark'].map(async (mode) => {
  const p = await open(guide.url, mode); await p.waitForFunction(() => window.PAGES);
  await p.addStyleTag({ content: BODY + `:root { background: ${mode === 'dark' ? '#0f0f11' : '#fff'}; }` });
  const { transformWithOxc } = await import('vite'), { code } = await transformWithOxc(`window.DRAWN = (${PAGE});`, 'page.jsx', { jsx: { runtime: 'classic' } });
  await p.evaluate((c) => { document.body.innerHTML = '<div id="root"></div>'; (0, eval)(`(() => { const { ${Object.keys(window.Intent)} } = window.Intent; ${c} })()`); ReactDOM.flushSync(() => ReactDOM.createRoot(document.getElementById('root')).render(window.DRAWN)); }, code);
  here[mode] = await p.evaluate(looks);
}));

await Promise.all([['tailwind', BODY], ['rude', RUDE]].map(async ([name, css]) => {
  const app = path.join(tmp, name), put = (f, t) => fs.writeFileSync(path.join(app, f), t), wind = name === 'tailwind';
  await run(`npm create vite@latest ${name} -- --template react-ts --no-interactive`, tmp);
  await run(`npm install --no-audit --no-fund ${wind ? 'tailwindcss @tailwindcss/vite' : ''}`, app);
  put('vite.config.ts', `import { fileURLToPath } from 'node:url';\nimport { defineConfig } from 'vite';\nimport react from '@vitejs/plugin-react';\n${wind ? "import tailwind from '@tailwindcss/vite';\n" : ''}export default defineConfig({ plugins: [react()${wind ? ', tailwind()' : ''}], resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } } });\n`);
  for (const f of ['tsconfig.json', 'tsconfig.app.json']) put(f, fs.readFileSync(path.join(app, f), 'utf8').replace('{', f === 'tsconfig.json' ? '{ "compilerOptions": { "paths": { "@/*": ["./src/*"] } },' : '{').replace('"compilerOptions": {', f === 'tsconfig.json' ? '"compilerOptions": {' : '"compilerOptions": { "paths": { "@/*": ["./src/*"] },'));
  put('src/index.css', `${wind ? "@import 'tailwindcss';\n" : ''}:root { color-scheme: light dark; background: light-dark(#fff, #0f0f11); color: light-dark(#09090b, #f7f7f8); }\n${css}\n`);
  put('components.json', JSON.stringify({ $schema: 'https://ui.shadcn.com/schema.json', style: 'new-york', rsc: false, tsx: true, tailwind: { config: '', css: 'src/index.css', baseColor: 'zinc', cssVariables: true }, aliases: { components: '@/components', ui: '@/components/ui', lib: '@/lib', utils: '@/lib/utils', hooks: '@/hooks' }, registries: { '@intent': `${site.url}/r/{name}.json` } }));
  const before = fs.readFileSync(path.join(app, 'src/index.css'), 'utf8');
  await run(`npx -y shadcn@latest add ${parts.map((p) => `@intent/${p}`).join(' ')} --yes`, app);
  if (fs.readFileSync(path.join(app, 'src/index.css'), 'utf8') !== before) bad.push(`${name}: the page styles of the app were changed`);
  const from = { TextButton: 'button', IconButton: 'button' }, used = [...new Set([...PAGE.matchAll(/<([A-Z]\w+)/g)].map((m) => m[1]))];
  put('src/App.tsx', `${used.map((n) => `import { ${n} } from '@/components/intent/${from[n] || n.toLowerCase()}';`).join('\n')}\nexport default function App() { return (${PAGE}); }\n`);
  await run('npm run build', app);
  const live = await serve(path.join(app, 'dist'));
  for (const mode of ['light', 'dark']) {
    const p = await open(live.url, mode); await p.waitForSelector('#t'); const there = await p.evaluate(looks);
    if (process.argv[2]) await p.screenshot({ path: path.join(process.argv[2], `${name}-${mode}.png`) });
    if (there.length !== here[mode].length) bad.push(`${name}, ${mode}: ${there.length} elements, and ${here[mode].length} in the guide`);
    there.forEach(([what, s], i) => { const g = here[mode][i], off = Object.keys(s).filter((k) => s[k] !== g[1][k]); if (what !== g[0] || off.length) bad.push(`${name}, ${mode}, ${what}: ${off.slice(0, 5).map((k) => `${k} ${s[k]}, want ${g[1][k]}`).join('; ')}`); });
  }
  live.close();
}));
await browser.close(); site.close(); guide.close(); fs.rmSync(tmp, { recursive: true, force: true });
console.log(bad.slice(0, 40).join('\n')); console.log(`${parts.length} parts installed in 2 apps; ${bad.length} problems`);
process.exit(bad.length ? 1 : 0);
