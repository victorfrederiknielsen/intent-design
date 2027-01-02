// Installs every part of the registry in new Vite apps with Tailwind, and compares each part with the guide. One app has the whole of Tailwind. The other has no preflight, and page styles of its own that are in the way.
// It needs a network, so it is not a part of `npm run check`. Run it after a change in registry.mjs, src/css or how a part is built.
// With --copy it puts the files in place itself, as an app does that copies them without the shadcn command. That needs only npm.
import { exec } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { chromium } from 'playwright';

const copy = process.argv.includes('--copy'), shots = process.argv.slice(2).find((a) => !a.startsWith('--'));
const root = path.dirname(fileURLToPath(import.meta.url)), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'intent-install-')), bad = [];
const run = async (cmd, at) => { const { cwd, ...env } = typeof at === 'string' ? { cwd: at } : at; try { return (await promisify(exec)(cmd, { cwd, maxBuffer: 1e8, env: { ...process.env, CI: '1', ...env } })).stdout; } catch (e) { throw new Error(`${cmd}\n${e.stdout}\n${e.stderr}`); } };
const TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json' };
const serve = (dir) => new Promise((done) => { const s = http.createServer((q, r) => { const f = path.join(dir, path.normalize(q.url === '/' ? '/index.html' : q.url)); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.setHeader('content-type', TYPES[path.extname(f).slice(1)] || 'application/octet-stream'); r.end(fs.readFileSync(f)); }).listen(0, '127.0.0.1', () => done({ url: `http://127.0.0.1:${s.address().port}`, close: () => s.close() })); });

const site = await serve(tmp), browser = await chromium.launch();
await run(`node registry.mjs ${path.join(tmp, 'r')} ${site.url}/r`, root);
const item = (n) => JSON.parse(fs.readFileSync(path.join(tmp, 'r', `${n}.json`), 'utf8')), system = item('system');
const parts = JSON.parse(fs.readFileSync(path.join(tmp, 'r/registry.json'), 'utf8')).items.map((i) => i.name).filter((n) => n !== 'system');

// check-install.jsx has every part once. The same parts in both: here as an app writes them, there with window.Intent.
const PAGE = fs.readFileSync(path.join(root, 'check-install.jsx'), 'utf8').trim();
// What opens over the page, in a development build: there React does everything twice, which is where an effect goes wrong. An app is made that way while people work on it.
const TRY = `function Try() {
  const [open, set] = useState(''), [at, go] = useState<string | number | null>(null), out = () => set(''), [text, write] = useState('Words');
  return <><Button onClick={() => set('dialog')}>Dialog</Button><Button onClick={() => set('palette')}>Palette</Button><Button onClick={() => go(1)}>Picture</Button>
    <Menu label="Menu" trigger={<Button>Menu</Button>} items={[{ label: 'One' }, { label: 'Two' }]} /><Popover label="Popover" trigger={<Button>Popover</Button>}><Button>In it</Button></Popover><PickMenu label="Pick" trigger={<Button>Pick</Button>} groups={[{ items: [{ id: 1, title: 'One' }] }]} picked={[]} onPick={() => {}} />
    <Dialog open={open === 'dialog'} onClose={out} title="Sure?">Words</Dialog><Palette open={open === 'palette'} onClose={out} groups={[]} /><LargePicture at={at} onAt={go} items={[{ id: 1 }]} />
    <Document label="Text" edits text={text} onChange={write} read={(t) => t.split('\\n').map((x, i) => ({ text: x, view: <p key={i}>{x}</p> }))} write={(e) => e.textContent || ''} join={(_, l) => l.map((x) => x.text).join('\\n')} /><output>{text}</output></>;
}
`;
const tries = async (page) => {
  for (const [name, box] of [['Dialog', 'dialog.in-dialog'], ['Palette', 'dialog.in-palette'], ['Picture', 'dialog.in-large'], ['Menu', '[role=menu]'], ['Popover', '[role=dialog].in-popover'], ['Pick', '[role=dialog].in-pick-menu']]) {
    const button = page.getByRole('button', { name, exact: true }); await button.click(); await page.waitForTimeout(150);
    const seen = await page.evaluate((s) => { const e = document.querySelector(s); return e ? [e.matches(':modal, :popover-open'), e.contains(document.activeElement)].join() : 'closed'; }, box);
    if (seen !== 'true,true') bad.push(`strict mode, ${name}: over the page and with the focus is ${seen}`);
    await page.keyboard.press('Escape'); await page.waitForTimeout(50);
    if (await page.locator(box).count() || !(await button.evaluate((e) => e === document.activeElement))) bad.push(`strict mode, ${name}: Escape does not close it, or the focus is not back`);
  }
  // Written in the page itself, and what is pasted is drawn by React on its own.
  const doc = page.getByRole('textbox', { name: 'Text' }); await doc.click(); await page.keyboard.press('End'); await page.keyboard.type(' more');
  await doc.evaluate((e) => { const d = new DataTransfer(); d.setData('text/plain', ' and\nnew'); e.dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true })); }); await page.waitForTimeout(400);
  const wrote = await page.locator('output').textContent(); if (wrote.replaceAll('\u200b', '') !== 'Words more\n and\nnew') bad.push(`strict mode, Document: it says ${JSON.stringify(wrote)}`);
};
// What an app says of a state wins from what the part says of it, under a real pointer, in a copy that the Tailwind of the app reads. And a class without a state is only for rest.
const STATES = [
  ['Button', '', 'bg-red-500 hover:bg-red-600', 'hover', 'backgroundColor', 'red-600'], ['Button', "variant: 'outline'", 'active:bg-red-700', 'press', 'backgroundColor', 'red-700'], ['IconButton', '', 'hover:bg-red-600', 'hover', 'backgroundColor', 'red-600'], ['TextButton', '', 'hover:text-red-500', 'hover', 'color', 'red-500'],
  ['Button', '', 'focus-visible:outline-red-500', 'focus', 'outlineColor', 'red-500'], ['Button', 'disabled: true', 'disabled:bg-red-500', 'hover', 'backgroundColor', 'red-500'], ['Button', "'aria-pressed': true", 'aria-pressed:border-red-500', 'hover', 'borderTopColor', 'red-500'], ['Button', '', 'bg-red-500', 'hover', 'backgroundColor', 'in-press-over'],
];
const PRESSED = `function Pressed() {
  return <div id="s">${STATES.map(([part, more, look]) => `<${part} {...{ ${more} }} ${part === 'IconButton' ? 'icon="copy" label="i" ' : ''}className="${look}"${part === 'IconButton' ? ' />' : `>word</${part}>`}`).join('')}${['red-500', 'red-600', 'red-700', 'in-press-over'].map((c) => `<i data-colour="${c}" className="bg-${c}" />`).join('')}</div>;
}
`;
const presses = async (page, name) => {
  await page.waitForSelector('#s'); const want = Object.fromEntries(await page.$$eval('[data-colour]', (l) => l.map((e) => [e.dataset.colour, getComputedStyle(e).backgroundColor])));
  for (const [i, e] of (await page.$$('#s > :is(button, a)')).entries()) {
    const [part, , look, state, css, colour] = STATES[i], box = await e.boundingBox();
    if (state === 'focus') { await e.focus(); await page.keyboard.press('Shift+Tab'); await page.keyboard.press('Tab'); } else await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    if (state === 'press') await page.mouse.down();
    const got = await e.evaluate((x, k) => getComputedStyle(x)[k], css); if (got !== want[colour]) bad.push(`${name}: ${part} with ${look}, ${state}: ${css} is ${got}, want ${colour}, ${want[colour]}`);
    if (state === 'press') await page.mouse.up(); await page.mouse.move(0, 0);
  }
};
const BODY = 'body { margin: 0; font: 400 14px/1.45 Arial, sans-serif; }';
// In the layer where Tailwind has its own. What stands in no layer wins from every class, in any app.
const RUDE = `${BODY} @layer base { button { padding: .6em 1.2em; border: 3px solid red; border-radius: 20px; background: pink; color: red; font-size: 2em; } input, select, textarea { margin: 9px; font-size: 2em; color: red; } p { margin: 2em; color: red; } a { color: red; text-decoration: underline; } label { font-size: 2em; margin: 1em; } h1, h2, h3, h4 { margin: 1em; color: red; font: 700 3em serif; } ul, ol, dl { margin: 1em; padding: 2em; } li, dt, dd { margin: 5px; color: red; } table, td, th { border: 2px solid red; padding: 9px; } span, strong, em, code, kbd, pre, i { color: red; letter-spacing: 3px; } img { border: 5px solid red; } }`;

// A class with a value of ours in it says --in-lift in a copy, and --lift here.
// Left out: what Tailwind sets on a whole page and nobody sees here, such as the style of a border that has no width. How a box is measured shows in its size.
const looks = () => [...document.querySelectorAll('#t *:not(svg *, option)')].flatMap((e) => [null, '::before'].filter((s) => !s || getComputedStyle(e, s).content !== 'none').map((s) => { const c = getComputedStyle(e, s); return [`${e.tagName}.${(e.getAttribute('class') || '').replaceAll('--in-', '--')}${s || ''}`, Object.fromEntries([...c].filter((k) => !k.startsWith('--') && !/^(animation|transition|color-scheme$|background-position|appearance$|tab-size$|text-size-adjust$|-webkit-tap|vertical-align$)/.test(k) && !(/^border-.*-style$/.test(k) && c.getPropertyValue(k.replace('style', 'width')) === '0px') && k !== 'box-sizing').map((k) => [k, c.getPropertyValue(k)]))]; }));
const open = async (url, colorScheme) => { const p = await browser.newPage({ viewport: { width: 1200, height: 900 }, colorScheme, reducedMotion: 'reduce' }); p.on('pageerror', (e) => bad.push(`${url}: ${e.message}`)); await p.goto(url); return p; };
const guide = await serve(root), here = {};
await Promise.all(['light', 'dark'].map(async (mode) => {
  const p = await open(guide.url, mode); await p.waitForFunction(() => window.PAGES);
  await p.addStyleTag({ content: BODY + `:root { background: ${mode === 'dark' ? '#0f0f11' : '#fff'}; --mono: ui-monospace, SFMono-Regular, Menlo, monospace !important; --face-read: ui-serif, Georgia, serif !important; }` });
  const { transformWithOxc } = await import('vite'), { code } = await transformWithOxc(`window.DRAWN = (${PAGE});`, 'page.jsx', { jsx: { runtime: 'classic' } });
  await p.evaluate((c) => { document.body.innerHTML = '<div id="root"></div>'; (0, eval)(`(() => { const { ${Object.keys(window.Intent)} } = window.Intent; ${c} })()`); ReactDOM.flushSync(() => ReactDOM.createRoot(document.getElementById('root')).render(window.DRAWN)); }, code);
  here[mode] = await p.evaluate(looks);
}));

await Promise.all([['tailwind', BODY], ['rude', RUDE]].map(async ([name, css]) => {
  const app = path.join(tmp, name), put = (f, t) => fs.writeFileSync(path.join(app, f), t), wind = name === 'tailwind';
  await run(`npm create vite@latest ${name} -- --template react-ts --no-interactive`, tmp);
  await run(`npm install --no-audit --no-fund tailwindcss @tailwindcss/vite ${copy ? system.dependencies.join(' ') : ''}`, app);
  put('vite.config.ts', `import { fileURLToPath } from 'node:url';\nimport { defineConfig } from 'vite';\nimport react from '@vitejs/plugin-react';\nimport tailwind from '@tailwindcss/vite';\nexport default defineConfig({ plugins: [react(), tailwind()], resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } } });\n`);
  for (const f of ['tsconfig.json', 'tsconfig.app.json']) put(f, fs.readFileSync(path.join(app, f), 'utf8').replace('{', f === 'tsconfig.json' ? '{ "compilerOptions": { "paths": { "@/*": ["./src/*"] } },' : '{').replace('"compilerOptions": {', f === 'tsconfig.json' ? '"compilerOptions": {' : '"compilerOptions": { "paths": { "@/*": ["./src/*"] },'));
  put('src/index.css', `${wind ? "@import 'tailwindcss';\n" : "@layer theme, base, components, utilities;\n@import 'tailwindcss/theme.css' layer(theme);\n@import 'tailwindcss/utilities.css' layer(utilities);\n"}:root { color-scheme: light dark; background: light-dark(#fff, #0f0f11); color: light-dark(#09090b, #f7f7f8); }\n${css}\n`);
  put('components.json', JSON.stringify({ $schema: 'https://ui.shadcn.com/schema.json', style: 'new-york', rsc: false, tsx: true, tailwind: { config: '', css: 'src/index.css', baseColor: 'zinc', cssVariables: true }, aliases: { components: '@/components', ui: '@/components/ui', lib: '@/lib', utils: '@/lib/utils', hooks: '@/hooks' }, registries: { '@intent': `${site.url}/r/{name}.json` } }));
  const before = fs.readFileSync(path.join(app, 'src/index.css'), 'utf8');
  if (copy) {
    for (const i of ['system', ...parts]) for (const f of item(i).files) { const to = path.join(app, 'src/components', f.path); fs.mkdirSync(path.dirname(to), { recursive: true }); fs.writeFileSync(to, f.content); }
    put('src/index.css', before.replace(/(@import '[^']+'[^;]*;\n)(?!@import)/, "$1@import './components/intent/names.css';\n"));
  } else await run(`npx -y shadcn@latest add ${parts.map((p) => `@intent/${p}`).join(' ')} --yes`, app);
  // The names are the only thing that comes in the page styles of the app, and the line for `dark:` that the command itself wants there.
  const flat = (t) => t.replace(/\s+/g, ' '), after = flat(fs.readFileSync(path.join(app, 'src/index.css'), 'utf8'));
  if (!before.split('\n').every((l) => after.includes(flat(l).trim()))) bad.push(`${name}: the page styles of the app were changed`);
  if (!copy) for (const [k, v] of Object.entries(system.cssVars.theme)) if (!after.includes(`--${k}: ${v};`)) bad.push(`${name}: --${k} did not come in the page styles`);
  if (!copy) for (const k of Object.keys(system.css)) if (!after.includes(`${k};`)) bad.push(`${name}: ${k} did not come in the page styles`);
  const from = Object.fromEntries(parts.flatMap((n) => [...fs.readFileSync(path.join(root, 'src/ui', `${n}.tsx`), 'utf8').matchAll(/export function ([A-Z]\w*)/g)].map((m) => [m[1], n]))), used = [...new Set([...(PAGE + TRY + PRESSED).matchAll(/<([A-Z]\w+)[ >]/g)].map((m) => m[1]))];
  put('src/App.tsx', `import { useState } from 'react';\n${used.map((n) => `import { ${n} } from '@/components/intent/${from[n]}';`).join('\n')}\nexport default function App() { return location.hash === '#states' ? <Pressed /> : location.hash ? <Try /> : (${PAGE}); }\n${TRY}${PRESSED}`);
  await run('npm run build', app);
  const live = await serve(path.join(app, 'dist'));
  for (const mode of ['light', 'dark']) {
    const p = await open(live.url, mode); await p.waitForSelector('#t'); const there = await p.evaluate(looks);
    if (shots) await p.screenshot({ path: path.join(shots, `${name}-${mode}.png`) });
    if (there.length !== here[mode].length) bad.push(`${name}, ${mode}: ${there.length} elements, and ${here[mode].length} in the guide`);
    there.forEach(([what, s], i) => { const g = here[mode][i], off = Object.keys(s).filter((k) => s[k] !== g[1][k]); if (what !== g[0] || off.length) bad.push(`${name}, ${mode}, ${what.slice(0, 60)}: ${off.slice(0, 5).map((k) => `${k} ${s[k]}, want ${g[1][k]}`).join('; ')}`); });
  }
  await presses(await open(`${live.url}/#states`, 'light'), name);
  live.close();
  if (wind) {
    await run('npx vite build --mode development --outDir dev', { cwd: app, NODE_ENV: 'development' });
    const dev = await serve(path.join(app, 'dev')), p = await open(`${dev.url}/#try`, 'dark'); await tries(p); dev.close();
  }
}));
await browser.close(); site.close(); guide.close(); fs.rmSync(tmp, { recursive: true, force: true });
console.log(bad.slice(0, 40).join('\n')); console.log(`${parts.length} parts ${copy ? 'copied' : 'installed'} in 2 apps; ${bad.length} problems`);
process.exit(bad.length ? 1 : 0);
