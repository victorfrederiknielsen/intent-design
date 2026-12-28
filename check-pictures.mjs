// Compares two versions of the guide, on every page: the pictures pixel by pixel, and the computed style of every element. Says what a person could see change.
// It takes about ten minutes, so it is not a part of `npm run check`. Run it after a change that should not be seen, such as another way to write the CSS.
// npm run check:pictures                      what is in this folder, against where the branch left origin/main
// npm run check:pictures -- <base> <now>      two versions: each is a commit, or a folder with a built guide
// npm run check:pictures -- --only=menu,rule-calm,every      only these pages
// Of a version it needs only index.html and what that loads. All that differs goes to shots/differs/, which git ignores.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { transformWithOxc } from 'vite';

const root = path.dirname(fileURLToPath(import.meta.url)), out = path.join(root, 'shots/differs'), began = Date.now();
const git = (...a) => execFileSync('git', a, { cwd: root, maxBuffer: 1e9, stdio: ['ignore', 'pipe', 'pipe'] });
const args = process.argv.slice(2), only = args.find((a) => a.startsWith('--only='))?.slice(7).split(','), [base = String(git('merge-base', 'HEAD', 'origin/main')).trim(), now = root] = args.filter((a) => !a.startsWith('--'));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'intent-pictures-'));
process.on('exit', () => fs.rmSync(tmp, { recursive: true, force: true }));

/** The folder of a version. A commit is written to a temporary one, without its source. */
function folder(version, name) {
  if (fs.existsSync(path.join(version, 'index.html'))) return path.resolve(version);
  const commit = String(git('rev-parse', '--verify', '--end-of-options', `${version}^{commit}`)).trim();
  for (const f of String(git('ls-tree', '-r', '-z', '--name-only', commit)).split('\0')) if (f && !/^(src|\.\w+)\//.test(f)) { const to = path.join(tmp, name, f); fs.mkdirSync(path.dirname(to), { recursive: true }); fs.writeFileSync(to, git('show', `${commit}:${f}`)); }
  return path.join(tmp, name);
}

/* ---- What is looked at */
const WIDE = { viewport: { width: 1440, height: 900 } }, PHONE = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true };
// Its colours, sizes and faces are all other ones, so a size or a colour that no longer follows the theme shows.
const OWN = { id: 'own', name: 'Own', dark: false, values: { ground: '#ffe88a', ink: '#1f1700', active: '#0b4fc4', asks: '#b03a00', done: '#0d6b35', failed: '#b3131f', text: '16px', ratio: '1.35', unit: '5px', corner: '3px', face: "'IBM Plex Serif', serif", 'face-read': "'IBM Plex Sans', sans-serif" } };
const ALL = ['rest', 'hover', 'hover around', 'pressed', 'focus', 'disabled', 'opened', 'opened, hover'];
// The styles are compared in every state. A picture of each would take twice as long, and shows no more.
const PICTURED = ['rest', 'hover', 'opened'];
const LOOKS = [
  { theme: 'light', width: 1440, states: ALL, set: WIDE },
  { theme: 'dark', width: 1440, states: ALL, set: { ...WIDE, colorScheme: 'dark' } },
  // After a tap a phone keeps the hover, without the press: only the styles of it, as a picture shows no more.
  { theme: 'light', width: 390, states: ['rest', 'hover', 'pressed', 'opened'], plain: ['hover'], set: PHONE },
  { theme: 'dark', width: 390, states: ['rest', 'opened'], set: { ...PHONE, colorScheme: 'dark' } },
  { theme: 'own theme', width: 1440, states: ['rest', 'hover', 'opened'], set: WIDE, own: true },
  { theme: 'light, less motion', width: 1440, states: ['rest', 'hover'], set: { ...WIDE, reducedMotion: 'reduce' } },
  // Only the styles: a picture of forced colours is not the same twice.
  { theme: 'forced colours', width: 1440, states: ['rest'], blind: true, set: { ...WIDE, forcedColors: 'active' } }
];
// The browser is told that every element is in this state at once. Around: a row or a card under the pointer, and not the button in it.
const FORCED = { hover: ['hover'], 'hover around': ['hover'], pressed: ['hover', 'active'], focus: ['focus', 'focus-visible', 'focus-within'], 'opened, hover': ['hover'] };
const HAND = ':is(a, button, input, select, textarea, summary, label, [role^=menuitem], [role=option], [tabindex])', AROUND = `body *:not(${HAND}:not(:has(${HAND})))`;
const TABS = ['#start', '#goals', '#foundations', '#components', '#screens', '#themes'];
// Next to the pages of the guide: every part once, as check-install.jsx has them, also in a data-scope with a dark theme, and what opens over the page.
const PARTS = fs.readFileSync(path.join(root, 'check-install.jsx'), 'utf8').trim(), jsx = async (code) => (await transformWithOxc(`window.DRAWN = (${code});`, 'page.jsx', { jsx: { runtime: 'classic' } })).code;
const SHOT = `'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="teal"/></svg>')`;
const SCENES = Object.fromEntries(await Promise.all(Object.entries({
  every: PARTS,
  scope: `(() => { const t = window.Theme.THEMES.find((x) => x.id === 'blueprint'), style = { colorScheme: 'dark', background: 'var(--ground)', color: 'var(--ink)' }; for (const k in t.values) style['--' + k] = t.values[k]; return <div data-scope="" style={style}>{${PARTS}}</div>; })()`,
  'open-dialog': `<Dialog open title="Drop this project?" actions={[<Button key="1" variant="outline">Keep it</Button>, <Button key="2">Drop project</Button>]}><p>Its history stays.</p><Field label="Why" hint="For later" /></Dialog>`,
  'open-side': `<Dialog open side over="Invite links" title="Do we store names?" actions={<Button>Send</Button>}><Form label="Answer"><Field label="Answer" multiline /><Select label="Who" options={['Me', 'You']} /></Form></Dialog>`,
  'open-palette': `<Palette open placeholder="A word" onClose={() => {}} groups={[{ label: 'Projects', items: [{ label: 'Invite links', state: 'running', meta: 'web', hint: 'stop-4k' }, { label: 'Search', icon: 'search' }] }, { label: 'Pages', items: [{ label: 'Themes', icon: 'sun' }] }]} />`,
  'open-picture': `<LargePicture at="b" onAt={() => {}} items={[{ id: 'a', src: ${SHOT} }, { id: 'b', src: ${SHOT}, label: 'The calendar' }]} />`,
  'open-menu': `<div style={{ padding: 40 }}><Menu label="Project" trigger={<Button>Project</Button>} items={[{ heading: 'Priority' }, { label: 'Now', checked: true }, { label: 'Next', checked: false }, { label: 'Not yet', disabled: true }, '-', { label: 'Copy', icon: 'copy', hint: 'C' }, { label: 'Drop', danger: true }]} /></div>`,
  'open-popover': `<div style={{ padding: 40 }}><Popover label="New" trigger={<IconButton icon="plus" label="New" />}><Command>/intent:add</Command><Button size="sm">Add</Button></Popover></div>`
}).map(async ([k, v]) => [k, await jsx(v)])));
const NAMES = [...new Set([PARTS, 'Dialog Button Field Form Select Palette LargePicture Menu Popover IconButton Command'.replace(/\w+/g, '<$& ')].join().match(/<[A-Z]\w*/g).map((n) => n.slice(1)))];

/* ---- In the page */
function inPage() {
  // The clock of the page stands still, so this one is kept from before.
  const frame = window.requestAnimationFrame.bind(window), KIN = ['::before', '::after', '::placeholder', '::marker', '::backdrop', '::selection'];
  // A change under the pointer is there at once: halfway, a menu would open in another place each time. Only while the styles are read it is as the guide has it.
  const quick = new CSSStyleSheet(); quick.replaceSync('*, ::before, ::after, ::backdrop { transition: none !important; }'); document.adoptedStyleSheets = [quick];
  const asIs = (f) => { quick.disabled = true; try { return f(); } finally { quick.disabled = false; } };
  const pressed = new WeakSet(), first = new WeakMap(); let names, seen = [], ink;
  // The same colour can be written in more than one way.
  const known = new Map(), colour = (c) => {
    if (!known.has(c)) { ink ||= Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true }); ink.clearRect(0, 0, 1, 1); ink.fillStyle = c; ink.fillRect(0, 0, 1, 1); const [r, g, b, a] = ink.getImageData(0, 0, 1, 1).data; known.set(c, a === 255 ? `rgb(${r}, ${g}, ${b})` : a ? `rgb(${r}, ${g}, ${b}, ${(a / 255).toFixed(2)})` : 'transparent'); }
    return known.get(c);
  };
  const hash = (s) => { let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } return (a >>> 0).toString(36) + (b >>> 0).toString(36); };
  const words = (e) => [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data).join('');
  // From the corner of the element around it, so that what grew does not move everything after it in the report.
  function box(e) { const b = e.getBoundingClientRect(), p = e.parentElement.getBoundingClientRect(), n = (v) => `${+v.toFixed(2)}px`; return { 'box left': n(b.left - p.left), 'box top': n(b.top - p.top), 'box width': n(b.width), 'box height': n(b.height) }; }
  const kin = (e, c) => KIN.filter((k) => k === '::placeholder' ? e.placeholder : k === '::marker' ? c.display === 'list-item' : k === '::backdrop' ? e.matches(':modal') : k === '::selection' ? e === document.body : !['none', 'normal'].includes(getComputedStyle(e, k).content));

  // Never seen, or said twice: the logical names of a side, how a box is measured, print, and hints for the browser.
  const NEVER = /^(width|height|box-sizing|perspective-origin|(min-|max-)?(block|inline)-size|(inset|margin|padding|overflow|overscroll-behavior|scroll-margin|scroll-padding|contain-intrinsic)-(block|inline).*|border-(block|inline|start|end).*|orphans|widows|break-.*|page|will-change|contain|container-.*|-webkit-locale|app-region|translate|rotate|scale|transform)$/;
  const SVG = /^(fill|stroke|stop|flood|lighting|marker|cx|cy|r|rx|ry|x|y|d|clip-rule|color-interpolation|color-rendering|dominant-baseline|alignment-baseline|baseline-shift|baseline-source|text-anchor|vector-effect|paint-order|shape-rendering|mask-type)(-|$)/;
  const listed = (s) => s.split(/,(?![^(]*\))/).map((x) => x.trim()), upTo = (s, n) => { const l = listed(s); return Array.from({ length: n }, (_, i) => l[i % l.length]); };
  /** A list that is shorter than its names begins again, so each name is said with all that belongs to it. The last one of a name counts. */
  function moves(v, kind, parts) {
    const names = listed(v(`${kind}-${kind === 'transition' ? 'property' : 'name'}`)), of = parts.map((p) => upTo(v(`${kind}-${p}`), names.length)), last = new Map();
    names.forEach((n, i) => last.set(n, of.map((l) => l[i]).join(' ')));
    // What moves is said apart, whichever property does it.
    if (kind === 'transition') MOVERS.forEach((n) => last.delete(n));
    return [...last].filter(([n, x]) => n !== 'none' && (kind === 'animation' || !/^0s 0s /.test(x))).map(([n, x]) => kind === 'animation' ? x : `${n} ${x}`).sort().join(', ') || 'none';
  }
  const MOVERS = ['translate', 'rotate', 'scale', 'transform'], timing = (c) => [c.transitionProperty, c.transitionDuration, c.transitionDelay, c.transitionTimingFunction];
  /** How each of these properties goes to its new value, by a transition: its time and easing, or at once. */
  function pace([names, ...parts], of) {
    const l = listed(names), all = of.map((n) => { const i = l.findLastIndex((x) => x === n || x === 'all'), t = parts.map((p) => i < 0 ? '0s' : upTo(p, l.length)[i]); return parseFloat(t[0]) + parseFloat(t[1]) > 0 ? t.join(' ') : 'at once'; });
    return [...new Set(all)].sort();
  }
  /** The timing that this had when it was first seen: going back, that is the one that counts. */
  function start(e, k, c) { if (!first.has(e)) first.set(e, {}); return first.get(e)[k] ||= timing(c); }
  /** Where things stand in a row or a grid, by what it does: `auto` asks the one around it, and `normal` is another word. A browser can write flex-start as flow-start. */
  function stands(n, s, box, e) {
    const turned = /reverse/.test(box.flexDirection + box.flexWrap), grid = /grid/.test(box.display);
    if (s === 'auto') s = n === 'align-self' ? box.alignItems : box.justifyItems;
    if (s === 'normal' && !(grid && /self$/.test(n) && /^(IMG|svg|VIDEO|CANVAS|IFRAME)$/.test(e.tagName))) s = n === 'justify-content' && !grid ? 'flex-start' : 'stretch';
    return (turned ? s : s.replace(/\b(?:flex|flow)-(start|end)\b/, '$1')).replace('first baseline', 'baseline');
  }
  /** What a person can see of it, by name. A property that does nothing here is left out. */
  function look(e, k) {
    const c = getComputedStyle(e, k || undefined), v = (n) => c.getPropertyValue(n), outer = getComputedStyle(k ? e : e.parentElement), around = outer.display, o = k ? {} : { ...box(e), text: words(e) };
    const grid = /grid/.test(c.display), flex = /flex/.test(c.display), item = /flex|grid/.test(around), svg = e instanceof SVGElement, table = /table/.test(c.display), placed = c.position !== 'static', none = (n) => v(n) === 'none';
    const idle = [
      [NEVER, true], [SVG, !svg], [/^(animation|transition)-/, true], [/^justify-self$/, !/grid/.test(around)], [/^justify-items$/, !grid],
      [/^border-(top|right|bottom|left)-(width|style|color)$/, (n) => { const side = n.slice(0, n.lastIndexOf('-')); return parseFloat(v(`${side}-width`)) === 0 || /none|hidden/.test(v(`${side}-style`)); }],
      [/^border-image-/, none('border-image-source')], [/^outline-/, none('outline-style') || parseFloat(c.outlineWidth) === 0], [/^column-rule-/, none('column-rule-style')], [/^text-decoration-/, none('text-decoration-line')], [/^text-emphasis-/, none('text-emphasis-style')], [/^-webkit-text-stroke-color$/, parseFloat(v('-webkit-text-stroke-width')) === 0],
      [/^background-(position|size|repeat|attachment|origin)/, none('background-image')], [/^(-webkit-)?mask-/, none('mask-image')], [/^object-/, !/^(IMG|VIDEO|IFRAME|CANVAS)$/.test(e.tagName)],
      [/^(left|right|top|bottom)$/, !placed], [/^z-index$/, !placed && !item], [/^(flex-(direction|wrap)|justify-(content|items)|align-(content|items))$/, !flex && !grid], [/^(row|column)-gap$/, !flex && !grid && c.columnCount === 'auto' && c.columnWidth === 'auto'], [/^grid-(auto|template)/, !grid], [/^(flex-(grow|shrink|basis)|order|align-self|justify-self|grid-(row|column)-(start|end))$/, !item],
      [/^list-style-/, c.display !== 'list-item'], [/^(border-(collapse|spacing)|caption-side|empty-cells|table-layout)/, !table], [/^vertical-align$/, !/inline|table-cell/.test(c.display)], [/^tab-size$/, !/\t/.test(e.textContent)], [/^appearance$/, e.tagName === 'BUTTON'], [/^caret-/, !e.matches('input, textarea, [contenteditable]')],
      // Only a phone does something with these.
      [/^(-webkit-tap-highlight-color|(-webkit-)?text-size-adjust)$/, matchMedia('(hover: hover)').matches]
    ];
    const paint = (s) => s.replace(/\b(oklab|oklch|lab|lch|color|rgba?|hsla?)\([^()]*\)/g, colour);
    for (const n of names) {
      if (idle.some(([r, t]) => r.test(n) && (typeof t === 'function' ? t(n) : t))) continue;
      let s = paint(v(n));
      if (/^(align|justify)-/.test(n)) s = stands(n, s, /self$/.test(n) ? outer : c, e);
      if (/^((-webkit-)?mask|background)-/.test(n) && !/(image|color)$/.test(n)) s = upTo(s, listed(v(/mask/.test(n) ? 'mask-image' : 'background-image')).length).join(', ');
      // A shadow that is not there, as Tailwind writes them.
      if (/-shadow$/.test(n)) s = listed(s).filter((x) => !x.startsWith('transparent')).join(', ') || 'none';
      if (n !== 'color' && /color$/.test(n) && s === paint(c.color)) s = 'as the text';
      if (/^border-.*-radius$/.test(n) && !k && !s.includes('%')) s = s.split(' ').map((x) => `${Math.min(parseFloat(x), e.getBoundingClientRect().width, e.getBoundingClientRect().height)}px`).join(' ');
      o[n] = s;
    }
    o.transition = moves(v, 'transition', ['duration', 'delay', 'timing-function', 'behavior']); o.animation = moves(v, 'animation', ['duration', 'delay', 'timing-function', 'iteration-count', 'direction', 'fill-mode', 'play-state', 'composition']);
    if (k) Object.assign(o, { width: c.width, height: c.height, 'box-sizing': c.boxSizing });
    // Moved in one property or in four, it is the same, as long as the transition has the one that moves. What stands still says only what it would move with.
    const m = new DOMMatrix(), w = e.offsetWidth || 0, t = e.offsetHeight || 0, long = (x, of) => !x ? 0 : x.endsWith('%') ? parseFloat(x) / 100 * of : parseFloat(x), used = [];
    const step = (n, make) => { if (none(n)) return; const x = make(new DOMMatrix()); if (!x.isIdentity) used.push(n); m.multiplySelf(x); };
    step('translate', (x) => { const [l, d, z] = c.translate.split(' '); return x.translateSelf(long(l, w), long(d, t), long(z, 0)); });
    step('rotate', (x) => x.rotateSelf(parseFloat(c.rotate))); step('scale', (x) => { const [l, d = l] = c.scale.split(' '); return x.scaleSelf(+l, +d); });
    step('transform', () => new DOMMatrix(c.transform));
    o.moved = m.isIdentity ? 'none' : m.toString(); if (m.isIdentity) delete o['transform-origin'];
    const there = pace(timing(c), used.length ? used : MOVERS).filter((x) => used.length || x !== 'at once').join(', ') || 'none', back = used.length ? pace(start(e, k, c), used).join(', ') : there;
    o['moves in'] = there === back ? there : `${there}, and back ${back}`;
    return o;
  }
  /** Every element that shows, in order: its name, the one around it, and a short sum of all its styles. */
  function read() {
    names ||= [...getComputedStyle(document.body)].filter((n) => !n.startsWith('--')); seen = []; const list = [];
    const sum = (c, e, k) => { let s = ''; for (const n of names) s += c.getPropertyValue(n) + ';'; const t = start(e, k, c); return MOVERS.some((n) => c[n] !== 'none') ? s + t : s; };
    (function walk(e, up) {
      if (/^(SCRIPT|STYLE|TEMPLATE)$/.test(e.tagName)) return;
      const c = getComputedStyle(e), at = seen.length; if (c.display === 'none') return;
      seen.push(e); if (c.display !== 'contents' && !e.checkVisibility()) { list.push([e.tagName, up, 'closed']); return; }
      list.push([e.tagName, up, hash(sum(c, e, '') + JSON.stringify(box(e)) + words(e) + kin(e, c).map((k) => k + sum(getComputedStyle(e, k), e, k)).join())]);
      for (const x of e.children) walk(x, at);
    })(document.body, -1);
    return list;
  }
  function where(e) { const way = []; for (let x = e; x && x !== document.body; x = x.parentElement) way.unshift(`${x.tagName.toLowerCase()}:${[...x.parentElement.children].indexOf(x) + 1}`); const t = e.textContent.trim().replace(/\s+/g, ' ').slice(0, 24), cl = e.getAttribute('class'); return `${way.join('>') || 'body'}${cl ? ` .${cl.trim().replace(/\s+/g, '.').slice(0, 60)}` : ''}${t ? ` "${t}"` : ''}`; }
  window.LOOK = {
    read: () => asIs(read), detail: (l) => asIs(() => l.map((i) => { const e = seen[i], c = getComputedStyle(e); return { where: where(e), looks: Object.fromEntries(['', ...kin(e, c)].map((k) => [k, look(e, k)])) }; })),
    /** Until everything is there and nothing moves: a change is at its end, and what goes on for ever is at one moment. */
    async still() {
      await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
      for (let n = 0; n < 9; n++) {
        await new Promise((r) => frame(() => frame(r))); let moved = document.fonts.status !== 'loaded';
        for (const a of document.getAnimations()) { if (a.effect.getComputedTiming().endTime === Infinity) { if (a.pending || a.playState !== 'paused' || a.currentTime !== 600) { a.pause(); a.currentTime = 600; moved = true; } } else if (a.playState !== 'finished') { a.finish(); moved = true; } }
        if (!moved && n) return;
      }
      throw new Error('it does not come to rest');
    },
    draw(code, parts) { document.body.innerHTML = '<div id="root"></div>'; for (const n of parts) window[n] = window.Intent[n] || (() => null); (0, eval)(code); ReactDOM.flushSync(() => ReactDOM.createRoot(document.getElementById('root')).render(window.DRAWN)); },
    /** The window from here on down, once the page has heard of it: an open menu then finds its place again. A page in a page is painted only once it is in sight. */
    async show(top) { scrollTo({ top, behavior: 'instant' }); const inside = [...document.querySelectorAll('iframe')].some((e) => { const b = e.getBoundingClientRect(); return b.bottom > 0 && b.top < innerHeight; }); for (let n = inside ? 8 : 2; n; n--) await new Promise((r) => frame(r)); },
    disable(on) { if (on) window.OFF = [...document.querySelectorAll('button, input, select, textarea')].filter((e) => !e.disabled); for (const e of window.OFF) e.disabled = on; },
    /** What can open does: details, menus, popovers, and what is in them. */
    async open() { let n = 0; for (const e of document.querySelectorAll('details:not([open]) > summary, [aria-expanded=false]')) if (!e.closest('[inert]') && !pressed.has(e)) { pressed.add(e); e.click(); n++; await new Promise((r) => frame(r)); } return n; }
  };
}

/* ---- Two versions of a page, side by side */
const TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css', woff2: 'font/woff2', svg: 'image/svg+xml' }, SITE = 'http://guide.test/', TIME = new Date('2026-06-17T10:20:30Z');
// Nothing goes to the network and nothing listens. React comes from node_modules, in the version that the page asks for.
function answer(dir) {
  return (route) => {
    const url = new URL(route.request().url()), cdn = /\/npm\/(react(?:-dom)?)@([\d.]+)\/(umd\/[\w.-]+)$/.exec(url.pathname);
    if (cdn) { const at = path.join(root, 'node_modules', cdn[1]), has = JSON.parse(fs.readFileSync(path.join(at, 'package.json'), 'utf8')).version; if (has !== cdn[2]) throw new Error(`the guide asks for ${cdn[1]} ${cdn[2]}, and node_modules has ${has}`); return route.fulfill({ contentType: TYPES.js, body: fs.readFileSync(path.join(at, cdn[3])) }); }
    const file = path.join(dir, path.normalize(url.pathname === '/' ? '/index.html' : decodeURIComponent(url.pathname)));
    return url.origin + '/' === SITE && fs.existsSync(file) ? route.fulfill({ contentType: TYPES[path.extname(file).slice(1)] || 'application/octet-stream', body: fs.readFileSync(file) }) : route.abort();
  };
}
async function open(browser, dir, on, page) {
  const cx = await browser.newContext({ colorScheme: 'light', reducedMotion: 'no-preference', forcedColors: 'none', locale: 'en-GB', timezoneId: 'UTC', deviceScaleFactor: 1, ...on.set }), errors = [];
  await cx.addInitScript(inPage); await cx.addInitScript((own) => { let n = 1; Math.random = () => (n = n * 16807 % 2147483647) / 2147483647; try { if (own) localStorage.setItem('intent-theme', JSON.stringify(own)); } catch { /* a frame that is shut in has none */ } }, on.own ? OWN : null);
  await cx.clock.install({ time: TIME }); await cx.clock.pauseAt(+TIME + 1000); await cx.route('**/*', answer(dir));
  const p = await cx.newPage(); p.on('pageerror', (e) => errors.push(e.message));
  // Another page first, until every face is there: some parts measure their words only once.
  await p.goto(`${SITE}${page === '#goals' ? '#themes' : '#goals'}`); await p.waitForFunction(() => window.PAGES); await p.evaluate(() => Promise.all([...document.fonts].map((f) => f.load().catch(() => {}))));
  if (page[0] === '#') await p.evaluate((h) => { location.hash = h; }, page);
  if (SCENES[page]) await p.evaluate(([c, n]) => LOOK.draw(c, n), [SCENES[page], NAMES]);
  const cdp = await cx.newCDPSession(p); await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
  let held = [], doc;
  async function force(classes, which) {
    const say = (ids, l) => Promise.all(ids.map((nodeId) => cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: l }).catch((e) => { if (l.length) throw e; /* it is gone, and its state with it */ })));
    await say(held, []); held = []; if (!classes) return;
    doc ||= (await cdp.send('DOM.getDocument', { depth: 0 })).root.nodeId; held = (await cdp.send('DOM.querySelectorAll', { nodeId: doc, selector: which })).nodeIds; await say(held, classes);
  }
  const rest = async () => { await cx.clock.runFor(2000); await Promise.all(p.frames().map((f) => f.waitForLoadState())); await p.evaluate(() => LOOK.still()); };
  await rest(); if (/^open-(menu|popover)$/.test(page)) { await p.evaluate(() => document.querySelector('#root button').click()); await rest(); }
  return { p, errors, close: () => cx.close(), async put(state) {
    await force(null); await p.evaluate((d) => { if (d || window.OFF) LOOK.disable(d); if (!d) window.OFF = null; }, state === 'disabled');
    if (state === 'opened') { await rest(); for (let n = 0; n < 3 && await p.evaluate(() => LOOK.open()); n++) await rest(); }
    if (FORCED[state]) await force(FORCED[state], state === 'hover around' ? AROUND : 'body *'); await rest();
  }, tall: () => p.evaluate(async () => { await LOOK.show(0); return document.documentElement.scrollHeight; }),
  // One window after another: a picture of the whole page at once makes the window larger for a moment, and the page answers to that.
  async shoot(top) { await p.evaluate((y) => LOOK.show(y), top); return p.screenshot({ animations: 'allow' }); } };
}

const found = [], shots = [], bad = []; let looked = 0, taken = 0, elements = 0;
/** The elements that differ, matched by where they stand. */
function pairs(a, b, say) {
  const l = [], under = (t) => { const k = t.map(() => []); t.forEach((x, i) => x[1] >= 0 && k[x[1]].push(i)); return k; }, A = under(a), B = under(b);
  (function go(i, j) {
    if (a[i][0] !== b[j][0]) return say(i, j, a[i][0].toLowerCase(), b[j][0].toLowerCase());
    if (a[i][2] !== b[j][2]) l.push([i, j]);
    const x = A[i], y = B[j], tags = (t, k) => k.map((n) => t[n][0].toLowerCase()).join(' ') || 'nothing';
    if (x.length === y.length) return x.forEach((n, m) => go(n, y[m]));
    say(i, j, tags(a, x), tags(b, y)); let m = 0, z = 0; const least = Math.min(x.length, y.length);
    while (m < least && a[x[m]][0] === b[y[m]][0]) { go(x[m], y[m]); m++; }
    while (z < least - m && a[x.at(-1 - z)][0] === b[y.at(-1 - z)][0]) { go(x.at(-1 - z), y.at(-1 - z)); z++; }
  })(0, 0); return l;
}
async function styles(was, is, at) {
  const [a, b] = await Promise.all([was, is].map((v) => v.p.evaluate(() => LOOK.read()))), other = [], l = pairs(a, b, (i, j, before, after) => other.push([i, j, before, after])); elements += a.length;
  if (!l.length && !other.length) return;
  const ask = (v, k) => v.p.evaluate((n) => LOOK.detail(n), [...l, ...other].map((x) => x[k])), [x, y] = await Promise.all([ask(was, 0), ask(is, 1)]), of = new Map();
  other.forEach(([, , before, after], n) => found.push({ ...at, where: x[l.length + n].where, name: 'what is in it', before, after }));
  l.forEach(([i], n) => {
    const mine = new Set(); of.set(i, mine);
    for (const k of new Set([...Object.keys(x[n].looks), ...Object.keys(y[n].looks)])) {
      const p = x[n].looks[k], q = y[n].looks[k]; if (!p || !q) { found.push({ ...at, where: x[n].where + k, name: 'is there', before: p ? 'yes' : 'no', after: q ? 'yes' : 'no' }); continue; }
      for (const name of new Set([...Object.keys(p), ...Object.keys(q)])) if (p[name] !== q[name]) {
        const before = p[name] ?? 'not used', after = q[name] ?? 'not used', id = [name, before, after].join('|'); if (!k) mine.add(id);
        // What it has from the element around it is said there.
        if (!(k ? mine : of.get(a[i][1]))?.has(id)) found.push({ ...at, where: x[n].where + k, name, before, after });
      }
    }
  });
}
/** In the browser, so that no package is needed for it. Gives how many pixels differ, and them beside before and after. */
async function difference(tool, a, b) {
  return tool.evaluate(async (two) => {
    const [x, y] = await Promise.all(two.map(async (s) => s && createImageBitmap(await (await fetch(`data:image/png;base64,${s}`)).blob()))), w = Math.max(x?.width || 0, y?.width || 0), t = Math.max(x?.height || 0, y?.height || 0);
    const data = (i) => { const c = new OffscreenCanvas(w, t).getContext('2d'); if (i) c.drawImage(i, 0, 0); return c.getImageData(0, 0, w, t); }, p = data(x), q = data(y), d = new ImageData(w, t), P = new Uint32Array(p.data.buffer), Q = new Uint32Array(q.data.buffer), D = new Uint32Array(d.data.buffer);
    let n = 0, l = w, r = 0, top = t, end = 0;
    for (let i = 0; i < P.length; i++) if (P[i] !== Q[i]) { n++; const u = i % w, v = (i - u) / w; if (u < l) l = u; if (u > r) r = u; if (v < top) top = v; if (v > end) end = v; D[i] = 0xff0000ff; } else D[i] = 0xffeeeeee;
    if (!n) return { n };
    l = Math.max(0, l - 40); top = Math.max(0, top - 40); const wide = Math.min(w, r + 40) - l, tall = Math.min(t, end + 40, top + 3000) - top, c = new OffscreenCanvas(wide * 3 + 40, tall), g = c.getContext('2d'); g.fillStyle = '#888'; g.fillRect(0, 0, c.width, tall);
    [p, q, d].forEach((m, k) => g.putImageData(m, k * (wide + 20) - l, -top, l, top, wide, tall));
    return { n, png: await new Promise(async (done) => { const f = new FileReader(); f.onload = () => done(f.result.split(',')[1]); f.readAsDataURL(await c.convertToBlob()); }) };
  }, [a, b].map((s) => s?.toString('base64')));
}
async function pictures(tool, was, is, at) {
  const two = [was, is], tall = Math.max(...await Promise.all(two.map((v) => v.tall()))), step = was.p.viewportSize().height, files = []; let pixels = 0; taken += 2;
  for (let i = 0; i * step < tall; i++) {
    // The browser can be late to paint a piece of it, most of all a page in a page. So what differs is looked at again, and counts when it stays.
    let a, b, n = 0; do { if (n) await new Promise((r) => setTimeout(r, 60 * n)); [a, b] = await Promise.all(two.map((v) => v.shoot(i * step))); } while (!a.equals(b) && ++n < 5);
    if (n < 5) continue;
    const d = await difference(tool, a, b); if (!d.n) continue; pixels += d.n;
    // A change on every page needs no picture of each.
    if (shots.length < 150) { const f = path.join(out, `${[at.page, at.width, at.theme, at.state, i + 1].join('-').replace('#', '').replace(/[^\w-]+/g, '-')}.png`); fs.writeFileSync(f, Buffer.from(d.png, 'base64')); files.push(path.relative(root, f)); }
  }
  await Promise.all(two.map((v) => v.tall())); if (pixels) shots.push({ ...at, pixels, files });
}

// A picture waits until all of the page is painted, and each part is painted whole.
const browser = await chromium.launch({ args: ['--run-all-compositor-stages-before-draw', '--disable-partial-raster', '--disable-checker-imaging', '--disable-new-content-rendering-timeout', '--disable-threaded-animation', '--disable-threaded-scrolling', '--disable-skia-runtime-opts'] });
try {
  const dirs = [folder(base, 'base'), folder(now, 'now')]; fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
  const lists = await Promise.all(dirs.map(async (d) => { const v = await open(browser, d, LOOKS[0], '#start'), l = await v.p.evaluate(() => PAGES.map((p) => p.h)); await v.close(); return [...new Set([...l, ...TABS])]; }));
  for (const [i, word] of ['is gone', 'is new'].entries()) for (const h of lists[i]) if (!lists[1 - i].includes(h)) bad.push(`${h}: this page ${word}, so it is not compared`);
  const pages = [...lists[0].filter((h) => lists[1].includes(h)), ...Object.keys(SCENES)].filter((h) => !only || only.includes(h.replace('#', '')));
  if (!pages.length) throw new Error('there is no such page');
  const jobs = LOOKS.flatMap((on) => pages.map((page) => [on, page]));
  await Promise.all(Array.from({ length: Math.min(8, Math.max(2, os.availableParallelism() - 2)) }, async () => {
    const tool = await browser.newPage();
    for (let job; (job = jobs.shift());) {
      const [on, page] = job, at = { page, theme: on.theme, width: on.width }, two = [];
      try {
        two.push(...await Promise.all(dirs.map((d) => open(browser, d, on, page))));
        for (const state of on.states) {
          const all = async () => { await Promise.all(two.map((v) => v.put(state))); await styles(...two, { ...at, state }); if (!on.blind && !on.plain?.includes(state) && PICTURED.includes(state)) await pictures(tool, ...two, { ...at, state }); };
          let late; await Promise.race([all(), new Promise((_, no) => { late = setTimeout(() => no(new Error(`${state} takes more than two minutes`)), 120000); })]).finally(() => clearTimeout(late)); looked++;
        }
      } catch (e) { bad.push(`${page}, ${on.theme}, ${on.width}: ${e.message.split('\n')[0]}`); }
      two.forEach((v, i) => v.errors.forEach((e) => bad.push(`${page}, ${on.theme}, ${on.width}, ${i ? 'now' : 'before'}: ${e}`)));
      await Promise.all(two.map((v) => v.close()));
    }
  }));

  /* ---- What it says: the same change once, with the first place that has it */
  const line = (d) => `${d.page}, ${d.theme}, ${d.width}, ${d.state}`, order = (d) => LOOKS.findIndex((l) => l.theme === d.theme && l.width === d.width) * 1e6 + pages.indexOf(d.page) * 100 + ALL.indexOf(d.state);
  found.sort((a, b) => order(a) - order(b)); shots.sort((a, b) => order(a) - order(b));
  const same = Map.groupBy(found, (d) => [d.name, d.before, d.after].join('|')), result = /^box |^(width|height|left|right|top|bottom|grid-template-(rows|columns)|transform-origin)$/;
  const groups = [...same.values()].sort((a, b) => result.test(a[0].name) - result.test(b[0].name));
  fs.writeFileSync(path.join(out, 'styles.tsv'), [['page', 'theme', 'width', 'state', 'element', 'property', 'before', 'after'], ...found.map((d) => [d.page, d.theme, d.width, d.state, d.where, d.name, d.before, d.after].map((x) => String(x).replace(/\s+/g, ' ')))].map((r) => r.join('\t')).join('\n'));
  fs.writeFileSync(path.join(out, 'pictures.tsv'), ['page\ttheme\twidth\tstate\tpixels\tpicture', ...shots.map((d) => [d.page, d.theme, d.width, d.state, d.pixels, d.files.join(' ')].join('\t'))].join('\n'));
  for (const g of groups.slice(0, 40)) { const d = g[0], in_ = (k) => [...new Set(g.map((x) => x[k]))]; console.log(`${line(d)}\n  ${d.where}\n  ${d.name}: ${d.before} -> ${d.after}${g.length > 1 ? `\n  and ${g.length - 1} more, on ${in_('page').length} pages, in: ${in_('state').join('; ')}` : ''}`); }
  if (groups.length > 40) console.log(`and ${groups.length - 40} other changes`);
  for (const d of shots.slice(0, 20)) console.log(`${line(d)}: ${d.pixels} pixels differ ${d.files.join(' ')}`); if (shots.length > 20) console.log(`and ${shots.length - 20} other pictures`);
  bad.forEach((b) => console.log(b));
  console.log(`${pages.length} pages in ${LOOKS.length} looks, ${looked} states, ${elements} elements, ${taken} pictures: ${groups.length} changes of style in ${found.length} places, ${shots.length} pictures differ, ${bad.length} problems; ${Math.round((Date.now() - began) / 1000)} s`);
  if (found.length || shots.length) console.log('All of them: shots/differs/styles.tsv and shots/differs/pictures.tsv');
  process.exitCode = found.length || shots.length || bad.length ? 1 : 0;
} finally { await browser.close(); }
