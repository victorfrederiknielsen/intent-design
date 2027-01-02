// Measures what is drawn, and takes pictures.
// node inspect.cjs <url> [--out folder] [--themes zinc,butter] [--widths 1440,390]
// node inspect.cjs --guide [--out folder] [--only button,path]     every page of the guide
const path = require('node:path'), http = require('node:http'), fs = require('node:fs');
const ROOT = path.resolve(__dirname, '../../../..');
let chromium;
try { ({ chromium } = require(require.resolve('playwright', { paths: [ROOT, process.cwd()] }))); } catch { console.error(`Playwright is missing. In ${ROOT} run: npm install && npx playwright install chromium`); process.exit(2); }
const { Theme } = (0, eval)(`${fs.readFileSync(path.join(ROOT, 'theme.js'), 'utf8')};globalThis`);

const args = process.argv.slice(2);
const opt = (name, or) => { const i = args.indexOf(`--${name}`); return i < 0 ? or : args[i + 1]; };
const guide = args.includes('--guide'), out = opt('out'), only = opt('only')?.split(',');
const widths = opt('widths', '1440,1000,390').split(',').map(Number);
const themes = opt('themes', 'zinc,zinc-dark,butter,blueprint').split(',').map((id) => { const t = Theme.THEMES.find((x) => x.id === id); if (!t) { console.error(`No theme "${id}". Themes: ${Theme.THEMES.map((x) => x.id).join(' ')}`); process.exit(2); } return t; });
if (!guide && !/^(https?|file):/.test(args[0] ?? '')) { console.error('Give a URL, or --guide.'); process.exit(2); }

// Runs in the page.
function measure() {
  const out = [], canvas = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  canvas.canvas.width = canvas.canvas.height = 1;
  const cache = {};
  const rgba = (c) => cache[c] ??= (() => { canvas.clearRect(0, 0, 1, 1); canvas.fillStyle = c; canvas.fillRect(0, 0, 1, 1); const d = canvas.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; })();
  const over = (a, b) => [0, 1, 2].map((i) => a[i] * a[3] + b[i] * (1 - a[3])).concat(1);
  const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
  const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const ground = (el) => { const layers = []; for (let e = el; e; e = e.parentElement) { const c = rgba(getComputedStyle(e).backgroundColor); if (c[3]) layers.push(c); if (c[3] === 1) break; } return layers.reverse().reduce((b, c) => over(c, b), [255, 255, 255, 1]); };
  const skip = (el) => el.closest('[inert],[aria-hidden="true"],.s-pair > div:nth-child(2) .s-pair-show') || !el.checkVisibility({ checkVisibilityCSS: true });
  // The name of a part is its data-slot, or a class that begins with in-. A class such as text-in-small only says how something looks.
  const part = (el) => el.getAttribute('data-slot')?.match(/^in-.+/)?.[0] ?? (el.getAttribute('class') ?? '').split(/\s+/).find((c) => /^in-/.test(c));
  const where = (el) => { let c = el; while (c && !part(c)) c = c.parentElement; return `${el.tagName.toLowerCase()}${c === el ? `.${part(el)}` : el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : ''}${c && c !== el ? ` in .${part(c)}` : ''} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 40)}"`; };
  const add = (kind, el, what) => out.push(`${kind}: ${what} - ${el ? where(el) : ''}`);

  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), seen = new Set(), lines = [];
  while (walk.nextNode()) {
    const el = walk.currentNode.parentElement;
    if (!walk.currentNode.textContent.trim() || skip(el) || el.closest('svg,script,style')) continue;
    const range = document.createRange(), node = walk.currentNode;
    range.selectNodeContents(node);
    const rects = [...range.getClientRects()].filter((q) => q.width > 1);
    // What is shortened with dots is not drawn past its own box.
    let box = el; while (box && !['hidden', 'clip'].includes(getComputedStyle(box).overflowX)) box = box.parentElement;
    const end = box ? box.getBoundingClientRect().right : Infinity;
    lines.push([el, rects.map((q) => ({ left: q.left, right: Math.min(q.right, end), top: q.top, bottom: q.bottom, height: q.height }))]);
    if (rects.length > 1 && !el.closest('code,pre')) for (const m of node.data.matchAll(/[\p{L}]{4,}/gu)) {
      range.setStart(node, m.index); range.setEnd(node, m.index + m[0].length);
      if (new Set([...range.getClientRects()].map((q) => Math.round(q.top))).size > 1) add('broken word', el, `"${m[0]}" is split over two lines`);
    }
    for (let e = el.parentElement; e; e = e.parentElement) {
      const ox = getComputedStyle(e).overflowX;
      if (['auto', 'scroll'].includes(ox)) break;
      if (['hidden', 'clip'].includes(ox)) { const edge = e.getBoundingClientRect().right, past = Math.max(...rects.map((q) => q.right - edge)); if (past > 2) add('cut off', el, `text runs ${Math.round(past)}px past the edge`); break; }
    }
    if (seen.has(el) || el.closest(':disabled')) continue;
    seen.add(el);
    const st = getComputedStyle(el), bg = ground(el); let fg = over(rgba(st.color), bg);
    let o = 1; for (let e = el; e; e = e.parentElement) o *= +getComputedStyle(e).opacity;
    if (o < 1) fg = over([...fg.slice(0, 3), o], bg);
    const px = parseFloat(st.fontSize), need = px >= 24 || (px >= 18.66 && +st.fontWeight >= 700) ? 3 : 4.5, is = contrast(fg, bg);
    if (is < need) add('contrast', el, `${is.toFixed(2)}, needs ${need}`);
    if (el.scrollWidth > el.clientWidth + 1 && ['hidden', 'clip'].includes(st.overflowX) && st.display !== 'inline') add('cut off', el, `${el.scrollWidth - el.clientWidth}px hidden`);
  }
  for (let i = 0; i < lines.length; i++) for (let j = i + 1; j < lines.length; j++) {
    const [a, ra] = lines[i], [b, rb] = lines[j];
    if (a === b || a.contains(b) || b.contains(a) || [a, b].some((x) => x.closest('.s-rail,.s-list'))) continue;
    if (ra.some((p) => rb.some((q) => Math.min(p.right, q.right) - Math.max(p.left, q.left) > 3 && Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top) > Math.min(p.height, q.height) * .4))) add('overlap', a, `drawn over ${where(b)}`);
  }
  for (const el of document.querySelectorAll('button,a[href],input,select,textarea,[role=button]')) {
    if (skip(el)) continue;
    const name = el.getAttribute('aria-label') || el.labels?.[0]?.innerText || el.innerText || el.title || [...el.querySelectorAll('[role=img][aria-label]')].map((x) => x.getAttribute('aria-label')).join(' ') || (el.getAttribute('aria-labelledby') && document.getElementById(el.getAttribute('aria-labelledby'))?.textContent);
    if (!name?.trim()) add('no name', el, 'a control without a name');
    if (el.parentElement.closest('a[href],button')) add('nested', el, 'a control inside a control');
    const r = (el.labels?.[0]?.contains(el) ? el.labels[0] : el).getBoundingClientRect(); // a label around a control can be pressed too
    if (r.width && (r.width < 24 || r.height < 24) && getComputedStyle(el).display !== 'inline') add('small', el, `${Math.round(r.width)}x${Math.round(r.height)}, under 24`);
  }
  // Rounded, raised and clear is for the hand; square and flat is for reading.
  const HAND = 'button,select,textarea,a.in-btn,input:not([type=range],[type=color])', GROUPS = '[role=dialog],[role=menu],.in-palette,.in-pick-menu,.in-composer,.in-seg,.in-select,.in-switch';
  for (const el of document.querySelectorAll('body *')) {
    if (skip(el) || el.closest('svg') || (document.querySelector('.s-app') && !/(^|\s)in-/.test(el.getAttribute('class') ?? '') && !el.matches(HAND)) || el.matches('.s-app [class^="s-"]')) continue;
    const st = getComputedStyle(el), round = parseFloat(st.borderTopLeftRadius) > 0, high = st.boxShadow !== 'none', r = el.getBoundingClientRect();
    if (el.closest('.in-menu-item,.in-palette-search,.in-pick-menu-item,.in-pick-menu-search,.in-day') || (el.closest('.s-app') && el.closest('.s-val,.s-rail,.s-list'))) continue;
    if (el.matches(HAND)) {
      if (el.disabled || st.textDecorationLine.includes('underline') || el.matches('.in-seg button:not([aria-pressed=true]), .in-composer textarea')) continue;
      const box = el.closest('.in-select') ?? el;
      if (!round) add('shape', el, 'for the hand, but square');
      if (getComputedStyle(box).boxShadow === 'none' && !el.matches('.in-iconbtn, .in-send')) add('shape', el, 'for the hand, but flat');
      const edge = parseFloat(st.borderTopWidth) ? contrast(over(rgba(st.borderTopColor), ground(el.parentElement)), ground(el.parentElement)) : 1, fill = contrast(ground(el), ground(el.parentElement));
      const dark = getComputedStyle(document.documentElement).colorScheme === 'dark'; // there a lighter ground shows a button
      if (Math.max(edge, fill) < 3 && !(dark && fill >= 1.15) && !el.matches('.in-btn-ghost, .in-iconbtn')) add('shape', el, `for the hand, but its edge is hard to see: ${Math.max(edge, fill).toFixed(1)}, needs 3`);
    } else if (!el.closest(HAND) && !el.closest(GROUPS) && Math.max(r.width, r.height) > 16) {
      if (round) add('shape', el, 'rounded, but there is nothing to press');
      if (high) add('shape', el, 'casts a shadow, but there is nothing to press');
    }
  }
  const heads = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter((x) => !skip(x));
  const ones = heads.filter((x) => x.tagName === 'H1');
  if (ones.length !== 1) out.push(`headings: ${ones.length} first-level headings${ones.length ? ` (${ones.map((x) => x.textContent.trim()).join(' | ')})` : ''}`);
  heads.forEach((x, i) => { if (i && +x.tagName[1] > +heads[i - 1].tagName[1] + 1) add('headings', x, `${heads[i - 1].tagName} is followed by ${x.tagName}`); });
  for (const el of document.querySelectorAll('.in-badge')) if (!skip(el) && el.closest('.in-row')) add('part', el, 'Badge in a Row: use Status');
  for (const el of document.querySelectorAll('.in-row, .in-board-card')) if (el.querySelectorAll('.in-badge').length > 2) add('part', el, 'more than two badges');
  if (document.documentElement.scrollWidth > document.documentElement.clientWidth) out.push(`overflow: the page scrolls sideways, ${document.documentElement.scrollWidth} in ${document.documentElement.clientWidth}`);
  const ids = [...document.querySelectorAll('[id]')].map((x) => x.id); const twice = ids.filter((x, i) => ids.indexOf(x) !== i);
  if (twice.length) out.push(`ids: used twice: ${[...new Set(twice)].join(' ')}`);
  return [...new Set(out)];
}

(async () => {
  let server, url = args[0];
  if (guide) {
    const TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css' };
    server = http.createServer((q, s) => { const f = path.join(ROOT, path.normalize(q.url.split('?')[0] === '/' ? '/index.html' : q.url.split('?')[0])); if (!f.startsWith(ROOT + path.sep) || !fs.existsSync(f)) { s.writeHead(404); return s.end(); } s.setHeader('content-type', TYPES[path.extname(f).slice(1)] || 'text/plain'); s.end(fs.readFileSync(f)); });
    await new Promise((r) => server.listen(0, '127.0.0.1', r));
    url = `http://127.0.0.1:${server.address().port}/`;
  }
  if (out) fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch(), found = new Map(); let count = 0;
  await Promise.all(widths.flatMap((w, i) => themes.filter((_, j) => i === 0 || j === 0).flatMap((t) => (guide ? [0, 1] : [0]).map(async (half) => { // two tabs share the guide
    const page = await (await browser.newContext({ viewport: { width: w, height: 900 }, colorScheme: t.dark ? 'dark' : 'light' })).newPage();
    let errors = [];
    page.on('pageerror', (e) => errors.push(`error: ${e.message}`));
    page.on('console', (m) => m.type() === 'error' && errors.push(`error: ${m.text()}`));
    await page.goto(url, { waitUntil: 'networkidle' });
    const pages = guide ? (await page.evaluate(() => PAGES.map((p) => p.h))).concat('#start', '#goals', '#foundations', '#components', '#screens', '#themes').filter((h) => !only || only.includes(h.slice(1))).filter((_, k) => k % 2 === half) : [''];
    for (const h of pages) {
      if (h) { await page.evaluate((h) => { location.hash = h; }, h); await page.waitForTimeout(120); }
      await page.evaluate(([v, dark]) => { const s = document.documentElement.style; for (const k in v) s.setProperty(`--${k}`, v[k]); s.colorScheme = dark ? 'dark' : 'light'; }, [t.values, t.dark]);
      await page.waitForTimeout(200); // the colours fade over 150ms
      for (const x of [...await page.evaluate(measure), ...errors.splice(0)]) { const key = `${h || 'page'}  ${x}`; found.set(key, [...(found.get(key) ?? []), `${w} ${t.id}`]); }
      if (out) await page.screenshot({ path: path.join(out, `${h.slice(1) || 'page'}-${w}-${t.id}.png`), fullPage: true });
      count++;
    }
  }))));
  for (const [k, v] of [...found].sort()) console.log(`${k}  (${v.join(', ')})`);
  console.log(`${count} views, ${found.size} things to look at.${out ? ` Pictures in ${path.resolve(out)}` : ''}`);
  await browser.close(); server?.close();
  process.exitCode = found.size ? 1 : 0;
})();
