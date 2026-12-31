// Tries what the parts promise on their pages, in a real browser.
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css' };
const server = http.createServer((q, s) => { const f = path.join(__dirname, path.normalize(q.url === '/' ? '/index.html' : q.url.split('?')[0])); if (!fs.existsSync(f)) { s.writeHead(404); return s.end(); } s.setHeader('content-type', TYPES[path.extname(f).slice(1)] || 'text/plain'); s.end(fs.readFileSync(f)); }).listen(0, async () => {
  const url = `http://localhost:${server.address().port}/`, browser = await chromium.launch(), bad = []; let n = 0;
  const is = (what, got, want) => { n++; if (JSON.stringify(got) !== JSON.stringify(want)) bad.push(`${what}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`); };
  // A page with only the part on it. draw is the source of a React element.
  const open = async (draw, width = 1200, init, more) => {
    const p = await (await browser.newContext({ viewport: { width, height: 800 }, ...more })).newPage();
    if (init) await p.addInitScript(init);
    p.on('pageerror', (e) => bad.push(`${draw.slice(0, 40)}: ${e.message}`));
    p.draw = async () => { await p.goto(url); await p.waitForFunction(() => window.PAGES); await p.evaluate((d) => { document.body.innerHTML = '<div id="t"></div>'; window.h = React.createElement; ReactDOM.createRoot(document.getElementById('t')).render(eval(d)); }, draw); await p.waitForSelector('#t > *', { state: 'attached' }); };
    // The colour that a name stands for here, how something looks, and the end of a change under the pointer.
    p.token = (v) => p.evaluate((x) => { const e = document.body.appendChild(document.createElement('i')); e.style.color = 'var(--' + x + ')'; const c = getComputedStyle(e).color; e.remove(); return c; }, v);
    p.look = (at, css = 'backgroundColor') => at.evaluate((e, k) => getComputedStyle(e)[k], css);
    p.still = () => p.waitForFunction(() => document.getAnimations().every((a) => !(a instanceof CSSTransition)));
    await p.draw(); return p;
  };
  const clipboard = (ok) => `Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => ${ok} ? Promise.resolve() : Promise.reject(new Error('refused')) } })`;
  const shell = `h(Intent.Shell, { brand: 'X', remember: 'test', groups: [{ label: 'Now', items: [{ label: 'Invite links', tone: 'you', count: 1 }, { label: 'Search', icon: 'search' }] }] }, 'page')`;
  const go = (id) => `href: '#${id}', onClick: (e) => { e.preventDefault(); window.OPENED = '${id}'; }`;
  const board = (more = '') => `h(Intent.Board, { pick: 'Project', ${more} lanes: [
    { id: 'one', title: 'First', asks: true, right: h(Intent.Status, null, 'Paused'), items: [{ id: 'b', state: 'blocked', ${go('b')}, title: 'B', waits: 'A' }, { id: 'a', card: true, ${go('a')}, title: 'A', text: 'now', blocks: [{ id: 1, title: 'one', state: 'done', end: 'web#1' }, { id: 2, title: 'two', state: 'open' }, { id: 3, title: 'three', state: 'doing' }, { id: 4, title: 'four', state: 'todo' }], ask: { label: 'Decide', ${go('ask')} } }], done: [{ id: 'd', state: 'done', ${go('d')}, title: 'D' }] },
    { id: 'none', title: 'Second', items: [] }, { id: 'two', title: 'Third', items: [{ id: 'c', card: true, ${go('c')}, title: 'C' }] }] })`;
  const tests = [
    async () => {
      // What cannot be used fades once, also when a fieldset around it says so, whatever the page says of every select. And it does not answer to the pointer.
      const [postcss, tailwind] = (await Promise.all([import('postcss'), import('@tailwindcss/postcss')])).map((m) => m.default), src = path.join(__dirname, 'src');
      const S = `Intent.Select, { label: 'a', options: ['a'],`, off = [`${S} disabled: true }`, `${S} quiet: true, disabled: true }`, `${S} size: 'sm', disabled: true }`, `Intent.Input, { 'aria-label': 'a', disabled: true }`, `Intent.Button, { disabled: true }, 'a'`, `Intent.IconButton, { icon: 'copy', label: 'a', disabled: true }`, `Intent.TextButton, { disabled: true }, 'a'`].map((x) => `h(${x})`);
      const within = [`${S} }`, `Intent.Segmented, { label: 'a', options: ['a', 'b'] }`].map((x) => `h('fieldset', { disabled: true, style: { border: 0, padding: 0, margin: 0 } }, h(${x}))`), draw = `h('div', { style: { padding: 40, display: 'grid', gap: 20, justifyItems: 'start' } }, ${[...off, ...within, `h(${S} className: 'mine' })`, `h(${S} disabled: true, className: 'has-disabled:opacity-90' })`].join()})`;
      for (const [way, head] of [['system.css', ''], ['with preflight', `@import 'tailwindcss' source(none);`], ['without preflight', `@layer theme, base, components, utilities;\n@import 'tailwindcss/theme.css' layer(theme);\n@import 'tailwindcss/utilities.css' layer(utilities) source(none);`]]) {
        const p = await open(draw), css = head && (await postcss([tailwind({ base: src, optimize: false })]).process(`${head}\n@import './app.css';\n@source inline("has-disabled:opacity-90");`, { from: path.join(src, 'css/of-an-app.css') })).css;
        if (css) await p.evaluate((css) => { for (const e of document.querySelectorAll('link[rel=stylesheet][href*="system.css"]')) e.disabled = true; document.head.appendChild(document.createElement('style')).textContent = css; }, css);
        // How much is left of its words, with all that is around them. The class of the app takes the place of ours, and system.css has none of an app.
        const seen = await p.$$eval('#t > div > *', (l) => l.map((x) => { let o = 1; for (let e = x.querySelector('select, button') || x; e; e = e.parentElement) o *= +getComputedStyle(e).opacity; return o; }));
        is(`${way}: what is disabled fades once, and only that`, seen, [...[...off, ...within].map(() => .5), 1, way === 'system.css' ? 1 : .9]);
        const look = (e) => e.evaluate((x) => { const c = getComputedStyle(x); return [c.backgroundColor, c.borderTopColor, c.boxShadow, c.transform].join(); });
        for (const s of ['.in-select >> nth=0', '.in-select >> nth=1', '.in-iconbtn', '.in-seg [aria-pressed=false]']) { const e = p.locator(s), before = await look(e); await e.hover({ force: true }); await p.still(); is(`${way}: ${s}, disabled, looks the same under the pointer`, await look(e), before); await p.mouse.move(0, 0); }
        await p.context().close();
      }
    },
    async () => {
      // A box that scrolls or hides what is outside it cuts off a ring that is drawn around what stands at its edge.
      const p = await open(`h('div', { style: { height: 300, display: 'flex' } }, h(Intent.Segmented, { label: 'a', options: ['a', 'b', 'c'] }), h(Intent.Shell, { brand: 'X', groups: [{ label: 'Now', items: [{ label: 'a', href: '#a' }, { label: 'b', href: '#b', tone: 'you' }] }] }, 'page'))`);
      for (const [s, box] of [['.in-seg button', '.in-seg'], ['.in-nav-item', '.in-sidebar']]) {
        const cut = []; for (const e of await p.locator(s).all()) { await e.focus(); await p.keyboard.press('Shift'); cut.push(await e.evaluate((x, box) => { const c = getComputedStyle(x), out = parseFloat(c.outlineWidth) + parseFloat(c.outlineOffset), r = x.getBoundingClientRect(), b = x.closest(box).getBoundingClientRect(); return [c.outlineStyle, r.left - out >= b.left - .1 && r.right + out <= b.right + .1 && r.top - out >= b.top - .1 && r.bottom + out <= b.bottom + .1].join(); }, box)); }
        is(`The whole ring of ${s} is there`, [...new Set(cut)], ['solid,true']);
      }
    },
    async () => {
      // The look of a part on an element of an app is what the part has itself.
      const p = await open(`h('div', null, h(Intent.TextButton, null, 'a'), h('a', { className: Intent.TEXT_BUTTON }, 'a'), h(Intent.Row, { title: 'a' }), h(Intent.Row, { title: 'a', current: true }), h(Intent.Segmented, { label: 'a', options: ['a', 'b'] }), h(Intent.Segmented, { label: 'thin', size: 'xs', options: [{ value: 'a', label: 'a', count: { value: 1, label: '1 b' } }, 'b'] }), h(Intent.Tabs, { label: 'a', tabs: [{ value: 'a', label: 'a' }, { value: 'b', label: 'b' }] }), h('p', null, h(Intent.Hint, { inline: true }, 'a')), h(Intent.Hint, null, 'a'), h(Intent.Source, { url: 'https://github.com/a' }, 'a'), h(Intent.AgentLink, { maker: 'claude' }, 'a'))`);
      is('The classes that a part hands out are its own', await p.evaluate(() => {
        const has = (s, look) => { const c = document.querySelector(s).classList; return look.split(' ').filter((x) => !c.contains(x)); }, { rowLook, SEGMENTED: S, TABS: T, SOURCE: O, TEXT_BUTTON } = Intent;
        return [has('.in-textbtn', TEXT_BUTTON), has('.in-row', rowLook()), has('.in-row[aria-current]', rowLook({ current: true })), has('.in-seg', S.box), has('.in-seg [aria-pressed=true]', `${S.item} ${S.on}`), has('.in-seg [aria-pressed=false]', `${S.item} ${S.off}`), has('[aria-label=thin]', S.xs.box), has('[aria-label=thin] [aria-pressed=true]', `${S.xs.item} ${S.on}`), has('[aria-label=thin] [aria-pressed=false]', `${S.xs.item} ${S.off}`), has('[aria-label=thin] [aria-hidden]', S.count), has('[role=tablist]', T.box), has('[role=tab][aria-selected=true]', `${T.item} ${T.on}`), has('[role=tab][aria-selected=false]', `${T.item} ${T.off}`), ...['.in-source:not(.in-agent)', '.in-agent'].flatMap((s) => [has(s, O.small), has(`${s} svg`, O.mark), has(`${s} > span`, O.word)])].flat();
      }), []);
      is('A hint is a paragraph, or stands within one', await p.$$eval('.in-hint', (l) => l.map((e) => `${e.parentElement.tagName} ${e.tagName}`)), ['P SPAN', 'DIV P']);
    },
    async () => {
      const p = await open(board()), at = () => p.evaluate(() => document.activeElement.dataset.card ?? null), after = async (k) => { await p.keyboard.press(k); return at(); }, opened = () => p.evaluate(() => window.OPENED ?? null);
      is('Work in progress comes first', await p.$$eval('[data-card]', (l) => l.filter((e) => e.checkVisibility()).map((e) => e.textContent)), ['A', 'B', 'C']);
      await p.focus('[data-card]'); is('Arrows go through a lane, past an empty one, and stop at the ends', [await after('ArrowUp'), await after('ArrowDown'), await after('ArrowDown'), await after('ArrowRight'), await after('ArrowRight'), await after('ArrowLeft')], ['a', 'b', 'b', 'c', 'c', 'a']);
      is('Blocks say their states in words', await p.getAttribute('.in-blocks', 'aria-label'), '4 PRs: 1 merged, 1 open, 1 in progress, 1 planned');
      is('Blocks differ in fill and edge', await p.$$eval('.in-blocks i', (l) => new Set(l.map((e) => { const s = getComputedStyle(e); return s.backgroundColor + s.backgroundImage + s.borderColor; })).size), 4);
      is('The titles of pull requests are closed at first', await p.$$eval('.in-plan', (l) => l.length), 0);
      await p.click('text=Decide'); is('What a card asks opens the answer, not the card', await opened(), 'ask');
      const box = await p.locator('.in-board-card').first().boundingBox(); await p.mouse.click(box.x + box.width - 5, box.y + box.height - 5); is('The whole card opens it', await opened(), 'a');
      is('A step that waits says for what', await p.innerText('.in-path-step[data-state=blocked]').then((t) => t.replace(/\s+/g, ' ')), 'B Waits for A');
      is('What is done is closed and says how much', [await p.innerText('.in-bar').then((t) => t.replace(/\s+/g, ' ')), await p.isVisible('[data-card=d]')], ["Done1", false]);
      await p.click('.in-bar'); is('It opens', await p.isVisible('[data-card=d]'), true);
    },
    async () => { const p = await open(board('prs: true,')); is('The titles of the pull requests', await p.$$eval('.in-plan-title', (l) => l.length), 4); },
    async () => {
      const p = await open(board(), 390), shown = () => p.$$eval('[data-card]', (l) => l.filter((e) => e.checkVisibility()).map((e) => e.textContent)); is('One lane at a time on a phone', await shown(), ['A', 'B']);
      is('The choice says which lanes need you', await p.$$eval('.in-board-pick option', (l) => l.map((e) => e.textContent)), ['First, needs you', 'Second', 'Third']);
      await p.selectOption('.in-board-pick select', 'two'); is('Another one', await shown(), ['C']); is('No sideways scroll', await p.evaluate(() => document.documentElement.scrollWidth), 390);
    },
    async () => {
      const long = 'Agents build one pull request on the last, and GitHub shows them together', S = (t) => `h(Intent.Status, null, '${t}')`, asks = (t) => `ask: { label: 'Check it', href: '#ask', waited: ${t} }`;
      const draw = `h(() => { const [t, set] = React.useState('0s'); window.time = (x) => ReactDOM.flushSync(() => set(x)); return h(Intent.Board, { pick: 'Project', lanes: [
        { id: 'a', title: '${long}', href: '#a', right: ${S('Quiet for 23h 59m')}, took: t, items: [{ id: 'l', state: 'confirm', title: 'Line', href: '#l', ${asks('t')} }, { id: 'c', card: true, title: 'Card', href: '#c', ${asks('t')} }, { id: 'n', card: true, text: 'A plan', ask: { label: 'A question with a long name', href: '#n', waited: t } }] },
        { id: 'b', title: 'Short', href: '#b', right: ${S('Paused')}, took: '6h 24m', items: [{ id: 'u', card: true, title: 'Unknown', href: '#u', ${asks('undefined')} }, { id: 'e', state: 'confirm', title: 'Empty', href: '#e', ${asks("''")} }] }, { id: 'd', title: 'None', items: [] }] }); })`;
      const p = await open(draw), ask = (t) => p.locator('.in-board li', { hasText: t }).first().locator('.in-status');
      is('How long it waits is outside the link and its name, on a card and on a line', await Promise.all(['Line', 'Card'].map((t) => ask(t).evaluate((e) => { const t = e.nextElementSibling, mid = (x) => { const r = x.getBoundingClientRect(); return (r.top + r.bottom) / 2; }; return [e.textContent, e.getAttribute('aria-label'), t?.textContent, !!t && Math.abs(mid(e) - mid(t)) < 1]; }))), ['Line', 'Card'].map((t) => ['Check it', 'Check it: ' + t, 'waits 0s', true]));
      is('It has the ink of second rank, on the ground of asks', await ask('Line').evaluate((e) => [e.nextElementSibling && getComputedStyle(e.nextElementSibling).color, getComputedStyle(e.closest('li')).backgroundColor]), [await p.token('ink-soft'), await p.token('asks-ground')]);
      is('Nothing is there when it is not known', await Promise.all(['Unknown', 'Empty'].map((t) => ask(t).evaluate((e) => e.parentElement.textContent))), ['Check it', 'Check it']);
      // Where everything is but the times themselves. Of those, only the side that does not grow.
      const places = () => p.$$eval('.in-board *', (l) => l.map((e) => { const r = e.getBoundingClientRect(); return e.closest('.in-heard') ? 0 : e.matches('.in-board-time') ? [e.closest('.in-board-under') ? r.right : r.left, r.top, r.height] : [r.left, r.top, r.width, r.height]; }).flat().map(Math.round).join()), grows = async () => { const was = await places(), all = []; for (const t of ['42s', '1m', '3h 12m', '2d 4h', '126h', '126h 24m']) { await p.evaluate((x) => window.time(x), t); all.push(await places() === was && await p.locator('.in-board-time', { hasText: t }).count() > 0); } return all; };
      is('Nothing moves while the times grow', await grows(), Array(6).fill(true));
      is('The longest time fits in the room it has', await p.$$eval('.in-board-time', (l) => l.length > 0 && l.every((e) => { const r = document.createRange(); r.selectNode(e.lastChild); return r.getBoundingClientRect().width <= parseFloat(getComputedStyle(e).minWidth); })), true);
      const heads = await p.$$eval('.in-board-head', (l) => l.map((e) => { const f = (s) => e.querySelector(s)?.getBoundingClientRect(), n = f('.in-board-name'), s = f('.in-status'), t = f('.in-board-time'); return { high: e.offsetHeight, lines: n && Math.round(n.height / parseFloat(getComputedStyle(e.querySelector('h2')).lineHeight)), wide: n && n.width, under: !!n && s && s.top >= n.bottom - 1, gap: s && t && t.left - s.right, at: s && s.top }; }));
      is('A long title takes two lines and has the width of the lane', [heads[0].lines, heads[0].wide > 220, await p.$$eval('.in-board-name', (l) => l[0]?.title)], [2, true, long]);
      is('The state and the time stand under it, with a gap', heads.slice(0, 2).map((x) => [x.under, x.gap >= 8]), Array(2).fill([true, true]));
      is('Every head has one height, and its second line too', [new Set(heads.map((x) => x.high)).size, heads[0].high < 90, heads[0].at === heads[1].at], [1, true, true]);
      is('The time in the head is read out with a word', await p.$$eval('.in-board-head .in-board-time', (l) => l.map((e) => e.textContent)), ['ran for 126h 24m', 'ran for 6h 24m']);
      const q = await open(draw, 390); await q.evaluate(() => window.time('126h 24m'));
      is('On a phone the title keeps its room, with the state and the time under it', await q.$eval('.in-board-pick', (e) => { const s = e.querySelector('.in-select').getBoundingClientRect(), a = e.querySelector('.in-iconbtn').getBoundingClientRect(), u = e.querySelector('.in-board-under'), r = u?.getBoundingClientRect(); return [s.width > 300, a.top < s.bottom, !!u && r.top >= s.bottom, !!u && r.right <= 390, u?.textContent]; }), [true, true, true, true, 'Quiet for 23h 59mran for 126h 24m']);
      is('The page stays as wide on a phone', await q.evaluate(() => document.documentElement.scrollWidth), 390);
    },
    async () => {
      const draw = `h(Intent.Board, { pick: 'Project', lanes: [{ id: 'a', title: 'Old', href: '#a', right: h(Intent.Status, null, 'Paused'), items: [{ id: 'l', state: 'confirm', title: 'Line', href: '#l', ask: { label: 'Check it', href: '#x' } }] }, { id: 'b', title: 'Other', items: [] }] })`, p = await open(draw), q = await open(draw, 390);
      is('Without a time a board looks as it did', await p.evaluate(() => { const r = (s) => document.querySelector(s).getBoundingClientRect(), mid = (x) => (x.top + x.bottom) / 2, head = r('.in-board-head'), title = r('.in-board-head h2'), state = r('.in-board-head .in-status'), ask = r('.in-path-step .in-status'), name = r('.in-path-title'); return [head.height, Math.abs(mid(title) - mid(state)) < 1, Math.round(state.right), Math.round(ask.left - name.left), ask.height, document.querySelectorAll('.in-board-time, .in-board-under, .in-board-name').length]; }), [40, true, 279, 0, 24, 0]);
      is('And so on a phone', await q.$eval('.in-board-pick', (e) => { const l = [...e.children].map((x) => x.getBoundingClientRect()); return [l.length, l.every((r, i) => !i || r.left >= l[i - 1].right && r.top < l[0].bottom)]; }), [3, true]);
    },
    async () => {
      const p = await open(`h(Intent.Board, { pick: 'State', tiles: { title: 'Running', items: [{ id: 't', card: true, title: 'T', href: '#t' }] }, lanes: [{ id: 'w', title: 'Waiting', items: [{ id: 'w1', state: 'blocked', title: 'W', href: '#w' }] }] })`);
      await p.focus('[data-card=t]'); await p.keyboard.press('ArrowRight'); is('Arrows go from the tiles to the lanes', await p.evaluate(() => document.activeElement.dataset.card), 'w1');
    },
    async () => {
      const p = await open(`h(() => { const [to, set] = React.useState('one'); window.move = () => set('two'); return h(Intent.Board, { lanes: ['one', 'two'].map((id) => ({ id, title: id, items: id === to ? [{ id: 'x', href: '#x', title: 'X' }] : [] })) }); })`);
      await p.focus('[data-card]'); await p.evaluate(() => move()); is('The focus goes with what moves', await p.evaluate(() => [document.activeElement.dataset.card, document.activeElement.closest('section').dataset.lane]), ['x', 'two']);
    },
    async () => {
      const p = await open(`h('div', { style: { padding: 40 } }, h('button', null, 'before'), h(Intent.Popover, { label: 'New project', trigger: h(Intent.Button, null, 'New') }, h(Intent.Command, null, '/intent:add')), h('button', null, 'after'))`), box = p.getByRole('dialog', { name: 'New project' }), on = () => p.evaluate(() => document.activeElement.textContent);
      await p.click('text=New'); is('A popover opens on its first thing to press', [await box.count(), await p.evaluate(() => !!document.activeElement.closest('[role=dialog]'))], [1, true]);
      await p.keyboard.press('Escape'); is('Escape closes it and gives the focus back', [await box.count(), await on()], [0, 'New']);
      await p.click('text=New'); await p.click('text=after'); is('A press beside it closes it', [await box.count(), await on()], [0, 'after']);
      await p.click('text=New'); await p.click('text=New'); is('Its button closes it too', await box.count(), 0);
    },
    async () => {
      const p = await open(`h('div', null, ['https://linear.app/a', 'https://github.com/a', 'https://docs.example.com/a', 'https://github.com.evil.test/a', 'https://notlinear.app/a', 'javascript:alert(1)', 'nothing'].map((url) => h('p', { key: url }, h(Intent.Source, { url }))))`), asked = [];
      p.on('request', (r) => asked.push(r.url())); await p.waitForTimeout(100);
      is('A source is known by its address only', await p.$$eval('p', (l) => l.map((e) => e.textContent)), ['Open in Linear', 'Open in GitHub', 'Open in docs.example.com', 'Open in github.com.evil.test', 'Open in notlinear.app', '', '']); is('And nothing is asked', asked, []);
    },
    async () => {
      const p = await open(`h(Intent.Plan, { wide: true, tickets: [{ id: 1, title: 'one', state: 'open' }, { id: 2, title: 'two', state: 'doing', on: true, end: 'web#2' }] })`);
      is('A stacked pull request says so in words', await p.innerText('.in-plan [data-on]').then((t) => t.replace(/\s+/g, ' ')).then((t) => t.includes('Builds on the one before it: two') && t.includes('web#2')), true);
    },
    async () => {
      const p = await open(`h(Intent.Markdown, { html: ${JSON.stringify('<h1>One</h1><p onclick="window.RAN=1">a <strong>b</strong> <a href="https://x.y/">ok</a> <a href="java&#10;script:alert(1)">bad</a> <a href="#d12">here</a></p><img src=x alt="a chart" onerror="window.RAN=1"><script>window.RAN=1</script><svg><a href="javascript:1">s</a></svg><iframe srcdoc="x"></iframe><form><p>kept</p></form><table><tr><th>K</th></tr><tr><td>V</td></tr></table><style>*{display:none}</style>')} })`);
      await p.waitForTimeout(150);
      is('Markdown runs nothing', await p.evaluate(() => window.RAN ?? null), null);
      is('Markdown keeps safe links only', await p.$$eval('.in-md a', (a) => a.map((x) => x.getAttribute('href'))), ['https://x.y/', '#d12']);
      is('Markdown drops the rest', await p.$$eval('.in-md :is(img,script,svg,iframe,form,style,[onclick])', (a) => a.length), 0);
      is('Markdown keeps the words', await p.innerText('.in-md').then((t) => ['One', 'bad', 'a chart', 'kept', 'V'].every((w) => t.includes(w))), true);
    },
    async () => {
      // The room counts and not the window, and a theme can have another unit.
      const p = await open(`h('div', { id: 'w', 'data-scope': '' }, h(Intent.WithAside, { aside: h(React.Fragment, null, h(Intent.AsideSection, null, 'a'), h(Intent.SectionBar, { title: 'b' })) }, 'c'))`, 1200);
      const at = (unit, units) => p.evaluate(([unit, units]) => { const w = document.querySelector('#w'); w.style.setProperty('--unit', unit + 'px'); w.style.width = units * unit + 'px'; const a = document.querySelector('.in-aside'), m = document.querySelector('.in-withaside-main'), c = getComputedStyle(a), q = a.getBoundingClientRect();
        return [q.top >= m.getBoundingClientRect().bottom ? 'below' : 'beside', Math.round(q.width / unit), c.paddingTop, c.paddingLeft, ...[...a.children].map((e) => parseFloat(getComputedStyle(e).paddingLeft) / unit)]; }, [unit, units]);
      for (const unit of [4, 5]) is(`An aside with no room beside the text is as wide as it, with a unit of ${unit}`, [await at(unit, 204), await at(unit, 140), await at(unit, 60), await at(unit, 206)], [['below', 204, '1px', '0px', 6, 6], ['below', 140, '1px', '0px', 6, 6], ['below', 60, '1px', '0px', 6, 6], ['beside', 75, '0px', '1px', 6, 6]]);
      await p.setViewportSize({ width: 390, height: 800 }); is('On a phone it has the sides of a phone', await at(4, 97.5), ['below', 98, '1px', '0px', 4, 4]);
    },
    async () => {
      // A parent that sizes itself to its content gets the width from it. 600 and 250 with the line between them fit beside each other, 400 and 250 do not.
      const div = (own, around = '{}') => (x) => `h('div', { style: ${around} }, h('div', { style: ${own} }, ${x}))`;
      const parents = { 'a centred column': div("{ maxWidth: 1000, margin: '0 auto' }", "{ display: 'flex', flexDirection: 'column' }"), 'a flex row': div('{}', "{ display: 'flex' }"), 'the start of a column': div('{}', "{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }"), 'the centre of a grid': div('{}', "{ display: 'grid', justifyItems: 'center' }"), 'fit-content': div("{ width: 'fit-content' }"), 'an inline block': div("{ display: 'inline-block' }"), 'a float': div("{ float: 'left' }"), 'an absolute place': div("{ position: 'absolute' }"),
        'a table': (x) => `h('table', { style: { borderCollapse: 'collapse' } }, h('tbody', null, h('tr', null, h('td', { style: { padding: 0 } }, ${x}))))`, 'a centred column of a Shell': (x) => `h(Intent.Shell, { brand: 'X', groups: [] }, h('div', { style: { maxWidth: 1000, margin: '0 auto' } }, ${x}))` };
      const box = (width) => `h('div', { style: { width: ${width}, height: 9 } })`;
      for (const [name, parent] of Object.entries(parents)) for (const [main, want] of [[600, [851, 551, 300]], [400, [651, 651, 651]]]) {
        const p = await open(parent(`h(Intent.WithAside, { aside: ${box(250)} }, ${box(main)})`), 1400);
        is(`${main} with an aside in ${name}`, await p.$$eval('.in-withaside, .in-withaside-main, .in-aside', (l) => l.map((e) => Math.round(e.getBoundingClientRect().width))), want); await p.close();
      }
    },
    async () => {
      const select = (more) => `h(Intent.Select, { label: 's', ${more} options: ['one', 'two'] })`, bar = (right) => `h(Intent.SectionBar, { title: 'a', right: ${right} })`;
      const p = await open(`h('div', null, h('p', null, ${select('')}, ${select("size: 'sm',")}, h(Intent.Command, null, 'x'), h(Intent.Command, { size: 'xs' }, 'x')), ${[select("size: 'sm',"), "h(Intent.Command, { size: 'xs' }, 'x')", "h(Intent.Button, { size: 'sm' }, 'x')", "h(Intent.Button, { size: 'xs' }, 'x')", "'x'"].map(bar)})`), high = (s) => p.$$eval(s, (l) => l.map((e) => e.getBoundingClientRect().height));
      is('Select and Command have two sizes', [await high('p .in-select'), await high('p .in-command')], [[36, 32], [36, 28]]);
      is('A bar keeps its height with a small control', await high('.in-bar'), [40, 40, 40, 40, 40]);
      await p.setViewportSize({ width: 390, height: 800 }); is('Also on a phone', await high('.in-bar'), [40, 40, 40, 40, 40]);
    },
    // Filters in a thin bar: as high as an xs Button, at the edge, with their numbers, their focus rings and their keys.
    async () => {
      const seg = (more) => `h(Intent.Segmented, { label: 'Show', ${more} options: [{ value: 'all', label: 'All', count: { value: 8, label: '8 pull requests' } }, { value: 'stuck', label: 'Stuck', count: { value: 0, label: 'no pull requests' } }, 'plain'], onChange: (v) => { window.GOT = v; } })`, sel = (l) => `h(Intent.Select, { label: '${l}', size: 'xs', options: ['All of them', 'one'] })`;
      const p = await open(`h('div', null, h('p', null, ${seg('')}, ${seg("size: 'xs',")}, ${sel('a')}, h(Intent.Select, { label: 'b', size: 'xs', quiet: true, options: ['one'] }), h(Intent.Button, { size: 'xs' }, 'x')), h('section', { style: { overflow: 'hidden' } }, h(Intent.SectionBar, { right: h(React.Fragment, null, ${sel('Repository')}, ${sel('Step')}) }, ${seg("size: 'xs',")})), h(Intent.SectionBar, { title: 'a', right: ${seg("size: 'xs',")} }))`);
      is('Filters: xs is as high as an xs Button, and the normal size stays', await p.$$eval('p > *', (l) => l.map((e) => e.getBoundingClientRect().height)), [34, 28, 28, 28, 28]);
      is('Filters: a number is read in words, and what has none is only its word', [await p.locator('section').getByRole('button', { name: 'All 8 pull requests', exact: true }).count(), await p.locator('section').getByRole('button', { name: 'Stuck no pull requests', exact: true }).count(), await p.locator('section').getByRole('button', { name: 'plain', exact: true }).count()], [1, 1, 1]);
      is('Filters: 0 is shown too', await p.$$eval('section [data-slot=in-seg-count]', (l) => l.map((e) => e.textContent)), ['8', '0']);
      const room = () => p.evaluate(() => { const r = (s) => document.querySelector(s).getBoundingClientRect(), b = r('section .in-bar'), s = r('section .in-seg'), l = [...document.querySelectorAll('section .in-select')].at(-1).getBoundingClientRect(); return [s.left - b.left, s.top - b.top, b.right - l.right, b.bottom - l.bottom - 1].map(Math.round); });
      is('Filters: a bar without a title has 4 around them', await room(), [4, 4, 4, 4]);
      is('Filters: only a bar with a title has a heading, and that one keeps its height', [await p.locator('h2').count(), await p.locator('.in-bar').last().evaluate((e) => e.getBoundingClientRect().height)], [1, 40]);
      const cut = []; for (const e of await p.locator('section :is(button, select)').all()) { await e.focus(); await p.keyboard.press('Shift'); cut.push(await e.evaluate((x) => { const c = getComputedStyle(x), out = parseFloat(c.outlineWidth) + parseFloat(c.outlineOffset), r = x.getBoundingClientRect(), b = x.closest('.in-seg, section').getBoundingClientRect(); return [c.outlineStyle, r.left - out >= b.left - .1 && r.right + out <= b.right + .1 && r.top - out >= b.top - .1 && r.bottom + out <= b.bottom + .1].join(); })); }
      is('Filters: the whole focus ring of each is there', cut, Array(5).fill('solid,true'));
      await p.locator('section button').nth(1).focus(); await p.keyboard.press('Enter'); is('Filters: a key chooses', [await p.evaluate(() => GOT), await p.locator('section [aria-pressed=true]').innerText()], ['stuck', await p.locator('section button').nth(1).innerText()]);
      for (const width of [390, 320]) { await p.setViewportSize({ width, height: 800 }); is(`Filters: ${width} wide they stand at the edge, and nothing is wider`, [(await room())[0], await p.evaluate(() => document.querySelector('section').scrollWidth - innerWidth)], [4, 0]); }
    },
    async () => { const p = await open(`h(Intent.Command, null, 'intent next')`, 1200, clipboard(true)); await p.click('.in-command code'); await p.waitForTimeout(80); is('Command says copied', [await p.getAttribute('.in-command', 'title'), await p.innerText('[role=status]')], ['Copied', 'Copied']); is('Command is one button, named by what it does', await p.$$eval('button', (b) => b.map((x) => x.getAttribute('aria-label'))), ['Copy intent next']); },
    async () => { const p = await open(`h(Intent.Command, null, 'intent next')`, 1200, clipboard(false)); await p.click('.in-command code'); await p.waitForTimeout(80); is('Command says when it was refused, and selects the text', [await p.innerText('.in-command-do'), await p.evaluate(() => String(getSelection()))], ['Not copied', 'intent next']); },
    async () => {
      const p = await open(`h(Intent.Composer, { onSend: (t) => { window.SENT = t; } })`); await p.fill('textarea', ' a thought '); await p.click('.in-send');
      is('Composer sends, empties and keeps the focus', await p.evaluate(() => [window.SENT, document.querySelector('textarea').value, document.activeElement.tagName]), ['a thought', '', 'TEXTAREA']);
    },
    async () => {
      const p = await open(`h(function () { const s = React.useState([]); window.SET = s[1]; window.LOG = window.LOG || []; window.HEARD = window.HEARD || [];
        return h('div', { style: { padding: 40 }, onDrop: (e) => { e.preventDefault(); HEARD.push([...e.dataTransfer.files].map((f) => f.name)); } }, h(Intent.Composer, { pictures: s[0], onOpenPicture: (id) => LOG.push('open ' + id), onDropPicture: (id) => { LOG.push('out ' + id); s[1]((o) => o.filter((x) => x.id !== id)); },
          onAddPictures: (l) => { LOG.push(l.map((f) => f.name)); s[1]((o) => o.concat(l.map((f) => ({ id: f.name, src: ${JSON.stringify('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="9" height="9"/>')} })))); }, onSend: (t) => { LOG.push('sent ' + t); return window.HOLD && new Promise((r) => { window.KEPT = r; }); } })); })`);
      // Gives files, each a name and a kind, to what is under the hand. Says whether it was taken.
      const give = (how, files, text, html) => p.evaluate(([how, files, text, html]) => { const d = new DataTransfer(); for (const [n, type] of files) d.items.add(new File(['x'], n, { type })); if (text) d.setData('text/plain', text); if (html) d.setData('text/html', html);
        const o = { bubbles: true, cancelable: true }, e = how === 'paste' ? new ClipboardEvent(how, { ...o, clipboardData: d }) : new DragEvent(how, { ...o, dataTransfer: d }); document.querySelector('textarea').dispatchEvent(e); return e.defaultPrevented; }, [how, files, text, html]);
      const log = () => p.evaluate(() => LOG.splice(0)), heard = () => p.evaluate(() => HEARD.splice(0)), count = () => p.locator('.in-picture').count(), at = () => p.evaluate(() => document.activeElement.getAttribute('aria-label')), png = (n) => [n, 'image/png'];
      const out = (n) => p.getByRole('button', { name: 'Take out screenshot ' + n }), send = p.getByRole('button', { name: 'Send' });
      is('A pasted picture is handed over', [await give('paste', [png('a')]), await log(), await count()], [true, [['a']], 1]);
      is('Several stay in order, also of a kind the app may refuse', [await give('paste', [png('b'), ['c', 'image/tiff'], png('d')]), await log()], [true, [['b', 'c', 'd']]]);
      is('How many there are is said', await p.innerText('[role=status]'), '4 screenshots');
      is('With words it is a paste of words', [await give('paste', [png('x')], 'one\ttwo'), await give('paste', [], 'one'), await log()], [false, false, []]);
      const pasted = async (files, text, html) => [await give('paste', files, text, html), (await log())[0] || null], pdf = ['x.pdf', 'application/pdf'], img = '<meta charset="utf-8"><style>a{}</style><img src="/never-asked" onerror="window.RAN = 1">', asked = []; p.on('request', (r) => asked.push(r.url()));
      is('Cells of a spreadsheet are words', await pasted([png('image.png')], '12\t30\n14\t28', '<table><tr><td>12</td><td>30</td></tr></table><img>'), [false, null]);
      const cells = (...l) => [l.join('\n'), '<style>td{}</style><table>' + l.map((t) => '<tr><td>' + t + '</td></tr>').join('') + '</table>'], bitmap = [png('image.png')];
      is('also when a cell holds a path or a word like the name of the picture', [await pasted(bitmap, ...cells('/static/image.png')), await pasted(bitmap, ...cells('/a/image.png', '/b/image.png')), await pasted(bitmap, ...cells('image'))], [[false, null], [false, null], [false, null]]);
      is('More lines than files are words', await pasted(bitmap, '/a/image.png\n/b/image.png'), [false, null]);
      is('Without words to paste, the picture is meant', await pasted(bitmap, '', '<p>Words</p>'), [true, ['image.png']]);
      is('The name of a copied file is no text', await pasted([png('Shot 1.png')], 'Shot 1.png'), [true, ['Shot 1.png']]);
      is('nor is it without its extension', await pasted([png('Shot 1.png')], 'Shot 1'), [true, ['Shot 1.png']]);
      is('nor are the names, paths and addresses of several', await pasted([png('a b.png'), png('é.png'), png('100%.png')], '/Users/me/a b.png\rfile:///Users/me/e%CC%81.png\r\nC:\\me\\100%.png\n'), [true, ['a b.png', 'é.png', '100%.png']]);
      is('A name with words beside it is text', await pasted([png('a.png')], 'a.png\nLook at this'), [false, null]);
      is('So is a sentence or a web address that ends in the name', [await pasted([png('image.png')], 'see docs/image.png'), await pasted([png('image.png')], 'https://x.test/image.png')], [[false, null], [false, null]]);
      is('The address of a copied picture is no text', await pasted([png('image.png')], 'https://x.test/a.png', img), [true, ['image.png']]);
      is('An address with words, or without a picture, is text', [await pasted([png('image.png')], 'https://x.test/a.png', img + '<p>Words</p>'), await pasted([png('image.png')], 'https://x.test/a.png', '<a href="https://x.test/a.png"></a>'), await pasted([png('image.png')], 'https://x.test/a.png')], [[false, null], [false, null], [false, null]]);
      is('Reading it loads nothing and runs nothing', [asked.filter((u) => /never-asked/.test(u)), await p.evaluate(() => window.RAN ?? null)], [[], null]);
      is('A pasted file that is no picture is handed over too, in its place', [await pasted([pdf], 'x.pdf'), await pasted([pdf]), await pasted([png('a.png'), pdf, png('b.png')], 'a.png\nx.pdf\nb.png')], [[true, ['x.pdf']], [true, ['x.pdf']], [true, ['a.png', 'x.pdf', 'b.png']]]);
      await p.evaluate(() => SET((o) => o.slice(0, 4))); await p.locator('.in-picture').nth(4).waitFor({ state: 'detached' });
      is('Dropped pictures are taken, and the page does not hear it', [await give('dragover', [png('e')]), await give('drop', [png('e'), png('f')]), await log(), await heard()], [true, true, [['e', 'f']], []]);
      await give('drop', [png('x'), ['x.pdf', 'application/pdf']]); await give('drop', [['x.pdf', 'application/pdf']]); await give('drop', [], 'one'); is('Any other drop is for the page', [await give('dragover', [['x.pdf', 'application/pdf']]), await log(), await heard()], [false, [], [['x', 'x.pdf'], ['x.pdf'], []]]);
      await out(2).click(); is('One is taken out, and the focus is in the text', [await log(), await count(), await at()], [['out b'], 5, 'Message']);
      await p.keyboard.press('Tab'); is('Tab goes to the first picture', await at(), 'Open screenshot 1 of 5'); await p.keyboard.press('Enter'); await p.keyboard.press('Tab'); is('then to what takes it out', await at(), 'Take out screenshot 1');
      await p.keyboard.press('Space'); is('and both work with the keyboard', [await log(), await count(), await at()], [['open a', 'out a'], 4, 'Message']);
      is('Pictures without words are not sent', await send.isDisabled(), true); await p.keyboard.type('words'); is('With words they are', await send.isDisabled(), false);
      await p.evaluate(() => SET((o) => [...o, { id: 'late', busy: true }])); await p.locator('.in-picture').nth(4).waitFor(); await p.keyboard.press('Enter'); is('Nothing goes while a picture is on its way', [await send.isDisabled(), await log(), await p.getByRole('img', { name: 'Screenshot 5 is on its way' }).count(), await p.innerText('[role=status]')], [true, [], 1, '5 screenshots, 1 on the way']);
      await p.evaluate(() => { SET((o) => o.slice(0, 2)); window.HOLD = true; }); await p.locator('.in-picture').nth(2).waitFor({ state: 'detached' }); await send.click(); is('While sending none is added or taken out', [await give('paste', [png('x')]), await give('drop', [png('x')]), await log(), await out(1).count(), await count(), await heard()], [true, true, ['sent words'], 0, 2, []]);
      await p.evaluate(() => KEPT()); await out(1).waitFor(); is('The app clears them, not the box', [await count(), await p.inputValue('textarea')], [2, '']);
    },
    async () => {
      const p = await open(`h(function () { const s = React.useState({ picturesAlone: true, onAddPictures: () => {}, pictures: [] }); window.SET = (o) => ReactDOM.flushSync(() => s[1]((x) => ({ ...x, ...o }))); window.SENT = window.SENT || [];
        return h(Intent.Composer, { ...s[0], onSend: (t) => { SENT.push(t); return window.HOLD && new Promise((_, no) => { window.FAIL = no; }); } }); })`);
      const send = p.locator('.in-send'), sent = () => p.evaluate(() => SENT.splice(0)), set = (o) => p.evaluate((o) => SET(o), o), one = { id: 1, src: 'data:,' };
      // Presses Enter. Says whether the button was off, and what was sent.
      const enter = async () => { const off = await send.isDisabled(); await p.focus('textarea'); await p.keyboard.press('Enter'); return [off, await sent()]; };
      is('Without pictures and words nothing goes', await enter(), [true, []]);
      await set({ pictures: [one, { id: 2, busy: true }] }); is('nor while one of the pictures is on its way', await enter(), [true, []]);
      await set({ pictures: [one] }); is('With picturesAlone, Enter sends pictures without words', await enter(), [false, ['']]);
      await send.click(); is('and so does the button, which gives the focus back', [await sent(), await p.evaluate(() => document.activeElement.tagName)], [[''], 'TEXTAREA']);
      await p.evaluate(() => { window.HOLD = true; }); await enter(); is('They go once while sending', await enter(), [true, []]);
      await p.evaluate(() => { window.HOLD = false; FAIL(new Error('no')); }); await p.waitForFunction(() => !document.querySelector('.in-send').disabled); is('When that fails they are still there, and can go again', [await p.locator('.in-picture').count(), await p.inputValue('textarea'), await enter()], [1, '', [false, ['']]]);
      await set({ picturesAlone: false }); is('Without picturesAlone they need words', await enter(), [true, []]);
      await set({ picturesAlone: true, onAddPictures: null }); is('Without onAddPictures too', await enter(), [true, []]);
    },
    async () => {
      const p = await open(`h(Intent.Composer, { pictures: [{ id: 1, busy: true }], onSend: () => {} })`); await p.fill('textarea', 'x');
      is('Without onAddPictures it is as it was', await p.evaluate(() => { const d = new DataTransfer(); d.items.add(new File(['x'], 'a', { type: 'image/png' })); const e = new ClipboardEvent('paste', { bubbles: true, cancelable: true, clipboardData: d }); document.querySelector('textarea').dispatchEvent(e); return [e.defaultPrevented, document.querySelectorAll('.in-picture, [role=status]').length, document.querySelector('.in-send').disabled]; }), [false, 0, false]);
    },
    async () => {
      const p = await open(`h('div', { style: { padding: 16 } }, h(Intent.Pictures, { large: true, label: 'Yours', items: [{ id: 1, src: 'data:,' }, { id: 2, src: 'data:,', label: 'The calendar' }] }), h(Intent.Composer, { onAddPictures: () => {}, onDropPicture: () => {}, onOpenPicture: () => {}, pictures: [1, 2, 3, 4, 5, 6].map((id) => ({ id, src: 'data:,', label: id === 2 ? 'The calendar' : undefined })) }))`, 390);
      is('Pictures you cannot open are no buttons, and have a name', [await p.locator('[data-large] button').count(), await p.$$eval('[data-large] img', (l) => l.map((e) => e.alt)), await p.$eval('.in-picture-face', (e) => [getComputedStyle(e).borderRadius, getComputedStyle(e).boxShadow])], [0, ['Screenshot 1', 'The calendar'], ['0px', 'none']]);
      is('They wrap on a phone', await p.evaluate(() => [document.documentElement.scrollWidth, new Set([...document.querySelectorAll('.in-composer .in-picture')].map((e) => e.offsetTop)).size]), [390, 2]);
      is('Both buttons say the label', await p.$$eval('.in-composer .in-picture:nth-child(2) button', (l) => l.map((e) => e.getAttribute('aria-label'))), ['Open screenshot 2 of 6: The calendar', 'Take out screenshot 2: The calendar']);
      is('What a finger can press beside a take-out button stays in the gap', await p.evaluate(() => { const all = [...document.querySelectorAll('.in-composer .in-picture')], box = (e) => e.getBoundingClientRect(), at = (x, y) => document.elementFromPoint(x, y), out = (i) => all[i].querySelector('.in-picture-out'), mid = (r) => [r.left + r.width / 2, r.top + r.height / 2];
        const [x, y] = mid(box(out(0))), [x4] = mid(box(out(3))), up = box(all[0]).bottom, words = document.querySelector('textarea'), right = box(all[1]).left;
        return [all[0].firstChild.contains(at(x4 - 8, up - 1)), at(x4 - 8, up + 1) === out(3), at(x, box(words).bottom - 1) === words, all[1].firstChild.contains(at(right + 1, y)), at(right - 1, y) === out(0)]; }), [true, true, true, true, true]);
    },
    async () => {
      const p = await open(`h('div', { style: { paddingTop: 300 } }, h(Intent.Composer, { choices: [{ name: '/dev:pr', says: 'a' }, { name: '/dev:review', says: 'b' }, { name: '/x:prune', says: 'c' }], onSend: (t) => { window.SENT = t; } }))`), box = p.locator('textarea'), list = p.locator('[role=option] code');
      await box.fill('/pr'); is('A slash shows what fits, the nearest first', await list.allInnerTexts(), ['/dev:pr', '/x:prune']);
      await box.press('ArrowDown'); is('the arrows choose', await p.$eval('textarea', (t) => document.getElementById(t.getAttribute('aria-activedescendant')).innerText.includes('/x:prune')), true);
      await box.press('Escape'); is('Escape puts it away and keeps the words', [await list.count(), await box.inputValue()], [0, '/pr']);
      await box.fill('/dev:rev'); await box.press('Enter'); is('Enter takes it, and does not send', [await box.inputValue(), await p.evaluate(() => window.SENT ?? null), await list.count()], ['/dev:review ', null, 0]);
      await box.press('Enter'); is('then it goes', await p.evaluate(() => window.SENT), '/dev:review');
      await box.fill('and /pr'); is('only at the beginning', await list.count(), 0);
    },
    async () => {
      // The page itself writes down when the part was drawn and when its word came: how fast it is read here does not count.
      const saw = `window.SAW = {}; new MutationObserver(() => { const e = document.querySelector('#t .in-loading'); if (!e) return; SAW.drawn ??= performance.now(); if (e.textContent) SAW.word ??= performance.now(); }).observe(document, { childList: true, subtree: true, characterData: true })`;
      const p = await open(`h('div', null, h(Intent.Loading), h(Intent.Working, { label: 'Works' }))`, 1200, saw), moves = () => p.$eval('.in-working', (i) => getComputedStyle(i).animationName);
      await p.waitForFunction(() => window.SAW.word); const { drawn, word } = await p.evaluate(() => window.SAW);
      is('Loading waits a second before it shows', word - drawn > 990 || `${Math.round(word - drawn)} ms`, true); is('and then says so', await p.locator('.in-loading').ariaSnapshot(), '- status: Loading');
      is('Working moves', await moves(), 'in-working'); await p.emulateMedia({ reducedMotion: 'reduce' }); is('and stands still for who wants that', await moves(), 'none');
    },
    async () => {
      const p = await open(`h(Intent.BarDetails, { title: 'Done', remember: 'test' }, 'x')`), is_open = () => p.$eval('details', (d) => d.open);
      await p.click('summary'); await p.waitForFunction(() => localStorage.getItem('intent:test') === 'yes'); await p.draw(); is('BarDetails stays open', await is_open(), true);
      await p.click('summary'); await p.waitForFunction(() => localStorage.getItem('intent:test') === 'no'); await p.draw(); is('BarDetails stays closed', await is_open(), false);
    },
    async () => {
      const p = await open(shell), folded = () => p.$eval('.in-shell', (s) => 'folded' in s.dataset);
      await p.click('.in-iconbtn'); await p.draw(); is('Shell stays folded', await folded(), true);
      is('Shell names its items when folded', await p.$$eval('.in-nav-item', (a) => a.map((x) => x.getAttribute('aria-label'))), ['Invite links, needs you, 1', 'Search']);
    },
    async () => {
      const p = await open(shell, 390), see = () => p.evaluate(() => [document.querySelector('.in-sidebar').offsetWidth, document.querySelector('.in-main').offsetWidth]);
      is('Shell is a rail on a phone', await see(), [56, 334]);
      await p.click('.in-iconbtn'); await p.waitForTimeout(300); is('Shell opens over the whole phone', await see(), [390, 0]);
      is('Shell shows names on a phone', await p.innerText('.in-nav-item'), 'Invite links\nNeeds you\n1');
      await p.click('.in-nav-item'); await p.waitForTimeout(300); is('Shell folds after choosing', await see(), [56, 334]);
      await p.setViewportSize({ width: 1200, height: 800 }); await p.waitForTimeout(300); is('Shell on a phone does not change the wide one', (await see())[0], 256);
    },
    async () => {
      const long = 'Do we store the names of everyone who used a link, or only a count, and who may see it?';
      const p = await open(`h(Intent.Row, { title: 'Invite links', meta: 'web, api', status: h(Intent.Status, { tone: 'you' }, '1 question'), reason: ${JSON.stringify(long)}, age: '4 min' })`, 700);
      for (const width of [1200, 800, 390]) { await p.setViewportSize({ width, height: 800 }); is(`Row shows the whole reason at ${width}`, await p.$eval('.in-row-reason', (e) => e.scrollWidth <= e.clientWidth && e.scrollHeight <= e.clientHeight), true); }
    },
    async () => {
      const p = await open(`h('div', { style: { padding: 40 } }, h(Intent.Button, null, 'Go'), h(Intent.Badge, null, 'fact'), h(Intent.Switch, null, 'Check'))`);
      const look = (s) => p.$eval(s, (e) => { const c = getComputedStyle(e); return [c.transform === 'none' ? 0 : new DOMMatrix(c.transform).f, c.boxShadow === 'none' ? 'flat' : 'raised']; });
      is('A button is raised', await look('.in-btn'), [0, 'raised']);
      await p.hover('.in-btn'); await p.waitForTimeout(250); is('It rises to the pointer', await look('.in-btn'), [-1, 'raised']);
      await p.mouse.down(); await p.waitForTimeout(250); is('It sinks when pressed', await look('.in-btn'), [1, 'flat']); await p.mouse.up();
      is('A fact is square and flat', await p.$eval('.in-badge', (e) => [getComputedStyle(e).borderRadius, getComputedStyle(e).boxShadow]), ['0px', 'none']);
      await p.click('text=Check'); await p.waitForTimeout(250); is('A switch slides', await p.$eval('.in-switch input', (e) => [e.checked, new DOMMatrix(getComputedStyle(e, '::before').transform).e]), [true, 16]);
      await p.emulateMedia({ reducedMotion: 'reduce' }); await p.hover('.in-btn'); await p.waitForTimeout(50); is('Nothing moves when less motion is asked for', (await look('.in-btn'))[0], 0);
    },
    async () => { const p = await open(`h(Intent.Markdown, null, 'words')`), out = []; p.on('request', (r) => { if (/fonts\.g/.test(r.url())) out.push(r.url()); }); await p.draw(); is('The faces come with the system', await p.evaluate(async () => { const f = await Promise.all(['Sans', 'Serif', 'Mono'].map((n) => document.fonts.load(`16px 'IBM Plex ${n}'`))); return f.map((x) => x.length > 0); }), [true, true, true]); is('Nothing is fetched from Google', out, []); is('Prose has the reading face', await p.$eval('.in-md', (e) => getComputedStyle(e).fontFamily.split(',')[0]), '"IBM Plex Serif"'); },
    async () => {
      const p = await open(`h('div', null, h(Intent.Button, { variant: 'outline' }, 'a'), h(Intent.IconButton, { icon: 'copy', label: 'b' }), h(Intent.Select, { label: 'c', options: ['c'] }), h(Intent.Command, null, 'd'))`);
      const against = (id) => p.evaluate((id) => { const t = Theme.THEMES.find((x) => x.id === id), e = document.documentElement; for (const k in t.values) e.style.setProperty('--' + k, t.values[k]); e.style.colorScheme = t.dark ? 'dark' : 'light';
        const c = document.createElement('canvas').getContext('2d', { willReadFrequently: true }), light = (v) => { c.fillStyle = v; c.fillRect(0, 0, 1, 1); return [...c.getImageData(0, 0, 1, 1).data].slice(0, 3).reduce((a, b) => a + b); };
        const probe = document.body.appendChild(document.createElement('i')); probe.style.background = 'var(--hover)'; const around = light(getComputedStyle(probe).backgroundColor); probe.remove();
        return ['.in-btn', '.in-select', '.in-command'].map((s) => light(getComputedStyle(document.querySelector(s)).backgroundColor) > around); }, id);
      await p.addStyleTag({ content: '* { transition: none !important; }' });
      for (const id of ['zinc-dark', 'stroopwafel-dark', 'blueprint']) is(`What you press is lighter than what is around it in ${id}`, await against(id), [true, true, true]);
      const stroke = () => p.$$eval('.in-btn, .in-command', (l) => l.map((e) => !/, 0\)|\/ 0\)/.test(getComputedStyle(e).borderTopColor)));
      is('A button has no stroke in a dark theme', await stroke(), [false, false]); await against('zinc'); is('It has one in a light theme', await stroke(), [true, true]);
    },
    async () => {
      const p = await open(`h('div', null, h(Intent.Field, { label: 'a' }), h(Intent.Select, { label: 'b', options: ['b'] }), h(Intent.Switch, null, 'c'), h(Intent.Segmented, { label: 'd', options: ['d', 'e'] }), h(Intent.Choices, { label: 'f', options: ['f', 'g'] }), h(Intent.Field, { label: 'h', error: 'i' }), h(Intent.Field, { label: 'j', disabled: true }))`);
      const wear = (id) => p.evaluate((id) => { const t = Theme.THEMES.find((x) => x.id === id), e = document.documentElement; for (const k in t.values) e.style.setProperty('--' + k, t.values[k]); e.style.colorScheme = t.dark ? 'dark' : 'light'; }, id);
      const all = '.in-input, .in-select, .in-switch input, .in-seg, .in-choice input', lines = () => p.$$eval(all, (l) => l.map((e) => !/, 0\)|\/ 0\)/.test(getComputedStyle(e).borderTopColor)));
      await p.addStyleTag({ content: '* { transition: none !important; }' });
      for (const id of ['zinc-dark', 'stroopwafel-dark', 'blueprint']) {
        await wear(id); is(`Nothing in a form has a stroke in ${id}`, [...new Set(await lines())], [false]);
        const [well, page] = await p.evaluate(() => { const c = document.createElement('canvas').getContext('2d'), light = (v) => { c.fillStyle = v; c.fillRect(0, 0, 1, 1); return [...c.getImageData(0, 0, 1, 1).data].slice(0, 3).reduce((a, b) => a + b); }; return ['.in-input', ':root'].map((s) => light(getComputedStyle(document.querySelector(s)).backgroundColor)); }); is(`What you type in is darker than the page in ${id}`, well < page, true);
        is(`An error still looks different in ${id}`, await p.$$eval('.in-input', (l) => getComputedStyle(l[0]).backgroundColor !== getComputedStyle(l[1]).backgroundColor && getComputedStyle(l[0]).boxShadow !== getComputedStyle(l[1]).boxShadow), true);
      }
      await wear('zinc'); is('All of it has one in a light theme', [...new Set(await lines())], [true]);
      is('A field you cannot use fades', await p.$$eval('.in-input', (l) => l.map((e) => getComputedStyle(e).opacity)), ['1', '1', '0.5']);
    },
    async () => {
      const two = `h(Intent.Button, null, 'a'), h(Intent.Button, { variant: 'outline' }, 'b')`, at = `h('div', null, h('section', null, ${two}), h(Intent.Ask, { title: 'c', actions: h('i', null, ${two}) }), h(Intent.Decision, { open: true, when: 'now', title: 'd', actions: h('i', null, ${two}) }), h(Intent.LineNote, { tone: 'fail', action: h('i', null, ${two}) }, 'e'), h(Intent.Ask, { title: 'f' }, h('dialog', { open: true }, ${two})))`;
      for (const colorScheme of ['dark', 'light']) {
        const p = await open(at, 1200, null, { colorScheme }), t = (l) => Promise.all(l.map(p.token)), dark = colorScheme === 'dark';
        await p.evaluate((d) => { const x = Theme.THEMES.find((y) => y.id === (d ? 'zinc-dark' : 'zinc')), e = document.documentElement; for (const k in x.values) e.style.setProperty('--' + k, x.values[k]); e.style.colorScheme = d ? 'dark' : 'light'; }, dark); await p.still();
        is(`Buttons take the colour of what they stand on only in a dark theme: ${colorScheme}`, await p.$$eval('.in-btn', (l) => l.map((e) => getComputedStyle(e).backgroundColor)), await t(dark ? ['main', 'lit', 'asks-main', 'asks-lit', 'asks-main', 'asks-lit', 'failed-main', 'failed-lit', 'main', 'lit'] : Array(5).fill(['ink', 'ground']).flat()));
      }
    },
    async () => {
      const p = await open(`h('div', { style: { padding: 40 } }, h(Intent.IconButton, { icon: 'copy', label: 'b' }))`), look = () => p.$eval('.in-iconbtn', (e) => { const c = getComputedStyle(e); return [c.boxShadow, c.transform, c.backgroundColor]; });
      const rest = await look(); await p.hover('.in-iconbtn'); await p.waitForTimeout(250); const over = await look();
      is('An icon button lies flat and does not move', [rest.slice(0, 2), over.slice(0, 2)], [['none', 'none'], ['none', 'none']]); is('It has a ground only under the pointer', [rest[2], over[2] === rest[2]], ['rgba(0, 0, 0, 0)', false]);
    },
    async () => {
      // Everything that a Button, a TextButton and an IconButton say with a class, in each state. The same as they had in CSS.
      const all = `h('div', { style: { padding: 40 } }, ...['default', 'outline', 'ghost'].flatMap((variant) => [{}, { disabled: true }, { 'aria-pressed': true }, { href: '#x' }].map((more, i) => h(Intent.Button, { key: variant + i, variant, ...more }, variant))), h(Intent.TextButton, null, 'text'), h(Intent.TextButton, { disabled: true }, 'text'), h(Intent.IconButton, { icon: 'copy', label: 'icon' }))`;
      const under = { default: 'press-over', outline: 'raised-over', ghost: 'fill' }, rest = { default: 'press', outline: 'raised', ghost: 'hover' };
      for (const colorScheme of ['light', 'dark']) for (const touch of [false, true]) {
        const p = await open(all, 1200, null, { colorScheme, hasTouch: touch, isMobile: touch }), where = `${colorScheme}${touch ? ', touch' : ''}`; if (colorScheme === 'dark') await p.addStyleTag({ content: ':root { color-scheme: dark; --ground: #09090b; --ink: #fafafa; }' });
        await p.addStyleTag({ content: '* { transition: none !important; }' });
        const value = (css, v) => p.evaluate(([css, v]) => { const e = document.querySelector('#t > div').appendChild(document.createElement('i')); e.style[css] = v; const c = getComputedStyle(e)[css]; e.remove(); return c; }, [css, v]);
        const token = (v) => value('backgroundColor', `var(--${v})`), real = (s) => s.split(/,(?![^(]*\))/).map((x) => x.trim()).filter((x) => x !== 'rgba(0, 0, 0, 0) 0px 0px 0px 0px').join(', '), shadow = async (v) => real(await value('boxShadow', v));
        const see = async (e) => { const l = await e.evaluate((x) => { const c = getComputedStyle(x); return [c.backgroundColor, c.boxShadow, c.transform === 'none' ? 0 : new DOMMatrix(c.transform).f, c.borderTopColor, c.color, c.opacity, c.cursor]; }); l[1] = real(l[1]); return l; };
        const cdp = await p.context().newCDPSession(p); await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
        const { root } = await cdp.send('DOM.getDocument', { depth: 0 }), { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: '#t :is(button, a)' }), force = (...l) => Promise.all(nodeIds.map((nodeId) => cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: l })));
        const [up, high, ring, active, activeInk] = [await shadow('var(--shadow-raised)'), await shadow('var(--shadow-lifted)'), await shadow('inset 0 0 0 1px var(--active)'), await token('active'), await token('active-ink')], buttons = await p.$$('#t .in-btn');
        for (const [state, l] of [['rest', []], ['hover', ['hover']], ['pressed', ['hover', 'active']], ['pressed with a key', ['active']]]) {
          await force(...l); const over = l.includes('hover'), down = l.includes('active');
          for (const [i, e] of buttons.entries()) {
            const variant = ['default', 'outline', 'ghost'][Math.floor(i / 4)], kind = ['', 'disabled', 'on', 'a link'][i % 4], off = kind === 'disabled', on = kind === 'on', [bg, box, y, line, ink, opacity, cursor] = await see(e);
            is(`${variant} ${kind}, ${state}, ${where}`, [bg, box, y, opacity, cursor], [await token(over && !off ? under[variant] : rest[variant]), down && !off ? 'none' : over && !off && !touch ? high : off ? 'none' : on ? ring : up, off ? 0 : down ? 1 : over && !touch ? -1 : 0, off ? '0.5' : '1', off ? 'default' : 'pointer']);
            if (on) is(`${variant} on, ${state}, ${where}, has the colour of what is chosen`, [line, ink], [active, activeInk]);
          }
          const words = await p.$$('#t .in-textbtn'), line = (e) => e.evaluate((x) => { const c = getComputedStyle(x); return [c.color, c.textDecorationLine, c.textDecorationThickness, c.textUnderlineOffset, c.opacity]; });
          for (const [i, e] of words.entries()) is(`TextButton ${i ? 'disabled' : ''}, ${state}, ${where}`, await line(e), [await token(over ? 'ink' : 'ink-soft'), 'underline', over ? '2px' : 'auto', '3px', i ? '0.5' : '1']);
          is(`IconButton, ${state}, ${where}`, (await see(await p.$('#t .in-iconbtn')))[0], down ? await token('lit-over') : over ? await token('fill') : 'rgba(0, 0, 0, 0)');
        }
      }
    },
    async () => {
      // Two shadows that do not fit each other change at once, halfway. So each one has to be on its way after a fifth of the time.
      const p = await open(`h('div', { style: { padding: 40 } }, h(Intent.Button, null, 'a'), h(Intent.Button, { variant: 'outline', 'aria-pressed': true }, 'b'))`), cdp = await p.context().newCDPSession(p); await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
      // Slow, so that none is over before it is looked at.
      await p.addStyleTag({ content: '#t button { transition-duration: 30s !important; }' });
      const { root } = await cdp.send('DOM.getDocument', { depth: 0 }), { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: '#t button' }), shadows = () => p.$$eval('#t button', (l) => l.map((e) => getComputedStyle(e).boxShadow)); let from = await shadows();
      for (const [name, l] of [['rises', ['hover']], ['sinks', ['hover', 'active']], ['comes back', ['hover']], ['lies down', []]]) {
        for (const nodeId of nodeIds) await cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: l });
        await p.evaluate(() => document.getAnimations().forEach((a) => { a.pause(); a.currentTime = 6000; })); const half = await shadows(); await p.evaluate(() => document.getAnimations().forEach((a) => a.finish())); const to = await shadows();
        is(`The shadow of a button moves when it ${name}, also of one that is on`, half.map((s, i) => s !== from[i] && s !== to[i]), [true, true]); from = to;
      }
    },
    async () => {
      const p = await open(`h('div', null, h(Intent.Button, { className: 'px-in-2 bg-in-hover text-in-tiny mine' }, 'a'), h(Intent.Badge, { tone: 'done', className: 'bg-in-hover' }, 'b'), h(Intent.IconButton, { icon: 'copy', label: 'c', href: '#c', className: 'h-in-control' }), h(Intent.TextButton, { href: '#d' }, 'd'), h('span', { className: Intent.buttonLook({ size: 'sm' }) }, 'e'))`);
      is('A class that an app gives wins from the one of the part', await p.$$eval('#t .in-btn, #t .in-badge, #t .in-iconbtn', (l) => { const v = (s) => { const e = document.body.appendChild(document.createElement('i')); e.style.cssText = `display: block; width: var(--${s}); background: var(--${s}); font-size: var(--${s})`; const c = getComputedStyle(e), r = { w: c.width, b: c.backgroundColor, f: c.fontSize }; e.remove(); return r; }, c = l.map((e) => getComputedStyle(e)); return [c[0].paddingLeft === v('space-2').w, c[0].backgroundColor === v('hover').b, c[0].fontSize === v('tiny').f, l[0].classList.contains('mine'), c[1].backgroundColor === v('hover').b, c[2].height === v('control').w]; }), Array(6).fill(true));
      is('With an address they are links', await p.$$eval('#t > div > *', (l) => l.map((e) => [e.tagName, e.getAttribute('type'), e.dataset.slot ?? null].join())), ['BUTTON,button,in-btn', 'SPAN,,in-badge', 'A,,in-iconbtn', 'A,,in-textbtn', 'SPAN,,']);
      is('What looks as a small Button is as high as one', await p.$eval('#t > div > :last-child', (e) => e.offsetHeight), 32);
    },
    async () => {
      // What an app says of a state wins from what the part says of it, under a real pointer and keys. With app.css in the Tailwind of the app, with and without preflight, and also where nobody merged the classes.
      const RED = 'rgb(255, 0, 0)', BLUE = 'rgb(0, 0, 255)', B = `Intent.Button, {`, I = `Intent.IconButton, { icon: 'copy', label: 'i',`, T = `Intent.TextButton, {`, ON = ` 'aria-pressed': true,`, OFF = ` disabled: true,`;
      const cases = [
        ...['default', 'outline', 'ghost'].flatMap((v) => [[`${B} variant: '${v}',`, 'bg-[#00f] hover:bg-[#f00]', 'hover', 'backgroundColor', RED], [`${B} variant: '${v}',`, 'active:bg-[#f00]', 'press', 'backgroundColor', RED]]),
        [B, 'hover:shadow-[0_0_0_9px_#f00]', 'hover', 'boxShadow', '9px'], [B, 'hover:transform-[translateX(9px)]', 'hover', 'transform', 'matrix(1, 0, 0, 1, 9, 0)'], [B, 'hover:transform-none', 'hover', 'transform', 'none'], [B, 'active:shadow-[0_0_0_9px_#f00]', 'press', 'boxShadow', '9px'], [B, 'active:transform-[translateX(9px)]', 'press', 'transform', 'matrix(1, 0, 0, 1, 9, 0)'],
        [I, 'hover:bg-[#f00]', 'hover', 'backgroundColor', RED], [I, 'active:bg-[#f00]', 'press', 'backgroundColor', RED], [T, 'hover:text-[#f00]', 'hover', 'color', RED], [T, 'hover:decoration-[7px]', 'hover', 'textDecorationThickness', '7px'],
        ...[B, I, T].map((x) => [x, 'focus-visible:outline-[#f00]', 'focus', 'outlineColor', RED]),
        [B + OFF, 'disabled:opacity-90', 'hover', 'opacity', '0.9'], [B + OFF, 'disabled:cursor-wait', 'hover', 'cursor', 'wait'], [B + OFF, 'disabled:shadow-[0_0_0_9px_#f00]', 'hover', 'boxShadow', '9px'], [T + OFF, 'disabled:opacity-90', 'hover', 'opacity', '0.9'],
        [B + ON, 'aria-pressed:bg-[#f00]', 'hover', 'backgroundColor', RED], [B + ON, 'aria-pressed:border-[#f00]', 'rest', 'borderTopColor', RED], [B + ON, 'aria-pressed:text-[#f00]', 'rest', 'color', RED], [B + ON, 'aria-pressed:shadow-[0_0_0_9px_#f00]', 'hover', 'boxShadow', '9px'], [I + ON, 'aria-pressed:bg-[#f00]', 'hover', 'backgroundColor', RED],
      ];
      const others = [['max-sm:bg-[#f00]', 'backgroundColor', RED], ['dark:bg-[#f00]', 'backgroundColor', RED], ['border-t-4', 'borderTopWidth', '4px']];
      const plain = 'bg-[#00f]', [postcss, tailwind] = (await Promise.all([import('postcss'), import('@tailwindcss/postcss')])).map((m) => m.default), src = path.join(__dirname, 'src');
      // What an app and a part write of the same thing. The part changes its layout with the width of the screen or of its container.
      const layout = ['flex', 'hidden', 'flex max-md:hidden', 'flex @max-in-narrow:hidden', 'hidden @in-narrow:flex'];
      const make = async (head) => (await postcss([tailwind({ base: src, optimize: false })]).process(`${head}\n@import './app.css';\n@source inline("${[...new Set([plain, ...layout.flatMap((c) => c.split(' ')), ...others.map((c) => c[0]), ...cases.flatMap((c) => c[1].split(' '))])].join(' ')}");`, { from: path.join(src, 'css/of-an-app.css') })).css;
      const ways = [['with preflight', [await make(`@import 'tailwindcss' source(none);`)]], ['without preflight', [await make(`@layer theme, base, components, utilities;\n@import 'tailwindcss/theme.css' layer(theme);\n@import 'tailwindcss/utilities.css' layer(utilities) source(none);`)]]];
      const draw = `h('div', { style: { padding: 40, display: 'grid', gap: 20, justifyItems: 'start' } }, ${[...cases, [B, plain]].map(([x, c]) => `h(${x} className: '${c}' }, 'word')`).join()}, ${cases.map(([x, c]) => `h(${x} 'data-more': '${c}' }, 'word')`).join()})`;
      const load = (p, css) => p.evaluate((l) => { for (const e of document.querySelectorAll('link[rel=stylesheet][href*="system.css"]')) e.disabled = true; for (const c of [...l, '* { transition: none !important; }']) document.head.appendChild(document.createElement('style')).textContent = c }, css);
      for (const [way, css] of ways) {
        const p = await open(draw, 1200, null, { viewport: { width: 1200, height: 3600 } });
        // The classes in data-more get there without cx, so only their weight and order count.
        await load(p, css); await p.evaluate(() => { for (const e of document.querySelectorAll('[data-more]')) e.className += ' ' + e.dataset.more; });
        const all = await p.$$('#t > div > *'); is(`${way}: every one is drawn`, all.length, 2 * cases.length + 1);
        for (const [i, e] of all.entries()) {
          if (i === cases.length) { const before = await p.look(e); await e.hover(); is(`${way}: a class without a state is for rest, and the hover of the part comes over it`, [before, await p.look(e)], [BLUE, await p.token('press-over')]); continue; }
          const [x, c, state, css, want] = cases[i % (cases.length + 1)], box = await e.boundingBox();
          if (state === 'focus') { await e.focus(); await p.keyboard.press('Shift+Tab'); await p.keyboard.press('Tab'); } else if (state !== 'rest') await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
          if (state === 'press') await p.mouse.down();
          const got = await p.look(e, css); is(`${way}${i > cases.length ? ', not merged' : ''}: ${x.replace('{', '')} ${c}, ${state}`, want === '9px' ? got.includes(want) && got.includes(RED) : got, want === '9px' ? true : want);
          if (state === 'press') await p.mouse.up(); await p.mouse.move(0, 0);
        }
        await p.context().close();
      }
      // A class with a condition, or for one side, weighs as much as one without, so the later one wins. One Tailwind for the app and the parts puts them in order. With system.css beside it there are two files of classes, and these fail.
      for (const [way, css] of ways) {
        const p = await open(`h('div', null, ${others.map(([c]) => `h(${B} className: '${c}' }, 'word')`).join()})`, 390, null, { colorScheme: 'dark' }); await load(p, css);
        for (const [i, e] of (await p.$$('#t button')).entries()) is(`${way}: ${others[i][0]} on a narrow, dark screen`, await p.look(e, others[i][1]), others[i][2]);
        const w = await open(`h('div', { style: { containerType: 'inline-size' } }, ${layout.map((c) => `h('div', { className: '${c}' }, 'word')`).join()})`); await load(w, css);
        for (const [screen, room, want] of [[390, 470, ['flex', 'none', 'none', 'none', 'none']], [1200, 470, ['flex', 'none', 'flex', 'none', 'none']], [1200, 480, ['flex', 'none', 'flex', 'flex', 'flex']]]) {
          await w.setViewportSize({ width: screen, height: 800 }); is(`${way}: ${layout.join(', ')}, in ${room} on a screen of ${screen}`, await w.$eval('#t > div', (e, x) => { e.style.width = `${x}px`; return [...e.children].map((c) => getComputedStyle(c).display); }, room), want);
        }
        await p.context().close(); await w.context().close();
      }
      // A tap leaves the hover on a phone. The part shows it. The hover: of an app does not, so there its class for rest stays.
      const t = await open(`h('div', { style: { padding: 40, display: 'grid', gap: 20 } }, h(Intent.Button, null, 'a'), h(Intent.Button, { className: 'bg-[#00f] hover:bg-[#f00]' }, 'b'), h(Intent.IconButton, { icon: 'copy', label: 'c' }), h(Intent.TextButton, null, 'd'))`, 390, null, { hasTouch: true, isMobile: true });
      await load(t, ways[0][1]); const after = []; for (const [i, e] of (await t.$$('#t button')).entries()) { await e.tap(); await t.waitForFunction((x) => !x.matches(':active'), e); after.push(await e.evaluate((x) => x.matches(':hover')), await t.look(e, i === 3 ? 'color' : 'backgroundColor'), await t.look(e, 'transform')); }
      is('After a tap on a phone', after, [true, await t.token('press-over'), 'none', true, BLUE, 'none', true, await t.token('fill'), 'none', true, await t.token('ink'), 'none']);
    },
    async () => {
      // What an app gives wins from what the part says of it, at rest and in a state. A state also wins where nobody merged the classes. CLASS is where the class goes.
      const RED = 'rgb(255, 0, 0)', items = "items: [{ label: 'One' }]", cases = [
        ["Intent.Status, { tone: 'you', CLASS }, 'word'", 'whitespace-normal', 'rest', 'whiteSpace', 'normal'], ["Intent.Status, { href: '#a', CLASS }, 'word'", 'text-[#f00] hover:text-[20px]', 'hover', 'fontSize', '20px'],
        ["Intent.Source, { url: 'https://github.com/a', CLASS }, 'word'", 'font-bold hover:text-[#f00]', 'hover', 'color', RED], ["Intent.Source, { url: 'https://github.com/a', CLASS }", 'font-bold', 'rest', 'fontWeight', '700'], ["Intent.AgentLink, { maker: 'claude', CLASS }, 'word'", 'font-bold hover:text-[#f00]', 'hover', 'color', RED], ["Intent.Key, { CLASS }, 'word'", 'text-[#f00]', 'rest', 'color', RED],
        ["Intent.Input, { 'aria-label': 'a', CLASS }", 'hover:border-[#f00]', 'hover', 'borderTopColor', RED], ["Intent.Input, { 'aria-label': 'a', CLASS }", 'hover:shadow-[0_0_0_9px_#f00]', 'hover', 'boxShadow', '9px'], ["Intent.Input, { 'aria-label': 'a', CLASS }", 'h-[50px]', 'rest', 'height', '50px'], ["Intent.Input, { 'aria-label': 'a', disabled: true, CLASS }", 'disabled:opacity-90', 'rest', 'opacity', '0.9'], ["Intent.Input, { 'aria-label': 'a', 'aria-invalid': true, CLASS }", 'aria-invalid:bg-[#f00]', 'hover', 'backgroundColor', RED],
        ["Intent.Hint, { error: true, CLASS }, 'word'", 'text-[20px]', 'rest', 'fontSize', '20px'], ["Intent.Form, { label: 'a', CLASS }", 'max-w-[300px]', 'rest', 'maxWidth', '300px'],
        ["Intent.Select, { label: 'a', options: ['a'], CLASS }", 'hover:bg-[#f00]', 'hover', 'backgroundColor', RED], ["Intent.Select, { label: 'a', options: ['a'], CLASS }", 'hover:shadow-[0_0_0_9px_#f00]', 'hover', 'boxShadow', '9px'], ["Intent.Select, { label: 'a', options: ['a'], CLASS }", 'active:transform-none hover:transform-none', 'hover', 'transform', 'none'], ["Intent.Select, { label: 'a', options: ['a'], CLASS }", 'w-[300px]', 'rest', 'width', '300px'], ["Intent.Select, { label: 'a', quiet: true, options: ['a'], CLASS }", 'hover:bg-[#f00]', 'hover', 'backgroundColor', RED],
        ["Intent.Switch, { CLASS }, 'word'", 'hover:text-[#f00]', 'hover', 'color', RED], ["Intent.Choices, { label: 'a', options: ['a'], CLASS }", 'bg-[#f00]', 'rest', 'backgroundColor', RED], ["Intent.Setting, { title: 'a', CLASS }", 'px-[30px]', 'rest', 'paddingLeft', '30px'], ["Intent.Segmented, { label: 'a', options: ['a'], CLASS }", 'bg-[#f00]', 'rest', 'backgroundColor', RED],
        ["Intent.Table, { columns: ['a'], rows: [['b']], CLASS }", 'w-[300px]', 'rest', 'width', '300px'], [`Intent.Menu, { label: 'a', ${items}, CLASS }`, 'min-w-[300px]', 'rest', 'minWidth', '300px'], ["Intent.Popover, { label: 'a', CLASS }, 'word'", 'w-[300px] p-[30px]', 'rest', 'paddingLeft', '30px'],
        ["Intent.SectionBar, { title: 'a', CLASS }", 'px-[30px] bg-[#f00]', 'rest', 'backgroundColor', RED], ["Intent.SectionBar, { title: 'a', right: h(Intent.Button, { size: 'sm' }, 'b'), CLASS }", 'py-[30px]', 'rest', 'paddingTop', '30px'], ["Intent.BarDetails, { title: 'a', CLASS }", '[&>summary]:hover:bg-[#f00]', 'hover', 'backgroundColor', RED, 'summary'], ["Intent.PageHeader, { title: 'a', CLASS }", 'flex-wrap', 'rest', 'flexWrap', 'wrap'], ["Intent.PageHeader, { title: 'a', CLASS }", '[&_[data-slot=in-title]]:whitespace-normal', 'rest', 'whiteSpace', 'normal', '[data-slot=in-title]'],
        ["Intent.Row, { title: 'a', CLASS }", 'hover:bg-[#f00]', 'hover', 'backgroundColor', RED], ["Intent.Row, { title: 'a', current: true, CLASS }", 'hover:bg-[#f00]', 'hover', 'backgroundColor', RED], ["Intent.Row, { title: 'a', current: true, CLASS }", 'aria-[current]:bg-[#f00]', 'rest', 'backgroundColor', RED], ["Intent.Row, { title: 'a', source: 'b', CLASS }", 'px-[30px] hover:bg-[#f00]', 'hover', 'backgroundColor', RED], ["Intent.Row, { title: 'a', CLASS }", 'grid-cols-[30px_40px]', 'rest', 'gridTemplateColumns', '30px 40px'],
        ["Intent.Rows, { CLASS }, h(Intent.Row, { title: 'a', className: 'px-[30px]' })", 'grid-cols-[50px_60px]', 'rest', 'gridTemplateColumns', '50px 60px', '.in-rows-list'], ["Intent.Rows, { CLASS }, h(Intent.Row, { title: 'a', className: 'px-[30px]' })", 'gap-x-0', 'rest', 'paddingLeft', '30px', '.in-row'],
        ["Intent.Numbers, { items: [{ name: 'a', value: 1 }, { name: 'b', value: 2 }], CLASS }", '@in-narrow:grid-cols-1 bg-[#f00]', 'rest', 'backgroundColor', RED, '.in-numbers'], ["Intent.Trend, { label: 'a', values: [1], CLASS }", 'h-[50px]', 'rest', 'height', '50px'], ["Intent.Tally, { kinds: [{ word: 'a' }], rows: [{ name: 'a', counts: [1] }], CLASS }", 'text-[20px]', 'rest', 'fontSize', '20px', '.in-tally'],
        ["Intent.Days, { label: 'a', kinds: ['a'], days: [{ day: '2026-12-18', amounts: [1] }], CLASS }", 'grid-cols-1 border-b-0', 'rest', 'borderBottomWidth', '0px', '.in-days'], ["Intent.Breakdown, { label: 'a', columns: ['a'], rows: [{ id: 1, title: 'a' }], CLASS }", 'w-[300px]', 'rest', 'width', '300px'], ["Intent.Frame, { title: 'a', src: 'about:blank', CLASS }", 'h-[50px]', 'rest', 'height', '50px'], ["Intent.Shell, { brand: 'a', groups: [], CLASS }", 'min-h-[50px]', 'rest', 'minHeight', '50px'],
        // What you read with.
        ["Intent.Facts, { items: [['a', 'b']], CLASS }", 'gap-0 text-[20px]', 'rest', 'fontSize', '20px'], ["Intent.Contents, { groups: [[{ label: 'a' }]], CLASS }", 'bg-[#f00]', 'rest', 'backgroundColor', RED], ["Intent.Inset, { CLASS }, 'word'", 'p-[30px]', 'rest', 'paddingBottom', '30px'], ["Intent.Blocks, { items: [{ state: 'done' }], CLASS }", 'gap-[30px]', 'rest', 'columnGap', '30px'],
        ["Intent.Output, { text: 'a', CLASS }", 'max-h-none px-[30px]', 'rest', 'paddingLeft', '30px'], ["Intent.Diff, { lines: ['+a'], CLASS }", 'border-y-0', 'rest', 'borderTopWidth', '0px'], ["Intent.EventLog, { events: [{ text: 'a' }], CLASS }", 'py-[30px]', 'rest', 'paddingTop', '30px'], ["Intent.LineNote, { tone: 'you', CLASS }, 'word'", 'bg-[#f00]', 'rest', 'backgroundColor', RED], ["Intent.LineNote, { action: h(Intent.TextButton, { className: 'hover:text-[#f00]' }, 'word'), CLASS }", 'px-[30px]', 'rest', 'paddingLeft', '30px'],
        ["Intent.PullRequest, { name: 'a', CLASS }", 'gap-x-[30px]', 'rest', 'columnGap', '30px'], ["'div', null, h(Intent.Command, { CLASS }, 'word')", 'hover:bg-[#f00]', 'hover', 'backgroundColor', RED, 'button'], ["'div', null, h(Intent.Command, { CLASS }, 'word')", 'hover:shadow-[0_0_0_9px_#f00]', 'hover', 'boxShadow', '9px', 'button'], ["'div', null, h(Intent.Command, { size: 'xs', CLASS }, 'word')", 'min-h-[50px]', 'rest', 'minHeight', '50px', 'button'], ["Intent.Markdown, { CLASS }, 'word'", 'text-[20px] max-w-[300px]', 'rest', 'fontSize', '20px'],
        // What you answer with.
        ["Intent.Ask, { title: 'a', CLASS }", 'px-[30px] bg-[#f00]', 'rest', 'backgroundColor', RED], ["Intent.Decision, { title: 'a', open: true, when: 'b', CLASS }", 'bg-[#f00]', 'rest', 'backgroundColor', RED], ["Intent.Talk, { messages: [{ who: 'a', text: 'b' }], CLASS }", '[&>li]:px-[30px]', 'rest', 'paddingLeft', '30px', 'li'], ["Intent.Start, { title: 'a', CLASS }", 'pt-[30px]', 'rest', 'paddingTop', '30px'], ["Intent.Unread, { title: 'a', CLASS }", 'p-[30px]', 'rest', 'paddingTop', '30px'],
        // What shows progress.
        ["Intent.Progress, { done: 1, total: 2, CLASS }", 'gap-[30px]', 'rest', 'columnGap', '30px'], ["Intent.Path, { steps: [{ title: 'a', state: 'you' }], CLASS }", '[&>li]:bg-[#f00]', 'rest', 'backgroundColor', RED, 'li'], ["Intent.Stages, { stages: [{ name: 'a' }], CLASS }", 'text-[20px]', 'rest', 'fontSize', '20px'], ["Intent.Several, { label: 'a', all: 'b', many: 'c', options: ['d'], value: [], onChange() {}, CLASS }", 'hover:bg-[#f00]', 'hover', 'backgroundColor', RED, 'button'],
        ["Intent.Team, { groups: [{ items: [{ id: 1, title: 'a', asks: 'b' }] }], CLASS }", '[&_a]:hover:bg-[#f00]', 'hover', 'backgroundColor', RED, 'a'], ["Intent.Working, { CLASS }", 'text-[#f00] bg-none', 'rest', 'color', RED], ["Intent.Timer, { state: 'done', worked: 1, at: 1, CLASS }", 'text-[#f00] bg-[#f00]', 'rest', 'color', RED], ["Intent.Setup, { rows: [{ title: 'a' }], CLASS }", '[&>li]:py-[30px]', 'rest', 'paddingTop', '30px', 'li'],
        // What opens over the page, drawn in place, and what you write in.
        ["Intent.Dialog, { title: 'a', CLASS }", 'w-[300px] p-[30px]', 'rest', 'width', '300px'], ["Intent.Dialog, { side: true, title: 'a', CLASS }", 'pt-[30px]', 'rest', 'paddingTop', '30px'], ["Intent.Palette, { groups: [], CLASS }", 'max-w-[300px] bg-[#f00]', 'rest', 'backgroundColor', RED],
        ["Intent.Composer, { CLASS }", 'max-w-[300px] p-[30px]', 'rest', 'paddingBottom', '30px'], ["Intent.Composer, { CLASS }", '[&_textarea]:min-h-[100px]', 'rest', 'minHeight', '100px', 'textarea'], ["Intent.Composer, { CLASS }", 'hover:bg-[#f00]', 'hover', 'backgroundColor', RED], ["Intent.Composer, { CLASS }", 'hover:shadow-[0_0_0_9px_#f00]', 'hover', 'boxShadow', '9px'], ["Intent.Composer, { CLASS }", 'hover:transform-none', 'hover', 'transform', 'none'], ["Intent.Inset, null, h(Intent.Composer, { CLASS })", 'max-w-[300px]', 'rest', 'maxWidth', '300px', 'form'],
        ["Intent.Pictures, { items: [{ id: 1 }], CLASS }", 'gap-[30px]', 'rest', 'columnGap', '30px'], ["Intent.Pictures, { items: [{ id: 1, src: 'data:,' }], onOpen() {}, CLASS }", '[&_button]:hover:border-[#f00]', 'hover', 'borderTopColor', RED, 'button'], ["Intent.Document, { text: 'a', read: () => [], write: () => '', join: () => '', CLASS }", 'bg-[#f00]', 'rest', 'backgroundColor', RED],
        // What shows the work, and where it all stands.
        ["Intent.Board, { lanes: [{ id: 'a', title: 'b', items: [{ id: 1, card: true, title: 'c', href: '#c', ask: { label: 'd' } }] }], CLASS }", '[--lane:100px]', 'rest', 'width', '100px', '.in-board-head'], ["Intent.Board, { lanes: [{ id: 'a', title: 'b', items: [{ id: 1, card: true, title: 'c', href: '#c', ask: { label: 'd' } }] }], CLASS }", '[&_li]:hover:bg-[#f00]', 'hover', 'backgroundColor', RED, 'li'],
        ["Intent.Process, { steps: [{ name: 'a', state: 'now' }], CLASS }", '[&>li]:bg-[#f00] border-b-0', 'rest', 'backgroundColor', RED, 'li'], ["Intent.Process, { line: true, steps: [{ name: 'a' }], CLASS }", 'text-[20px]', 'rest', 'fontSize', '20px'], ["Intent.Timeline, { from: 1, to: 9e6, CLASS }", 'text-[20px]', 'rest', 'fontSize', '20px'],
        ["Intent.Flow, { items: [{ title: 'a', icon: 'check', body: 'b' }], CLASS }", '[&_summary]:hover:bg-[#f00]', 'hover', 'backgroundColor', RED, 'summary'], ["Intent.Flow, { items: [{ says: 'a' }], CLASS }", 'pb-[30px]', 'rest', 'paddingBottom', '30px'], ["Intent.PlanName, { title: 'a', CLASS }", 'px-[30px]', 'rest', 'paddingLeft', '30px'], ["Intent.Plan, { wide: true, tickets: [{ title: 'a', state: 'open' }], CLASS }", '[&>li]:px-[30px]', 'rest', 'paddingLeft', '30px', 'li'],
        ["Intent.Canvas, { CLASS }", 'h-[90px] bg-[#f00]', 'rest', 'backgroundColor', RED], ["Intent.Workspace, { CLASS }, 'word'", 'bg-[#f00]', 'rest', 'backgroundColor', RED], ["Intent.WithAside, { aside: 'a', CLASS }", '[&>aside]:p-[30px]', 'rest', 'paddingTop', '30px', 'aside'], ["Intent.AsideSection, { CLASS }", 'px-[30px]', 'rest', 'paddingLeft', '30px'],
        // Its sides come from what it stands in, and a class of an app wins from those too.
        ["Intent.Workspace, { foot: 'a' }, h(Intent.SectionBar, { title: 'a', CLASS })", 'px-[30px]', 'rest', 'paddingLeft', '30px', '.in-bar'], ["Intent.WithAside, { aside: h(Intent.LineNote, { CLASS }, 'a') }", 'px-[30px]', 'rest', 'paddingLeft', '30px', '.in-linenote'],
      ], states = cases.filter((c) => c[2] === 'hover' && c[5] !== 'button'); // The class of a button in a part is not on what the part draws around it.
      const [postcss, tailwind] = (await Promise.all([import('postcss'), import('@tailwindcss/postcss')])).map((m) => m.default), src = path.join(__dirname, 'src');
      for (const [way, head] of [['with preflight', `@import 'tailwindcss' source(none);`], ['without preflight', `@layer theme, base, components, utilities;\n@import 'tailwindcss/theme.css' layer(theme);\n@import 'tailwindcss/utilities.css' layer(utilities) source(none);`]]) {
        const { css } = await postcss([tailwind({ base: src, optimize: false })]).process(`${head}\n@import './app.css';\n@source inline("${[...new Set(cases.flatMap((c) => c[1].split(' ')))].join(' ')}");`, { from: path.join(src, 'css/of-an-app.css') });
        const p = await open(`h('div', { style: { padding: 40, display: 'grid', gap: 20, justifyItems: 'start' } }, ${[...cases.map(([x, c]) => `h(${x.replace('CLASS', `className: '${c}'`)})`), ...states.map(([x]) => `h(${x.replace('CLASS', '')})`)].join()})`, 1200, null, { viewport: { width: 1200, height: 12000 } });
        await p.evaluate((css) => { for (const e of document.querySelectorAll('link[rel=stylesheet][href*="system.css"]')) e.disabled = true; for (const c of [css, '* { transition: none !important; }']) document.head.appendChild(document.createElement('style')).textContent = c; }, css);
        await p.evaluate(([from, l]) => { [...document.querySelectorAll('#t > div > *')].slice(from).forEach((e, i) => { e.className += ' ' + l[i]; }); }, [cases.length, states.map((c) => c[1])]);
        const all = await p.$$('#t > div > *'); is(`${way}: every part is drawn`, all.length, cases.length + states.length);
        for (const [i, e] of all.entries()) {
          const [x, c, state, css, want, inside] = [...cases, ...states][i], at = inside ? await e.$(inside) : e;
          if (state === 'hover') { const box = await at.boundingBox(); await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2); }
          const got = await p.look(at, css); is(`${way}${i < cases.length ? '' : ', not merged'}: ${x} with ${c}, ${state}`, want === '9px' ? got.includes(want) && got.includes(RED) : got, want === '9px' ? true : want); await p.mouse.move(0, 0);
        }
        await p.context().close();
        // What is open over the page stands in its place, whatever the page says of every element, and the class of an app wins there too.
        for (const [x, place] of [["Intent.Dialog, { open: true, title: 'a', CLASS }", 'middle'], ["Intent.Dialog, { open: true, side: true, title: 'a', CLASS }", 'side'], ['Intent.Palette, { open: true, groups: [], CLASS }', 'top'], ["Intent.LargePicture, { at: 1, onAt() {}, items: [{ id: 1 }], CLASS }", 'middle']]) {
          const o = await open(`h(${x.replace('CLASS', "className: 'bg-[#f00]'")})`), at = o.locator('dialog'); await o.evaluate((css) => { for (const e of document.querySelectorAll('link[rel=stylesheet][href*="system.css"]')) e.disabled = true; document.head.appendChild(document.createElement('style')).textContent = css; }, css);
          const got = await at.evaluate((e) => { const b = e.getBoundingClientRect(), near = (m, n) => Math.abs(m - n) < 2, across = near(b.left, innerWidth - b.right); return [across && near(b.top, innerHeight - b.bottom) ? 'middle' : across && near(b.top, innerHeight * .12) ? 'top' : near(b.right, innerWidth) && near(b.height, innerHeight) ? 'side' : JSON.stringify(b), getComputedStyle(e).backgroundColor, getComputedStyle(e, '::backdrop').backgroundColor]; });
          is(`${way}: ${x}, over the page`, got, [place, RED, 'rgba(0, 0, 0, 0.4)']); await o.context().close();
        }
      }
      // What is on, wrong or disabled keeps its look under the pointer, and a tap on a phone leaves the hover.
      const p = await open(`h('div', { style: { padding: 40, display: 'grid', gap: 20, justifyItems: 'start' } }, h(Intent.Input, { 'aria-label': 'a', 'aria-invalid': true }), h(Intent.Input, { 'aria-label': 'b', disabled: true }), h('fieldset', { disabled: true }, h(Intent.Select, { label: 'c', options: ['a'] })), h(Intent.Segmented, { label: 'd', options: ['a', 'b'] }), h(Intent.Choices, { label: 'e', disabled: true, options: ['a', 'b'] }), h(Intent.Choices, { label: 'f', options: ['a', 'b'] }))`);
      const look = (e) => e.evaluate((x) => { const c = getComputedStyle(x); return [c.backgroundColor, c.borderTopColor, c.boxShadow, c.transform, c.color].join(); });
      for (const [what, s] of [['A wrong input', '.in-input[aria-invalid]'], ['A disabled input', '.in-input:disabled'], ['A select in a disabled fieldset', 'fieldset .in-select'], ['A segment that is on', '.in-seg [aria-pressed=true]'], ['A choice that nobody can change', '[aria-disabled] .in-choice:last-child'], ['A choice that is chosen', '[aria-label=f] .in-choice:first-child']]) { const e = p.locator(s), before = await look(e); await e.hover({ force: true }); await p.still(); is(`${what} looks the same under the pointer`, await look(e), before); }
      const t = await open(`h('div', null, h(Intent.Segmented, { label: 'a', value: 'a', options: ['a', 'b'] }), h(Intent.Menu, { label: 'b', items: [{ label: 'One' }] }), h(Intent.BarDetails, { title: 'c' }))`, 390, null, { hasTouch: true, isMobile: true });
      for (const [s, want] of [['.in-seg [aria-pressed=false]', 'fill'], ['.in-menu-item', 'hover'], ['.in-details summary', 'hover']]) { await t.tap(s); await t.still(); is(`After a tap on a phone, ${s}`, await t.look(t.locator(s)), await t.token(want)); }
      // The row you are at and a day that is chosen keep their ground, and a tap leaves the hover on the others.
      const r = await open(`h('div', null, h(Intent.Row, { title: 'a', current: true }), h(Intent.Row, { title: 'b' }), h(Intent.Shell, { brand: 'c', folded: true, groups: [{ items: [{ label: 'One', current: true }, { label: 'Two' }] }] }), h(Intent.Days, { label: 'd', kinds: ['a'], days: [{ day: '2026-12-17', amounts: [1] }, { day: '2026-12-18', amounts: [1] }] }))`, 390, null, { hasTouch: true, isMobile: true });
      for (const [s, want] of [['.in-row[aria-current]', 'fill'], ['.in-row:not([aria-current])', 'hover'], ['.in-nav-item[aria-current]', 'fill'], ['.in-nav-item:not([aria-current])', 'hover'], ['.in-day[aria-checked=true]', 'fill']]) { await r.tap(s); await r.still(); is(`After a tap on a phone, ${s}`, await r.look(r.locator(s)), await r.token(want)); }
      // In a row with a source the title is as large as the row, and what else you can press lies above it, also with the keyboard. A name can be cut or wrap.
      const long = 'A long name that goes on '.repeat(12), w = await open(`h('div', null, h(Intent.Row, { title: 'a', href: '#a', source: h(Intent.Source, { url: 'https://github.com/a' }, 'b'), status: h(Intent.Status, { tone: 'you', href: '#s' }, 'c'), age: h(Intent.Button, { size: 'xs' }, 'd') }), h(Intent.Row, { title: '${long}' }), h(Intent.Row, { title: '${long}', wrap: true }), h(Intent.Row, { title: '${long}', wrap: true, source: h(Intent.Source, { url: 'https://github.com/a' }, 'b') }))`, 1000), first = w.locator('.in-row').first();
      is('What else stands in a row can be pressed', await first.evaluate((e) => ['.in-source', '.in-status', '.in-btn'].map((q) => { const x = e.querySelector(q), b = x.getBoundingClientRect(); return x.contains(document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2)); })), [true, true, true]);
      const on = []; for (let i = 0; i < 4; i++) { await w.keyboard.press('Tab'); on.push(await w.evaluate(() => { const e = document.activeElement, s = getComputedStyle(e, e.matches('[data-slot=in-row-link]') ? '::after' : null); return [e.dataset.slot, s.outlineStyle, s.outlineWidth].join(' '); })); }
      is('and with the keyboard, each with its ring', on, ['in-row-link', 'in-source', 'in-status', 'in-btn'].map((x) => `${x} solid 2px`));
      await w.locator('.in-row .in-btn').hover(); await w.still(); is('The row and the button both show the pointer', [await w.look(first), await w.look(w.locator('.in-btn'))], [await w.token('hover'), await w.token('press-over')]);
      is('A name is cut, or it wraps', await w.$$eval('.in-row', (l) => l.slice(1).map((e) => { const n = e.querySelector('.in-row-name') || e.querySelector('.in-row-main'); return [n.scrollWidth > n.clientWidth, n.offsetHeight > 30]; })), [[true, false], [false, true], [false, true]]);
      // The sign of a closed bar in an open one does not turn with it.
      const d = await open(`h(Intent.BarDetails, { title: 'a', defaultOpen: true }, h(Intent.BarDetails, { title: 'b' }, 'x'))`); is('Only the sign of the bar that is open turns', await d.$$eval('.in-details > summary > svg', (l) => l.map((e) => getComputedStyle(e).transform !== 'none')), [true, false]);
    },
    async () => { const p = await open(`h(Intent.Decision, { open: true, title: 'Names or a count?', suggestion: 'Only a count', why: 'Personal data' })`); is('Decision shows what the agent would choose', await p.innerText('.in-decision-suggestion'), 'The agent would choose: Only a count'); },
    async () => {
      const p = await (await browser.newContext()).newPage(); await p.goto(url + '#themes'); await p.click('.s-theme:has-text("Butter")'); const css = await p.innerText('pre');
      await p.goto(url); await p.evaluate(() => localStorage.clear()); await p.setContent(`<link rel="stylesheet" href="${url}system.css"><style>${css}</style>`); await p.waitForLoadState('load');
      is('A copied theme works as it is', await p.evaluate(() => getComputedStyle(document.documentElement).backgroundColor), 'rgb(255, 232, 138)');
    },
    async () => {
      const draw = `h(function () { const s = React.useState(null), n = React.useState([{ id: 'n1', who: 'claude', text: 'Why', x: 600, y: 0 }]); window.LOG = window.LOG || [];
        return h('div', { style: { height: 600, display: 'flex' } }, h(Intent.Canvas, { label: 'Flow', picked: s[0], onPick: s[1], screens: [{ id: 'a', title: 'First', src: 'about:blank', x: 0, y: 0, w: 390, h: 400 }], notes: n[0], arrows: [['n1', 'a']],
          onMove: s[0] === 'a' && window.STILL ? undefined : (...m) => { LOG.push(m); return window.REFUSE ? Promise.reject(new Error('no')) : Promise.resolve(); }, onNote: (x) => { LOG.push(x); n[1]((o) => o.filter((y) => y.id !== x.id).concat({ who: 'You', ...x, id: x.id || 'y1' })); return Promise.resolve(); }, onDrop: (id) => { LOG.push(id); n[1]((o) => o.filter((y) => y.id !== id)); } })); })`;
      const p = await open(draw), log = () => p.evaluate(() => LOG.splice(0)), size = () => p.innerText('.in-canvas-size'), left = () => p.$eval('.in-canvas-screen', (e) => e.style.left);
      const box = await p.locator('.in-canvas-screen').boundingBox(), all = await p.locator('.in-canvas').boundingBox(), z = parseInt(await size()) / 100;
      is('Everything is in sight at first', box.x >= all.x && box.y >= all.y && box.x + box.width <= all.x + all.width && box.y + box.height <= all.y + all.height, true);
      await p.mouse.move(box.x + 50, box.y + 50); await p.mouse.down(); await p.mouse.move(box.x + 150, box.y + 50, { steps: 4 }); await p.mouse.up();
      const moved = await log(); is('A screen goes where you drag it, and that is told once', [moved.length, moved[0][0], Math.abs(moved[0][1] - 100 / z) < 3, moved[0][2]], [1, 'a', true, 0]);
      is('It is the chosen one', await p.getAttribute('.in-canvas-title', 'aria-pressed'), 'true');
      const was = parseInt(await left()); await p.focus('.in-canvas-title'); for (let i = 0; i < 3; i++) await p.keyboard.press('ArrowRight'); await p.waitForTimeout(700); const keyed = await log(); is('Arrow keys move it, and that is one move', [keyed.length, keyed[0][1] - was], [1, 30]);
      await p.evaluate(() => { window.REFUSE = true; }); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(700); is('What is refused goes back', await left(), '0px'); await log();
      await p.click('[aria-label="Add a note"]'); is('You can read what you write, however far away', await p.locator('[data-note=new]').evaluate((e) => Math.round(e.getBoundingClientRect().width) >= 208), true); await p.keyboard.type('Larger'); await p.keyboard.press('Escape'); await p.waitForTimeout(100); const note = (await log())[0]; is('A new note', [note.id, note.text, await p.locator('.in-canvas-note').count()], [null, 'Larger', 2]);
      await p.click('[aria-label="Add a note"]'); await p.keyboard.press('Escape'); await p.waitForTimeout(50); is('An empty one is none', [await log(), await p.locator('.in-canvas-note').count()], [[], 2]);
      await p.locator('[data-note=n1] textarea').fill('Because'); await p.click('.in-canvas-size'); await p.locator('[data-note=n1] textarea').blur(); is('Other words on a note', (await log()).map((n) => [n.id, n.text]), [['n1', 'Because']]);
      await p.locator('[data-note=n1]').getByLabel('Take this note away').click(); is('A note goes away', await log(), ['n1']);
      const before = await size(); await p.keyboard.down('Control'); await p.mouse.move(400, 300); await p.mouse.wheel(0, -100); await p.keyboard.up('Control'); await p.waitForTimeout(50); is('Ctrl and the wheel zoom', parseInt(await size()) > parseInt(before), true); await p.click('[aria-label="Reset the view"]');
      await p.click('[aria-label="Add a note"]'); await p.keyboard.type('Half'); await p.evaluate(() => { window.STILL = true; document.querySelector('.in-canvas-title').click(); }); await p.waitForTimeout(50);
      is('Without onMove you can only look, but you finish what you were writing', await p.$$eval('.in-canvas-note textarea', (l) => l.map((e) => [e.value, e.readOnly])), [['Larger', true], ['Half', false]]); await p.keyboard.type(' way'); await p.keyboard.press('Escape'); await p.waitForTimeout(50); is('And it is kept', (await log()).map((x) => x.text), ['Half way']);
      is('A page is shut in', await p.getAttribute('.in-canvas iframe', 'sandbox'), 'allow-scripts');
    },
    async () => {
      const p = await open(`h(function () {
        const [show, setShow] = React.useState(true), [ids, setIds] = React.useState(['a', 'b', 'c']);
        window.shut = () => ReactDOM.flushSync(() => setShow(false));
        return show && h('div', { style: { height: 600, display: 'flex' } }, h(Intent.Canvas, {
          notes: ids.map((id, i) => ({ id, who: 'You', text: 'Before', x: i * 240, y: 0 })),
          onInteraction: b => window.busy = b, onMove: (...a) => window.moves.push(a),
          onNote: () => new Promise((resolve, reject) => { window.rejectEdit = reject; }),
          onDrop: id => setIds(old => old.filter(x => x !== id))
        }));
      })`, 1200, 'window.moves = []');
      await p.clock.install();
      const move = id => p.locator(`[data-note=${id}] button`).first().press('ArrowRight');
      await move('a');
      await p.locator('[data-note=a] .in-canvas-drop').click();
      await p.clock.fastForward(600);
      is('Deleting a note cancels its keyboard move and releases the board', await p.evaluate(() => [moves, busy]), [[], false]);
      await p.locator('[data-note=b] textarea').fill('Edited');
      await p.locator('[data-note=b] .in-canvas-drop').click();
      await p.locator('[data-note=b]').waitFor({ state: 'detached' });
      await p.evaluate(() => rejectEdit());
      await p.waitForFunction(() => !window.busy, null, { timeout: 2000 });
      is('A late refused edit of a deleted note leaves the board free', await p.evaluate(() => busy), false);
      await p.click('[aria-label="Add a note"]');
      const draft = p.locator('[data-note=new] textarea');
      await draft.fill('Draft'); await draft.blur();
      await draft.fill(''); await draft.blur();
      await draft.waitFor({ state: 'detached' });
      await p.evaluate(() => rejectEdit());
      await p.waitForFunction(() => !window.busy, null, { timeout: 2000 });
      is('A late refused save of a discarded new note releases the board', await p.evaluate(() => busy), false);
      await move('c'); await move('c');
      await p.evaluate(() => shut());
      is('Closing saves the last keyboard position immediately', await p.evaluate(() => moves), [['c', 20, 0]]);
      await p.clock.fastForward(600);
      is('The timer does not save it twice', await p.evaluate(() => moves.length), 1);
    },
    async () => {
      const p = await open(`h(function () {
        const [v, set] = React.useState(1);
        window.update = (n) => ReactDOM.flushSync(() => set(n));
        const ids = v < 4 ? ['a', 'b', 'c'] : v === 4 ? ['a', 'c'] : ['d'];
        return h('div', { style: { height: 600, display: 'flex' } }, h(Intent.Canvas, {
          revision: v, onInteraction: b => window.busy = b, onScreenRemoved: (...a) => window.gone = a,
          screens: ids.map(id => ({ id, title: id + v, src: 'about:blank', x: { a: 0, b: 500, c: 850, d: 3000 }[id] + 240*v, y: 120*v, w: 240, h: 300 })),
          notes: v === 5 ? [] : [{ id: 'n', who: 'You', text: 'Before', x: 240*v, y: 120*v }],
          onMove: (...a) => { window.moved = a; }, onNote: n => new Promise((resolve, reject) => { window.save = resolve; window.fail = reject; window.text = n.text; })
        }));
      })`);
      const screen = (title) => p.getByRole('button', { name: title, exact: true }).locator('..').boundingBox();
      const state = () => p.evaluate(() => [window.busy, document.querySelector('.in-canvas-title').textContent]);
      await p.click('[aria-label=Larger]');
      await p.mouse.move(50, 25); await p.mouse.down(); await p.mouse.move(85, 40); await p.mouse.up();
      const before = await screen('b1');
      await p.mouse.move(before.x + 10, before.y + 10); await p.mouse.down();
      await p.evaluate(() => update(2));
      is('A revision waits for the drag', await state(), [true, 'a1']);
      await p.mouse.move(before.x + 60, before.y + 35); await p.mouse.up();
      await p.waitForSelector('iframe[title=b2]');
      const after = await screen('b2');
      is('The moved screen stays put at the same zoom', [Math.round(after.x - before.x), Math.round(after.y - before.y), after.width, await p.evaluate(() => moved[0])], [50, 25, before.width, 'b']);
      await p.locator('textarea').fill('After');
      await p.evaluate(() => { update(3); update(4); });
      is('A draft holds both revisions', [await state(), await p.locator('textarea').inputValue()], [[true, 'a2'], 'After']);
      await p.keyboard.press('Escape');
      is('Saving holds the revision too', [await state(), await p.evaluate(() => window.text)], [[true, 'a2'], 'After']);
      await p.evaluate(() => fail());
      is('A failed save keeps the draft for retry', [await state(), await p.locator('textarea').inputValue()], [[true, 'a2'], 'After']);
      await p.locator('textarea').focus(); await p.keyboard.press('Escape');
      await p.evaluate(() => save());
      await p.waitForSelector('iframe[title=c4]');
      const c = await screen('c4'), box = await p.locator('.in-canvas').boundingBox();
      is('The closest survivor is centered at the same zoom', [await state(), await p.evaluate(() => gone), c.width, Math.round(c.x + c.width / 2), Math.round(c.y + c.height / 2)], [[false, 'a4'], ['b', 'c'], before.width, box.x + box.width / 2, box.y + box.height / 2]);
      await p.evaluate(() => update(5));
      is('All new screens return to overview', [await p.evaluate(() => gone), await p.innerText('.in-canvas-size')], [['c', null], '100%']);
    },
    async () => {
      const p = await open(`h(function () { const s = React.useState('# One\\n\\nTwo words\\n\\nThree'), m = React.useState('edits'), k = React.useState(false); window.LOG = window.LOG || []; window.MODE = m[1]; window.NOW = s[0]; window.SET = s[1];
        const v = (t, i) => /^# /.test(t) ? h('h2', { key: i }, t.slice(2)) : h('p', { key: i }, t), w = (e) => (e.localName === 'h2' ? '# ' : '') + e.innerHTML.replace(/\u200b|<br>/g, '').trim();
        return h(Intent.Document, { label: 'D', text: s[0], read: (t) => t.split(/\\n\\n+/).filter(Boolean).map((x, i) => ({ text: x, view: v(x, i) })), write: w, join: (t, l) => l.map((x) => x.text).join('\\n\\n'), edits: m[0] === 'edits', picking: m[0] === 'picking', keep: k[0], onPiece: (x) => { LOG.push(x); k[1](!!x); }, onChange: s[1] }); })`);
      p.setDefaultTimeout(4000); const md = p.locator('.in-doc-md'), kids = () => md.evaluate((e) => [...e.children].map((c) => c.outerHTML.replace(/\u200b/g, '').replace(/ data-\w+="[^"]*"/g, ''))), now = async () => { await p.waitForTimeout(320); return p.evaluate(() => NOW); }, K = (k) => p.keyboard.press(k), T = (t) => p.keyboard.type(t), box = () => md.evaluate((e) => [...e.children].map((c) => c.getBoundingClientRect().top)), log = () => p.evaluate(() => LOG.splice(0)), start = async (t) => { await p.waitForTimeout(300); await p.evaluate((t) => SET(t), t); await p.waitForTimeout(30); await md.locator(':scope > *').last().click(); await K('End'); };
      await p.evaluate(() => MODE('')); await p.waitForTimeout(50); const a = await box(); await p.evaluate(() => MODE('edits')); await p.waitForTimeout(50); await md.locator('p').first().click(); is('Nothing moves when you begin to write', await box(), a); await K('End'); await T('!'); is('What you type is there at once, and told a little later', [(await kids())[1], await now()], ['<p>Two words!</p>', '# One\n\nTwo words!\n\nThree']);
      await K('Enter'); await T('More'); is('Enter begins a paragraph', await now(), '# One\n\nTwo words!\n\nMore\n\nThree'); await K('ControlOrMeta+z'); await K('ControlOrMeta+z'); await K('ControlOrMeta+z'); is('Undo goes back', await now(), '# One\n\nTwo words\n\nThree'); await K('ControlOrMeta+Shift+z'); is('And again', await now(), '# One\n\nTwo words!\n\nThree');
      await start('One'); await K('Enter'); await T('# Big'); await K('Enter'); await T('- a'); await K('Enter'); await T('b'); await K('Tab'); await K('Enter'); await K('Enter'); await K('Enter'); await T('> said'); await K('Enter'); await K('Enter'); await T('```'); await T('x'); await K('Enter'); await T('y');
      is('Signs become what they mean', await kids(), ['<p>One</p>', '<h2>Big</h2>', '<ul><li>a<ul><li>b</li></ul></li></ul>', '<blockquote><p>said</p></blockquote>', '<pre><code>x\ny</code></pre>']);
      await K('Enter'); await K('Enter'); await T('out'); is('An empty line at its end leaves the code', (await kids()).slice(-2), ['<pre><code>x\ny\n</code></pre>', '<p>out</p>']); await K('Home'); await K('Backspace'); is('A paragraph does not run into code', (await kids()).length, 6);
      await start('One'); await K('Enter'); await T('- '); await K('Backspace'); is('Backspace takes the list away again', await kids(), ['<p>One</p>', '<p><br></p>']); await K('Backspace'); await T('!'); is('And then the line', await kids(), ['<p>One!</p>']);
      await start('a **b'); await T('** c *d* `e` ~~f~~ 2 * 3 * 4'); is('Signs around words too, and not every star', await kids(), ['<p>a <strong>b</strong> c <em>d</em> <code>e</code> <s>f</s> 2 * 3 * 4</p>']);
      await start('One two three'); await K('Home'); for (let i = 0; i < 7; i++) await K('Shift+ArrowRight'); await K('ControlOrMeta+b'); is('Bold', await kids(), ['<p><strong>One two</strong> three</p>']); is('The bar says so', await p.getByRole('button', { name: 'Bold' }).getAttribute('aria-pressed'), 'true');
      await K('ArrowRight'); for (let i = 0; i < 4; i++) await K('Shift+ArrowLeft'); await p.click('[aria-label=Italic]'); await p.click('[aria-label=Bold]'); is('One in another, and out again', await kids(), ['<p><strong>One</strong><em> two</em> three</p>']);
      await K('ControlOrMeta+k'); await p.getByLabel('Address').fill('javascript:alert(1)'); await K('Enter'); is('No address that runs something', await md.locator('a').count(), 0); await K('ControlOrMeta+k'); await p.getByLabel('Address').fill('a.example/b'); await K('Enter'); is('A link', await md.locator('a').first().getAttribute('href'), 'https://a.example/b');
      await start('One'); await K('Enter'); await T('/ta'); is('A list opens where you write', await p.locator('.in-doc-slash [role=option]').allInnerTexts(), ['Table']); await K('Enter'); await T('A'); await K('Tab'); await T('B'); is('A table', (await md.locator('th').allInnerTexts()).map((x) => x.trim()), ['A', 'B', '']); await md.locator('td').last().click(); await K('Tab'); is('Tab after its end makes a row', await md.locator('tr').count(), 4); await K('ArrowDown'); await T('After'); is('And down leaves it', (await kids()).pop(), '<p>After</p>');
      await T(' /nothing here'); is('A stroke in a sentence is only that', await p.locator('.in-doc-slash').count(), 0);
      const paste = (t) => p.evaluate((t) => { const d = new DataTransfer(); d.setData('text/plain', t); d.setData('text/html', '<img src=x onerror=alert(1)>'); document.querySelector('.in-doc-md').dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true })); }, t);
      await start('One two'); await K('ArrowLeft'); await K('ArrowLeft'); await K('ArrowLeft'); await paste('# T\n\nx'); is('What you paste comes in as words with their form', await kids(), ['<p>One </p>', '<h2>T</h2>', '<p>x</p>', '<p>two</p>']); await start('One'); await paste('<b onclick="x">y</b>'); is('And never as a page', (await kids())[0], '<p>One&lt;b onclick="x"&gt;y&lt;/b&gt;</p>');
      await start('One\n\nTwo\n\nThree'); await md.locator('p').nth(2).hover(); const g = await p.locator('.in-doc-grip button').boundingBox(), to = await md.locator('p').first().boundingBox(); await p.mouse.move(g.x + 5, g.y + 8); await p.mouse.down(); await p.mouse.move(g.x + 5, to.y + 2, { steps: 4 }); await p.mouse.up(); is('The handle moves a part', await now(), 'Three\n\nOne\n\nTwo'); is('And opens nothing then', await p.locator('.in-menu[popover]').count(), 0);
      await md.locator('p').nth(1).hover(); await p.locator('.in-doc-grip button').click(); await p.getByRole('menuitem', { name: 'Large title' }).click(); is('Pressed, it turns it into something else', await now(), 'Three\n\n# One\n\nTwo'); const e = await md.boundingBox(); await p.mouse.click(e.x + 200, e.y + e.height + 30); await T('Last'); is('Under the last line you go on', await now(), 'Three\n\n# One\n\nTwo\n\nLast');
      await md.locator('p').last().click(); await K('ControlOrMeta+a'); await K('Backspace'); is('Without words it says what to do', await md.locator('[data-hint]').getAttribute('data-hint'), 'Write, or press / for more'); await start('One'); await T(' more'); await p.evaluate(() => SET('Other')); await p.waitForTimeout(400); is('Words from elsewhere take the place', await kids(), ['<p>Other</p>']);
      await log(); await md.locator('p').dblclick({ position: { x: 12, y: 10 } }); await p.getByRole('button', { name: 'Write to the agent' }).click(); is('Marked words go to the agent when you say so', await log(), [{ text: 'Other', go: true }]);
      await p.evaluate(() => { SET('One\n\nTwo'); MODE('picking'); }); await p.waitForTimeout(50); await md.locator('p').nth(1).click(); is('A press chooses a part', await log(), [{ text: 'Two', go: true }]); is('And marks it', await md.locator('[data-on]').innerText(), 'Two'); await K('ArrowUp'); is('The keys go to the next', await log(), [{ text: 'One' }]); await K('Escape'); is('Escape leaves it', await log(), [null]);
    },
    async () => {
      const says = `<p id="a">A</p><script>onmessage = (e) => { document.title = JSON.stringify(e.data); if (e.data.on) for (const t of ['one', { intent: 'piece', text: 'x'.repeat(9000), path: 7, html: null, go: 'yes' }]) parent.postMessage(t, '*'); }; parent.postMessage({ intent: 'piece', text: 'early' }, '*'); parent.postMessage({ intent: 'ready' }, '*')</script>`;
      const p = await open(`h(function () { const s = React.useState(false); window.LOG = window.LOG || []; window.PICK = s[1]; return h('div', { style: { height: 200, display: 'flex' } }, h(Intent.Frame, { title: 'F', src: 'data:text/html,' + encodeURIComponent(${JSON.stringify(says)}), picking: s[0], onPiece: (x) => LOG.push(x) })); })`);
      await p.waitForTimeout(200); is('A page is not heard before you choose', await p.evaluate(() => LOG), []); await p.evaluate(() => PICK(true)); await p.waitForFunction(() => LOG.length); is('What it says is cut to size, and only words', await p.evaluate(() => LOG.map((x) => [x.text.length, x.path, x.html, x.go])), [[400, '7', '', false]]);
      await p.evaluate(() => { LOG.length = 0; window.postMessage({ intent: 'piece', text: 'not the page' }, '*'); }); await p.waitForTimeout(100); is('Another window is not heard', await p.evaluate(() => LOG), []);
    },
    async () => {
      const p = await open(`h(function () { const s = React.useState(false); return h('div', null, h('button', { id: 'under' }, 'Under'), h('div', { className: 'in-main' }, h(Intent.Workspace, { at: 'x', whole: s[0], onLeave: () => s[1](false), menu: h('p', { id: 'menu' }, 'Menu'), panel: { at: 'a', body: h('p', null, 'Talk'), foot: h('textarea', null) } }, h('button', { id: 'go', onClick: () => s[1](true) }, 'Large')))); })`);
      await p.click('#go'); const r = await p.locator('.in-work').boundingBox(), v = p.viewportSize(); is('The whole window', [r.x, r.y, r.width, r.height], [0, 0, v.width, v.height]); is('Without the menu, and nothing under it is reached', [await p.locator('#menu').count(), await p.locator('#under').evaluate((e) => e.inert)], [0, true]);
      await p.locator('textarea').press('Escape'); is('Escape in a field is for the field', await p.locator('[data-whole]').count(), 1); await p.locator('#go').press('Escape'); is('Elsewhere it goes back', [await p.locator('[data-whole]').count(), await p.locator('#under').evaluate((e) => e.inert)], [0, false]);
    },
    async () => {
      const p = await open(`h(function () { const pics = h(Intent.Pictures, { large: true, onOpen: () => {}, items: [{ id: 1, src: 'data:,' }, { id: 2, src: 'data:,' }] }), t = { title: 'a', state: 'todo' }; return h('div', null, pics, h(Intent.Talk, { messages: [{ text: pics }] }), h('div', { className: 'in-aside' }, h(Intent.Talk, { messages: [{ text: pics }] })), h('div', { className: 'in-path-detail' }, h(Intent.Talk, { messages: [{ text: pics }] })), h('div', { className: 'in-work-aside' }, h(Intent.Talk, { messages: [{ text: pics }] })),
        h(Intent.Flow, { items: [{ mine: true, text: pics }, { says: pics }] }), h(Intent.Start, { title: 'a', groups: [{ title: 'b', items: [{ text: pics }] }] }), h(Intent.Plan, { tickets: [{ ...t, stands: pics }] }), h(Intent.Plan, { small: true, tickets: [{ ...t, links: pics }] }), h(Intent.Markdown, null, pics)); })`);
      const looks = () => p.$$eval('.in-pictures', (l) => l.map((u) => { const s = getComputedStyle(u), li = u.children[0], c = getComputedStyle(li); return [s.paddingLeft, s.listStyleType, s.borderBottomWidth, li.offsetWidth, li.firstChild.offsetWidth, c.display, c.margin, c.padding, c.borderWidth].join(' '); }));
      for (const width of [1200, 390]) { await p.setViewportSize({ width, height: 800 }); const all = await looks(); is('Pictures keep their look in every part, at ' + width, [all.length, all.filter((x) => x !== all[0])], [11, []]); }
    },
    async () => {
      const p = await open(`h(function () { const pic = (w, t) => 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + t + '"/>'), s = React.useState({ at: null, items: [['wide', 3000, 900], ['tall', 1000, 6000], ['small', 90, 60], ['screen', 1440, 1000]].map(([id, w, t]) => ({ id, src: pic(w, t) })) }); window.LOG = window.LOG || []; window.SET = (o) => ReactDOM.flushSync(() => s[1]((x) => ({ ...x, ...(typeof o === 'function' ? o(x) : o) })));
        const at = (id) => { LOG.push(id); SET({ at: id }); }; return h('div', null, h('button', { id: 'other' }, 'Other'), h(Intent.Pictures, { items: s[0].items, onOpen: at }), h(Intent.LargePicture, { items: s[0].items, at: s[0].at, onAt: at, label: s[0].label })); })`);
      const D = 'dialog[open]', set = (o) => p.evaluate((o) => SET(o), o), drop = (id) => p.evaluate((id) => SET((x) => ({ items: x.items.filter((i) => i.id !== id) })), id), log = () => p.evaluate(() => LOG.splice(0)), name = () => p.getAttribute(D, 'aria-label'), on = () => p.evaluate(() => document.activeElement.dataset.picture || document.activeElement.getAttribute('aria-label') || document.activeElement.textContent);
      const size = async (id) => { await set({ at: id }); await p.locator(D + ' img:not([data-coming])').waitFor(); return p.evaluate(() => { const i = document.querySelector('dialog[open] img').getBoundingClientRect(), b = document.querySelector('.in-large-body'), d = b.parentNode.getBoundingClientRect(); return { w: Math.round(i.width), h: Math.round(i.height), scrolls: b.scrollHeight > b.clientHeight + 1, aside: b.scrollWidth > b.clientWidth, inside: d.left >= 0 && d.top >= 0 && d.right <= innerWidth && d.bottom <= innerHeight, all: i.left >= d.left && i.right <= d.right }; }); };
      const fine = { scrolls: false, aside: false, inside: true, all: true };
      is('Without at, nothing is there', await p.locator('dialog').count(), 0);
      is('A wide picture takes the width', await size('wide'), { w: 1166, h: 350, ...fine }); is('A small one is not made larger', await size('small'), { w: 90, h: 60, ...fine });
      const s = await size('screen'); is('A screen fits as a whole', [s.scrolls, s.inside, s.all, s.h > 650, Math.abs(s.w / s.h - 1.44) < .01], [false, true, true, true, true]);
      is('A long page keeps its width and scrolls', await size('tall'), { w: 1000, h: 6000, ...fine, scrolls: true });
      const top = () => p.$eval('.in-large-body', (e) => Math.round(e.scrollTop)); await p.keyboard.press('ArrowDown'); const one = await top(); await p.keyboard.press('End'); const end = await top(); await p.keyboard.press('Home'); is('The keys scroll it', [one, end > 5000, await top()], [40, true, 0]);
      await p.keyboard.press('End'); await set({ at: 'wide' }); is('Another one starts at its top', await top(), 0);
      await p.setViewportSize({ width: 390, height: 800 }); is('On a phone from side to side', [await size('wide'), await size('tall'), await size('small')], [{ w: 390, h: 117, ...fine }, { w: 390, h: 2340, ...fine, scrolls: true }, { w: 90, h: 60, ...fine }]); is('and no sideways scroll', await p.evaluate(() => [document.documentElement.scrollWidth, document.querySelector('dialog').getBoundingClientRect().width]), [390, 390]);
      await p.setViewportSize({ width: 1200, height: 800 }); await set({ at: null, label: 'Yours' }); await log();
      await p.click('[data-picture=tall]'); is('label says what they are', await name(), 'Yours: Screenshot 2 of 4'); await log();
      await drop('wide'); is('One before it is gone: you still see the same', [await name(), await log()], ['Yours: Screenshot 1 of 3', []]);
      await drop('tall'); await p.waitForTimeout(50); is('It is gone itself: you see the next, and the app knows', [await name(), await log(), await p.locator('dialog').count()], ['Yours: Screenshot 1 of 2', ['small'], 1]);
      await p.keyboard.press('ArrowRight'); await log(); await drop('screen'); await p.waitForTimeout(50); is('The last one is gone: you see the one before it, alone, and the focus is inside', [await name(), await log(), await p.locator(D + ' button').count(), await on()], ['Yours: Screenshot', ['small'], 1, 'Close']);
      await p.keyboard.press('ArrowRight'); is('Alone it goes nowhere', await log(), []);
      await p.keyboard.press('Escape'); is('The one that opened it is gone: the focus is at the one you ended at', [await log(), await on()], [[null], 'small']);
      await p.click('[data-picture=small]'); await log(); await drop('small'); await p.waitForTimeout(50); is('None is left: it closes', [await p.locator('dialog').count(), await log()], [0, [null]]);
      await set({ at: 'later' }); is('An id that is not there yet shows nothing, and asks nothing', [await p.locator('dialog').count(), await log()], [0, []]);
      await p.focus('#other'); await set({ at: 'x', items: [{ id: 'x' }, { id: 'y', busy: true }, { id: 'z', src: 'nowhere.png', label: 'Lost' }] }); const says = () => p.innerText('.in-large-body p');
      is('Without a src it says so', [await says(), await p.locator(D + ' img').count()], ['There is no picture to show here.', 0]); await p.keyboard.press('ArrowRight'); is('and so when it is on its way', await says(), 'This screenshot is on its way.');
      await p.keyboard.press('ArrowRight'); await p.getByRole('alert').getByText('This screenshot could not be loaded.').waitFor(); is('or cannot be loaded', [await name(), await p.locator(D + ' img').count()], ['Yours: Lost, 3 of 3', 0]);
      await p.keyboard.press('Escape'); is('Opened from elsewhere, the focus goes back there', await on(), 'Other');
    },
    async () => {
      const p = await open(`h(function () { const s = React.useState({ at: null, items: [] }); window.LOG = window.LOG || []; window.SET = (o) => ReactDOM.flushSync(() => s[1]((x) => ({ ...x, ...o }))); const at = (id) => { LOG.push(id); SET({ at: id }); };
        return h('div', null, h('button', { id: 'other' }, 'Other'), h(Intent.Pictures, { items: s[0].items, onOpen: at }), !s[0].off && h(Intent.LargePicture, { items: s[0].items, at: s[0].at, onAt: at })); })`);
      const D = 'dialog[open]', src = (w) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="50"/>`), some = (ids) => [...ids].map((id) => ({ id, src: src(80), label: id })), set = async (o) => { await p.evaluate((o) => SET(o), o); await p.waitForTimeout(30); };
      const shown = () => p.evaluate(() => document.querySelector('dialog[open] h2')?.textContent ?? null), log = () => p.evaluate(() => LOG.splice(0)), on = () => p.evaluate(() => document.activeElement.dataset.picture || document.activeElement.id), begin = async (ids, id) => { await set({ at: null }); await set({ items: some(ids) }); await p.click(`[data-picture=${id}]`); await log(); };
      await begin('abcd', 'b'); await set({ at: 'new' }); is('An id that is still to come waits, and is not undone', [await shown(), await log()], ['b', []]);
      await set({ items: some('cd') }); is('nor when the one you look at goes meanwhile', [await shown(), await log()], ['c', []]); await set({ items: [...some('cd'), ...some(['new'])] }); is('It shows when it is there', [await shown(), await log()], ['new', []]);
      await begin('abcde', 'c'); await set({ items: some('bde') }); is('One before it goes at the same time: you see the one that took its place', [await shown(), await log()], ['d', ['d']]);
      await begin('abcd', 'b'); await set({ items: some('axcd') }); is('Also when that one is new', [await shown(), await log()], ['x', ['x']]);
      await begin('abcd', 'b'); await set({ items: some('cd') }); is('Also at the start of the row', [await shown(), await log()], ['c', ['c']]);
      await begin('abcd', 'd'); await set({ items: some('bc') }); is('Without a next one it is the last', [await shown(), await log()], ['c', ['c']]);
      // a and b are on their way: nothing to press.
      const busy = (id) => ({ id, busy: true, label: id }); await set({ at: null }); await set({ items: [busy('a'), busy('b'), ...some('cde')] }); await p.click('[data-picture=e]'); await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowLeft'); await p.keyboard.press('Escape'); is('The focus goes to the one you ended at, also behind some that cannot be pressed', await on(), 'c');
      await set({ items: [...some('a'), busy('b'), busy('c'), ...some('de')] }); await p.click('[data-picture=a]'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Escape'); is('or to the one nearest to it', await on(), 'd');
      let asked = 0, there = false; await p.route('**/late.svg', (r) => { asked++; return there ? r.fulfill({ contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="70" height="50"/>' }) : r.fulfill({ status: 503, body: '' }); });
      await set({ items: [{ id: 'a', src: 'late.svg', label: 'a' }] }); await p.focus('#other'); await set({ at: 'a' }); await p.getByRole('alert').waitFor(); there = true; const before = asked; await p.keyboard.press('Escape'); await set({ at: 'a' });
      await p.locator(D + ' img:not([data-coming])').waitFor({ timeout: 3000 }).catch(() => {}); is('One that failed is tried again when you open it again', [asked > before, await p.locator(D + ' img').count(), await p.getByRole('alert').count()], [true, 1, 0]);
      const width = () => p.$eval(D + ' img:not([data-coming])', (e) => e.getBoundingClientRect().width).catch(() => null); await set({ items: [{ id: 'a', src: src(95), label: 'a' }] }); await p.waitForTimeout(100); is('A new src while it is open is shown at its own size', await width(), 95);
      await set({ items: [{ id: 'a', src: 'nowhere.png', label: 'a' }] }); await p.getByRole('alert').waitFor(); await set({ items: [{ id: 'a', src: src(85), label: 'a' }] }); await p.waitForTimeout(100); is('also after one that failed', [await p.getByRole('alert').count(), await width()], [0, 85]);
      await p.evaluate(() => { window.KEYS = []; document.addEventListener('keydown', (e) => KEYS.push(e.key)); }); await p.keyboard.down('Escape'); await p.keyboard.down('Escape'); const held = await p.evaluate(() => KEYS.splice(0)); await set({ off: true }); await p.keyboard.down('Escape'); is('When the part goes, it no longer listens', [held, await p.evaluate(() => KEYS)], [[], ['Escape']]);
    },
    async () => {
      const five = ['done', 'now', 'next', 'stopped', 'you'], p = await open(`h('div', null, h(Intent.Process, { label: 'All', again: 'Then again', steps: ${JSON.stringify(five)}.map((state) => ({ state, name: state, came: state === 'now' ? h(Intent.Process, { line: true, label: 'Inside', steps: [{ state: 'done', name: 'x' }, { state: 'stopped', name: 'y' }] }) : 'came' })) }), h('p', null, 'after'))`);
      const li = '.in-process > li', css = (e, k) => p.$$eval(e, (l, k) => l.map((x) => getComputedStyle(x)[k]), k), now = () => p.$$eval('[aria-current]', (l) => l.map((e) => [e.getAttribute('aria-current'), e.querySelector('.in-process-name').textContent]));
      is('Every state is said before the name', await p.$$eval(li, (l) => l.map((e) => e.children[0].textContent + e.children[1].textContent)), ['Done: done', '···Now: now', 'To come: next', 'Stopped: stopped', 'Waits for you: you', 'Then again']);
      is('Every state has a shape of its own', await p.$$eval(li, (l) => new Set(l.slice(0, 5).map((e) => { const m = e.firstChild, b = getComputedStyle(m, '::before'); return [m.querySelector('svg, .in-working')?.innerHTML, b.content, b.width, b.outlineStyle].join(); })).size), 5);
      is('The step it is at is the current one, also in a process inside a step', await now(), [['step', 'now'], ['step', 'y']]);
      is('No rule between the steps, and one that closes them', [await css(li, 'borderTopWidth'), await css(li, 'borderBottomWidth'), await css('.in-process', 'borderBottomWidth')], [Array(6).fill('0px'), Array(6).fill('0px'), ['1px']]);
      const ground = await css(li, 'backgroundColor'); is('Only the step that is now has a ground', ground.map((g) => g !== 'rgba(0, 0, 0, 0)'), [false, true, false, false, false, false]);
      const cdp = await p.context().newCDPSession(p); await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'active' }] });
      is('The sign of work can be read without colours', await p.$eval('[data-state=now] .in-working', (e) => [matchMedia('(forced-colors: active)').matches, getComputedStyle(e).color !== 'rgba(0, 0, 0, 0)']), [true, true]);
    },
    async () => {
      const step = "{ state: 'now', name: 'Fix', round: '2 of 3', by: 'Subagent', end: '6 min', back: 'Then back to Review' }", steps = `[{ state: 'done', name: 'Build', by: 'claude', end: '13:02', came: 'Committed' }, { state: 'done', name: 'Review' }, ${step}, { name: 'Open' }]`;
      const p = await open(`h('div', null, h(Intent.Process, { steps: ${steps} }), h('div', { id: 'box' }, h(Intent.Process, { line: true, label: 'Way', steps: ${steps}.map(({ end, ...s }) => s) })), h('div', { id: 'way' }, h(Intent.Process, { line: true, steps: [{ name: 'Build' }, { name: 'Open' }] })), h('div', { style: { display: 'flex' } }, h(Intent.Process, { line: true, label: 'In a row', steps: ${steps}.map(({ end, ...s }) => s) })))`);
      const line = '#box li', seen = (box) => p.$$eval(box + ' .in-process-name', (l) => l.filter((e) => e.getBoundingClientRect().width > 1).map((e) => e.textContent));
      is('In full it says who, when, what came of it and where it goes back to', await p.$$eval('.in-process > li', (l) => l.map((e) => e.innerText.replace(/\s+/g, ' ').trim())), ['Done: Build claude 13:02 Committed', 'Done: Review', '··· Now: Fix, round 2 of 3 Subagent 6 min Then back to Review', 'To come: Open']);
      is('On one line only the names and the round, and no room for a time', [await p.locator('.in-process-line .in-process-end').count(), await p.$$eval(line, (l) => l.map((e) => e.textContent)), await seen('#box')], [0, ['Done: Build', 'Done: Review', '···Now: Fix, round 2 of 3', 'To come: Open'], ['Build', 'Review', 'Fix, round 2 of 3', 'Open']]);
      const flat = () => p.$$eval(line, (l) => new Set(l.map((e) => { const b = e.getBoundingClientRect(); return Math.round(b.top + b.height / 2); })).size); is('It is one line', await flat(), 1);
      await p.evaluate(() => { for (const id of ['box', 'way']) document.getElementById(id).style.width = '260px'; });
      is('In a narrow place every mark stays, and the word of the step it is at', [await p.$$eval('#box .in-process-mark', (l) => l.filter((e) => e.getBoundingClientRect().width >= 16).length), await seen('#box'), await flat()], [4, ['Fix, round 2 of 3'], 1]);
      is('The others are still read out', (await p.locator('#box ol').ariaSnapshot()).match(/Build|Review|Open/g), ['Build', 'Review', 'Open']); is('A way that nothing is on keeps its words', await seen('#way'), ['Build', 'Open']);
      is('In a row of other things it has a width', await p.getByRole('list', { name: 'In a row' }).evaluate((e) => e.getBoundingClientRect().width > 300), true);
      await p.setViewportSize({ width: 390, height: 800 }); is('No sideways scroll on a phone', await p.evaluate(() => document.documentElement.scrollWidth), 390);
      const long = await open(`h('div', { style: { width: 150 } }, h(Intent.Process, { line: true, steps: [{ state: 'done', name: 'x' }, { state: 'you', name: 'A name that is much longer than its place', round: '2 of 3' }] }))`); is('A long name breaks and stays inside', await long.$eval('.in-process-line', (e) => e.scrollWidth <= 150), true);
      const odd = await open(`h('div', { style: { width: 334 } }, h(Intent.Process, { steps: [{ state: 'failed', name: 'Checks' }, { name: 'Review', end: '2 times, last at 14:20 by another subagent today' }] }), h('div', { id: 'none' }, h(Intent.Process, {}), h(Intent.Process, { steps: [] })))`);
      is('A state that is not known is read out, and never as one to come', await odd.$$eval('.in-process-mark', (l) => l.map((e) => [e.textContent, !!e.querySelector('svg')])), [['failed: ', true], ['To come: ', false]]);
      is('A long time leaves the name its place', await odd.locator('.in-process-name').nth(1).evaluate((e) => { const r = document.createRange(); r.selectNodeContents(e); return new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size; }), 1); is('Without steps there is nothing', await odd.$eval('#none', (e) => e.childElementCount), 0);
      const held = await open(`h(Intent.Process, { steps: [{ state: 'done', name: 'a' }, { state: 'you', name: 'b' }, { state: 'stopped', name: 'c' }] })`); is('Without one that is now, it is at the first that is held up', await held.$$eval('[aria-current=step] .in-process-name', (l) => l.map((e) => e.textContent)), ['b']);
    },
    // How long each step took, on one line. The first line has times, the second only keeps room for them. The full form is there to compare the look.
    async () => {
      const p = await open(`h(() => { const [t, set] = React.useState(['35m', undefined]); window.time = (a, b) => ReactDOM.flushSync(() => set([a, b])); const steps = (x) => [{ state: 'done', name: 'Build', end: x }, { state: 'done', name: 'Review', round: '2 of 3', end: x }, { state: 'now', name: 'Fix' }, { name: 'Open' }];
        return h('div', null, h('div', { id: 'some' }, h(Intent.Process, { line: true, label: 'Some', steps: steps(t[0]) })), h('div', { id: 'timed' }, h(Intent.Process, { line: true, timed: true, label: 'Timed', steps: steps(t[1]) })), h(Intent.Process, { steps: [{ state: 'done', name: 'Full', end: '35m' }] }), h('p', { id: 'after' }, 'after')); })`);
      const read = (id) => p.$$eval(`#${id} li`, (l) => l.map((e) => e.textContent)), none = ['Done: Build', 'Done: Review, round 2 of 3', '···Now: Fix', 'To come: Open'];
      is('A time is read after the state, the name and the round', await read('some'), ['Done: Build, 35m', 'Done: Review, round 2 of 3, 35m', '···Now: Fix', 'To come: Open']);
      is('Room for a time says nothing', await read('timed'), none);
      const look = (at) => p.locator(at).first().evaluate((e) => { const s = getComputedStyle(e); return [s.fontSize, s.color, s.fontWeight, s.fontVariantNumeric]; }); is('It looks as in the full form', await look('#some .in-process-end').catch(() => null), await look('.in-process > li > .in-process-end'));
      // Every place but that of the times themselves, and the line that fills what they leave.
      const places = () => p.$$eval('#t *', (l) => l.filter((e) => !e.closest('.in-heard') && !e.parentElement.matches('.in-process-end')).map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.width, r.height].map((x) => x.toFixed(2)); }).join());
      const names = (id) => p.$$eval(`#${id} .in-process-name`, (l) => l.filter((e) => e.getBoundingClientRect().width > 1).map((e) => e.firstChild.textContent));
      for (const width of [1100, 390, 320]) {
        await p.setViewportSize({ width, height: 800 }); await p.evaluate(() => time('9m', undefined)); const was = await places(), all = [];
        for (const t of ['35m', '2h 05m', '2d 4h', '126h 24m']) { await p.evaluate((x) => time(x, x), t); all.push(await places() === was && await p.locator('.in-process-line').getByText(t, { exact: true }).count() === 4); }
        is(`Nothing moves when a time comes or grows, ${width} wide`, all, Array(4).fill(true));
        is(`Every time has its name in front of it, on the same row, ${width} wide`, await p.$$eval('.in-process-line .in-process-end > span:last-child', (l) => l.map((e) => { const t = e.getBoundingClientRect(), n = e.closest('li').querySelector('.in-process-name').getBoundingClientRect(); return n.width > 1 && t.left >= n.right && Math.abs(t.top - n.top) < .1 && Math.abs(t.bottom - n.bottom) < .1; })), Array(4).fill(true));
        is(`Which names stay, ${width} wide`, [await names('some'), await names('timed')], [width > 500 ? ['Build', 'Review', 'Fix', 'Open'] : ['Build', 'Review', 'Fix'], ['Build', 'Review', 'Fix', 'Open']]);
        is(`Nothing runs out of its place, ${width} wide`, await p.$$eval('.in-process-line, .in-process-line *', (l) => l.filter((e) => !e.closest('.in-heard') && e.getBoundingClientRect().right > innerWidth + .5).length + document.documentElement.scrollWidth - innerWidth), 0);
      }
      const long = await open(`h('div', { style: { width: 150 } }, h(Intent.Process, { line: true, steps: [{ state: 'done', name: 'A name that is much longer than its place', end: 'a very long time, longer than its place' }, { state: 'now', name: 'x' }] }))`); is('A long time breaks and stays inside', await long.$eval('.in-process-line', (e) => [e.scrollWidth <= 150, !!e.querySelector('.in-process-end')]), [true, true]);
    },
    async () => {
      const p = await open(`h('div', null, ['open', 'draft', 'merged', 'closed', undefined].map((state, i) => h(Intent.PullRequest, { key: i, url: 'https://github.com/a/b/pull/' + i, name: 'b#' + i, state, says: i === 0 && 'Being checked', failed: i === 3 && 'It failed' }, i === 0 && '3 of 5', i === 0 && 'since 14:04')), h(Intent.PullRequest, { url: 'javascript:alert(1)', name: 'b#9', state: 'open' }))`);
      is('A pull request says how it stands after its name', await p.$$eval('.in-pr-link', (l) => l.map((e) => e.textContent)), ['b#0 open on GitHub', 'b#1 a draft on GitHub', 'b#2 merged on GitHub', 'b#3 closed on GitHub', 'b#4', 'b#9 open']);
      is('Each state has an icon of its own', await p.$$eval('.in-pr-link svg', (l) => [new Set(l.slice(0, 4).map((e) => e.innerHTML)).size, l.every((e) => e.childElementCount > 1)]), [4, true]);
      is('Open is green, merged and draft are grey, closed is red', await p.evaluate(() => { const c = (v) => { const e = document.body.appendChild(document.createElement('i')); e.style.color = 'var(--' + v + ')'; const s = getComputedStyle(e).color; e.remove(); return s; }, want = ['done-ink', 'ink-soft', 'ink-soft', 'failed-ink', 'ink-soft'].map(c); return [...document.querySelectorAll('.in-pr-link svg')].slice(0, 5).map((e, i) => getComputedStyle(e).color === want[i]); }), Array(5).fill(true));
      is('Then the words, each a piece of its own', await p.$eval('.in-pr', (e) => [...e.children].slice(1).map((x) => [x.tagName, x.textContent])), [['STRONG', 'Being checked'], ['SPAN', '3 of 5'], ['SPAN', 'since 14:04']]);
      is('No link that is not a page', [await p.$$eval('a', (l) => l.map((e) => [e.protocol, e.target])).then((l) => l.length === 5 && l.every((x) => x.join() === 'https:,_blank'))], [true]);
    },
    async () => {
      const place = `h(Intent.Place, { url: 'https://linear.app/a/document/b', size: 14 })`;
      const p = await open(`h('div', { style: { width: 296 } }, h(Intent.Contents, { groups: [[{ id: 'a', label: 'Design', icon: 'file-text', asks: 'Read it', end: ${place} }, { id: 'b', label: 'Stop a link', state: 'confirm', asks: 'Check it', current: true }, { id: 'c', label: 'Names', state: 'you', asks: 'Decide' }, { id: 'd', label: 'Tests', state: 'working', asks: 'Look at it' }], [{ id: 'e', label: 'Intent', icon: 'target', end: ${place} }, { id: 'f', label: 'Mail', state: 'done', current: true }, { id: 'g', label: 'Labs', state: 'you' }]] }))`);
      const row = p.locator('.in-nav-item'), look = (i, of, css) => p.look(of ? row.nth(i).locator(of).first() : row.nth(i), css), ground = (i) => look(i, '', 'backgroundColor');
      const { token, still } = p;
      const wait = await token('asks-ground'), here = await token('asks-fill'), over = await token('asks-over'), icon = await token('asks-icon'), clear = 'rgba(0, 0, 0, 0)';
      is('One that needs you and does not say for what has a plain mark', [await row.nth(6).getByRole('img', { name: 'Needs you' }).count(), await ground(6)], [1, clear]);
      is('What it asks is in the name of the link, after the state and the title', (await p.locator('.in-contents').ariaSnapshot()).match(/link "[^"]*"/g).slice(0, 4), ['link "Design Read it"', 'link "Finished Stop a link Check it"', 'link "Needs you Names Decide"', 'link "An agent works on it Tests Look at it"']);
      is('It shows what it asks and not the place; without it the place stays', [await row.nth(0).locator('.in-place').count(), await row.nth(4).locator('.in-place').count()], [0, 1]);
      is('The row has the colour, and more of it where you are', [await ground(0), await ground(1), await ground(2)], [wait, here, wait]);
      is('Where you are is also heavier', [await look(0, '.in-nav-label', 'fontWeight'), await look(1, '.in-nav-label', 'fontWeight')], ['400', '500']);
      is('An icon and a state take the colour', [await look(0, '.in-icon', 'color'), await look(1, '.in-path-mark .in-icon', 'color')], [icon, icon]); is('The sign of work stays blue', (await look(3, '.in-working', 'backgroundImage')).includes(await token('active-over')), true);
      is('The word has the ink of asks, a weight heavier', [await look(0, '.in-nav-asks', 'color'), await look(0, '.in-nav-asks', 'fontWeight')], [await token('asks-ink'), '500']);
      is('A row that asks nothing is as it was', [await ground(4), await ground(5), await look(4, '.in-icon', 'color'), await row.nth(4).evaluate((e) => e.classList.contains('is-asking'))], [clear, await token('fill'), await token('ink-soft'), false]);
      for (const [i, want] of [[0, over], [1, here]]) { await row.nth(i).hover(); await still(); is('Under the pointer it keeps its colour, and where you are stays the strongest, row ' + i, await ground(i), want); }
      await p.keyboard.press('Tab'); is('The focus ring has the ink of asks', [await p.evaluate(() => document.activeElement.matches('.in-nav-item.is-asking')), await look(0, null, 'outlineColor')], [true, await token('asks-ink')]);
      await row.nth(4).hover(); await still(); is('Another row has the plain ground under the pointer', await ground(4), await token('hover')); is('The three grounds differ', new Set([wait, here, over]).size, 3);
    },
    async () => {
      const p = await open(`h('div', { style: { width: 320 } }, h(Intent.Team, { groups: [{ items: [{ id: 1, title: 'Orchestrator', lead: true, state: 'talk', current: true, asks: 'Needs you', end: '2 min', items: [{ id: 2, title: 'Tell the owner', works: true, asks: 'Needs you' }, { id: 3, title: 'Review', works: true, end: '3 min' }], past: { label: 'Finished', items: [] } }] }, { title: 'Yours', items: [{ id: 4, title: 'Tests', state: 'talk', asks: 'Needs you' }, { id: 5, title: 'Import', state: 'talk' }] }] }))`);
      const line = (t) => p.locator('a.in-team-line', { hasText: t }), [wait, over, here, icon] = await Promise.all(['asks-ground', 'asks-over', 'asks-fill', 'asks-icon'].map(p.token));
      is('A line that waits for you has the ground, also under another; where you are has more', [await p.look(line('Tests')), await p.look(line('Tell')), await p.look(line('Orch'))], [wait, wait, here]);
      const sign = (t) => p.look(line(t).locator('.in-working'), 'backgroundImage'); is('Its icon has the colour, and the sign of work stays blue', [await p.look(line('Tests').locator('svg'), 'color'), await sign('Tell') === await sign('Review')], [icon, true]);
      is('What it asks is in its name, instead of the time', (await p.locator('.in-team').ariaSnapshot()).match(/link "[^"]*"/g), ['link "Orchestrator Needs you"', 'link "Works Tell the owner Needs you"', 'link "Works Review 3 min"', 'link "Tests Needs you"', 'link "Import"']);
      is('A line that asks nothing is plain', [await p.look(line('Import')), await p.look(line('Import').locator('svg'), 'color')], ['rgba(0, 0, 0, 0)', await p.token('ink-soft')]);
      for (const [t, want] of [['Tests', over], ['Tell', over], ['Orch', here], ['Import', await p.token('hover')]]) { await line(t).hover(); await p.still(); is('Under the pointer: ' + t, await p.look(line(t)), want); }
    },
    async () => {
      const long = 'A title that is much too long for the line that it stands in', p = await open(`h('div', { style: { width: 320 } }, h(Intent.Team, { groups: [{ items: [{ id: 1, title: '${long}', works: true, since: Date.now() - 60000, end: 'no', size: 142000 }, { id: 2, title: '${long}', asks: 'Needs you', size: 57200 }, { id: 3, title: '${long}', state: 'stopped', end: 'Stopped', size: 9100 }, { id: 4, title: 'None', state: 'talk' }] }] }), h('p', null, [-1, 0, 999, 1000, 1499, 1500, 999499, 999500, 1000000, 1249999, 12000000, null, undefined, NaN, Infinity, '5'].map((tokens, i) => h('i', { key: i }, h(Intent.ContextSize, { tokens })))))`);
      is('How much is in a context, in whole thousands, and nothing when it is not known', await p.$$eval('p > i', (l) => l.map((e) => e.textContent)), ['<1k', '<1k', '<1k', '1k', '1k', '2k', '999k', '1M', '1M', '1.2M', '12M', '', '', '', '', '']);
      is('It says what it is, also to the pointer', await p.$$eval('p [data-slot=in-context-size]', (l) => [l[0], l[3]].map((e) => [e.title, e.getAttribute('aria-label')])), ['less than 1k', '1k'].map((n) => Array(2).fill(`${n} tokens in its context`)));
      is('In a line it is last in the name, also while it works', (await p.locator('.in-team').ariaSnapshot()).match(/link "[^"]*"/g), [`Works ${long} 142k tokens in its context`, `${long} Needs you 57k tokens in its context`, `${long} Stopped 9k tokens in its context`, 'None'].map((n) => `link "${n}"`));
      is('All end at the same place, inside the line, and the title gives way', await p.$$eval('.in-team-line', (l) => l.slice(0, 3).map((a) => { const t = a.querySelector('.in-team-title'), end = a.lastElementChild; return [end.dataset.slot, Math.round(a.getBoundingClientRect().right - end.getBoundingClientRect().right), a.offsetHeight, a.scrollWidth <= a.clientWidth, t.scrollWidth > t.clientWidth]; })), Array(3).fill(['in-context-size', 16, 32, true, true]));
    },
    async () => {
      const ask = "ask: { label: 'Decide', href: '#ask' }", p = await open(`h(Intent.Board, { tiles: { title: 'Running', items: [{ id: 't', card: true, title: 'Tile', href: '#t', ${ask} }] }, lanes: [{ id: 'l', title: 'Lane', items: [{ id: 'c', card: true, title: 'Card', href: '#c', text: 'x', over: 'P', mark: h(Intent.Status, null, 'Paused'), blocks: [{ id: 1, title: 'one', state: 'working' }], ${ask} }, { id: 'n', card: true, text: 'A plan', ${ask} }, { id: 'q', card: true, title: 'Quiet', href: '#q' }, { id: 's', state: 'confirm', title: 'Step', href: '#s', ${ask} }, { id: 'w', state: 'you', title: 'Plain', href: '#w' }] }] })`);
      const li = (t) => p.locator('.in-board li', { hasText: t }).first(), [wait, over, icon, page] = await Promise.all(['asks-ground', 'asks-over', 'asks-icon', 'ground'].map(p.token)), clear = 'rgba(0, 0, 0, 0)';
      is('What asks has the ground, in a tile, on a card and in a line', await Promise.all(['Tile', 'Card', 'A plan', 'Step'].map((t) => p.look(li(t)))), Array(4).fill(wait));
      is('What does not ask is plain', [await p.look(li('Quiet')), await p.look(li('Plain')), await p.look(li('Plain').locator('.in-path-mark'), 'color')], [clear, clear, await p.token('ink-faint')]);
      is('The mark has the colour, and a state at rest stands on the ground of the page there', [await p.look(li('Step').locator('.in-path-mark'), 'color'), await p.look(li('Card').locator('[data-tone=idle] > .in-status-word'))], [icon, page]);
      is('What it asks is a link that says about what', await p.$$eval('a.in-status', (l) => l.map((e) => [e.getAttribute('aria-label'), getComputedStyle(e.lastChild).textDecorationLine, getComputedStyle(e.lastChild).backgroundColor])), ['Decide: Tile', 'Decide: Card', 'Decide', 'Decide: Step'].map((n) => [n, 'underline', clear]));
      is('In a tile it stands under the title, not at the end', await li('Tile').evaluate((e) => Math.abs(e.querySelector('.in-status').getBoundingClientRect().left - e.querySelector('.in-board-link').getBoundingClientRect().left) < 1), true);
      for (const [t, want] of [['Card', over], ['Tile', over], ['A plan', wait], ['Step', wait], ['Quiet', await p.token('hover')]]) { await li(t).hover({ position: { x: 5, y: 5 } }); await p.still(); is('Under the pointer: ' + t, await p.look(li(t)), want); }
      const word = li('Step').locator('.in-status-word'); await word.hover(); await p.still(); is('Under the pointer what it asks has no box', await p.look(word), clear);
      await p.focus('[data-card=c]'); await p.keyboard.press('ArrowDown'); is('Arrows reach what a card without a title asks', await p.evaluate(() => document.activeElement.textContent), 'Decide');
      await p.keyboard.press('ArrowUp'); is('The focus ring of a card has the ink of asks', await li('Card').locator('.in-board-link').evaluate((e) => getComputedStyle(e, '::after').outlineColor), await p.token('asks-ink'));
    },
    async () => {
      const p = await open(`h('div', null, h(Intent.Path, { steps: [{ state: 'you', title: 'A', proof: 'web#4' }, { state: 'you', title: 'B', question: 'Which?', current: true, actions: h('button', null, 'Go') }, { state: 'you', number: 3, title: 'C' }, { state: 'ready', title: 'D' }, { state: 'working', title: 'E' }] }), h(Intent.Decision, { open: true, when: 'now', title: 'Open one' }), h(Intent.Decision, { open: true, title: 'No time' }), h(Intent.Decision, { when: 'then', title: 'Decided one' }))`);
      const step = p.locator('.in-path-step'), dec = p.locator('.in-decision'), [wait, here, icon] = await Promise.all(['asks-ground', 'asks-fill', 'asks-icon'].map(p.token)), clear = 'rgba(0, 0, 0, 0)';
      is('A step that waits for you has the ground, more of it where you are', await Promise.all([0, 1, 2, 3, 4].map((i) => p.look(step.nth(i)))), [wait, here, wait, clear, await p.token('active-wash')]);
      is('Its mark is not that of a step that is ready', await step.nth(0).locator('svg').innerHTML() !== await step.nth(3).locator('svg').innerHTML(), true);
      await p.keyboard.press('Tab'); is('A button in it has the ring in the ink of asks', await p.evaluate(() => [document.activeElement.textContent, getComputedStyle(document.activeElement).outlineColor]), ['Go', await p.token('asks-ink')]);
      is('Its mark has the colour, and its name', [await step.nth(0).getByRole('img', { name: 'Needs you' }).count(), await p.look(step.nth(0).locator('svg'), 'color'), await p.look(step.nth(3).locator('svg'), 'color')], [1, icon, await p.token('ink-faint')]);
      is('It always has a word, also with a proof', await p.$$eval('.in-path-step.is-asking', (l) => l.map((e) => e.innerText.replace(/\s+/g, ' '))), ['A Needs you, web#4', 'B Which? Go', '3 C Needs you']);
      is('An open decision has the ground and the word; without the word it is plain', [await p.look(dec.nth(0)), await dec.nth(0).locator('.in-status').innerText(), await p.look(dec.nth(1)), await p.look(dec.nth(2))], [wait, 'Open', clear, clear]);
      is('What is decided stands on the green one', await p.look(dec.nth(2).locator('.in-status-word')), await p.token('done-ground'));
    },
    async () => {
      const p = await open(`h('div', null, ['idle', 'done', 'fail', 'running', 'you'].map((t) => h(Intent.Status, { key: t, tone: t }, t)), h(Intent.Status, { tone: 'you', href: '#x' }, 'Decide'))`), word = (t) => p.locator('.in-status-word', { hasText: t });
      const states = [['idle', 'fill', 'ink-soft'], ['done', 'done-ground', 'done-ink'], ['fail', 'failed-ground', 'failed-ink'], ['you', 'asks-ground', 'asks-ink']], tokens = (l) => Promise.all(l.map(p.token));
      for (const [t, ground, ink] of states) is(`The word of ${t} stands on its colour`, [await p.look(word(t)), await p.look(word(t), 'color')], await tokens([ground, ink]));
      is('Nothing but the word and the sign of work is drawn', await p.$$eval('.in-status', (l) => l.map((e) => [...e.children].map((x) => x.classList[0]).join())), ['in-status-word', 'in-status-word', 'in-status-word', 'in-working,in-status-word', 'in-status-word', 'in-status-word']);
      is('What works has its ground behind the time, and its word beside it', [await p.look(word('running')), await p.look(word('running'), 'color')], ['rgba(0, 0, 0, 0)', await p.token('active-ink')]);
      await word('Decide').hover(); await p.still(); is('A link has more of it under the pointer', await p.look(word('Decide')), await p.token('asks-over'));
    },
    async () => {
      const p = await open(`h('div', null, ...[{}, { current: true }, { source: h(Intent.Source, { url: 'https://github.com/a/b/pull/1' }, 'b#1') }, { current: true, source: h(Intent.Source, { url: 'https://github.com/a/b/pull/2' }, 'b#2') }].map((x, i) => h(Intent.Row, { key: i, title: 'Row', status: h(Intent.Status, null, 'Resting'), ...x })), h(Intent.Row, { title: 'All', current: true, status: ['done', 'fail', 'you'].map((t) => h(Intent.Status, { key: t, tone: t }, t)) }))`);
      const row = p.locator('.in-row'), word = (i) => p.look(row.nth(i).locator('.in-status-word').first()), [page, fill, hover] = await Promise.all(['ground', 'fill', 'hover'].map(p.token));
      is('A state at rest has the fill, and in a chosen row the ground of the page', await Promise.all([0, 1, 2, 3].map(word)), [fill, page, fill, page]); is('A chosen row has the fill, also with a source', [await p.look(row.nth(1)), await p.look(row.nth(3))], [fill, fill]);
      is('The other states have more of their colour in a chosen row', await row.nth(4).locator('.in-status-word').evaluateAll((l) => l.map((e) => getComputedStyle(e).backgroundColor)), await Promise.all(['done-fill', 'failed-fill', 'asks-fill'].map(p.token)));
      for (const i of [0, 2]) { await row.nth(i).hover(); await p.still(); is('Under the pointer the word still stands on something, row ' + i, [await p.look(row.nth(i)), await word(i)], [hover, page]); }
    },
    async () => {
      const at = (s) => `new Date(2026, 11, 24, 12).getTime() - ${s} * 1000`, p = await open(`h('div', null, ${[42, 60, 3599, 3600, 7200, 86400 * 5].map((s) => `h(Intent.Status, { key: ${s}, tone: 'running', since: ${at(s)} })`).join()}, h(Intent.Status, { tone: 'running', since: ${at(540)} }, 'Step 2'), h(Intent.Status, { tone: 'running' }, 'Step 3'), h(Intent.Status, { tone: 'running' }), h(Intent.Row, { title: 'Import', status: h(Intent.Status, { tone: 'running', since: ${at(540)} }) }))`, 1200, 'Date.now = () => new Date(2026, 11, 24, 12).getTime();');
      is('What works is read out with its time, in whole words', (await p.locator('#t').ariaSnapshot()).split('\n').map((l) => l.trim().replace(/^- (text: )?/, '')), ['less than a minute', '1 minute', '59 minutes', '1 hour', '2 hours', '5 days', '9 minutes'].map((t) => `img "Works for ${t}"`).concat('Step 2 Step 3', 'img "Works"', 'link "Import Works for 9 minutes":', '/url: "#"', 'Import', 'img "Works for 9 minutes"'));
    },
    async () => {
      const p = await open(`h('div', null, ['idle', 'done', 'fail', 'you'].map((t) => h(Intent.Status, { key: t, tone: t }, 'It is ' + t)), h(Intent.Status, { tone: 'running', since: Date.now() - 540000 }))`, 1200, undefined, { forcedColors: 'active' });
      is('Without colours every state still has its word or its time', await p.$$eval('.in-status', (l) => l.map((e) => { const x = e.querySelector('.in-status-word, .in-working'), probe = document.body.appendChild(document.createElement('i')); probe.style.color = 'CanvasText'; const same = getComputedStyle(x).color === getComputedStyle(probe).color; probe.remove(); return [x.innerText, same, x.offsetWidth > 0]; })), ['It is idle', 'It is done', 'It is fail', 'It is you', '9m'].map((t) => [t, true, true]));
    },
    async () => {
      const src = `h(Intent.Source, { url: 'https://github.com/acme/web/pull/415' }, 'web#415')`, all = `meta: 'web, api', status: h(Intent.Status, { tone: 'you' }, '1 question'), reason: 'Do we store names?', age: '4m', href: '#row'`;
      const p = await open(`h('div', null, h(Intent.Row, { title: 'Invite links', ${all} }), h(Intent.Row, { title: 'Invite links', ${all}, source: ${src} }), h(Intent.Row, { title: 'A long name that says all of what is in here, and then a little more, so that it fills its place', ${all}, source: ${src} }))`);
      is('A row without a source is one link, as it was', await p.locator('.in-row').first().evaluate((e) => { const c = e.cloneNode(true); for (const x of [c, ...c.querySelectorAll('[data-slot]')]) { x.className = x.dataset.slot; delete x.dataset.slot; delete x.dataset.tone; } return c.outerHTML; }), '<a href="#row" class="in-row"><span class="in-row-main"><span class="in-row-title">Invite links</span><span class="in-row-meta">web, api</span></span><span class="in-row-status"><span class="in-status"><span class="in-status-word">1 question</span></span></span><span class="in-row-reason">Do we store names?</span><span class="in-row-age">4m</span></a>');
      is('With one there are two links, and none in the other', await p.locator('.in-row').nth(1).evaluate((e) => [e.tagName, [...e.querySelectorAll('a')].map((a) => a.textContent), e.querySelectorAll('a a').length]), ['DIV', ['Invite links', 'web#415'], 0]);
      is('It is read out in order', await p.locator('.in-row').nth(1).evaluate((e) => { const l = [], w = document.createTreeWalker(e, 4); while (w.nextNode()) l.push(w.currentNode.data); return l; }), ['Invite links', 'web, api', 'web#415', '1 question', 'Do we store names?', '4m']);
      for (const width of [1440, 1000, 390]) {
        await p.setViewportSize({ width, height: 800 });
        is(`The columns of all rows line up at ${width}`, await p.evaluate(() => { const l = [...document.querySelectorAll('.in-row')].map((r) => ['.in-row-title', '.in-row-status', '.in-row-reason', '.in-row-age'].map((q) => Math.round(r.querySelector(q).getBoundingClientRect().left))); return l.every((x) => x.join() === l[0].join()); }), true);
        is(`The source is whole and the page does not scroll at ${width}`, await p.evaluate(() => [[...document.querySelectorAll('.in-source span')].every((e) => e.scrollWidth <= e.clientWidth), document.documentElement.scrollWidth <= innerWidth]), [true, true]);
        // What a press lands on, over the whole row.
        is(`A press lands on the source there, and on the row everywhere else, at ${width}`, await p.locator('.in-row').nth(1).evaluate((e) => { const r = e.getBoundingClientRect(), on = (x, y) => document.elementFromPoint(x, y).closest('a')?.textContent, mid = (q) => { const b = e.querySelector(q).getBoundingClientRect(); return on(b.left + b.width / 2, b.top + b.height / 2); }; return [mid('.in-source'), mid('.in-row-title'), mid('.in-row-meta'), mid('.in-status'), mid('.in-row-reason'), mid('.in-row-age'), on(r.left + 2, r.top + 2), on(r.right - 2, r.bottom - 3)]; }), ['web#415', ...Array(7).fill('Invite links')]);
        is(`The source is high enough for a finger at ${width}`, await p.$$eval('.in-source', (l) => l.every((e) => e.offsetHeight >= 24)), true);
      }
      await p.setViewportSize({ width: 1440, height: 800 }); is('It does not make a row higher', await p.$$eval('.in-row', (l) => l[0].offsetHeight === l[1].offsetHeight), true);
      await p.setViewportSize({ width: 1000, height: 800 }); is('What does not fit beside the name goes under it', await p.locator('.in-row').nth(2).evaluate((e) => e.querySelector('.in-source').getBoundingClientRect().top >= e.querySelector('.in-row-title').getBoundingClientRect().bottom - 4), true);
    },
    async () => {
      const row = (t, status, src, reason, age) => `h(Intent.Row, { key: '${t}', href: '#${t.length}', title: '${t}', status: ${status}, source: ${src ? `h(Intent.Source, { url: 'https://github.com/a/b/pull/1' }, '${src}')` : 'null'}, reason: '${reason}', age: ${age ? `'${age}'` : 'null'} })`, st = (t) => `h(Intent.Status, null, '${t}')`;
      const list = `h(Intent.Rows, { label: 'Runs' }, [${row('One', `h(Intent.Status, { tone: 'running', since: Date.now() })`, 'a/web#1', 'Step 4')}, ${row('Two', st('2 important, 1 nit'), 'acme/orders#41512', 'No cost', '3h')}, ${row('Plain', st('Waits'), '', 'Tonight', '12h')}, ${row('A name that goes on and on, until it needs a second line of its own on a phone', st('x'), 'a/b#2', 'Short', '1d')}])`;
      const p = await open(`h('div', { id: 'w' }, ${list})`, 1440), wide = (w) => p.evaluate((x) => { document.getElementById('w').style.width = x + 'px'; }, w);
      // For each row the left, and for what stands at the end the right, of each cell, and the line it is on.
      const cells = () => p.$$eval('.in-row', (l) => l.map((r) => { const top = r.getBoundingClientRect(), at = (q, end) => { const e = r.querySelector(q); if (!e) return null; const b = e.getBoundingClientRect(); return [Math.round(end ? b.right : b.left), Math.round(b.top - top.top), Math.round(b.bottom - top.top)]; }; return { name: at('.in-row-name') || at('.in-row-main'), state: at('.in-status'), stateEnd: at('.in-status', 1), source: at('.in-source'), reason: at('.in-row-reason'), age: at('.in-row-age', 1) }; }));
      const one = (l, k) => new Set(l.filter((x) => x[k]).map((x) => x[k][0])).size, same = (l, ks) => ks.map((k) => one(l, k)), order = (r, ks) => ks.every((k, i) => !i || r[ks[i - 1]][0] < r[k][0]), under = (r, a, b) => r[b][1] >= r[a][2] - 4;
      for (const w of [1440, 860]) { await wide(w); const l = await cells(); is(`In ${w} every column lines up, with and without a source`, same(l, ['name', 'state', 'source', 'reason', 'age']), [1, 1, 1, 1, 1]); is(`and they stand in order in ${w}`, [order(l[1], ['name', 'state', 'source', 'reason', 'age']), under(l[1], 'name', 'reason')], [true, false]); }
      for (const w of [850, 480]) { await wide(w); const l = await cells(), of = l.filter((x) => x.source); is(`In ${w} the state and the age are at the end, the source is under the name with the reason beside it`, [same(l, ['name', 'stateEnd', 'age']), one(of, 'reason'), of.every((r) => under(r, 'name', 'source') && !under(r, 'source', 'reason')), l[2].reason[0] === l[2].name[0]], [[1, 1, 1], 1, true, true]); }
      for (const w of [475, 320]) { await wide(w); const l = await cells(), of = l.filter((x) => x.source); is(`In ${w} the reason is under the source`, [same(l, ['name', 'source', 'reason', 'age']), of.every((r) => under(r, 'name', 'source') && under(r, 'source', 'reason')), under(l[2], 'name', 'reason'), l[2].age[1] >= l[2].name[2] - 4], [[1, 1, 1, 1], true, true, true]); }
      for (const w of [1440, 860, 850, 480, 320]) { await wide(w); is(`Nothing is cut or drawn over something else in ${w}`, await p.$$eval('.in-row', (l) => l.every((r) => { const c = [...r.querySelectorAll('.in-row-name, .in-row-main:not(:has(.in-row-name)), .in-status, .in-source, .in-row-reason, .in-row-age')].map((e) => { const b = e.getBoundingClientRect(), s = parseFloat(getComputedStyle(e).marginTop); return { l: b.left, r: b.right, t: b.top - s, b: b.bottom + s }; }), box = r.getBoundingClientRect(); return c.every((a, i) => a.l >= box.left && a.r <= box.right && a.r > a.l && c.every((z, j) => i === j || a.r <= z.l + .5 || z.r <= a.l + .5 || a.b <= z.t + .5 || z.b <= a.t + .5)); })), true); }
      await wide(320); await p.evaluate(() => { document.querySelector('.in-source span').textContent = 'a-very-long-name-of-an-owner/and-a-very-long-name-of-a-repository#1234'; }); is('A source that is too long is cut, and pushes nothing out', await p.evaluate(() => { const l = document.querySelector('.in-rows-list').getBoundingClientRect(), s = document.querySelector('.in-source').getBoundingClientRect(); return [l.width, s.right <= l.right, document.querySelector('.in-source span').scrollWidth > document.querySelector('.in-source span').clientWidth]; }), [320, true, true]);
      for (const w of [1440, 700]) { await wide(w); is(`nor in ${w}`, await p.$$eval('.in-row-reason', (l) => l.every((e) => e.clientWidth > 60 && e.getBoundingClientRect().right <= document.getElementById('w').getBoundingClientRect().right)), true); }
      for (const w of [1440, 700, 320]) { await wide(w); is(`In ${w} a press lands on the source there, and on the row everywhere else`, await p.locator('.in-row').nth(1).evaluate((e) => { const on = (x, y) => document.elementFromPoint(x, y).closest('a')?.textContent, r = e.getBoundingClientRect(); return [...['.in-source', '.in-row-title', '.in-status', '.in-row-reason', '.in-row-age'].map((q) => { const b = e.querySelector(q).getBoundingClientRect(); return on(b.left + b.width / 2, b.top + b.height / 2); }), on(r.left + 2, r.top + 2)]; }), ['acme/orders#41512', ...Array(5).fill('Two')]); }
      is('It is a list with a name and its rows', (await p.locator('#w').ariaSnapshot()).match(/list "[^"]*"|- listitem/g), ['list "Runs"', ...Array(4).fill('- listitem')]);
      // As wide as there is room for, in a parent that sizes itself to its content too, in a wide window and in a narrow one.
      const div = (a, b) => (x) => `h('div', { style: ${a} }, h('div', { style: ${b || '{}'} }, ${x}))`, parents = { 'a block': div('{}'), 'a flex row': (x) => `h('div', { style: { display: 'flex' } }, ${x})`, 'the start of a column': (x) => `h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start' } }, ${x})`, 'the centre of a grid': (x) => `h('div', { style: { display: 'grid', justifyItems: 'center' } }, ${x})`, 'fit-content': div("{ width: 'fit-content' }"), 'an inline block': div("{ display: 'inline-block' }"), 'a float': div("{ float: 'left' }"), 'an absolute place': div("{ position: 'absolute' }"),
        'a table': (x) => `h('table', { style: { borderCollapse: 'collapse' } }, h('tbody', null, h('tr', null, h('td', { style: { padding: 0 } }, ${x}))))`, 'a flex row that does not wrap its words': (x) => `h('div', { style: { display: 'flex', whiteSpace: 'nowrap' } }, ${x})`, 'an aside': (x) => `h(Intent.WithAside, { aside: ${x} }, 'text')` };
      const day = (n) => `{ day: '2026-12-0${n}', amounts: [${n}] }`, wide1 = { Rows: ['.in-rows-list', list], Numbers: ['.in-numbers', `h(Intent.Numbers, { items: ['a', 'b', 'c', 'd'].map((name) => ({ name, value: 1 })) })`], Days: ['.in-days', `h(Intent.Days, { label: 'x', kinds: ['a'], days: [${day(1)}, ${day(2)}] })`], Tally: ['.in-tally', `h(Intent.Tally, { kinds: [{ word: 'good' }], rows: [{ name: 'a', counts: [3] }] })`] };
      for (const [part, [box, el]] of Object.entries(wide1).slice(1)) for (const [name, parent] of Object.entries(parents)) for (const w of [1400, 390]) { const q = await open(parent(el), w); is(`${part} in ${name}, ${w} wide, has room and fits`, await q.evaluate((b) => { const r = document.querySelector(b).getBoundingClientRect(); return [document.querySelector('.in-aside') && innerWidth > 1000 ? r.width >= 290 : r.width >= Math.min(innerWidth, 960), document.documentElement.scrollWidth <= innerWidth]; }, box), [true, true]); await q.context().close(); }
      for (const [name, parent] of Object.entries(parents)) for (const w of [1400, 390]) { const q = await open(parent(list), w); is(`In ${name}, ${w} wide, it has room and fits`, await q.evaluate(() => { const b = document.querySelector('.in-rows-list').getBoundingClientRect(), room = Math.min(innerWidth, 960); return [document.querySelector('.in-aside') && innerWidth > 1000 ? b.width >= 290 : b.width >= room, document.documentElement.scrollWidth <= innerWidth]; }), [true, true]); await q.context().close(); }
      const a = await open(`h(Intent.WithAside, { aside: h(React.Fragment, null, h(Intent.SectionBar, { title: 'Runs' }), ${list}) }, 'text')`, 1400), sides = () => a.evaluate(() => ['.in-bar', '.in-row'].map((q) => getComputedStyle(document.querySelector('.in-aside ' + q)).paddingLeft));
      for (const w of [1400, 1000, 800, 390]) { await a.setViewportSize({ width: w, height: 800 }); const [bar, row] = await sides(); is(`In an aside at ${w} the rows start where the bar starts`, row, bar); is(`and no source is cut there at ${w}`, await a.$$eval('.in-source span', (l) => l.every((e) => e.scrollWidth <= e.clientWidth)), true); }
    },
    async () => {
      const p = await open(`h(Intent.Shell, { brand: 'X', groups: [{ items: [{ label: 'Links', tone: 'you', count: 1 }, { label: 'Notes', icon: 'inbox', tone: 'you', current: true }, { label: 'Labs', tone: 'done' }] }] }, 'page')`), it = p.locator('.in-nav-item');
      is('An item that needs you has the ground, the icon and the word', [await p.look(it.nth(0)), await p.look(it.nth(1)), await p.look(it.nth(0).locator('svg'), 'color'), await it.nth(0).locator('.in-nav-asks').innerText(), await it.nth(0).getAttribute('aria-label')], [await p.token('asks-ground'), await p.token('asks-fill'), await p.token('asks-icon'), 'Needs you', 'Links, needs you, 1']);
      is('Another has a mark of its own shape, in its colour', [await it.nth(2).locator('svg').innerHTML() !== await it.nth(0).locator('svg').innerHTML(), await p.look(it.nth(2).locator('svg'), 'color')], [true, await p.token('done-ink')]);
      await it.nth(1).hover(); await p.still(); is('Where you are stays the strongest', await p.look(it.nth(1)), await p.token('asks-fill'));
      await p.click('[aria-label="Hide the sidebar"]'); is('Folded it keeps the colour and its name', [await p.look(it.nth(0)), await it.nth(0).getAttribute('title')], [await p.token('asks-ground'), 'Links, needs you, 1']);
    },
    async () => {
      const p = await open(`h('p', null, 'x')`), say = (l) => p.evaluate((l) => l.map((s) => Intent.duration(s * 1000)), l);
      is('How long something took has no seconds from a minute on', await say([-5, 42.9, 60, 3060, 3600, 10800, 23040, 93850]), ['0s', '42s', '1m', '51m', '1h', '3h', '6h 24m', '26h 4m']);
      is('What is not a number has no form', await p.evaluate(() => [undefined, null, NaN, Infinity, '5'].map((v) => Intent.duration(v))), ['', '', '', '', '']);
    },
    async () => {
      const p = await open(`h(() => { const [l, set] = React.useState([]); window.show = set; return h('div', null, l.map((since, i) => h(Intent.Working, { key: i, label: 'Works', since }))); })`), show = (l) => p.evaluate((l) => { ReactDOM.flushSync(() => show(l)); return [...document.querySelectorAll('.in-working')].map((e) => e.textContent); }, l);
      await p.evaluate(() => { Date.now = () => Date.UTC(2026, 11, 23, 18, 50, 41); });
      is('A moment is UTC text, text with a zone or milliseconds; one to come is 0s', await show(['2026-12-23 18:49:36', '2026-12-23T18:49:36.500Z', '2026-12-23 19:49:36+01:00', Date.UTC(2026, 11, 23, 18, 49, 36), '2026-12-23 19:00:00']), ['1m', '1m', '1m', '1m', '0s']);
      is('A state that is only a time is still said', await p.evaluate(() => { const b = document.body.appendChild(document.createElement('div')); b.id = 's'; ReactDOM.flushSync(() => ReactDOM.createRoot(b).render(h(Intent.Status, { tone: 'running', since: Date.now() - 740000 }))); return [b.textContent, b.querySelector('[role=img]').getAttribute('aria-label')]; }), ['12m', 'Works for 12 minutes']); await p.evaluate(() => document.getElementById('s').remove());
      is('Never more than three characters', await p.evaluate(() => { const now = Date.now(); ReactDOM.flushSync(() => show([59, 60, 3599, 3600, 359999, 360000, 8640000].map((s) => now - s * 1000))); return [...document.querySelectorAll('.in-working')].map((e) => e.textContent); }), ['59s', '1m', '59m', '1h', '99h', '4d', '100d']);
      is('Without a moment that is known there are three dots', await show([undefined, null, '', 0, 'soon', '2026-99-99 10:00:00']), Array(6).fill('···'));
      is('The sign is said and the time is not', [await show(['2026-12-23 18:49:36']), await p.locator('#t').ariaSnapshot()], [['1m'], '- img "Works"']);
    },
    async () => {
      const init = () => { window.waits = new Set(); const s = setTimeout, c = clearTimeout; window.setTimeout = (f, ms, ...a) => { const id = s(() => { waits.delete(id); f(...a); }, ms); if (new Error().stack.includes('components.js')) waits.add(id); return id; }; window.clearTimeout = (id) => { waits.delete(id); c(id); }; };
      const p = await open(`h(() => { const [n, set] = React.useState(3); window.show = set; return h('div', null, Array.from({ length: n }, (_, i) => h(Intent.Working, { key: i, since: START - i * 60000 }))); })`, 1200, `(${init})(); window.START = Date.now()`), said = () => p.$$eval('.in-working', (l) => l.map((e) => e.textContent)), secs = async () => parseInt((await said())[0]), timers = () => p.evaluate(() => waits.size);
      const from = await secs(); await p.waitForFunction((t) => parseInt(document.querySelector('.in-working').textContent) >= t + 2, from);
      is('Every time counts', (await said()).slice(1), ['1m', '2m']); is('with one timer', await timers(), 1);
      await p.emulateMedia({ reducedMotion: 'reduce' }); const less = await secs(); await p.waitForFunction((t) => parseInt(document.querySelector('.in-working').textContent) > t, less); is('It counts with less movement too', await secs() > less, true);
      await p.evaluate(() => { const now = Date.now; Date.now = () => now() + 3600000; Object.defineProperty(document, 'hidden', { value: true, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }); is('Nothing runs while the page is out of sight', await timers(), 0);
      await p.evaluate(() => { delete document.hidden; document.dispatchEvent(new Event('visibilitychange')); }); is('Back on the page it is right at once', [(await said())[0], await timers()], ['1h', 1]);
      await p.evaluate(() => show(0)); await p.waitForFunction(() => !document.querySelector('.in-working')); is('It stops when there is none', await timers(), 0);
    },
    // What a timer shows, and how it counts. The clock of the page stands still until it is moved.
    async () => {
      const p = await open(`h(() => { const [l, set] = React.useState([{ state: 'done', worked: 1 }]); window.show = (x) => ReactDOM.flushSync(() => set(x)); return h('div', { style: { padding: 60, display: 'grid', gap: 40, justifyItems: 'start' } }, l.map((x, i) => h(Intent.Timer, { key: i, at: START, ...x }))); })`, 1200, `window.START = Date.UTC(2026, 11, 23, 12); window.PAST = 0; Date.now = () => START + PAST * 1000`);
      const show = (l) => p.evaluate((l) => { PAST = 0; show(l); return [...document.querySelectorAll('.in-timer')].map((e) => e.textContent); }, l), later = (s) => p.evaluate((s) => { PAST = s; document.dispatchEvent(new Event('visibilitychange')); return new Promise((r) => setTimeout(() => r([...document.querySelectorAll('.in-timer')].map((e) => e.querySelector('[data-slot=in-timer-time]').textContent)), 50)); }, s);
      const names = () => p.$$eval('.in-timer', (l) => l.map((e) => e.getAttribute('aria-label'))), all = ['works', 'rests', 'waits', 'stuck', 'done'];
      is('A timer has one unit', await show([0, 59, 60, 3599, 4140, 360000].map((worked) => ({ state: 'rests', worked }))), ['0s', '59s', '1m', '59m', '1h', '4d']); is('and with whole two', await show([42, 4140, 7200].map((worked) => ({ state: 'rests', worked, whole: true }))), ['42s', '1h 9m', '2h']);
      await show(all.map((state) => ({ state, worked: 2460 }))); is('It says the time and the state', await names(), ['works now', 'nobody works on it now', 'waits for you', 'stuck', 'done'].map((w) => `41 minutes worked, ${w}`)); is('Nothing of it is read out by itself', await p.locator('[aria-live], [role=timer], [role=status]').count(), 0);
      is('Only what works counts on, from when it was read', await later(300), ['46m', '41m', '41m', '41m', '41m']); is('Only that one moves', await p.$$eval('.in-timer', (l) => l.map((e) => getComputedStyle(e).animationName)), ['in-working', 'none', 'none', 'none', 'none']);
      await p.emulateMedia({ reducedMotion: 'reduce' }); is('With less movement it stands still, and counts', [await p.look(p.locator('.in-timer').first(), 'animationName'), (await later(360))[0]], ['none', '47m']);
      is('Five grounds', new Set(await p.$$eval('.in-timer', (l) => l.map((e) => { const s = getComputedStyle(e); return s.backgroundColor + s.backgroundImage; }))).size, 5);
      is('Without a time that is known', [await show([{ state: 'done', worked: null }, { state: 'done', worked: 3000, partly: true, label: 'Build' }, { state: 'done', worked: 4140 }]), await names()], [['?', '50m', '1h'], ['time not known, done', 'Build, at least 50 minutes worked, done', '1 hour 9 minutes worked, done']]);
      is('It is a stop only where the card says more', await p.$$eval('.in-timer', (l) => l.map((e) => [e.getAttribute('role'), e.tabIndex])), [['img', -1], ['button', 0], ['button', 0]]);
      for (const at of ['soon', null, Date.UTC(2027, 0, 1)]) { await show([{ state: 'works', worked: 60, at }]); is(`Read at ${at}, it stays at what was worked`, await later(300), ['1m']); }
      // The sums, at each second of some minutes: the lines less what was at the same time are the total, which is the time of the timer.
      const read = () => p.evaluate(() => { const min = (t) => { const [, less, h, m, s] = /^(−?)(?:(\d+)h ?)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(t.replace('<1m', '0m')) || []; return (less ? -1 : 1) * ((+h || 0) * 60 + (+m || 0) || +s || 0); }; return [...document.querySelectorAll('.in-timer-card > span')].map((e) => [e.dataset.slot.slice(9), e.children[0].textContent, e.children[1].textContent, min(e.children[1].textContent)]); });
      const card = async (x) => { await show([x]); await p.mouse.move(0, 0); await p.waitForFunction(() => !document.querySelector('.in-timer-card')); await p.hover('.in-timer'); await p.waitForSelector('.in-timer-card'); return read(); };
      is('With no parts there is only the total', (await card({ state: 'done', worked: 4140, together: 0 })).map((l) => l.slice(1, 3)), [['Worked', '1h 9m']]);
      is('What was at the same time is taken off', (await card({ state: 'done', worked: 4140, parts: [{ name: 'a', worked: 3720 }, { name: 'b', worked: 2340 }], together: 1920 })).map((l) => l.slice(1, 3)), [['a', '1h 2m'], ['b', '39m'], ['At the same time', '−32m'], ['Worked', '1h 9m']]);
      is('What is not known says so', (await card({ state: 'done', worked: 3000, partly: true, parts: [{ name: 'a', worked: null }, { name: 'b', worked: 2400, partly: true }, { name: 'c', worked: 20 }] })).map((l) => l.slice(1, 3)), [['a', '?'], ['b', '40m+'], ['c', '<1m'], ['Worked', '50m+']]);
      is('Under a minute it has seconds', (await card({ state: 'done', worked: 50, parts: [{ name: 'a', worked: 40 }, { name: 'b', worked: 30 }], together: 20 })).map((l) => l[2]), ['40s', '30s', '−20s', '50s']);
      for (const [what, x] of [['one works', { worked: 4139, parts: [{ name: 'a', worked: 1739 }, { name: 'b', worked: 2525, works: true }, { name: 'c', worked: 1000 }], together: 1125 }], ['two work', { worked: 1000, parts: [{ name: 'a', worked: 359, works: true }, { name: 'b', worked: 719, works: true }, { name: 'c', worked: 59 }], together: 137 }], ['two that never met yet', { worked: 650, parts: [{ name: 'a', worked: 300, works: true }, { name: 'b', worked: 299, works: true }, { name: 'c', worked: 51 }], together: 0 }], ['many small ones', { worked: 354, parts: [59, 59, 59, 59, 59, 59].map((worked, i) => ({ name: `p${i}`, worked, works: i === 3 })) }]]) {
        await card({ state: 'works', ...x }); const wrong = [], standing = new Set();
        for (let s = 0; s <= 190; s += 7) { await later(s); const l = await read(), total = l.pop(), sum = l.reduce((n, y) => n + y[3], 0); if (sum !== total[3] || total[3] !== Math.floor((x.worked + s) / 60)) wrong.push([s, ...l.map((y) => y[2]), total[2]]); standing.add(l.filter((y) => x.parts.some((q) => q.name === y[1] && !q.works)).map((y) => y[2]).join()); l.forEach((y) => { const q = x.parts.find((z) => z.name === y[1]); if (q && Math.abs(y[3] - (q.worked + (q.works ? s : 0)) / 60) >= 1) wrong.push([s, 'off', ...y]); }); }
        is(`The lines give the total while it counts: ${what}`, wrong, []); is(`and what stands still does not change: ${what}`, standing.size, 1);
      }
    },
    // The card of a timer: what opens and closes it, and what it leaves alone.
    async () => {
      const T = (more = '') => `h(Intent.Timer, { state: 'waits', worked: 2460, at: 1, parts: [{ name: 'Show an error at once when a link was stopped', worked: 2100 }, { name: 'Review', worked: 360 }], ${more} })`;
      const p = await open(`h('div', { style: { padding: 60, display: 'grid', gap: 140, justifyItems: 'start' } }, h('button', null, 'before'), ${T("className: 'one'")}, ${T("className: 'two'")}, h('button', null, 'after'))`), card = p.locator('.in-timer-card'), many = () => card.count(), gone = () => p.waitForFunction(() => !document.querySelector('.in-timer-card')), there = () => card.waitFor();
      await p.hover('.one'); is('It waits a moment before it opens', await many(), 0); await there(); await card.hover(); await p.waitForTimeout(250); is('The pointer can go onto it', await many(), 1);
      const b = await card.boundingBox(); is('It is small, and a long name is cut on one line', [b.width <= 216, await card.locator('[data-slot=in-timer-name]').first().evaluate((e) => [e.scrollWidth > e.clientWidth, e.getClientRects().length])], [true, [true, 1]]);
      await p.mouse.move(900, 700); await gone(); is('It closes when the pointer leaves', await many(), 0);
      await p.hover('.one'); await there(); await p.keyboard.press('Escape'); is('Escape closes it, wherever the focus is', await many(), 0);
      await p.mouse.move(900, 700); await p.click('.one'); is('A press opens it at once', [await many(), await p.locator('.one').getAttribute('aria-expanded')], [1, 'true']); await p.click('.one'); is('and another closes it', await many(), 0);
      await p.click('.one'); await p.hover('.two'); await p.waitForFunction(() => document.querySelector('.two .in-timer-card')); is('Only one is open', await many(), 1);
      await p.mouse.move(900, 700); await gone(); await p.click('.one'); await p.mouse.click(900, 700); is('A press beside it closes it, and the focus is not taken back', [await many(), await p.evaluate(() => document.activeElement === document.body)], [0, true]);
      await p.focus('button >> nth=0'); await p.keyboard.press('Tab'); is('The focus opens it, and it describes the timer', [await many(), await p.evaluate(() => { const e = document.activeElement; return [e.classList.contains('one'), document.getElementById(e.getAttribute('aria-describedby')).className.includes('in-timer-card')]; })], [1, [true, true]]);
      await p.keyboard.press('Tab'); is('Tab goes on to the next', [await many(), await p.locator('.two .in-timer-card').count()], [1, 1]); await p.keyboard.press('Escape'); await p.keyboard.press('Enter'); is('Enter opens it again', await many(), 1); await p.keyboard.press('Space'); is('and Space closes it', await many(), 0); await p.keyboard.press('Enter'); await p.keyboard.press('Tab'); is('Without the focus it closes', await many(), 0);
      // One dialog, one Escape.
      const d = await open(`h(() => { const [on, set] = React.useState(true); return h('div', null, h(Intent.Dialog, { open: on, onClose: () => set(false), title: 'A', actions: h('button', null, 'ok') }, ${T()})); })`); await d.click('.in-timer'); await d.keyboard.press('Escape'); is('Escape closes the card and not the dialog around it', [await d.locator('.in-timer-card').count(), await d.locator('dialog[open]').count()], [0, 1]);
      const h = await open(`h('div', { style: { padding: 60 } }, h('button', null, 'before'), ${T("whole: true, onPress: () => { window.PRESSED = (window.PRESSED || 0) + 1; }")})`); await h.hover('.in-timer'); await h.waitForSelector('.in-timer-card'); await h.click('.in-timer'); is('With onPress a press does that, and the card goes', [await h.evaluate(() => PRESSED), await h.locator('.in-timer-card').count()], [1, 0]);
      await h.mouse.move(900, 700); await h.keyboard.press('Tab'); await h.focus('button'); await h.keyboard.press('Tab'); is('The focus still opens it', await h.locator('.in-timer-card').count(), 1); await h.keyboard.press('Enter'); is('and Enter does what a press does', await h.evaluate(() => PRESSED), 2);
    },
    // What opens in a zoom, also in one within another, still stands beside its button.
    async () => {
      const at = (style, x) => `h('div', { style: { position: 'fixed', ${style} } }, ${x})`, button = `trigger: h(Intent.Button, null, 'a'), label: 'a'`;
      const draw = (outer, inner) => `h('div', { style: { zoom: ${outer} } }, h('div', { style: { zoom: ${inner} } },
        ${at("left: '25vw', top: 60", "h(Intent.Timer, { state: 'waits', worked: 2460, at: 1, parts: [{ name: 'Build', worked: 2100 }, { name: 'Review', worked: 360 }] })")}, ${at("left: '25vw', top: 100", `h(Intent.Menu, { ${button}, items: [{ label: 'b' }] })`)},
        ${at("right: '2vw', top: 60", `h(Intent.Menu, { ${button}, align: 'end', items: [{ label: 'b' }] })`)}, ${at("left: 10, bottom: 10", `h(Intent.Popover, { ${button}, align: 'beside' }, 'b')`)}, ${at("left: '25vw', bottom: 10", `h(Intent.Popover, { ${button} }, 'b')`)}))`;
      for (const [outer, inner] of [[1, 1], [1.7, 1], [1.7, 1.2]]) {
        const p = await open(draw(outer, inner), 1200, null, { hasTouch: true }), how = `in a zoom of ${outer} and ${inner}`;
        // How far each edge is from the same edge of the button, and what stands between them, in pixels of the window.
        const beside = async (b, box) => { await p.waitForSelector(box); return p.evaluate(([b, box]) => { const x = [...document.querySelectorAll(b)].find((e) => e.parentElement.querySelector(box) || e.querySelector(box)).getBoundingClientRect(), y = document.querySelector(box).getBoundingClientRect(), n = (v) => Math.round(v) + 0; return { left: n(y.left - x.left), right: n(y.right - x.right), after: n(y.left - x.right), under: n(y.top - x.bottom), over: n(x.top - y.bottom), foot: n(y.bottom - x.bottom) }; }, [b, box]); };
        const timer = async () => { const { left, under } = await beside('.in-timer', '.in-timer-card'); return [left, under]; }, shut = async () => { await p.keyboard.press('Escape'); await p.waitForFunction(() => !document.querySelector('.in-timer-card, [role=menu], [role=dialog]')); };
        await p.hover('.in-timer'); is(`Hover opens the card under its timer, ${how}`, await timer(), [0, 4]); await shut(); await p.mouse.move(600, 5);
        await p.tap('.in-timer'); is(`A finger too, ${how}`, await timer(), [0, 4]); await shut();
        await p.keyboard.press('Tab'); await p.evaluate(() => document.activeElement.blur()); await p.focus('.in-timer'); is(`and the focus, ${how}`, await timer(), [0, 4]); await shut();
        // Its own height is known in whole zoomed pixels, so over the button it can be a pixel off.
        const press = async (i, box) => { await p.locator('.in-btn').nth(i).click(); const r = await beside('.in-btn', box); await shut(); return r; };
        const menu = await press(0, '[role=menu]'), end = await press(1, '[role=menu]'), foot = await press(2, '[role=dialog]'), over = await press(3, '[role=dialog]');
        is(`So does a menu, ${how}`, [menu.left, menu.under, end.right, end.under], [0, 4, 0, 4]); is(`and a popover, beside its button or over it, ${how}`, [foot.after, foot.foot, over.left, Math.abs(over.over - 4) <= 1], [8, -8, 0, true]);
        await p.context().close();
      }
    },
    // A timer in a row that is one link, in a list that scrolls, with a mouse, a finger and the keyboard.
    async () => {
      const draw = `h('div', { style: { height: 120, width: 300, overflow: 'auto', position: 'fixed', right: 0, bottom: 0 } }, h(Intent.Contents, { groups: [Array.from({ length: 12 }, (_, i) => ({ label: 'Step ' + i, href: '#step' + i, onClick: (e) => { e.preventDefault(); window.WENT = i; }, end: h(Intent.Timer, { state: 'waits', worked: 2460, at: 1, parts: [{ name: 'Build', worked: 2100 }, { name: 'Review', worked: 360 }] }) }))] }))`;
      const went = (p) => p.evaluate(() => window.WENT ?? null), inside = (p) => p.locator('.in-timer-card').evaluate((e) => { const r = e.getBoundingClientRect(), hit = (x, y) => e.contains(document.elementFromPoint(x, y)); return [r.left >= 0 && r.top >= 0 && r.right <= innerWidth && r.bottom <= innerHeight, hit(r.left + 6, r.top + 6), hit(r.right - 6, r.bottom - 6)]; });
      for (const width of [1200, 390]) {
        const p = await open(draw, width, null, { hasTouch: true }), last = p.locator('.in-timer').nth(2); await p.waitForSelector('.in-timer');
        is(`No button in a link, and no stop of its own, at ${width}`, await p.evaluate(() => [document.querySelectorAll('a button, a [role=button], a [tabindex]').length, document.querySelector('a').tabIndex]), [0, 0]);
        await last.hover(); await p.waitForSelector('.in-timer-card'); is(`Neither the list nor the window cuts it off, at ${width}`, await inside(p), [true, true, true]);
        await last.click(); await p.locator('.in-timer-card').click(); is(`A press on it or on its card does not follow the link, at ${width}`, [await went(p) ?? await p.evaluate(() => location.hash || null), await p.locator('.in-timer-card').count()], [null, 1]);
        await p.keyboard.press('Escape'); await p.mouse.move(0, 0); await last.tap(); is(`A finger opens it, and does not follow the link, at ${width}`, [await went(p), await p.locator('.in-timer-card').count(), await inside(p)], [null, 1, [true, true, true]]);
        await p.waitForTimeout(250); is(`and it stays open after the finger, at ${width}`, await p.locator('.in-timer-card').count(), 1); await p.touchscreen.tap(20, 20); is(`until it presses elsewhere, at ${width}`, await p.locator('.in-timer-card').count(), 0);
        await p.locator('a').first().tap({ position: { x: 60, y: 10 } }); is(`Beside it the link goes where it goes, at ${width}`, await went(p), 0);
      }
      const p = await open(draw); await p.waitForSelector('.in-timer'); await p.keyboard.press('Tab'); is('The focus on the row opens the card, and it describes the row', await p.evaluate(() => { const a = document.activeElement; return [a.tagName, !!a.querySelector('.in-timer-card'), a.getAttribute('aria-describedby') === document.querySelector('.in-timer-card').id]; }), ['A', true, true]);
      is('The card is no part of the name of the row', (await p.locator('a').first().ariaSnapshot()).split('\n')[0].includes('Build'), false); await p.keyboard.press('Tab'); is('One stop for each row', await p.evaluate(() => [document.activeElement.textContent.startsWith('Step 1'), document.querySelectorAll('.in-timer-card').length]), [true, 1]);
      await p.keyboard.press('Escape'); is('Escape closes it and leaves the focus', await p.evaluate(() => [document.querySelectorAll('.in-timer-card').length, document.activeElement.tagName, document.activeElement.hasAttribute('aria-describedby')]), [0, 'A', false]); await p.keyboard.press('Enter'); is('Enter goes where the row goes', await went(p), 1);
    },
    // Nothing beside a time moves when it grows. The words are long enough to wrap or to be cut.
    ...[[1200, 'zinc'], [1200, 'zinc-dark'], [390, 'zinc'], [390, 'zinc-dark']].map(([width, theme]) => async () => {
      const long = 'Bring main into the next pull request after a merge, and look at what changed there before you go on', pic = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="9" height="9"/>');
      const titles = Array.from({ length: 14 }, (_, i) => long.slice(0, 8 + i * 7).trim());
      const p = await open(`h(() => { const since = START, long = ${JSON.stringify(long)}, all = ${JSON.stringify(titles)}; return h('div', null,
        h('div', { className: 'in-works' }, h(Intent.Working, { label: 'Works', since })), h(Intent.Loading, { now: true, since }),
        h(Intent.Flow, { items: [{ says: h('p', null, long) }, { now: true, since }, { now: true, since, title: long, meta: '+1 -1' }, { now: true, since, title: 'Short', body: 'x' }] }),
        h('div', { style: { maxWidth: 260 } }, h(Intent.Team, { groups: [{ items: [{ id: 1, title: long, works: true, since, lead: true, items: [{ id: 2, title: 'Short', works: true, since }] }] }] })),
        h(Intent.Plan, { wide: true, tickets: all.map((title, id) => ({ id, title, state: 'working', since, note: id % 2 ? 'a note' : undefined, stands: long, end: 'web#412' })) }), h(Intent.Plan, { tickets: [{ id: 1, title: long, state: 'working', since }] }),
        h(Intent.Board, { tiles: { title: 'Now', items: [{ id: 't', card: true, title: long, works: true, since }] }, lanes: [{ id: 'l', title: 'Lane', items: [{ id: 'c', card: true, title: long, works: true, since, blocks: [{ id: 1, state: 'working' }], ask: { label: 'Decide' } }] }] }),
        h(Intent.Palette, { busy: true, since, groups: [], placeholder: long }), h(Intent.Pictures, { items: [{ id: 1, src: ${JSON.stringify(pic)}, busy: true, since }, { id: 2, busy: true, since }] })); })`, width, `window.START = Date.now()`);
      await p.waitForSelector('.in-palette-search .in-working'); await p.evaluate((id) => { const t = Theme.THEMES.find((x) => x.id === id), e = document.documentElement; for (const k in t.values) e.style.setProperty('--' + k, t.values[k]); e.style.colorScheme = t.dark ? 'dark' : 'light'; return document.fonts.ready; }, theme); await p.still();
      const at = (s) => p.evaluate((s) => {
        Date.now = () => START + s * 1000; document.dispatchEvent(new Event('visibilitychange'));
        return new Promise((done) => requestAnimationFrame(() => setTimeout(() => {
          const out = [], r = (x) => Math.round(x * 100) / 100, walk = document.createTreeWalker(document.getElementById('t'), NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, (n) => (n.parentElement.closest('.in-working') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT));
          for (let n; (n = walk.nextNode());) {
            // Of a name that is cut, the first box is the whole of it. A second one is what is left to see.
            if (n.nodeType === 3) { const cut = n.parentElement.matches('.in-team-title, .in-flow-title'), g = document.createRange(); g.selectNodeContents(n); out.push([n.data.slice(0, 20), ...[...g.getClientRects()].slice(0, cut ? 1 : undefined).flatMap((b) => [r(b.left), r(b.top), r(b.width), r(b.height)])]); continue; }
            const b = n.getBoundingClientRect(); out.push([n.className.baseVal ?? n.className, r(b.left), r(b.top), r(b.height), r(b.width)]);
          }
          const times = [...document.querySelectorAll('.in-working')];
          done({ out, said: [...new Set(times.map((e) => e.textContent))], many: times.length, wide: document.documentElement.scrollWidth, over: times.filter((e) => e.scrollWidth > Math.ceil(e.getBoundingClientRect().width)).length });
        }, 0)));
      }, s);
      const first = await at(0), where = `${width} ${theme}`; is(`${where}: every part has its time`, [first.many, first.said], [width < 768 ? 26 : 27, ['0s']]);
      for (const [s, words] of [[9, '9s'], [59, '59s'], [60, '1m'], [3599, '59m'], [3600, '1h'], [359999, '99h'], [360000, '4d']]) {
        const now = await at(s); is(`${where}, ${words}: all say it, inside their place`, [now.said, now.over, now.wide], [[words], 0, first.wide]);
        is(`${where}, ${words}: nothing beside it moves`, now.out.map((x, i) => [first.out[i], x]).filter(([a, b]) => JSON.stringify(a) !== JSON.stringify(b)).slice(0, 3), []);
      }
    }),
    async () => {
      const p = await open(`h('div', null, h(Intent.Loading, { now: true }), h(Intent.Pictures, { items: [{ id: 1, busy: true }] }), h(Intent.Palette, { busy: true, groups: [] }), h(Intent.Contents, { groups: [[{ label: 'A', state: 'working', since: 1 }]] }), h(Intent.Team, { groups: [{ items: [{ id: 1, title: 'A', works: true, end: '2 min' }, { id: 2, title: 'B', works: true, since: 1, asks: 'Read it' }, { id: 3, title: 'C', since: 1, end: 'then' }] }] }), h(Intent.Plan, { small: true, tickets: [{ id: 1, title: 'A', state: 'working', since: 1 }] }), h(Intent.Plan, { tickets: [{ id: 1, title: 'A', state: 'open', since: 1 }] }), h(Intent.Board, { lanes: [{ id: 'l', title: 'L', items: [{ id: 'a', card: true, title: 'A', works: true, text: 'x', ask: { label: 'Decide' } }] }] }))`);
      await p.waitForSelector('.in-palette-none .in-working'); is('There is one sign of work everywhere', await p.$$eval('.in-loading, .in-picture-wait', (l) => l.map((e) => [e.querySelectorAll('.in-working').length, e.querySelectorAll('svg').length])), Array(4).fill([1, 0]));
      is('Loading keeps its word and a picture its name', [await p.locator('.in-loading').first().innerText(), await p.getByRole('img', { name: 'Screenshot 1 is on its way' }).count()], ['···\nLoading', 1]);
      is('What does not work has no time, and what it asks stands instead of the end', [await p.locator('.in-team-line:last-child, .in-plan [data-state=open]').locator('.in-working').count() - 2, await p.$$eval('.in-team-line .in-row-meta', (l) => l.map((e) => e.textContent))], [0, ['2 min', 'then']]);
      is('The sign on a card that waits for you stays blue, with its word', [(await p.look(p.locator('.in-board-card .in-working').first(), 'backgroundImage')).includes(await p.token('active-over')), await p.locator('.in-board-text').innerText()], [true, '···\nWorks']);
    },
    async () => {
      const p = await open(`h('div', null, [false, true].map((line) => h(Intent.Process, { key: line, line, steps: [{ state: 'done', name: 'Build', end: '4m' }, { state: 'now', name: 'Check', since: Date.now() - 700000 }, { name: 'Merge' }] })))`);
      is('The step that goes on now has the sign of work, with its time', await p.$$eval('.in-process-mark .in-working', (l) => l.map((e) => [e.textContent, e.closest('li').getAttribute('aria-current')])), [['11m', 'step'], ['11m', 'step']]);
      const inner = await open(`h(Intent.Process, { line: true, within: true, steps: [{ state: 'now', name: 'Check', since: 1 }] })`); is('Under a sign of work it stands still, and still says that it is now', [await inner.locator('.in-working').count(), await inner.locator('.in-process-mark svg').count(), await inner.locator('[aria-current=step]').textContent()], [0, 1, 'Now: Check']);
      // Without a timer there is one still sign for what is in progress. It has the colour of the text, and its shape tells it from what is done and what is to come.
      const DOT = 2, still = await open(`h('div', null, ...[true, false].map((line) => h(Intent.Process, { key: line, line, within: true, steps: [{ state: 'done', name: 'A' }, { state: 'now', name: 'B' }, { name: 'C' }] })), h(Intent.Plan, { tickets: [{ id: 1, title: 'A', state: 'doing' }] }), h(Intent.Path, { steps: [{ id: 1, title: 'A', state: 'running' }] }), h(Intent.Stages, { stages: [{ name: 'A', state: 'now' }] }))`), ink = await still.token('ink');
      is('Every still sign is a dot in a ring in the colour of the text', await still.$$eval('.in-process-line [data-state=now] svg, .in-process [data-state=now] svg, .in-plan svg, .in-path svg, .in-stages svg', (l) => l.map((e) => [e.querySelectorAll('circle').length, getComputedStyle(e).color])), Array(5).fill([DOT, ink]));
      is('A step that stands still has a bold name in the colour of the text, and no ground', await still.$$eval('[data-slot=in-process-step][data-state=now]', (l) => l.map((e) => { const n = getComputedStyle(e.querySelector('.in-process-name')); return [n.color, n.fontWeight, getComputedStyle(e).backgroundColor]; })), Array(2).fill([ink, '500', 'rgba(0, 0, 0, 0)']));
    },
    // The timer takes the place of the mark of a step, a pull request and a stage. What it says is not said again, and what it cannot say stays.
    async () => {
      const T = `const T = (state, worked = 2460) => ({ state, worked, at: Date.now(), parts: [{ name: 'a', worked }] }), K = ['works', 'rests', 'waits', 'done'];`, said = { works: '41 minutes worked, works now', rests: '41 minutes worked, nobody works on it now', waits: '41 minutes worked, waits for you', done: '41 minutes worked, done' };
      // What is read of a row, in order: the names of pictures and timers, and the words that are not hidden.
      const read = (p, at) => p.$$eval(at, (l) => l.map((x) => { const go = (n) => n.nodeType === 3 ? n.data : n.getAttribute('aria-hidden') === 'true' ? '' : n.getAttribute('aria-label') ?? [...n.childNodes].map(go).join(''); return [...x.childNodes].map(go).join(' ').replace(/\s+/g, ' ').replace(/ ,/g, ',').trim(); }));
      const icons = (p, at) => p.$$eval(at, (l) => l.map((x) => x.querySelectorAll('svg').length)), marks = (p, at) => p.$$eval(at, (l) => l.map((x) => { const t = x.querySelector('.in-timer'); return t && t.dataset.state; }));
      const four = [['done', 'done'], ['working', 'works'], ['doing', 'rests'], ['doing', 'waits']];
      const plan = await open(`(() => { ${T} return h(Intent.Plan, { wide: true, tickets: [...${JSON.stringify(four)}.map(([state, k], id) => ({ id: id + 1, state, title: 'A', timer: T(k) })), { id: 5, state: 'dropped', title: 'A', timer: T('rests') }, { id: 6, state: 'open', title: 'A', timer: T('waits') }, { id: 7, state: 'open', title: 'A', timer: T('waits'), links: 'web#1' }, { id: 8, state: 'todo', title: 'A' }] }); })()`), item = '.in-plan > li';
      is('Plan: a timer in the place of the mark, and none before it begins', await marks(plan, item), ['done', 'works', 'rests', 'waits', 'rests', 'waits', 'waits', null]);
      is('Plan: no check mark and no dot in a ring, and the icon of an open one only without links', await icons(plan, item), [0, 0, 0, 0, 0, 1, 0, 1]);
      is('Plan: the state is read once', await read(plan, item), [said.done + ' A', said.works + ' A', said.rests + ' A', said.waits + ' A', said.rests + ', Left out: A', said.waits + ' APR open', said.waits + ', PR open: Aweb#1', 'To do A']);
      is('Plan: what is dropped is struck through', await plan.$$eval('.in-plan-title, .in-timer', (l) => l.filter((e) => getComputedStyle(e).textDecorationLine === 'line-through').length), 2);
      is('Plan: the titles stand in one line', await plan.$$eval('.in-plan-title', (l) => new Set(l.map((e) => e.getBoundingClientRect().left)).size), 1);

      const steps = `[{ state: 'done', name: 'A', end: '9m', timer: T('done') }, { state: 'now', name: 'A', end: '9m', since: 1, timer: T('works') }, { state: 'now', name: 'A', timer: T('rests') }, { state: 'stopped', name: 'A', timer: T('rests') }, { state: 'you', name: 'A', timer: T('waits') }, { state: 'odd', name: 'A', timer: T('rests') }, { state: 'next', name: 'A' }]`;
      const way = await open(`(() => { ${T} return h('div', null, h(Intent.Process, { steps: ${steps} }), h(Intent.Process, { line: true, within: true, timed: true, steps: ${steps} })); })()`), states = ['done', 'works', 'rests', 'rests', 'waits', 'rests', null], words = [said.done + ' A', said.works + ' A', said.rests + ' A', said.rests + ', Stopped: A', said.waits + ' A', said.rests + ', odd: A', 'To come: A'];
      for (const [how, at] of [['down the side', '.in-process > li'], ['on one line', '.in-process-line li']]) {
        is(`Process ${how}: a timer in the place of the mark`, [await marks(way, at), await way.locator(`${at} .in-working`).count()], [states, 0]); is(`Process ${how}: only what a timer cannot say has its icon`, await icons(way, at), [0, 0, 0, 1, 0, 1, 0]);
        is(`Process ${how}: the state is read once`, await read(way, at), how === 'on one line' ? words : words.map((w, i) => i < 2 ? w + ' 9m' : w));
      }
      is('Process: only where an agent works there is a ground', await way.$$eval('.in-process > li', (l) => l.map((e) => getComputedStyle(e).backgroundColor !== 'rgba(0, 0, 0, 0)')), [false, true, false, false, false, false, false]);
      is('Process: what stopped keeps its red', [await way.look(way.locator('.in-process [data-state=stopped] svg'), 'color'), await way.look(way.locator('.in-process-line [data-state=stopped]'), 'color')], Array(2).fill(await way.token('failed-ink')));

      // Where it is narrow each timer keeps its name, and goes to the next line with it.
      const small = await open(`(() => { ${T} return h('div', null, [360, 200, 150].map((width) => h('div', { key: width, style: { width } }, h(Intent.Process, { line: true, steps: [{ state: 'done', name: 'Build', timer: T('done') }, { state: 'now', name: 'Review again', round: '2 of 3', timer: T('works') }, { state: 'done', name: 'Fix', timer: T('done') }, { name: 'Open' }] })))); })()`);
      is('Process, narrow: every timer has its name behind it, and nothing is cut', await small.$$eval('.in-process-line', (l) => l.map((e) => { const b = e.getBoundingClientRect(); return [[...e.querySelectorAll('.in-timer')].filter((t) => { const r = t.getBoundingClientRect(), n = t.closest('li').querySelector('.in-process-name').getBoundingClientRect(); return t.firstChild.getBoundingClientRect().width <= r.width && n.width > 1 && n.left >= r.right && n.right <= b.right + .5; }).length, e.scrollWidth <= Math.ceil(b.width)]; })), Array(3).fill([3, true]));
      is('Process, narrow: a stage to come keeps its name too', await small.$$eval('.in-process-line', (l) => l.map((e) => e.querySelector('li:last-child .in-process-name').getBoundingClientRect().width > 20)), [true, true, true]);

      const stage = await open(`(() => { ${T} return h(Intent.Stages, { stages: [{ name: 'A', state: 'past', timer: T('done') }, ...['works', 'rests', 'waits'].map((k, i) => ({ name: 'A' + i, state: 'now', times: 2, timer: T(k) })), { name: 'B', state: 'past', timer: T('rests') }, { name: 'C' }] }); })()`), li = '.in-stages > li';
      is('Stages: a timer in the place of the mark', [await marks(stage, li), await icons(stage, li)], [['done', 'works', 'rests', 'waits', 'rests', null], [0, 0, 0, 0, 0, 1]]);
      is('Stages: the state is read once', await read(stage, li), [said.done + ' A', ...['works', 'rests', 'waits'].map((k, i) => `${said[k]} A${i} 2 times`), said.rests + ', Been: B', 'Later C']);

      const list = await open(`(() => { ${T} const l = [['done', 'done'], ['working', 'works'], ['running', 'rests'], ['confirm', 'waits'], ['dropped', 'rests'], ['ready']].map(([state, k], i) => ({ id: i + 1, state, label: 'A', title: 'A', href: '#' + i, timer: k && T(k), current: i === 2, asks: i === 3 ? 'Check it' : undefined })), steps = l.map(({ asks, ...x }) => x); return h('div', null, h(Intent.Contents, { groups: [l] }), h(Intent.Path, { steps }), h(Intent.Palette, { groups: [{ items: steps }] }), h(Intent.Board, { lanes: [{ id: 'l', title: 'L', items: steps }] })); })()`);
      const begun = ['done', 'works', 'rests', 'waits', 'rests', null], first = [said.done + ' A', said.works + ' A', said.rests + ' A', said.waits + ', Finished: A', said.rests + ', Dropped: A', 'Ready A'];
      for (const [what, at] of [['Contents', '.in-contents a'], ['Path', '.in-path[aria-label] > li'], ['Palette', '[role=option]'], ['Board', '.in-board .in-path > li']]) {
        is(`${what}: a timer in the place of the mark`, [await marks(list, at), await icons(list, at)], [begun, [0, 0, 0, 0, 0, 1]]);
        // A path has the word of the state at the end too.
        is(`${what}: the state is read once`, await read(list, at), what === 'Contents' ? first.map((w, i) => i === 3 ? w + ' Check it' : w) : what === 'Path' ? [first[0], first[1], first[2], said.waits + ' A Finished', said.rests + ' A Dropped', 'Ready A Ready'] : first);
      }
      is('Contents: at most one timer in a link, and the link is the only stop', await list.$$eval('.in-contents a', (l) => l.map((e) => [e.querySelectorAll('.in-timer').length, e.querySelectorAll('[tabindex]').length])), [...Array(5).fill([1, 0]), [0, 0]]);
      is('Contents: a timer at rest is seen where you are', await list.locator('.in-contents [aria-current]').evaluate((e) => getComputedStyle(e).backgroundColor !== getComputedStyle(e.querySelector('.in-timer')).backgroundColor), true);

      // In a log, and the lists without a timer beside it, which keep their look.
      const log = await open(`(() => { ${T} return h('div', null, h(Intent.EventLog, { events: [{ at: '1', text: 'A', tone: 'running', timer: T('works') }, { at: '2', text: 'A', tone: 'running', timer: T('rests') }, { at: '3', text: 'A', timer: T('done') }, { at: '4', text: 'A', icon: 'circle-alert', tone: 'fail', timer: T('rests') }, { divider: 'day' }, { at: '5', text: 'A', icon: 'undo-2' }] }), h('div', { id: 'plain' }, h(Intent.EventLog, { events: [{ at: '1', text: 'A', tone: 'running' }, { at: '2', text: 'A', icon: 'undo-2' }] }))); })()`), row = '#t > div > .in-log > .in-log-row';
      is('EventLog: a timer in the place of the icon, and what failed keeps its icon', [await marks(log, row), await icons(log, row)], [['works', 'rests', 'done', 'rests', null], [0, 0, 0, 1, 1]]);
      is('EventLog: the ground is there only while an agent works', await log.$$eval(row, (l) => l.map((e) => getComputedStyle(e).backgroundColor !== 'rgba(0, 0, 0, 0)')), [true, false, false, false, false]);
      is('EventLog: the words stand in one line', await log.$$eval(row + ' .in-log-text', (l) => new Set(l.map((e) => e.getBoundingClientRect().left)).size), 1);
      is('EventLog: without a timer an icon keeps its room, and the ground its tone', await log.$$eval('#plain .in-log-row', (l) => l.map((e) => [e.querySelector('svg').getBoundingClientRect().width, !!e.querySelector('[data-slot=in-log-mark]'), getComputedStyle(e).alignItems, getComputedStyle(e).backgroundColor !== 'rgba(0, 0, 0, 0)'])), [[14, false, 'center', true], [14, false, 'center', false]]);

      // The middle of a timer is on the middle of the first line, also when the words go on in the next one.
      const lines = await open(`(() => { ${T} const L = 'A title that is long enough to go on in the next line, whatever is beside it', x = { id: 1, title: L, label: L, name: L, text: L, href: '#', timer: T('rests') }; return h('div', { style: { width: 330 } }, h(Intent.Contents, { groups: [[{ ...x, state: 'running' }]] }), h(Intent.Path, { steps: [{ ...x, state: 'running' }] }), h(Intent.Plan, { tickets: [{ ...x, state: 'doing' }] }), h(Intent.Plan, { small: true, tickets: [{ ...x, state: 'doing' }] }), h(Intent.Process, { steps: [{ ...x, state: 'now' }] }), h(Intent.EventLog, { events: [x] })); })()`);
      is('A timer stands on the middle of the first line', await lines.$$eval('.in-timer', (l) => l.map((t) => { const g = document.createRange(), b = t.getBoundingClientRect(); g.selectNodeContents(t.closest('a, li').querySelector('.in-nav-label, .in-path-title, .in-plan-title, .in-process-name, .in-log-text')); const r = [...g.getClientRects()]; return r.length > 1 && Math.abs((b.top + b.bottom - r[0].top - r[0].bottom) / 2) < 1; })), Array(6).fill(true));

      // On a card the whole of which is a link. The timer lies above that link.
      const card = await open(`(() => { ${T} return h(Intent.Board, { prs: true, lanes: [{ id: 'l', title: 'L', items: [{ id: 'a', card: true, title: 'A', ${go('a')}, text: 'now', timer: T('works'), blocks: [{ id: 1, title: 'one', state: 'done', timer: T('done') }] }, { id: 'b', card: true, title: 'B', ${go('b')}, text: 'now', timer: T('rests') }] }] }); })()`);
      is('Board: a card has its timer, and one word for its state', await read(card, '.in-board-text'), [said.works, said.rests + 'now']); is('Board: and the eye has a word too', await card.locator('.in-board-text').first().innerText().then((t) => t.includes('Works')), true);
      for (const n of [0, 1]) { await card.locator('.in-timer').nth(n).click(); is(`Board: timer ${n + 1} opens its card, and not the step`, [await card.locator('.in-timer-card').count(), await card.evaluate(() => window.OPENED ?? null)], [1, null]); await card.keyboard.press('Escape'); }
    },
    // The timer of an agent in a Team and of a helper in a Flow, and of a lane.
    async () => {
      const T = `const T = (state, worked = 2460) => ({ state, worked, at: Date.now(), parts: [{ name: 'a', worked }] });`, said = { works: '41 minutes worked, works now', rests: '41 minutes worked, nobody works on it now', waits: '41 minutes worked, waits for you', done: '41 minutes worked, done' };
      const read = (p, at) => p.$$eval(at, (l) => l.map((x) => { const go = (n) => n.nodeType === 3 ? n.data : n.getAttribute('aria-hidden') === 'true' ? '' : n.getAttribute('aria-label') ?? [...n.childNodes].map(go).join(''); return [...x.childNodes].map(go).join(' ').replace(/\s+/g, ' ').replace(/ ,/g, ',').trim(); }));
      const marks = (p, at) => p.$$eval(at, (l) => l.map((x) => { const t = x.querySelector('.in-timer'); return [t && t.dataset.state, x.querySelectorAll('svg').length, x.querySelectorAll('.in-working').length]; })), left = (p, at) => p.$$eval(at, (l) => new Set(l.map((e) => e.getBoundingClientRect().left)).size);
      const middle = (p, at, name) => p.$$eval(at, (l, name) => l.every((e) => { const t = e.querySelector('.in-timer'), n = e.querySelector(name), a = t?.getBoundingClientRect(), b = n.getBoundingClientRect(); return !t || !n.textContent || Math.abs((a.top + a.bottom - b.top - b.bottom) / 2) < 1; }), name);
      const team = await open(`(() => { ${T} return h(Intent.Team, { groups: [{ items: [{ id: 1, title: 'A', works: true, since: 1, end: 'then', timer: T('works') }, { id: 2, title: 'A', works: true, since: 1, timer: T('rests') }, { id: 3, title: 'A', asks: 'Needs you', timer: T('waits') }, { id: 4, title: 'A', state: 'done', end: '10:37', timer: T('done') }, { id: 5, title: 'A', state: 'stopped', timer: T('rests') }, { id: 6, title: 'A', state: 'failed', timer: T('rests') }, { id: 7, title: 'A', state: 'talk', timer: T('rests') }, { id: 8, title: 'A', state: 'done', end: '10:37' }] }] }); })()`), line = '.in-team-line';
      is('Team: a timer in the place of the mark, and only what a timer cannot say has its sign', await marks(team, line), [['works', 0, 0], ['rests', 0, 0], ['waits', 0, 0], ['done', 0, 0], ['rests', 1, 0], ['rests', 1, 0], ['rests', 0, 0], [null, 1, 0]]);
      is('Team: the state is read once, and the end is there unless it works', await read(team, line), [said.works + ' A', said.rests + ' A', said.waits + ' A Needs you', said.done + ' A 10:37', said.rests + ', Stopped: A', said.rests + ', Failed: A', said.rests + ' A', 'A 10:37']);
      is('Team: what failed is red and what stopped is grey', [await team.look(team.locator(line).nth(5).locator('svg'), 'color'), await team.look(team.locator(line).nth(4).locator('svg'), 'color')], [await team.token('failed-ink'), await team.token('ink-soft')]);
      is('Team: the names stand in one line, on the middle of their timer', [await left(team, '.in-team-title'), await middle(team, line, '.in-team-title')], [1, true]); is('Team: the line is the only stop', await team.locator('.in-team-line [tabindex]').count(), 0);
      await team.keyboard.press('Tab'); is('Team: the focus on the line opens the card', await team.locator('.in-timer-card').count(), 1);

      const flow = await open(`(() => { ${T} return h(Intent.Flow, { items: [{ icon: 'layers', title: 'A', meta: '10:37', timer: T('done') }, { icon: 'layers', title: 'A', now: true, since: 1, timer: T('works'), body: 'x' }, { title: 'A', now: true, timer: T('waits') }, { icon: 'x', tone: 'fail', title: 'A', timer: T('rests') }, { tone: 'stopped', title: 'A', timer: T('rests') }, { icon: 'terminal', title: 'A' }, { timer: T('works') }] }); })()`), act = '.in-flow-line';
      is('Flow: a timer in the place of the icon, and what did not finish keeps its own', await marks(flow, act), [['done', 0, 0], ['works', 1, 0], ['waits', 0, 0], ['rests', 1, 0], ['rests', 1, 0], [null, 1, 0], ['works', 0, 0]]);
      is('Flow: the state is read once', await read(flow, act), [said.done + ' A 10:37', said.works + ' A', said.waits + ' A', said.rests + ', Failed: A', said.rests + ', Stopped: A', 'A', said.works]);
      is('Flow: only what works is heavier', await flow.$$eval(act, (l) => l.map((e) => getComputedStyle(e).fontWeight)), ['400', '500', '400', '400', '400', '400', '500']); is('Flow: what failed is red', await flow.look(flow.locator(act).nth(3).locator('svg'), 'color'), await flow.token('failed-ink'));
      is('Flow: the titles stand in one line, on the middle of their timer', [await left(flow, '.in-flow-title'), await middle(flow, act, '.in-flow-title')], [1, true]);
      await flow.locator('summary .in-timer').click(); is('Flow: a press on the timer opens its card, and not the line', [await flow.locator('.in-timer-card').count(), await flow.locator('details[open]').count()], [1, 0]);

      for (const width of [1200, 390]) {
        const lanes = await open(`(() => { ${T} return h(Intent.Board, { lanes: [{ id: 'a', title: 'A', took: '9m', timer: T('done', 4140) }, { id: 'b', title: 'B', took: '9m' }] }); })()`, width), under = lanes.locator('.in-board-under').first();
        is(`Board: a lane has its timer in place of took, at its end, at ${width}`, [await under.innerText(), await under.evaluate((e) => Math.round(e.getBoundingClientRect().right - parseFloat(getComputedStyle(e).paddingRight) - e.querySelector('.in-timer').getBoundingClientRect().right))], ['1h', 0]);
      }
    },
    // On one line the timer stands on the middle of the name.
    async () => {
      const p = await open(`h(Intent.Process, { line: true, steps: [{ state: 'done', name: 'Build', timer: { state: 'done', worked: 60, at: 1 } }, { state: 'now', name: 'Review', round: '2 of 3', timer: { state: 'works', worked: 60, at: 1 } }, { name: 'Open' }] })`);
      is('Process on one line: a timer is on the middle of its name', await p.$$eval('.in-process-line .in-timer', (l) => l.map((t) => { const a = t.getBoundingClientRect(), b = t.closest('li').querySelector('.in-process-name').getBoundingClientRect(); return Math.abs((a.top + a.bottom - b.top - b.bottom) / 2) < .6; })), [true, true]);
    },
    // Every timer on every ground that a row can have: at rest, where you are, under the pointer, and where it waits for you. Its own ground is far enough from that of the row.
    ...['zinc', 'zinc-dark'].map((theme) => async () => {
      const p = await open(`(() => { const T = (state) => ({ state, worked: 2460, at: Date.now() }), all = ['works', 'rests', 'waits', 'done'].flatMap((k) => [0, 1, 2, 3].map((n) => ({ id: k + n, label: k, title: k, timer: T(k), current: n % 2 > 0, ask: n > 1, state: n > 1 ? 'you' : 'running' }))), asks = all.map((x) => ({ ...x, asks: x.ask ? 'b' : undefined }));
        return h('div', null, h(Intent.Contents, { groups: [asks] }), h(Intent.Team, { groups: [{ items: asks }] }), h(Intent.Path, { steps: [...all, { title: 'on it', state: 'working', timer: T('works') }] }), h(Intent.Palette, { groups: [{ items: all.filter((x, i) => i % 4 === 0) }] }),
          h(Intent.Board, { lanes: [{ id: 'l', title: 'L', timer: T('done'), items: all.map((x) => ({ ...x, card: true, ask: x.ask ? { label: 'c' } : undefined })) }] }), h(Intent.Process, { steps: [{ state: 'now', name: 'a', timer: T('works'), came: h(Intent.Process, { line: true, steps: [{ state: 'done', name: 'b', timer: T('done') }] }) }] }), h(Intent.EventLog, { events: [{ text: 'a', timer: T('works') }] }),
          h(Intent.Flow, { items: all.filter((x, i) => i % 4 === 0).map(({ label, timer }) => ({ title: label, timer, body: 'x' })) }), [false, true].map((current) => h('div', { key: current }, all.filter((x, i) => i % 4 === 0).map((x) => h(Intent.Row, { key: x.id, title: h(Intent.Timer, x.timer), current })))), all.filter((x, i) => i % 4 === 0).map((x) => h(Intent.BarDetails, { key: x.id, title: 'a', note: h(Intent.Timer, x.timer) }))); })()`);
      await p.evaluate((id) => { const t = Theme.THEMES.find((x) => x.id === id), e = document.documentElement; for (const k in t.values) e.style.setProperty('--' + k, t.values[k]); e.style.colorScheme = t.dark ? 'dark' : 'light'; document.head.appendChild(document.createElement('style')).textContent = '* { transition: none !important; }'; }, theme);
      // How far two colours are from each other as the eye sees it, in OKLab. A state on the page is 5 from it, and less than 4 is hard to see.
      const near = (hovered) => p.evaluate((hovered) => {
        const paint = document.createElement('canvas').getContext('2d', { willReadFrequently: true }), seen = {};
        const lab = (c) => seen[c] ||= (() => { paint.clearRect(0, 0, 1, 1); paint.fillStyle = c; paint.fillRect(0, 0, 1, 1); const [r, g, b, a] = [...paint.getImageData(0, 0, 1, 1).data].map((x) => x / 255), [R, G, B] = [r, g, b].map((x) => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4), l = Math.cbrt(.4122 * R + .5363 * G + .0515 * B), m = Math.cbrt(.2119 * R + .6807 * G + .1074 * B), s = Math.cbrt(.0883 * R + .2817 * G + .63 * B); return { a, at: [.2105 * l + .7936 * m - .0041 * s, 1.978 * l - 2.4286 * m + .4506 * s, .0259 * l + .7828 * m - .8087 * s] }; })();
        return [...document.querySelectorAll('.in-timer')].filter((t) => !hovered || t.matches(':hover')).map((t) => {
          const s = getComputedStyle(t), own = s.backgroundImage === 'none' ? s.backgroundColor : /(?:oklab|oklch|rgba?|color)\([^)]*\)/.exec(s.backgroundImage)[0]; let e = t.parentElement; while (e !== document.documentElement && lab(getComputedStyle(e).backgroundColor).a < 1) e = e.parentElement;
          const row = e === document.documentElement ? getComputedStyle(document.body).backgroundColor : getComputedStyle(e).backgroundColor, a = lab(own).at, b = lab(row).at, far = 100 * Math.hypot(...a.map((x, i) => x - b[i])), item = t.closest('a, li, button, summary') || e;
          return [far, `${t.dataset.state} in ${e.className.split(' ')[0] || e.tagName}${item.closest('[aria-current]') ? ', current' : ''}${item.closest('.is-asking') ? ', asks' : ''}${hovered ? ', hover' : ''}: ${far.toFixed(1)}`];
        }).filter(([far]) => !(far >= 4)).map((x) => x[1]);
      }, hovered);
      is(`${theme}: every timer is seen on its row`, await near(false), []);
      const all = await p.locator('.in-timer').all(), lost = []; for (const t of all) { await t.scrollIntoViewIfNeeded(); await t.hover({ force: true }); lost.push(...await near(true)); }
      is(`${theme}: and under the pointer`, [all.length > 80, lost], [true, []]);
    }),
    // A press on the timer of a row in a palette.
    async () => {
      const p = await open(`h(Intent.Palette, { onSelect: (x) => { window.CHOSE = [...(window.CHOSE || []), x.label]; }, groups: [{ items: ['A', 'B'].map((label) => ({ label, state: 'running', timer: { state: 'rests', worked: 2460, at: 1, parts: [{ name: 'Build', worked: 2460 }], onPress: label === 'B' ? () => { window.PRESSED = true; } : undefined } })) }] })`, 1200, null, { hasTouch: true });
      const there = () => p.evaluate(() => [window.CHOSE, document.activeElement.matches('[data-slot=in-palette-input]'), !!window.PRESSED, document.querySelectorAll('.in-timer-card').length]), time = p.locator('.in-timer');
      await p.click('[data-slot=in-palette-input]'); await time.nth(0).click(); is('Palette: a press on a timer chooses its row, and you can go on typing', await there(), [['A'], true, false, 0]);
      await time.nth(1).click(); is('Palette: also when the timer has something to do of its own', await there(), [['A', 'B'], true, false, 0]); await time.nth(0).tap(); is('Palette: and with a finger', await there(), [['A', 'B', 'A'], true, false, 0]);
      await p.mouse.move(900, 700); await time.nth(0).hover(); await p.waitForSelector('.in-timer-card'); await p.locator('.in-timer-card').click(); is('Palette: the card opens on hover, and a press on it chooses nothing', await there(), [['A', 'B', 'A'], true, false, 1]);
    },
    // The first key after the focus opened the card, and a card that grows at the edge of the window.
    async () => {
      const T = `h(Intent.Timer, { state: 'rests', worked: 2460, at: 1, parts: [{ name: 'Build', worked: 2460 }] })`, p = await open(`h('div', null, h('button', null, 'a'), ${T})`), many = () => p.locator('.in-timer-card').count();
      for (const k of ['Enter', 'Space']) { await p.focus('button'); await p.keyboard.press('Tab'); const first = await many(); await p.keyboard.press(k); const then = await many(); await p.keyboard.press(k); is(`${k} closes the card that the focus opened, and opens it again`, [first, then, await many()], [1, 0, 1]); }
      await p.mouse.move(900, 700); await p.focus('button'); await p.hover('.in-timer'); await p.waitForSelector('.in-timer-card'); await p.click('.in-timer'); is('The first press on a card that the pointer opened keeps it', await many(), 1); await p.click('.in-timer'); is('and the next closes it', await many(), 0);

      const g = await open(`h(() => { const [n, set] = React.useState(1); window.show = (n) => ReactDOM.flushSync(() => set(n)); return [{ right: 10, top: 100 }, { left: 300, bottom: 150 }].map((style, i) => h('div', { key: i, style: { position: 'fixed', ...style } }, h(Intent.Timer, { state: 'rests', worked: 60 * n, at: 1, parts: Array.from({ length: i ? n : 1 }, (_, k) => ({ name: i ? 'Step ' + k : 'Long '.repeat(n), worked: 60 })) }))); })`);
      for (const [i, edge] of [[0, 'at the side'], [1, 'at the bottom']]) {
        await g.evaluate(() => show(1)); await g.mouse.move(600, 300); await g.waitForFunction(() => !document.querySelector('.in-timer-card')); await g.locator('.in-timer').nth(i).click(); const size = () => g.locator('.in-timer-card').evaluate((e) => { const r = e.getBoundingClientRect(), b = e.parentElement.getBoundingClientRect(); return [r.width * r.height, r.left >= 3 && r.right <= innerWidth - 3 && r.bottom <= innerHeight - 3 && (r.top >= b.bottom || r.bottom <= b.top)]; }), before = await size();
        await g.evaluate(() => show(8)); await g.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))); const after = await size(); is(`A card that grows ${edge} is placed again`, [before[1], after[0] > before[0], after[1]], [true, true, true]);
      }
    },
    // A table whose rows open. The closed rows hold the widest numbers and the longest words, so a width that follows only what is shown would jump.
    ...[1200, 390].map((width) => async () => {
      const columns = `['What', { label: 'Took', strong: true }, 'Planning', { label: 'Build', group: 'Worked' }, { label: 'Fix', group: 'Worked' }, { label: 'Merge', group: 'Waited' }, { label: 'You', group: 'Waited' }, { label: 'Else', group: 'Waited' }, { label: 'Model', words: true }]`;
      const p = await open(`h(() => { const [n, set] = React.useState(1); window.renew = set; const why = { unknown: 'Nobody kept the time' }; return h(Intent.Breakdown, { label: 'Times', columns: ${columns}, defaultOpen: ['b'], rows: [
        { id: 'a', title: 'Alpha', cells: [n + 'm', null, why, 0], rows: [{ id: 'a1', title: 'Under alpha ' + 'long'.repeat(30), cells: ['1234h 56m', '999h 59m', '888h 58m', '777h 57m', '666h 56m', '555h 55m', '444h 54m', 'A model with a long name'], rows: [{ id: 'a2', title: 'Deepest', cells: [n + 'm'] }] }] },
        { id: 'b', title: 'Beta', ${go('beta')}, meta: 'began late', cells: ['2m'], rows: [{ id: 'b1', title: 'Under beta', cells: ['1m'] }] }, { id: 'c', title: 'Gamma', cells: ['3m'] }] }); })`, width), where = (what) => `${width}, ${what}`;
      await p.evaluate(() => document.fonts.ready);
      const names = () => p.$$eval('tbody th', (l) => l.map((e) => e.querySelector('.in-breakdown-title').textContent.slice(0, 11))), turn = (name) => p.getByRole('button', { name, exact: true }), alpha = turn('Alpha'), beta = turn('Beta');
      const edges = () => p.$$eval('thead th', (l) => l.map((e) => { const b = e.getBoundingClientRect(); return [e.innerText, Math.round(b.left * 100) / 100, Math.round(b.right * 100) / 100]; })), first = await edges(), wide = () => p.evaluate(() => document.documentElement.scrollWidth);
      is(where('what is open at first'), [await names(), await alpha.getAttribute('aria-expanded'), await beta.getAttribute('aria-expanded')], [['Alpha', 'Beta', 'Under beta', 'Gamma'], 'false', 'true']);
      const box = Object.fromEntries(first.map(([k, l, r]) => [k, [l, r]]));
      is(where('a group stands over exactly its columns'), [box.Worked, box.Waited], [[box.Build[0], box.Fix[1]], [box.Merge[0], box.Else[1]]]);
      const said = await p.locator('#t').ariaSnapshot();
      is(where('a screen reader gets the rows, the levels, none and why'), [/table "Times"/, /columnheader "Worked"/, /rowheader "Alpha"/, /button "Alpha"/, /rowheader "Beta began late"/, /link "Beta"/, /button "Beta" \[expanded\]/, /rowheader "Under beta level 2"/, /cell "none"/, /button "Not known: Nobody kept the time"/, /cell "0"/].filter((x) => !x.test(said)).map(String), []);
      is(where('and nothing of what is closed'), /Under alpha|1234h|Deepest/.test(said), false);
      await alpha.click(); is(where('a press opens a row'), [await names(), await alpha.getAttribute('aria-expanded')], [['Alpha', 'Under alpha', 'Beta', 'Under beta', 'Gamma'], 'true']); is(where('and no column moves'), await edges(), first);
      await p.keyboard.press('Tab'); await p.keyboard.press('Tab'); is(where('Tab goes on to the row under it'), await p.evaluate(() => document.activeElement.textContent.slice(0, 11)), 'Under alpha');
      await p.keyboard.press('Enter'); is(where('Enter opens the third level'), (await names()).slice(0, 3), ['Alpha', 'Under alpha', 'Deepest']); is(where('and still no column moves'), await edges(), first);
      const deep = await p.$$eval('tbody .in-breakdown-title', (l) => l.slice(0, 3).map((e) => { const r = document.createRange(); r.selectNodeContents(e.lastChild); return r.getBoundingClientRect().left; })); is(where('each level starts further in'), deep[0] < deep[1] && deep[1] < deep[2], true);
      is(where('no number is cut or runs into the next'), await p.$$eval('td', (l) => l.filter((e) => e.scrollWidth > e.clientWidth + 1).length), 0);
      await p.evaluate(() => ReactDOM.flushSync(() => renew(7))); is(where('new numbers keep the rows open, and the focus'), [(await names()).slice(0, 3), await p.locator('tbody tr').nth(2).locator('td').first().innerText(), await p.evaluate(() => document.activeElement.textContent.slice(0, 11))], [['Alpha', 'Under alpha', 'Deepest'], '7m', 'Under alpha']);
      await p.keyboard.press('Space'); is(where('Space closes it'), (await names()).slice(0, 3), ['Alpha', 'Under alpha', 'Beta']);
      await beta.focus(); await p.keyboard.press('Enter'); is(where('beside a link the icon turns the row and goes nowhere'), [await names(), await p.evaluate(() => window.OPENED ?? null)], [['Alpha', 'Under alpha', 'Beta', 'Gamma'], null]);
      await p.getByRole('link', { name: 'Beta' }).click(); is(where('the link goes there and turns nothing'), [await p.evaluate(() => window.OPENED), await beta.getAttribute('aria-expanded')], ['beta', 'false']);
      const why = p.getByRole('button', { name: 'Not known: Nobody kept the time' }); await why.focus(); await p.keyboard.press('Enter'); is(where('a question mark says why'), await p.getByRole('dialog', { name: 'Not known' }).innerText(), 'Nobody kept the time'); await p.keyboard.press('Escape'); is(where('and Escape goes back to it'), await why.evaluate((e) => e === document.activeElement), true);
      is(where('numbers stand at the right, words at the left, digits have one width'), await p.$$eval('tbody tr:first-child td', (l) => [l[0], l[7]].map((e) => [getComputedStyle(e).textAlign, getComputedStyle(e).fontVariantNumeric])), [['right', 'tabular-nums'], ['left', 'tabular-nums']]);
      is(where('the page does not scroll sideways'), await wide(), width);
      if (width > 390) return;
      const at = () => p.evaluate(() => { const w = document.querySelector('.in-breakdown'), l = (e) => Math.round(e.getBoundingClientRect().left); return [w.scrollLeft > 0, l(document.querySelector('thead .is-first')), l(document.querySelector('tbody .is-first')), l(document.querySelector('tbody td')) < 100]; });
      await p.evaluate(() => { document.querySelector('.in-breakdown').scrollLeft = 0; }); await alpha.focus(); await p.keyboard.press('ArrowRight'); await p.waitForFunction(() => document.querySelector('.in-breakdown').scrollLeft > 0); is('390, the arrow keys scroll the numbers', (await at())[0], true);
      await p.evaluate(() => { document.querySelector('.in-breakdown').scrollLeft = 200; }); is('390, the numbers scroll and the first column stays', await at(), [true, 0, 0, true]); is('390, and lies over them', await p.evaluate(() => { const b = document.querySelector('tbody th').getBoundingClientRect(); return !!document.elementFromPoint(b.right - 4, b.top + 20).closest('th.is-first'); }), true);
      await p.evaluate(() => { document.querySelector('.in-breakdown').scrollLeft = 9999; }); is('390, nor does the page at the end', [await wide(), await p.evaluate(() => { scrollTo(99, 0); return scrollX; })], [390, 0]);
    }),
    async () => {
      const p = await open(`h(Intent.Breakdown, { label: 'Many', columns: ['What', 'Took'], rows: Array.from({ length: 400 }, (_, i) => ({ id: i, title: 'Row ' + i, cells: [i + 'm'], rows: [{ id: 'u' + i, title: 'Under ' + i, cells: [i + 'h'] }] })) })`), many = () => p.locator('tbody tr').count(), was = await many();
      await p.getByRole('button', { name: 'Row 399', exact: true }).click(); is('Several hundred rows: only what is open is there', [was, await many()], [400, 401]);
      const odd = await open(`h(R.Fragment, null, h('p', null, 'Beside it'), h(Intent.Breakdown, { columns: ['What', 'A', 'B', 'C', 'D', 'E'], rows: [{ id: 1, title: 'A', cells: [{}, { unknown: '' }, { unknown: true }, NaN, true] }] }))`.replace('R.Fragment', 'React.Fragment'));
      is('What is not known never breaks the page, also without a reason', [await odd.getByText('Beside it').count(), await odd.getByRole('button', { name: 'Not known: Nothing says why' }).count()], [1, 5]);
      const twice = await open(`h(() => { const [n, set] = React.useState(1); window.renew = set; const one = [{ id: 'same', title: 'Same', cells: [n + 'm'] }], a = { id: 'a', title: 'A', rows: one }, b = { id: 'b', title: 'B', rows: one }; return h(Intent.Breakdown, { columns: ['What', 'Took'], defaultOpen: ['a', 'b'], rows: n === 1 ? [a, b] : [b, a] }); })`);
      await twice.evaluate(() => window.renew(4)); await twice.getByText('4m').first().waitFor(); is('One that stands under two rows has the new number in both', await twice.locator('tbody td').allInnerTexts(), ['–\nnone', '4m', '–\nnone', '4m']);
      const plain = await open(`h(Intent.Breakdown, { columns: ['What', 'Took'], rows: [{ id: 1, title: 'A', cells: ['1m'] }] })`); is('Without groups there is one line of heads', [await plain.locator('thead tr').count(), await plain.locator('[rowspan]').count(), await plain.getByRole('button').count()], [1, 0, 0]);
    },
    // A line of time. The moments are local, as people read them.
    ...[1200, 390].map((width) => async () => {
      const p = await open(`h(() => {
        const at = (m) => +new Date(2025, 11, 1, 9, m), [end, set] = React.useState(300); window.grow = (n) => ReactDOM.flushSync(() => set(n));
        const parts = [[0, 60, 'plan'], [60, 120, 'build'], [120, 120.2, 'you'], [120.2, 180, 'build'], [180, 230, 'none', 'Paused'], [230, 240, 'none', 'It was closed for a long while, and that is a reason with many words in it'], [250, end, 'build']];
        return h('div', null, h(Intent.Timeline, { label: 'Time', name: 'Agents', from: at(0), now: at(end), took: '5h 0m given', pieces: parts.map(([a, b, kind, why]) => ({ from: at(a), to: at(b), kind, why })).map((x, i) => i === 2 ? { ...x, from: at(120), to: at(120) + 12000 } : i === 3 ? { ...x, from: at(120) + 12000 } : x),
          kinds: [{ key: 'plan', words: 'Planning', look: 'plan', shown: '1h given' }, { key: 'build', words: 'Building', look: 'work' }, { key: 'review', words: 'Review', look: 'check' }, { key: 'merge', words: 'Merge', look: 'wait', shown: { unknown: 'Nobody kept it' } }, { key: 'you', words: 'Waited for you', look: 'you' }, { key: 'none', words: 'Nothing happened', look: 'nothing' }],
          meanwhile: { name: 'You', words: 'Waited for you', text: 'at the same time.', pieces: [{ from: at(150), to: at(180) }] }, notes: ['A note.'] }), h('p', { id: 'below' }, 'below')); })`, width), where = (what) => `${width}, ${what}`;
      await p.evaluate(() => document.fonts.ready);
      const lines = p.getByRole('slider'), agents = lines.nth(0), said = () => p.innerText('.in-timeline-said'), below = () => p.evaluate(() => document.getElementById('below').getBoundingClientRect().top);
      const marks = (n, all = 300) => lines.nth(n).evaluate((e, all) => { const w = e.getBoundingClientRect(); return [...e.querySelectorAll('i')].map((i) => { const b = i.getBoundingClientRect(); return [[i.dataset.look, i.dataset.short && 'short'].filter(Boolean).join(' '), (b.left - w.left) / w.width * all, (b.width + (i.dataset.short ? 0 : 1)) / w.width * all]; }); }, all);
      const near = (got, want) => got.length === want.length && got.every(([k, l, w], i) => k === want[i][0] && Math.abs(l - want[i][1]) < .3 && (want[i][2] === null || Math.abs(w - want[i][2]) < .3)) || got;
      is(where('each stretch stands where it was and is as wide as it lasted'), near(await marks(0), [['plan', 0, 60], ['work', 60, 60], ['you short', 120, null], ['work', 120.2, 59.8], ['nothing', 180, 50], ['nothing', 230, 10], ['unknown', 240, 10], ['work', 250, 50]]), true);
      is(where('a very short one can be seen, over its neighbour'), await p.locator('i[data-short]').evaluate((e) => { const b = e.getBoundingClientRect(); return [b.width, document.elementFromPoint(b.left + 1, b.top + 5) === e]; }), [2, true]);
      is(where('the second line'), near(await marks(1), [['you', 150, 30]]), true);
      is(where('each kind is added up, a given text is kept'), await p.$$eval('.in-timeline-sums li', (l) => l.map((e) => e.textContent)), ['Planning 1h given', 'Building 2h 49m', 'Merge not known', 'Waited for you 12s', 'Nothing happened 1h', 'Not known 10m']);
      const words = (await p.$$eval('.in-timeline > p:not(.in-timeline-said)', (l) => l.map((e) => e.textContent)));
      is(where('the words'), words, ['Running for 5h 0m given, since 1 Dec 2025, 09:00.', 'Merge is not known. Nobody kept it.', 'Waited for you 30m at the same time.', 'The longest time that nothing happened: 1h, 12:00 to 13:00. Paused (50m). It was closed for a long while, and that is a reason with many words in it (10m).', 'A note.']);
      const first = await below(); await p.focus('[role=slider]'); const go = async (k) => { await p.keyboard.press(k); return said(); };
      is(where('the arrow keys read each stretch'), [await go('ArrowRight'), await go('ArrowRight'), await go('ArrowRight'), await go('ArrowLeft')], ['Planning 1h given, 09:00 to 10:00.', 'Building 1h, 10:00 to 11:00.', 'Waited for you 12s, at 11:00.', 'Building 1h, 10:00 to 11:00.']);
      is(where('a screen reader hears the same'), [await agents.getAttribute('aria-label'), await agents.getAttribute('aria-valuetext'), await agents.getAttribute('aria-valuenow')], ['Time, Agents', 'Building 1h, 10:00 to 11:00.', '2']);
      is(where('End goes to the last, and stops there'), [await go('End'), await go('ArrowRight')], Array(2).fill('Building 50m, 13:10 until now.'));
      const tops = []; for (const k of ['Home', ...Array(7).fill('ArrowRight')]) { await go(k); tops.push(await below()); } is(where('nothing moves when another is chosen'), tops, Array(8).fill(first));
      await p.evaluate(() => grow(360)); is(where('when the end grows the choice stays and nothing moves'), [await said(), await below(), near(await marks(0, 360), [['plan', 0, 60], ['work', 60, 60], ['you short', 120, null], ['work', 120.2, 59.8], ['nothing', 180, 50], ['nothing', 230, 10], ['unknown', 240, 10], ['work', 250, 110]])], ['Building 1h 50m, 13:10 until now.', first, true]);
      await go('Escape'); is(where('Escape lets go'), [await said(), await p.locator('.in-timeline-chosen').count()], ['Press the line to read about a stretch, or use the arrow keys.', 0]);
      await p.keyboard.press('Tab'); await go('ArrowRight'); is(where('the second line is the next Tab stop'), await said(), 'Waited for you 30m, 11:30 to 12:00.');
      await p.keyboard.press('Tab'); is(where('and then the list'), await p.evaluate(() => document.activeElement.textContent), 'Show all 9 stretches as a list');
      await p.keyboard.press('Enter'); is(where('the list has all of them'), [await p.locator('tbody tr').count(), (await p.locator('tbody tr').nth(4).innerText()).split('\t')], [9, ['12:00 to 12:50', 'Nothing happened', '50m', 'Paused']]);
      const box = await agents.boundingBox(); await p.mouse.click(box.x + box.width * 120 / 360 - 3, box.y + 12); is(where('a press beside a thin one finds it'), await said(), 'Waited for you 12s, at 11:00.');
      await p.mouse.click(box.x + box.width * 30 / 360, box.y + 12); is(where('a press on a stretch chooses it'), await said(), 'Planning 1h given, 09:00 to 10:00.'); is(where('a finger has room on both lines'), (await lines.evaluateAll((l) => l.map((e) => e.getBoundingClientRect().height))).every((x) => x >= 24), true);
      is(where('no sideways scroll'), await p.evaluate(() => document.documentElement.scrollWidth), width);
    }),
    // The words under the line, at any length: they never touch, stay inside and are few. Nor do the marks leave the line.
    ...[1200, 390, 320].map((width) => async () => {
      const p = await open(`h(() => { const [d, set] = React.useState({ from: 1, to: 2 }); window.show = (x) => ReactDOM.flushSync(() => set(x)); return h(Intent.Timeline, { name: 'Agents', kinds: [{ key: 'a', words: 'A', look: 'work' }, { key: 'b', words: 'B', look: 'check' }], ...d }); })`, width); await p.evaluate(() => document.fonts.ready);
      for (const [name, start, minutes, many] of [['a minute', [16, 44], 1, 1], ['ten minutes', [16, 44], 10, 3], ['six hours', [16, 44], 384, 18], ['past midnight', [22, 10], 300, 5], ['two days', [16, 44], 2900, 40], ['nine days', [9, 0], 12960, 27], ['forty days', [9, 0], 57600, 50], ['three years', [9, 0], 1576800, 50], ['thousands of tiny ones', [9, 0], 600, 3000]]) {
        const got = await p.evaluate(([start, minutes, many]) => {
          const from = +new Date(2025, 9, 20, ...start), one = minutes * 60000 / many; show({ from, to: from + minutes * 60000, pieces: Array.from({ length: many }, (_, i) => ({ from: from + i * one, to: from + (i + 1) * one, kind: 'ab'[i % 2] })) });
          const line = document.querySelector('.in-timeline-marks').getBoundingClientRect(), t = [...document.querySelectorAll('.in-timeline-axis span')].map((e) => e.getBoundingClientRect()), m = [...document.querySelectorAll('.in-timeline-marks i')].map((e) => e.getBoundingClientRect());
          return { apart: t.every((b, i) => !i || b.left - t[i - 1].right >= 4), few: t.length >= 2 && t.length <= 10, inside: [...t, ...m].every((b) => b.left >= line.left - 1 && b.right <= line.right + 1), seen: m.length > 0 && m.every((b) => b.width >= 1.9), some: m.length <= line.width / 3 + 1, wide: document.documentElement.scrollWidth <= innerWidth };
        }, [start, minutes, many]);
        is(`${width}, ${name}: words apart and few, marks inside and seen`, got, { apart: true, few: true, inside: true, seen: true, some: true, wide: true });
      }
      await p.focus('[role=slider]'); await p.keyboard.press('PageUp'); is(`${width}, of thousands one key goes ten further, and the line is one Tab stop`, [await p.getAttribute('[role=slider]', 'aria-valuenow'), await p.locator('[tabindex="0"]').count()], ['10', 1]);
    }),
    async () => {
      const p = await open(`h(() => { const [d, set] = React.useState({}); window.show = (x) => ReactDOM.flushSync(() => set(x)); return h(Intent.Timeline, d); })`), show = (d) => p.evaluate((d) => { show(eval('(' + d + ')')); return document.querySelector('.in-timeline').innerText.replace(/\s+/g, ' ').trim(); }, d), day = 'new Date(2025, 11, 1, 9)', later = 'new Date(2025, 11, 1, 10)';
      is('Without data it says so, and makes nothing up', [await show('{}'), await show(`{ unknown: 'It has not begun' }`), await p.getByRole('slider').count()], ['Not known when it began.', 'Not known when it began. It has not begun.', 0]);
      is('A beginning alone is one time that is not known', await show(`{ from: ${day}, to: ${later} }`), 'It took 1h, from 09:00 to 10:00 on 1 Dec 2025. 09:00 09:10 09:20 09:30 09:40 09:50 10:00 Press the line to read about a stretch, or use the arrow keys. Not known 1h');
      await show(`{ from: ${day}, to: ${later}, meanwhile: { name: 'You', words: 'Waited', pieces: [] }, kinds: [{ key: 'a', words: 'A', look: 'work' }], pieces: [{ from: ${day}, to: ${later}, kind: 'a' }] }`);
      is('Without anything that waited there is no second line, and one stretch fills the first', [await p.getByRole('slider').count(), await p.getByText('Waited').count(), await p.locator('.in-timeline-marks i').count(), await p.getByRole('button').count()], [1, 0, 1, 0]);
      is('One that has just begun', (await show(`{ from: ${day}, now: ${day}, pieces: [] }`)).startsWith('Running for <1s, since 1 Dec 2025, 09:00.'), true);
      is('Wrong moments and two at once never break it', await show(`{ from: ${day}, to: ${later}, kinds: [{ key: 'a', words: 'A', look: 'work' }, { key: 'b', words: 'B', look: 'check' }], pieces: [{ from: 'x', to: 5, kind: 'a' }, { from: new Date(2025, 11, 1, 8), to: new Date(2025, 11, 1, 9, 40), kind: 'a' }, { from: new Date(2025, 11, 1, 9, 30), to: new Date(2025, 11, 1, 12), kind: 'b' }] }`).then((t) => t.match(/A \S+ B \S+/)?.[0]), 'A 40m B 20m');
    },
    async () => {
      const looks = ['plan', 'work', 'test', 'check', 'machine', 'wait', 'you', 'nothing', 'orchestrator', 'other'], p = await open(`h(Intent.Timeline, { from: 1000, to: 1101000, kinds: ${JSON.stringify(looks)}.map((k) => ({ key: k, words: k, look: k })), pieces: ${JSON.stringify(looks)}.map((k, i) => ({ from: 1000 + i * 100000, to: 101000 + i * 100000, kind: k })) })`);
      const plain = () => p.$$eval('.in-timeline-marks i', (l) => new Set(l.map((e) => { const s = getComputedStyle(e), c = /(rgba?|oklab|color)\([^)]*\)/g; return [s.backgroundImage, s.boxShadow, s.borderStyle].join().replace(c, ''); })).size);
      is('Kinds differ without their colour', await plain(), 11);
      for (const id of await p.evaluate(() => Theme.THEMES.map((t) => t.id))) {
        await p.evaluate((id) => { const t = Theme.THEMES.find((x) => x.id === id), e = document.documentElement; for (const k in t.values) e.style.setProperty('--' + k, t.values[k]); e.style.colorScheme = t.dark ? 'dark' : 'light'; }, id);
        is(`${id}: work and a person have the colours of the theme`, [await p.look(p.locator('i[data-look=work]').first()), await p.look(p.locator('i[data-look=you]').first())], [await p.token('active'), await p.token('asks')]);
      }
    },
    // A finger. Five minutes are about 5 pixels wide here, and the nearest small stretch wins, but not well inside a large one.
    async () => {
      const p = await open(`h(() => { const at = (h, m) => +new Date(2025, 11, 1, h, m); return h(Intent.Timeline, { name: 'Agents', from: at(9, 0), to: at(15, 24), kinds: [{ key: 'a', words: 'Building', look: 'work' }, { key: 'y', words: 'Waited for you', look: 'you' }], pieces: [{ from: at(9, 0), to: at(11, 0), kind: 'a' }, { from: at(11, 0), to: at(11, 5), kind: 'y' }, { from: at(11, 5), to: at(15, 24), kind: 'a' }], meanwhile: { name: 'You', words: 'Asked you', pieces: [{ from: at(9, 31), to: at(9, 36) }] } }); })`, 390, undefined, { hasTouch: true });
      const tap = async (n, beside) => { const x = await p.getByRole('slider').nth(n).evaluate((e) => { const b = e.querySelector('i[data-look=you]').getBoundingClientRect(); return [b.left, b.right, b.top + b.height / 2]; }); await p.touchscreen.tap(beside < 0 ? x[0] + beside : beside > 0 ? x[1] + beside : (x[0] + x[1]) / 2, x[2]); const said = await p.innerText('.in-timeline-said'); await p.getByRole('slider').nth(n).focus(); await p.keyboard.press('Escape'); return said.split(/ \d| the /)[0]; };
      for (const [n, small, far] of [[0, 'Waited for you', 'Building'], [1, 'Asked you', 'Press']]) { const got = []; for (const x of [-8, -5, -1, 0, 1, 5, 8, -30, 30]) got.push(await tap(n, x)); is(`A finger finds a small stretch from beside it, line ${n + 1}`, got, [...Array(7).fill(small), far, far]); }
    },
    async () => {
      const p = await open(`h(() => { const [d, set] = React.useState({}); window.show = (x) => ReactDOM.flushSync(() => set(x)); return h(Intent.Timeline, d); })`, 390), kinds = `[{ key: 'a', words: 'A', look: 'work' }, { key: 'b', words: 'B', look: 'check' }, { key: 'n', words: 'Nothing happened', look: 'nothing' }]`;
      const show = (d) => p.evaluate(([d, k]) => { const at = (h, m = 0) => +new Date(2025, 11, 1, h, m), kinds = eval(k); show(eval('(' + d + ')')); return [...document.querySelectorAll('.in-timeline > p:not(.in-timeline-said)')].map((e) => e.textContent); }, [d, kinds]);
      const still = async (list) => (await show(`{ kinds, from: at(9), to: at(18), pieces: ${list} }`)).find((t) => /longest/.test(t));
      is('Of several empty times the longest is named, wherever it stands', [await still(`[{ from: at(9), to: at(10), kind: 'n', why: 'One' }, { from: at(10), to: at(11), kind: 'a' }, { from: at(11), to: at(14), kind: 'n', why: 'Two' }, { from: at(14), to: at(15), kind: 'a' }, { from: at(15), to: at(17), kind: 'n', why: 'Three' }, { from: at(17), to: at(18), kind: 'a' }]`)], ['The longest time that nothing happened: 3h, 11:00 to 14:00. Two.']);
      is('Each of several reasons has its own length, the longest first', await still(`[{ from: at(9), to: at(10), kind: 'a' }, { from: at(10), to: at(10, 5), kind: 'n', why: 'Paused' }, { from: at(10, 5), to: at(14), kind: 'n' }, { from: at(14), to: at(18), kind: 'a' }]`), 'The longest time that nothing happened: 4h, 10:00 to 14:00. Not known why (3h 55m). Paused (5m).');
      is('The same reason twice is one, with its whole length', await still(`[{ from: at(9), to: at(10), kind: 'n', why: 'Paused' }, { from: at(10), to: at(10, 30), kind: 'n', why: 'It was closed.' }, { from: at(10, 30), to: at(11), kind: 'n', why: 'Paused' }, { from: at(11), to: at(18), kind: 'a' }]`), 'The longest time that nothing happened: 2h, 09:00 to 11:00. Paused (1h 30m). It was closed (30m).');
      is('A reason that is not known never becomes the one of another time', await still(`[{ from: at(9), to: at(10), kind: 'n', why: 'Paused' }, { from: at(10), to: at(11), kind: 'a' }, { from: at(11), to: at(14), kind: 'n' }, { from: at(14), to: at(18), kind: 'a' }]`), 'The longest time that nothing happened: 3h, 11:00 to 14:00. Not known why.');
      const end = async (to) => [(await show(`{ kinds, from: at(9), ${to} now: at(12), pieces: [{ from: at(9), to: at(10), kind: 'a' }] }`))[0], (await p.locator('.in-timeline-axis span').last().innerText())];
      is('Only without an end it goes on', [await end(''), await end('to: null,')], Array(2).fill(['Running for 3h, since 1 Dec 2025, 09:00.', 'now']));
      is('An end that cannot be read is not known', [await end(`to: 'soon',`), await end('to: NaN,')], Array(2).fill(['It began 1 Dec 2025, 09:00. Not known when it ended.', '10:00']));
      is('What waited can be not known', (await show(`{ kinds, from: at(9), to: at(10), pieces: [], meanwhile: { name: 'You', words: 'Waited for you', shown: { unknown: 'There is no log' }, text: 'at the same time.', pieces: [] } }`))[1], 'Waited for you is not known. There is no log.');
      // In each three, A takes 2 of 3.5 but the longest one is B.
      const spots = await p.evaluate((k) => { const from = +new Date(2025, 11, 1, 9), kinds = eval(k), pieces = []; let at = from; for (let i = 0; i < 1500; i++) for (const [kind, n] of [['a', 1000], ['b', 1500], ['a', 1000]]) pieces.push({ from: at, to: at += n, kind }); show({ kinds, from, to: at, pieces }); const l = [...document.querySelectorAll('.in-timeline-marks i')]; return [l.length > 50, [...new Set(l.map((e) => e.dataset.look))], l.every((e) => /^\d+ short stretches, mostly A$/.test(e.title))]; }, kinds);
      is('A spot with many short ones shows the kind that takes most of it', spots, [true, ['work'], true]);
      await show(`{ kinds: [{ key: 'a', words: 'Review and fixing', look: 'work' }, { key: 'n', words: 'Nothing happened', look: 'nothing' }], from: at(-2), to: at(27), pieces: [{ from: at(-2), to: at(10), kind: 'a' }, { from: at(10), to: at(27), kind: 'n', why: 'An agent worked, but on no pull request of this' }] }`); await p.evaluate(() => { document.body.style.padding = '0 24px'; }); await p.getByRole('button').click();
      is('The list breaks no word on a phone, and the page stays as wide', [await p.$$eval('.in-timeline :is(th, td)', (l) => l.flatMap((e) => { const n = e.firstChild; return n ? [...n.data.matchAll(/\S+/g)].filter((m) => { const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); return new Set([...r.getClientRects()].map((b) => b.top)).size > 1; }).map((m) => m[0]) : []; })), await p.evaluate(() => document.documentElement.scrollWidth)], [[], 390]);
    },
    // A document whose app is drawn once more before it draws what you wrote, as when something else on the page changes.
    async () => {
      const p = await open(`h(() => { const s = React.useState('One'), n = React.useState(0); window.again = () => ReactDOM.flushSync(() => n[1]((x) => x + 1)); window.take = (t) => ReactDOM.flushSync(() => s[1](t));
        return h(Intent.Document, { label: 'D', text: s[0], read: (t) => t.split(/\\n\\n+/).map((x) => ({ text: x, view: h('p', null, x) })), write: (n) => n.textContent, join: (t, l) => l.map((x) => x.text).join('\\n\\n'), edits: true, onChange: (t) => { window.TOLD = t; } }); })`);
      const sheet = p.getByRole('textbox', { name: 'D' }), stays = () => sheet.evaluate((e) => e === window.SHEET && e === document.activeElement);
      await sheet.locator('p').click(); await p.keyboard.press('End'); await sheet.evaluate((e) => { window.SHEET = e; }); await p.keyboard.type('!'); await p.evaluate(() => { window.dispatchEvent(new Event('pagehide')); again(); });
      is('An old draw takes neither the words nor the caret away', [await p.evaluate(() => TOLD), await sheet.innerText(), await stays()], ['One!', 'One!', true]);
      await p.keyboard.type('?'); is('You just go on writing', await sheet.innerText(), 'One!?');
      await p.evaluate(() => { window.dispatchEvent(new Event('pagehide')); take(TOLD); }); is('Nor does the app when it draws them', [await sheet.innerText(), await stays()], ['One!?', true]);
      await p.evaluate(() => take('One')); is('The words of before are drawn when the app goes back to them', await sheet.innerText(), 'One');
      // A caret can stand between two lines, in none of them.
      const between = async (at, key) => { await p.evaluate(() => take('A\n\nB')); await sheet.focus(); await sheet.evaluate((e, n) => (n === 'all' ? getSelection().selectAllChildren(e) : getSelection().collapse(e, n)), at); await p.keyboard.press(key); if (at !== 'all') await p.keyboard.type('x'); const t = await sheet.evaluate((e) => [...e.children].map((c) => c.textContent)); await p.evaluate(() => { window.dispatchEvent(new Event('pagehide')); take('C'); }); return t; };
      is('Enter before the first line, between two and after the last one', [await between(0, 'Enter'), await between(1, 'Enter'), await between(2, 'Enter')], [['', 'xA', 'B'], ['A', '', 'xB'], ['A', 'B', 'x']]);
      is('Tab with everything marked leaves the words alone', await between('all', 'Tab'), ['A', 'B']);
    },
    // Choices: one of a few, each with what it means.
    async () => {
      const three = `[{ value: 'a', label: 'I do', text: 'You merge.' }, { value: 'b', label: 'After I approve', text: 'Once, for all.' }, { value: 'c', label: 'By itself' }]`;
      const p = await open(`h(() => { const [v, set] = React.useState('a'); window.SAID = window.SAID || []; return h('div', null, h(Intent.Choices, { label: 'Who merges', options: ${three}, onChange: (x) => SAID.push(x) }), h(Intent.Choices, { label: 'Held', options: ${three}, value: v, onChange: (x) => { window.ASKED = x; if (x !== 'c') set(x); } }), h(Intent.Choices, { label: 'Off', options: ${three}, defaultValue: 'b', disabled: true, onChange: () => { window.WRONG = true; } })); })`);
      const group = (name) => p.getByRole('radiogroup', { name, exact: true }), on = (name) => group(name).getByRole('radio').evaluateAll((l) => l.map((e) => +e.checked).join('')), first = group('Who merges'), rows = first.locator('.in-choice');
      is('One of the choices is chosen from the start', [await on('Who merges'), await on('Held'), await on('Off')], ['100', '100', '010']);
      is('The title names a choice, and its text describes it', await first.getByRole('radio').evaluateAll((l) => l.map((e) => { const said = (k) => (e.getAttribute(k) || '').split(' ').filter(Boolean).map((i) => document.getElementById(i).textContent).join(' '); return [said('aria-labelledby'), said('aria-describedby')]; })), [['I do', 'You merge.'], ['After I approve', 'Once, for all.'], ['By itself', '']]);
      const places = () => p.$$eval('.in-choice, .in-choice *', (l) => l.map((e) => { const b = e.getBoundingClientRect(); return [b.x, b.y, b.width, b.height]; })), before = await places(), box = await rows.nth(1).boundingBox();
      await p.mouse.click(box.x + box.width - 5, box.y + box.height - 5); is('The whole row chooses, and only in its own list', [await on('Who merges'), await on('Held'), await on('Off')], ['010', '100', '010']);
      is('Nothing moves when another one is chosen', await places(), before);
      await p.mouse.move(0, 790); is('The chosen row has the quiet ground', [await p.look(rows.nth(1)), await p.look(rows.nth(0))], [await p.token('band'), 'rgba(0, 0, 0, 0)']);
      await group('Held').getByText('After I approve').click(); is('With a value it shows what the app took', await on('Held'), '010');
      await group('Held').getByText('By itself').click(); is('A choice that is refused is not shown', [await p.evaluate(() => ASKED), await on('Held')], ['c', '010']);
      await group('Off').getByText('I do').click({ force: true }); is('What is off cannot be chosen', [await on('Off'), await p.evaluate(() => window.WRONG ?? null), await group('Off').getByRole('radio').evaluateAll((l) => l.every((e) => e.disabled))], ['010', null, true]);
    },
    // Its keys: the arrows look, Space and Enter choose. Two lists, in a form, and an app that answers later.
    async () => {
      const three = `[{ value: 'a', label: 'A', text: 'a' }, { value: 'b', label: 'B', text: 'b' }, { value: 'c', label: 'C', text: 'c' }]`;
      const p = await open(`h(() => { const [v, set] = React.useState('b'), [w, setW] = React.useState(null); window.SAID = window.SAID || []; window.SENT = window.SENT || 0; window.answer = (x) => ReactDOM.flushSync(() => set(x));
        return h('form', { onSubmit: (e) => { e.preventDefault(); SENT++; } }, h('button', { type: 'button' }, 'Before'), h(Intent.Choices, { label: 'One', options: ${three}, value: v, onChange: (x) => { SAID.push(x); if (window.SOON) set(x); } }), h(Intent.Choices, { label: 'Two', options: ${three}, value: w, onChange: setW }), h('button', null, 'After')); })`);
      const press = async (...all) => { for (const k of all) await p.keyboard.press(k); }, at = () => p.evaluate(() => { const e = document.activeElement, g = e.closest('[role=radiogroup]'); return g ? g.getAttribute('aria-label') + ' ' + e.value : e.textContent; });
      const dots = (name) => p.getByRole('radiogroup', { name }).getByRole('radio').evaluateAll((l) => l.map((e) => +e.checked).join('')), stops = (name) => p.getByRole('radiogroup', { name }).getByRole('radio').evaluateAll((l) => l.map((e) => e.tabIndex)), said = () => p.evaluate(() => SAID.splice(0));
      const walk = async (...all) => { const l = []; for (const k of all) { await press(k); l.push(await at()); } return l; };
      is('Each says its place in the list', await p.getByRole('radiogroup', { name: 'Two' }).getByRole('radio').evaluateAll((l) => l.map((e) => e.ariaPosInSet + ' of ' + e.ariaSetSize)), ['1 of 3', '2 of 3', '3 of 3']);
      await p.getByText('Before').focus(); is('Tab goes to the chosen one', await walk('Tab'), ['One b']);
      is('The arrows go one by one and stop at the ends', await walk('ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'ArrowUp', 'ArrowRight', 'ArrowUp'), ['One c', 'One c', 'One b', 'One a', 'One a', 'One b', 'One a']);
      is('They choose nothing', [await said(), await dots('One')], [[], '010']);
      is('The one with the focus is the stop', await stops('One'), [0, -1, -1]);
      const look = () => p.$$eval('.in-choice', (l) => l.slice(0, 2).map((e) => [getComputedStyle(e).outlineStyle, getComputedStyle(e.querySelector('input'), '::before').content !== 'none']));
      for (const [name, media] of [['light', {}], ['forced colours', { forcedColors: 'active' }]]) { await p.emulateMedia(media); is(`Focus is a line round the row and chosen a dot, ${name}`, await look(), [['solid', false], ['none', true]]); } await p.emulateMedia({ forcedColors: 'none' });
      is('Tab leaves from one that is not chosen, and with none chosen goes to the first', await walk('Tab'), ['Two a']);
      is('The list that was left stops at the chosen one again', await stops('One'), [-1, 0, -1]);
      is('Out, and back in from behind', await walk('ArrowDown', 'Tab', 'Shift+Tab', 'Shift+Tab', 'ArrowDown', 'Shift+Tab'), ['Two b', 'After', 'Two a', 'One b', 'One c', 'Before']);
      await press('Tab', 'ArrowUp', 'Space'); is('Space asks for the one with the focus, and the dot waits for the app', [await said(), await dots('One')], [['a'], '010']);
      await press('Enter'); is('So does Enter, without sending the form', [await said(), await dots('One'), await p.evaluate(() => SENT)], [['a'], '010', 0]);
      await p.getByRole('radiogroup', { name: 'One' }).getByText('C', { exact: true }).click(); is('And a press', [await said(), await dots('One')], [['c'], '010']);
      await p.evaluate(() => { window.SOON = true; }); await press('Enter'); is('Shown at once', [await said(), await dots('One')], [['c'], '001']);
      await press('Enter', 'Space'); is('The chosen one is not asked for again', await said(), []);
      await p.evaluate(() => answer('b')); is('A late refusal puts the dot back, and the focus stays', [await dots('One'), await at()], ['010', 'One c']);
      await press('Space'); is('It can be asked for again', [await said(), await dots('One')], [['c'], '001']);
    },
    async () => {
      const p = await open(`h(Intent.Choices, { label: 'Long', options: [{ value: 'a', label: 'x'.repeat(90), text: 'y'.repeat(200) }, { value: 'b', label: 'Short', text: 'z' }] })`, 320);
      is('Long words wrap on a phone, and the marks keep their size', [await p.evaluate(() => document.documentElement.scrollWidth), await p.$$eval('.in-choice input', (l) => l.map((e) => [e.offsetWidth, e.offsetHeight]))], [320, [[16, 16], [16, 16]]]);
    },
    async () => {
      const words = 'A stopped link shows a page that says so, and whoever has it open sees that at once', two = `h('button', { className: 'in-btn is-sm' }, 'It is true'), h('button', { className: 'in-btn is-sm' }, 'Send it back')`, ask = (title, more = '') => `h(Intent.Ask, { label: 'Is it true?', title: ${title}, actions: h(React.Fragment, null, ${two}), ${more} })`;
      const draw = `h('div', null, ${ask(`['${words}', 'You can start it again', 'Nobody loses work']`, "text: 'Tried on a phone'")}, ${ask(`'${words}, ${words}, ${words}'`)}, ${ask("'Short'")})`;
      // How far the middle of the first answer is from that of the first line, and whether the answers begin below the words.
      const at = (p) => p.$$eval('.in-ask', (l) => l.map((e) => { const r = document.createRange(), t = document.createTreeWalker(e.querySelector('.in-ask-title'), NodeFilter.SHOW_TEXT).nextNode(); r.selectNodeContents(t); const line = r.getClientRects()[0], b = e.querySelector('button').getBoundingClientRect(), w = e.querySelector('.in-ask-words').getBoundingClientRect(); return [Math.abs((line.top + line.bottom - b.top - b.bottom) / 2) <= 3, b.top >= w.bottom, b.left >= w.right]; }));
      const p = await open(draw), wide = await at(p);
      is('Several things to answer are a list, and one is a paragraph', await p.$$eval('.in-ask-title', (l) => l.map((e) => [e.tagName, e.parentElement.closest('p') === null, [...e.children].map((x) => x.tagName).join()])), [['UL', true, 'LI,LI,LI'], ['P', true, ''], ['P', true, '']]);
      is('Each has a mark, and what helps you answer is softer', await p.$eval('.in-ask', (e) => [getComputedStyle(e.querySelector('ul')).listStyleType, getComputedStyle(e.querySelector('ul + p')).color === getComputedStyle(e.querySelector('li')).color]), ['disc', false]);
      is('The answers are level with the first line, beside the words', wide, Array(3).fill([true, false, true]));
      const phone = await open(draw, 390); is('On a phone they are under the words', (await at(phone)).map((x) => x[1]), [true, true, true]); is('and nothing scrolls sideways', await phone.evaluate(() => document.documentElement.scrollWidth), 390);
    },
    async () => {
      // An answer in an Ask takes the lines it needs, whatever its size. What fits on one line looks as it does outside an Ask.
      const long = 'The one who asked first gets it, and the other one hears that it is lent again until the end of the month', word = 'x'.repeat(200), sizes = ['md', 'sm', 'xs'];
      const buttons = (words) => sizes.map((s) => `h(Intent.Button, { key: '${s}', size: '${s}' }, '${words}')`).join(), ask = (words) => `h(Intent.Ask, { title: 'Who gets it?', actions: [${words.map(buttons).join()}].map((e, key) => React.cloneElement(e, { key })) })`;
      const draw = `h('div', null, h('p', { id: 'out' }, ${buttons('Yes')}), ${ask(['Yes'])}, h(Intent.Questions, null, ${ask([long, word])}))`;
      for (const width of [320, 390, 1440]) {
        const p = await open(draw, width), look = (s) => p.$$eval(`${s} .in-btn`, (l) => l.map((e) => { const r = document.createRange(), b = e.getBoundingClientRect(); r.selectNodeContents(e); const t = r.getBoundingClientRect(); return [b.width, b.height, t.left - b.left, t.top - b.top].map((x) => Math.round(x * 10) / 10); }));
        is(`Ask: a short answer looks as a button does anywhere, ${width}`, await look('#t > div > .in-ask'), await look('#out'));
        is(`Ask: all of a long answer is on its button, from the left, ${width}`, await p.$$eval('.in-questions .in-btn', (l) => l.map((e) => { const r = document.createRange(), b = e.getBoundingClientRect(), w = e.closest('.in-ask').getBoundingClientRect(); r.selectNodeContents(e); const t = r.getBoundingClientRect(), lines = new Set([...r.getClientRects()].map((x) => Math.round(x.left))); return t.left > b.left && t.right < b.right && t.top >= b.top + 4 && t.bottom <= b.bottom - 4 && b.left >= w.left && b.right <= w.right && lines.size === 1; })), Array(6).fill(true));
        is(`Ask: a long answer has more than one line on a phone, ${width}`, await p.$$eval('.in-questions .in-btn', (l) => l.slice(0, 3).map((e) => e.offsetHeight > 40)), Array(3).fill(width < 1440));
        is(`Ask: long answers scroll nothing sideways, also in Questions, ${width}`, await p.evaluate(() => [document.documentElement, document.querySelector('[data-slot=in-questions-list]')].map((e) => e.scrollWidth <= e.clientWidth)), [true, true]); await p.context().close();
      }
      const p = await open(`h(Intent.Button, null, '${long}')`, 320); is('A button elsewhere stays on one line', await p.$eval('.in-btn', (e) => [e.offsetHeight, e.offsetWidth > 320]), [36, true]); await p.context().close();
    },
    async () => {
      // As many numbers beside each other as the band has room for.
      const p = await open(`h('div', { id: 'w' }, [2, 3, 4].map((n) => h(Intent.Numbers, { key: n, label: 'n' + n, items: ['Runs', 'A name that is long', 'Cost', 'Wait'].slice(0, n).map((name) => ({ name, value: name === 'Wait' ? null : '12', about: ['one', 'two'], trend: name === 'Runs' && h(Intent.Trend, { label: 'Runs each day', values: [3, 0, null, 5] }) })) })))`, 1440);
      const lines = () => p.$$eval('.in-numbers', (l) => l.map((e) => { const m = {}; for (const c of e.children) { const t = Math.round(c.getBoundingClientRect().top); m[t] = (m[t] || 0) + 1; } return Object.values(m).join('+'); })), wide = (w) => p.evaluate((x) => { document.getElementById('w').style.width = x + 'px'; }, w);
      const got = {}; for (const w of [1184, 900, 600, 400]) { await wide(w); got[w] = await lines(); is(`Nothing stands outside the numbers in ${w}`, await p.$$eval('.in-number', (l) => l.every((e) => { const b = e.getBoundingClientRect(); return [...e.querySelectorAll('*:not(.in-heard)')].every((x) => { const r = x.getBoundingClientRect(); return r.left >= b.left && r.right <= b.right + .5; }); })), true); }
      is('Numbers go from four to two to one beside each other', got, { 1184: ['2', '3', '4'], 900: ['2', '3', '4'], 600: ['2', '2+1', '2+2'], 400: ['1+1', '1+1+1', '1+1+1+1'] });
      is('A trend says its values, and a number that is not known says so', [await p.locator('.in-trend .in-heard').first().textContent(), await p.locator('.in-number-value').last().innerText().then((t) => t.replace(/\s+/g, ' '))], ['Runs each day: lowest 0, highest 5, last 5. One by one: 3, 0, not known, 5.', '? not known']);
      is('In a trend zero is a line and what is not known a gap', [await p.look(p.locator('.in-trend-bar').nth(1)), await p.locator('.in-trend-bar').nth(1).evaluate((e) => e.offsetHeight), await p.look(p.locator('.in-trend-bar').nth(2)), await p.look(p.locator('.in-trend-bar').nth(3))], [await p.token('second'), 1, 'rgba(0, 0, 0, 0)', await p.token('ink')]);
    },
    async () => {
      const p = await open(`h(function () { const [s, set] = React.useState({ from: 5, to: 18 }); window.SET = (x) => ReactDOM.flushSync(() => set((o) => ({ ...o, ...x })));
        const days = []; for (let n = s.from; n <= s.to; n++) if (n !== 12) days.push({ day: '2026-12-' + String(n).padStart(2, '0'), amounts: n === 6 ? [0, 0] : n === 7 ? [0, 3] : n === 8 ? [1, null] : [n, 1], note: n === 18 ? 'today' : undefined, more: [['Runs', n]] });
        return h('div', { id: 'w' }, h('button', { id: 'before' }, 'Before'), h(Intent.Days, { label: 'Cost each day', kinds: ['Plan', 'Money'], format: (n) => '$' + n, days: days.reverse(), table: s.table })); })`, 1184);
      const title = () => p.innerText('.in-days-said'), facts = () => p.$$eval('.in-facts dd', (l) => l.map((e) => e.textContent)), on = () => p.evaluate(() => document.activeElement.getAttribute('aria-label')), day = (n) => p.locator('.in-day').nth(n - 5), press = async (...k) => { for (const x of k) await p.keyboard.press(x); return title(); };
      is('The last day is the one you are on at first', [await title(), await facts()], ['Friday 18 December today', ['$18', '$1', '$19', '18']]);
      // The day of the figures, of the focus, and of the stop for Tab.
      const same = async () => [await title(), await on(), await p.$eval('.in-day[tabindex="0"]', (e) => e.getAttribute('aria-label'))].map((t) => t && t.split(/[:,]| today/)[0]);
      await p.focus('#before'); await p.keyboard.press('Tab'); await p.evaluate(() => SET({ to: 19 })); is('Before you choose, a new day takes the figures, the focus and the stop for Tab', await same(), Array(3).fill('Saturday 19 December')); await p.evaluate(() => SET({ to: 18 }));
      await p.focus('#before'); await p.evaluate(() => SET({ to: 19 })); await p.evaluate(() => SET({ to: 18 })); is('and never takes a focus that is somewhere else', await p.evaluate(() => document.activeElement.id), 'before');
      await p.focus('#before'); await p.keyboard.press('Tab'); is('Tab goes to that day, which says all of it', await on(), 'Friday 18 December, today: Plan $18, Money $1, Total $19, Runs 18');
      is('Arrows go from day to day and stop at the ends', [await press('ArrowRight'), await press('ArrowLeft'), await press('PageUp'), await press('Home'), await press('ArrowLeft'), await press('ArrowRight')], ['Friday 18 December today', 'Thursday 17 December', 'Thursday 10 December', 'Saturday 5 December', 'Saturday 5 December', 'Sunday 6 December']);
      is('There is one stop for Tab, and one day is chosen', await p.$$eval('.in-day', (l) => [l.filter((e) => e.tabIndex === 0).length, l.filter((e) => e.ariaChecked === 'true').length]), [1, 1]);
      await day(9).hover(); is('The pointer shows a day', await title(), 'Wednesday 9 December'); await p.mouse.move(0, 0); is('and leaves you where you were', await title(), 'Sunday 6 December');
      await day(10).click(); await p.mouse.move(0, 0); is('A press keeps it', [await title(), await on()], ['Thursday 10 December', 'Thursday 10 December: Plan $10, Money $1, Total $11, Runs 10']);
      await p.evaluate(() => SET({ from: 7, to: 19 })); is('New days keep the day and the focus', [await title(), (await on()).slice(0, 20)], ['Thursday 10 December', 'Thursday 10 December']);
      await p.keyboard.press('End'); await p.evaluate(() => SET({ to: 20 })); is('A last day that you chose stays yours when a new one comes, with the focus and the stop for Tab', await same(), Array(3).fill('Saturday 19 December')); await p.evaluate(() => SET({ from: 5, to: 18 }));
      await day(5).click(); await p.mouse.move(0, 0); await p.evaluate(() => SET({ from: 6 })); is('When your day is gone, the focus goes to the day you are on now', await same(), Array(3).fill('Friday 18 December'));
      await p.evaluate(() => SET({ from: 5 })); await day(5).click(); await p.mouse.move(0, 0); await p.focus('#before'); await p.evaluate(() => SET({ from: 6 })); is('but not when it was somewhere else', await p.evaluate(() => document.activeElement.id), 'before');
      await p.evaluate(() => SET({ from: 5 })); await day(18).click(); await p.mouse.move(0, 0);
      const drawn = (n) => day(n).locator('.in-day-bar').evaluate((e) => [[...e.children].map((x) => [x.dataset.slot, x.matches('.is-second') && 'is-second'].filter(Boolean).join(' ')), getComputedStyle(e).borderBottomWidth]);
      is('Zero, one of two, half known and a day that is missing all differ', [await drawn(6), await drawn(7), await drawn(8), await drawn(12)], [[['in-day-zero'], '1px'], [['in-day-part is-second'], '1px'], [['in-day-lost', 'in-day-unknown', 'in-day-part'], '1px'], [['in-day-lost', 'in-day-unknown'], '0px']]);
      is('What is missing is said to be not known', await day(12).getAttribute('aria-label'), 'Saturday 12 December: Plan not known, Money not known, Total not known, Runs not known');
      is('The scale is round and stands at its lines', await p.evaluate(() => { const t = [...document.querySelectorAll('.in-days-tick')], b = document.querySelector('.in-day-bar').getBoundingClientRect(), mid = (e) => { const r = e.getBoundingClientRect(); return (r.top + r.bottom) / 2; }; return [t.map((e) => e.textContent), Math.abs(mid(t[0]) - b.top) < 1, Math.abs(mid(t[1]) - b.top - b.height / 2) < 1, Math.abs(mid(t[2]) - b.bottom) < 1]; }), [['$20', '$10', '$0'], true, true, true]);
      is('A bar is as high as its amount', await day(9).locator('.in-day-part').last().evaluate((e) => Math.round(e.getBoundingClientRect().height / e.parentElement.clientHeight * 100)), 45);
      is('Nothing below moves from day to day', await (async () => { const high = () => p.evaluate(() => document.querySelector('.in-days').getBoundingClientRect().height); await p.evaluate(() => { document.getElementById('w').style.width = '300px'; }); const l = new Set(); for (const n of [5, 9, 12, 18]) { await day(n).focus(); l.add(await high()); } return l.size; })(), 1);
      await p.evaluate(() => SET({ table: true })); is('The table has the same days, the last one first', await p.evaluate(() => { const r = [...document.querySelectorAll('tbody tr')], t = (e) => [...e.children].map((c) => c.textContent); return [r.length, t(document.querySelector('thead tr')), t(r[0]), t(r[6])]; }), [14, ['Day', 'Plan', 'Money', 'Total', 'Runs'], ['Fri 18 Dec today', '$18', '$1', '$19', '18'], ['Sat 12 Dec', ...Array(4).fill('?not known')]]);
      await p.evaluate(() => SET({ table: false })); is('and the chart comes back on the day you chose', await title(), 'Friday 18 December today');
    },
    async () => {
      const chart = (n, more = '') => `h('div', { id: 'w' }, h(Intent.Days, { label: 'x', kinds: ['a', 'b'], days: Array.from({ length: ${n} }, (_, i) => ({ day: new Date(Date.UTC(2026, 11, 19 - ${n} + i)).toISOString().slice(0, 10), amounts: [i % 5, 1] })) ${more} }))`;
      for (const n of [1, 7, 14, 30, 31, 32, 90]) {
        const p = await open(chart(n), 1400), bad = []; let most = 0;
        for (const w of [260, 320, 358, 390, 480, 644, 700, 768, 1008, 1184]) { const r = await p.evaluate((w) => { document.getElementById('w').style.width = w + 'px'; const box = document.querySelector('.in-days-plot').getBoundingClientRect(), l = [...document.querySelectorAll('.in-day-date')].map((e) => e.getBoundingClientRect()).filter((r) => r.height > 0); return { n: l.length, near: Math.min(99, ...l.slice(1).map((r, i) => r.left - l[i].right)), half: l.some((r) => r.height < 12), out: l.at(-1).right > box.right + 2, scroll: document.documentElement.scrollWidth > innerWidth }; }, w); most = Math.max(most, r.n); if (r.near < 3 || r.half || r.out || r.scroll || r.n < Math.min(n, 2)) bad.push([w, r]); }
        is(`The dates of ${n} days never touch, are whole, and stay inside`, bad, []); if (n < 32) is(`and all ${n} are there when there is room`, most, n); await p.context().close();
      }
      // Every fifth day is half known, and the one after it not at all.
      for (const more of [{}, { colorScheme: 'dark' }, { forcedColors: 'active' }]) for (const n of [14, 30, 90]) {
        const p = await open(chart(n).replace('[i % 5, 1]', 'i % 5 === 2 ? [4, null] : i % 5 === 3 ? null : [i % 5, 1]'), 1400, null, more), bad = [], many = Array.from({ length: n }, (_, i) => i % 5).filter((x) => x === 2 || x === 3).length;
        for (const w of [260, 320, 390, 768, 1184]) { const r = await p.evaluate((w) => { document.getElementById('w').style.width = w + 'px'; const top = document.querySelector('.in-days-plot').getBoundingClientRect().top, chart = document.querySelector('.in-days-chart').getBoundingClientRect().top; return [...document.querySelectorAll('.in-day')].filter((d) => { const e = d.querySelector('.in-day-lost'), r = e && e.getBoundingClientRect(), b = d.getBoundingClientRect(); return e && r.width >= 1 && r.height >= 6 && r.bottom < top && r.top > chart && r.left >= b.left && r.right <= b.right && !/^rgba.*, 0\)/.test(getComputedStyle(e).backgroundColor); }).length; }, w); if (r !== many) bad.push([w, r]); }
        is(`Each of ${n} days that is not fully known has a sign at every width ${JSON.stringify(more)}`, bad, []); is('and words say how many', await p.locator('.in-days-known').allInnerTexts(), [`${many} of ${n} days are not fully known.`]); await p.context().close();
      }
      is('Without such a day there are no words', await (await open(chart(7))).locator('.in-days-known, .in-day-lost').count(), 0);
      const swipe = await open(`h('div', null, ${chart(14)}, h('div', { style: { height: 3000 } }))`, 390, null, { hasTouch: true, isMobile: true }), plot = await swipe.locator('.in-days-plot').boundingBox(), cd = await swipe.context().newCDPSession(swipe);
      await swipe.evaluate(() => { window.SAID = []; new MutationObserver(() => SAID.push(document.querySelector('.in-days-said').textContent)).observe(document.querySelector('.in-days'), { subtree: true, childList: true, characterData: true, attributes: true }); });
      const move = (type, x, y) => cd.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: plot.x + x, y: plot.y + y }] });
      await move('touchStart', 40, 120); for (let i = 1; i <= 12; i++) await move('touchMove', 40 + i, 120 - i * 10); await move('touchEnd'); await swipe.waitForFunction(() => scrollY > 40);
      is('A finger that scrolls the page chooses no day, not even for a moment', await swipe.evaluate(() => SAID), []);
      // The browser can still take a finger that slides, such as for a gesture of its own.
      const send = (type, x, y) => swipe.evaluate(async ([type, x, y]) => { const b = document.querySelector('.in-days-plot').getBoundingClientRect(); document.querySelectorAll('.in-day')[1].dispatchEvent(new PointerEvent(type, { bubbles: true, pointerId: 9, pointerType: 'touch', isPrimary: true, clientX: b.left + x, clientY: y })); await new Promise((d) => setTimeout(d, 60)); return document.querySelector('.in-days-said').textContent; }, [type, x, y]);
      await send('pointerdown', 40, 60); is('A finger slides only past 8 pixels, and more sideways than up or down', [await send('pointermove', 46, 60), await send('pointermove', 52, 80), await send('pointermove', 5, 62), await send('pointercancel', 5, 62)], ['Friday 18 December', 'Friday 18 December', 'Saturday 5 December', 'Friday 18 December']);
      const touch = await open(chart(90), 390, null, { hasTouch: true, isMobile: true }), box = await touch.locator('.in-days-plot').boundingBox(), said = () => touch.innerText('.in-days-said');
      await touch.touchscreen.tap(box.x + 2, box.y + 60); is('A finger chooses a day', await said(), 'Sunday 20 September');
      const c = await touch.context().newCDPSession(touch), at = (type, x) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: box.x + x, y: box.y + 60 }] });
      await at('touchStart', 5); for (let x = 20; x <= box.width - 1; x += 20) await at('touchMove', x); await at('touchMove', box.width - 1); await at('touchEnd'); is('and can slide to another', await said(), 'Friday 18 December');
      const f = await open(`h('div', null, ${chart(3)}, h(Intent.Key, { tone: 'done' }, 'a'), h(Intent.Key, { tone: 'idle' }, 'b'), h(Intent.Trend, { label: 't', values: [1, 2] }))`, 1200, null, { forcedColors: 'active' }), ink = await f.look(f.locator('.in-key').first(), 'color');
      is('Where the browser chooses the colours, bars and marks stay', [await f.look(f.locator('.in-day-part:not(.is-second)').first()), await f.look(f.locator('.in-day-part.is-second').first(), 'outlineColor'), await f.look(f.locator('.in-key-mark').first()), await f.look(f.locator('.in-key-mark').nth(1), 'borderTopColor'), await f.look(f.locator('.in-trend-bar').first())], Array(5).fill(ink));
      const z = await open(`h('div', null, ${chart(3).replace('[i % 5, 1]', '[0, 0]')}, h(Intent.Days, { label: 'y', kinds: ['a'], format: (n) => n.toFixed(2), days: [{ day: '2026-12-18', amounts: [.0012] }] }), h(Intent.Days, { label: 'z', kinds: ['a'], days: [] }))`);
      is('No number of the scale is made up or there twice, and no days is nothing', await z.$$eval('.in-days-scale', (l) => l.map((e) => [...e.children].map((x) => x.textContent))), [['', '', '0'], ['', '', '0.00']]);
      is('A very small amount keeps 2 pixels', await (await open(`h(Intent.Days, { label: 'x', kinds: ['a'], days: [{ day: '2026-12-17', amounts: [1] }, { day: '2026-12-18', amounts: [1e9] }] })`)).locator('.in-day-part').first().evaluate((e) => e.getBoundingClientRect().height), 2);
    },
    async () => {
      const p = await open(`h('div', { id: 'w' }, [[40, 0, 1], [900, 30, 1], [120, 0, 0]].map((c, i) => h(Intent.Tally, { key: i, label: 'Marks', kinds: [{ word: 'useful', tone: 'done' }, { word: 'noise', tone: 'idle' }, { word: 'wrong', tone: 'fail' }], rows: [{ name: 'Links', counts: c, end: '41 of 64' }, { name: 'None', counts: [0, 0, 0] }, { name: 'Lost', counts: null }] })))`, 1184);
      const squares = (n) => p.locator('.in-tally').nth(n).evaluate((e) => [...e.querySelector('.in-tally-squares').children].map((x) => x.className.split('is-')[1]).reduce((m, k) => ({ ...m, [k]: (m[k] || 0) + 1 }), {}));
      is('One square for each, until there are more than 120', [await squares(0), await squares(1), await squares(2)], [{ done: 40, fail: 1 }, { done: 90, idle: 3, fail: 1 }, { done: 120 }]);
      const TONES = { first: 'ink', running: 'active', you: 'asks-icon', done: 'done', idle: 'second', fail: 'failed' }, tones = Object.keys(TONES);
      const each = `h(Intent.Tally, { label: 'Tones', kinds: ${JSON.stringify(tones)}.map((t) => ({ word: t, tone: t === 'first' ? undefined : t })), rows: [{ name: 'All', counts: [1, 1, 1, 1, 1, 1] }] })`;
      const drawn = (q) => q.$$eval('.in-tally-squares > *', (l) => l.map((e) => { const c = getComputedStyle(e), r = e.getBoundingClientRect(); return [r.width, r.height, c.backgroundColor, c.borderTopWidth]; }));
      for (const colorScheme of ['light', 'dark']) { const q = await open(each, 1184, null, { colorScheme }), want = []; for (const t of tones) want.push([12, 12, await q.token(TONES[t]), '0px']); is(`Each square has its size and the colour of its tone, ${colorScheme}`, await drawn(q), want); }
      const q = await open(each, 1184, null, { forcedColors: 'active' }), system = (c) => q.evaluate((x) => { const e = document.body.appendChild(document.createElement('i')); e.style.cssText = `forced-color-adjust: none; color: ${x}`; const got = getComputedStyle(e).color; e.remove(); return got; }, c), [text, ground] = [await system('CanvasText'), await system('Canvas')];
      is('Where the browser chooses the colours, a square has its size and its shape', await drawn(q), tones.map((t) => [12, 12, t === 'idle' || t === 'fail' ? ground : text, { idle: '1px', fail: '4px' }[t] || '0px']));
      is('Then a line says what a square stands for', await p.$$eval('.in-tally', (l) => l.map((e) => e.querySelector('.in-tally-each')?.textContent ?? null)), [null, '1 square stands for 10, or for what is left.', null]);
      const row = (n) => p.locator('.in-tally').first().locator('li').nth(n).innerText().then((t) => t.replace(/\s+/g, ' '));
      is('The words say all of it', [await row(0), await row(1), await row(2)], ['Links 40 useful 0 noise 1 wrong 41 of 64', 'None None 0 useful 0 noise 0 wrong', 'Lost Not known']);
      for (const w of [1184, 700, 600, 320]) { await p.evaluate((x) => { document.getElementById('w').style.width = x + 'px'; }, w); is(`Nothing is drawn over something else in ${w}`, await p.$$eval('.in-tally-row', (l) => l.every((r) => { const c = [...r.children].flatMap((e) => e.matches('.in-tally-said') ? [...e.children] : [e]).map((e) => e.getBoundingClientRect()), b = r.getBoundingClientRect(); return c.every((a, i) => a.left >= b.left && a.right <= b.right && c.every((z, j) => i === j || a.right <= z.left + .5 || z.right <= a.left + .5 || a.bottom <= z.top + .5 || z.bottom <= a.top + .5)); })), true); }
      const a = await open(`h(Intent.WithAside, { aside: h(React.Fragment, null, h(Intent.SectionBar, { title: 'x' }), h(Intent.Numbers, { items: [{ name: 'a', value: 1 }] }), h(Intent.Tally, { kinds: [{ word: 'b' }], rows: [{ name: 'c', counts: [1] }] })) }, 'text')`, 1400);
      for (const w of [1400, 1000, 800, 390]) { await a.setViewportSize({ width: w, height: 800 }); const l = await a.$$eval('.in-aside :is(.in-bar-title, .in-number-name, .in-tally-name)', (l) => l.map((e) => Math.round(e.getBoundingClientRect().left))); is(`In an aside at ${w} they start where the bar starts`, new Set(l).size, 1); }
    },
    async () => {
      // Half past twelve on a Monday, where the browser is.
      const NOW = '2026-12-28T12:30:20', at = (t) => `+new Date('${t}')`, limits = (five, more = '') => `h(Intent.Limits, { limits: [{ name: '5 hours', short: '5h', used: ${five}, startsAgain: ${at('2026-12-28T14:30:00')} }, { name: 'Week', used: 63, startsAgain: ${at('2026-12-31T09:00:00')} }], readAt: ${at('2026-12-28T12:29:10')}, login: { plan: 'Max', email: 'anna@example.com' }, ${more} })`;
      const draw = (five, more, width, now = NOW) => open(limits(five, more), width, `{ const D = Date, begin = +new D('${now}'), start = D.now(); window.LATER = 0; window.Date = class extends D { constructor(...a) { super(...(a.length ? a : [Date.now()])); } static now() { return begin + window.LATER + D.now() - start; } }; }`);
      const words = (p, s = '.in-limits-button') => p.innerText(s).then((t) => t.replace(/\s+/g, ' ')), name = (p) => p.getAttribute('.in-limits-button', 'aria-label'), value = (p) => p.locator('.in-limit-value').first(), bar = (p) => p.locator('.in-limit-bar').first();
      const p = await draw(42, 'folded: true');
      is('Limits, folded', await words(p), '5h 42% Week 63%'); is('and read out', await name(p), '5 hours, 42% used, starts again at 14:30. Week, 63% used, starts again Thursday at 09:00');
      is('It is calm while there is enough', [await p.look(value(p), 'color'), await p.look(bar(p))], [await p.token('ink'), await p.token('ink-soft')]);
      await p.focus('.in-limits-button'); await p.keyboard.press('Enter');
      is('The details', await words(p, '[role=dialog]'), 'Limits of your subscription 5 hours 42% used Starts again at 14:30, in 2 h Week 63% used Starts again Thursday at 09:00 Max, anna@example.com Read 1 minute ago');
      is('have the focus', await p.evaluate(() => document.activeElement.getAttribute('role')), 'dialog');
      await p.evaluate(() => { window.LATER = 60000; }); await p.waitForFunction(() => /1 h 59 min/.test(document.querySelector('[role=dialog]').textContent)); is('They keep their minutes true', (await words(p, '.in-limits-about')), 'Max, anna@example.com Read 2 minutes ago');
      await p.keyboard.press('Escape'); is('Escape closes them and the focus is back', await p.evaluate(() => [document.querySelectorAll('[role=dialog]').length, document.activeElement.className.includes('in-limits-button')]), [0, true]);
      await p.evaluate(() => { window.LATER = 7200000; }); await p.waitForFunction(() => /has started again/.test(document.querySelector('.in-limits-button').getAttribute('aria-label'))); is('No time that has passed is shown', [await name(p).then((t) => t.split('.')[0]), await p.look(value(p), 'color')], ['5 hours, 42% used, has started again since', await p.token('ink-faint')]);
      for (const [used, shown, said, ink, ground] of [[79.4, '79%', '79% used', 'ink', 'ink-soft'], [80, '80%', '80% used', 'asks-ink', 'asks'], [99.6, '99%', '99% used', 'asks-ink', 'asks'], [100, '14:30', 'used up', 'failed-ink', 'failed']]) { const q = await draw(used, 'folded: true'); is(`A limit at ${used}`, [await value(q).innerText(), (await name(q)).split(', ')[1], await q.look(value(q), 'color'), await q.look(bar(q))], [shown, said, await q.token(ink), await q.token(ground)]); }
      const o = await draw(86, "old: true, readAt: +new Date('2026-12-28T12:05:00')"); is('Old numbers are grey and say from when', [await o.look(value(o), 'color'), /Could not be read\. These are from 25 minutes ago$/.test(await name(o))], [await o.token('ink-faint'), true]);
      is('Open it says more', await words(await draw(100)), '5 hours Used up Starts again at 14:30, in 2 h Week 63% used Starts again Thursday at 09:00');
      const w = await draw(42, "folded: true, limits: [{ name: 'Week', used: 100, startsAgain: +new Date('2026-12-31T09:00:00') }, { name: 'Next', used: 100, startsAgain: +new Date('2027-01-04T09:00:00') }]"); is('Another day by its name, and by its date when that name is also today', await words(w), 'Week Thu Next 4 Jan');
      // Three hours to go, over midnight, and just more than 24 hours.
      const night = (more = '') => draw(100, `${more} limits: [{ name: '5 hours', short: '5h', used: 100, startsAgain: ${at('2026-12-29T01:00:00')} }, { name: 'Week', used: 100, startsAgain: ${at('2026-12-29T22:05:00')} }]`, 1200, '2026-12-28T22:00:00'), line = '5 hours Used up Starts again Tuesday at 01:00, in 3 h Week Used up Starts again Tuesday at 22:05';
      const f = await night('folded: true,'); is('Within 24 hours the folded one says the time, also after midnight, and later the day', await words(f), '5h 01:00 Week Tue');
      await f.click('.in-limits-button'); is('The details count down over midnight, and say the day', (await words(f, '[role=dialog]')).includes(line), true); is('and so does the open one', await words(await night()), line);
    },
    async () => {
      const items = (n) => `Array.from({ length: ${n} }, (_, i) => ({ label: 'Item ' + i, icon: 'search' }))`, foot = (n, more = '') => `h(Intent.Shell, { brand: 'X', groups: [{ items: ${items(n)} }], foot: (folded) => h(Intent.Limits, { folded, limits: [{ name: '5 hours', short: '5h', used: 42 }, { name: 'Week', used: 63 }] }), ${more} }, h('div', { style: { height: 3000 } }, 'page'))`;
      const ends = (p) => p.evaluate(() => { const f = document.querySelector('.in-shell-foot').getBoundingClientRect(), n = document.querySelector('.in-nav').getBoundingClientRect(); return [Math.round(f.bottom) === innerHeight, n.bottom <= f.top + .5]; });
      for (const [width, folded] of [[1200, true], [1200, false], [390, true], [390, false]]) {
        const p = await open(foot(20, `folded: ${folded},`), width); if (width === 390 && !folded) { await p.click('.in-iconbtn'); await p.waitForTimeout(300); }
        const how = `at ${width}, ${folded ? 'folded' : 'open'}`; is(`The foot stands at the bottom ${how}`, await ends(p), [true, true]);
        await p.evaluate(() => window.scrollTo(0, 1500)); is(`and stays there ${how}`, await ends(p), [true, true]);
        await p.setViewportSize({ width, height: 400 }); await p.locator('.in-nav-item').last().scrollIntoViewIfNeeded(); is(`In a low window the last item can be reached above it ${how}`, [...await ends(p), await p.locator('.in-nav-item').last().evaluate((e) => { const r = e.getBoundingClientRect(); return document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2).closest('.in-nav-item') === e; })], [true, true, true]);
        is(`No sideways scroll ${how}`, await p.evaluate(() => document.documentElement.scrollWidth), width);
      }
      const p = await open(foot(3, 'folded: true,'), 390); await p.click('.in-limits-button'); const b = await p.locator('[role=dialog]').boundingBox(); is('The details stand beside the sidebar, inside the window', [b.x >= 56, b.x + b.width <= 390, b.y + b.height <= 800], [true, true, true]);
      const none = await open(`h(Intent.Shell, { brand: 'X', groups: [], foot: h(Intent.Limits, { limits: [] }) }, 'page')`); is('Without limits there is nothing, also no line', await none.isVisible('.in-shell-foot'), false);
    },
    async () => {
      // One group at a time. The second group has a field, so there is something to keep.
      const tab = (v, more = '') => `{ value: '${v}', label: '${v} of it', panel: h(Intent.Input, { 'aria-label': 'In ${v}' }) ${more} }`, five = `[${[tab('One'), tab('Two', `, count: { value: 1, label: '1 different' }`), tab('Three', `, count: { value: 0, label: '0 different' }`), tab('Four'), tab('Five')].join()}]`;
      const draw = (more = '') => `h('div', null, h('button', null, 'before'), h(Intent.Tabs, { label: 'Settings', tabs: ${five}, onChange: (v) => (window.SAID ||= []).push(v) ${more} }))`;
      const p = await open(draw()), chosen = () => p.$$eval('[role=tab]', (l) => l.flatMap((e, i) => e.getAttribute('aria-selected') === 'true' ? [i] : [])), after = async (k) => { await p.keyboard.press(k); return [...await chosen(), await p.evaluate(() => [...document.querySelectorAll('[role=tab]')].indexOf(document.activeElement))]; };
      is('Tabs: each tab and its panel name each other, and only the panel of the chosen one is there', await p.$$eval('[role=tab]', (l) => l.map((e) => { const x = document.getElementById(e.getAttribute('aria-controls')); return [x.getAttribute('role'), x.getAttribute('aria-labelledby') === e.id, x.checkVisibility(), e.tabIndex]; })), [0, 1, 2, 3, 4].map((i) => ['tabpanel', true, i === 0, i ? -1 : 0]));
      is('Tabs: the number has words, and 0 has no tag', [await p.getByRole('tablist', { name: 'Settings', exact: true }).count(), await p.getByRole('tab', { name: 'Two of it 1 different', exact: true }).count(), await p.getByRole('tab', { name: 'Three of it', exact: true }).count(), await p.$$eval('[role=tab] .in-badge', (l) => l.map((e) => e.firstChild.textContent))], [1, 1, 1, ['1']]);
      const wide = () => p.$$eval('[role=tab]', (l) => l.map((e) => e.getBoundingClientRect().x)), was = await wide();
      await p.focus('button'); await p.keyboard.press('Tab'); is('Tabs: the arrows go round, Home and End go to the ends', [await after('ArrowRight'), await after('ArrowLeft'), await after('ArrowLeft'), await after('ArrowRight'), await after('End'), await after('Home')], [[1, 1], [0, 0], [4, 4], [0, 0], [4, 4], [0, 0]]);
      is('Tabs: it says each choice once', await p.evaluate(() => window.SAID), ['Two', 'One', 'Five', 'One', 'Five', 'One']); is('Tabs: a key with another one held is not for the row', await after('Shift+ArrowRight'), [0, 0]);
      await p.keyboard.press('ArrowRight'); is('Tabs: the others keep their place', await wide(), was); await p.keyboard.press('Tab'); is('Tabs: it is one stop, and then comes the panel', await p.evaluate(() => document.activeElement.getAttribute('aria-label')), 'In Two');
      await p.keyboard.type('kept'); await p.click('[role=tab] >> nth=3'); const away = await p.getByLabel('In Two').isVisible(); await p.click('[role=tab] >> nth=1'); is('Tabs: a panel keeps what you did in it', [away, await p.getByLabel('In Two').inputValue()], [false, 'kept']);
      for (const colorScheme of ['light', 'dark']) {
        const on = p.locator('[aria-selected=true]'); await p.evaluate((c) => { document.documentElement.style.colorScheme = c; }, colorScheme); await p.focus('button'); await p.keyboard.press('Tab');
        is(`Tabs: the ring is inside, in the edge tone, ${colorScheme}`, [await p.look(on, 'outlineStyle'), parseFloat(await p.look(on, 'outlineOffset')) + parseFloat(await p.look(on, 'outlineWidth')), await p.look(on, 'outlineColor')], ['solid', 0, await p.token('edge')]);
        is(`Tabs: the chosen one is filled and heavier, ${colorScheme}`, [await p.look(on), await p.look(on, 'fontWeight'), await p.look(p.locator('[role=tab]').last(), 'fontWeight')], [await p.token('fill'), '600', '400']);
      }
      await p.emulateMedia({ forcedColors: 'active' }); await p.focus('button'); await p.keyboard.press('Tab');
      is('Tabs: in forced colours the chosen one has a line, and the ring is seen', await p.$$eval('[role=tab]', (l) => l.slice(0, 2).map((e) => { const c = getComputedStyle(e), g = getComputedStyle(document.body).backgroundColor; return [c.textDecorationLine, c.outlineStyle === 'solid' && c.outlineColor !== g]; })), [['none', false], ['underline', true]]); await p.context().close();
      // On a phone the row is wider than its place. The chosen tab is in view, and nothing else moves.
      const seen = (q) => q.evaluate(() => { const r = document.querySelector('[role=tablist]'), b = r.getBoundingClientRect(), t = r.querySelector('[aria-selected=true]').getBoundingClientRect(); return [t.left >= b.left - 1 && t.right <= b.right + 1, r.scrollWidth > r.clientWidth, document.documentElement.scrollWidth === innerWidth, scrollX, new Set([...r.children].map((e) => e.offsetHeight)).size]; }), GOOD = [true, true, true, 0, 1];
      const n = await open(draw(`, defaultValue: 'Four'`), 300); is('Tabs: the chosen one is in view from the start', await seen(n), GOOD); await n.focus('[aria-selected=true]');
      for (const k of ['ArrowRight', 'Home', 'End']) { await n.keyboard.press(k); is(`Tabs: and after ${k}`, await seen(n), GOOD); }
      await n.click('[role=tab] >> nth=3'); await n.setViewportSize({ width: 1200, height: 800 }); await n.setViewportSize({ width: 300, height: 800 }); await n.evaluate(() => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok)))); is('Tabs: and after the window was wide and gets narrow', await seen(n), GOOD); await n.context().close();
      // The sizes of the tabs change after the first render: a number comes, a label gets longer, a font loads late, or another tab takes the place of one and then grows.
      const m = await open(`h(() => { const [l, put] = React.useState([['a', 'Before the work'], ['b', 'Pull requests'], ['c', 'Merging'], ['d', 'Limits']]); window.PUT = put; return h('div', { style: { height: 3000, paddingTop: 900 } }, h(Intent.Tabs, { label: 'Settings', defaultValue: 'd', tabs: l.map(([value, label, n]) => ({ value, label, count: n ? { value: n, label: n + ' different' } : null, panel: value })) })); })`, 390);
      const settled = () => m.evaluate(() => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok)))), put = async (l) => { await m.evaluate((l) => window.PUT(l), l); await settled(); return [await seen(m), await m.evaluate(() => scrollY)]; }, STILL = [GOOD, 0];
      await settled(); is('Tabs: and after it gets a number', await put([['a', 'Before the work'], ['b', 'Pull requests'], ['c', 'Merging'], ['d', 'Limits', 3]]), STILL);
      is('Tabs: and after all get a number', await put([['a', 'Before the work', 1], ['b', 'Pull requests', 2], ['c', 'Merging', 12], ['d', 'Limits', 3]]), STILL);
      is('Tabs: and after a label before it gets longer', await put([['a', 'Before the work starts', 1], ['b', 'Pull requests', 2], ['c', 'Merging', 12], ['d', 'Limits', 3]]), STILL);
      await put([['a', 'Before the work'], ['x', 'Reviews'], ['c', 'Merging'], ['d', 'Limits']]); is('Tabs: and after a new tab gets longer', await put([['a', 'Before the work'], ['x', 'Reviews of pull requests'], ['c', 'Merging'], ['d', 'Limits']]), STILL);
      await m.evaluate(() => { document.querySelector('[role=tablist]').style.fontFamily = 'monospace'; }); await settled(); is('Tabs: and after another font', [await seen(m), await m.evaluate(() => scrollY)], STILL);
      // Scrolled by hand it stays, also when the app draws the same again.
      await m.evaluate(() => { document.querySelector('[role=tablist]').scrollLeft = 0; }); await settled(); await put([['a', 'Before the work'], ['x', 'Reviews of pull requests'], ['c', 'Merging'], ['d', 'Limits']]); is('Tabs: a row that you scrolled stays there', await m.$eval('[role=tablist]', (e) => e.scrollLeft), 0); await m.context().close();
      // An app that holds the value decides. When its tab goes, the first one takes its place, so the keys still reach the row.
      const c = await open(`h(() => { const [v, put] = React.useState('Two'); window.PUT = put; return ${draw(', value: v')}; })`); await c.click('[role=tab] >> nth=3'); is('Tabs: with a value the app decides', [await c.$$eval('[aria-selected=true]', (l) => l.map((e) => e.dataset.slot && e.firstChild.textContent)), await c.evaluate(() => window.SAID)], [['Two of it'], ['Four']]);
      await c.evaluate(() => window.PUT('Gone')); await c.waitForFunction(() => document.querySelector('[role=tab]').tabIndex === 0); is('Tabs: one is always chosen', await c.$$eval('[role=tab]', (l) => l.map((e) => e.tabIndex)), [0, -1, -1, -1, -1]); await c.context().close();
    },
    async () => {
      // The way to an agent: the look of a Source, the mark of a maker, and a card with the model and the account.
      const long = 'A long name that goes on '.repeat(12), A = (more, name) => `h(Intent.AgentLink, { ${more} }, '${name}')`, S = `h(Intent.Source, { url: 'https://github.com/a/b/pull/1' }, 'Name')`, full = `model: 'Opus', account: 'Work', href: '#there'`;
      const p = await open(`h('div', { style: { padding: 60, display: 'grid', gap: 100, justifyItems: 'start' } }, h('button', null, 'before'), ${A(`maker: 'claude', ${full}, onClick: (e) => { window.WENT = e.defaultPrevented; e.preventDefault(); }`, 'Name')}, ${A(`maker: 'openai', ${full}, onClick: (e) => { e.preventDefault(); window.WENT = 'app'; }`, 'Two')}, ${A(`maker: 'constructor'`, 'Three')}, ${A(`maker: 'glm'`, 'Four')}, ${A('', 'Five')}, ${S})`);
      const link = p.locator('.in-agent'), card = p.locator('.in-agent-card'), rest = () => p.mouse.move(1100, 5);
      is('AgentLink: its name is that of the agent, and what it runs on describes it', [await p.getByRole('link', { name: 'Name', exact: true }).count(), await link.evaluateAll((l) => l.map((e) => e.getAttribute('aria-description')))], [2, ['Opus, account Work', 'Opus, account Work', 'constructor', 'GLM', null]]);
      is('AgentLink: it stays in the tab', await link.first().evaluate((e) => [e.target, e.getAttribute('href')]), ['', '#there']);
      const looks = (e) => e.evaluate((x) => { const w = x.querySelector('span'), g = x.querySelector('svg'), a = getComputedStyle(x), b = getComputedStyle(w); return [a.color, a.fontSize, a.fontWeight, a.gap, x.offsetHeight, w.offsetWidth, b.textDecorationLine, b.textUnderlineOffset, b.textDecorationThickness, g.getAttribute('width'), getComputedStyle(g).fill]; });
      is('AgentLink: it looks as a Source does', await looks(link.first()), await looks(p.locator('.in-source').last()));
      is('AgentLink: without a mark there is an icon', await link.evaluateAll((l) => l.map((e) => e.querySelector('svg').dataset.slot)), ['in-maker', 'in-maker', 'in-icon', 'in-maker', 'in-icon']);
      await link.first().hover(); await card.waitFor(); is('AgentLink: the pointer opens the card', await card.evaluate((e) => [...e.children].map((x) => x.textContent)), ['Name', 'Opus · account Work']); is('AgentLink: the card is no part of its name', await p.getByRole('link', { name: 'Name', exact: true }).count(), 2);
      await card.click(); is('AgentLink: the pointer can go to the card, and a press there goes nowhere', [await card.count(), await p.evaluate(() => [window.WENT ?? null, location.hash])], [1, [null, '']]);
      await p.keyboard.press('Escape'); is('AgentLink: Escape closes it', await card.count(), 0); await rest();
      await p.focus('button'); await p.keyboard.press('Tab'); is('AgentLink: the focus opens it, and there is one stop', [await card.count(), await p.evaluate(() => document.activeElement.textContent.startsWith('Name'))], [1, true]);
      await p.keyboard.press('Tab'); is('AgentLink: only one is open', await card.evaluateAll((l) => l.map((e) => e.parentElement.innerText.split('\n')[0])), ['Two']);
      await p.keyboard.press('Enter'); is('AgentLink: Enter goes there, the app can do it itself, and the card closes', [await p.evaluate(() => window.WENT), await card.count()], ['app', 0]);
      await link.first().click(); is('AgentLink: a press follows it, unless the app does it', await p.evaluate(() => window.WENT), false); await rest();
      await link.nth(4).focus(); await link.nth(4).hover(); await p.waitForTimeout(400); is('AgentLink: with nothing to say there is no card', await card.count(), 0); await p.context().close();
      // Names in a sentence stand on its line, and a long one is cut wherever it stands.
      const q = await open(`h('div', { style: { width: 400 } }, h('p', null, 'From ', ${A(`maker: 'claude'`, 'Name')}, ' and ', ${S}), ${A(`maker: 'claude'`, long)}, h(Intent.Flow, { items: [{ icon: 'layers', title: 'Subagent:', who: ${A(`maker: 'claude'`, long)}, meta: '6m' }, { icon: 'layers', title: 'Subagent:', who: ${A(`maker: 'claude'`, 'Name')} }] }), h(Intent.Talk, { messages: [{ who: ${A(`maker: 'claude'`, 'Name')}, text: 'a' }] }))`);
      is('AgentLink and Source: their words stand on the line of the sentence', await q.locator('p').first().evaluate((e) => { const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), r = document.createRange(), all = new Set(); while (w.nextNode()) { r.selectNodeContents(w.currentNode); all.add(Math.round(r.getBoundingClientRect().bottom)); } return all.size; }), 1);
      is('AgentLink: a long name is cut and its mark stays', await q.$$eval('.in-agent', (l) => l.map((e) => { const w = e.querySelector('span'), m = e.querySelector('svg').getBoundingClientRect(); return [w.scrollWidth > w.clientWidth, w.clientWidth > 20, m.width, e.getBoundingClientRect().right <= 400]; })), [false, true, true, false, false].map((cut) => [cut, true, 14, true]));
      is('AgentLink: in bold words it is bold too', await q.look(q.locator('.in-talk .in-agent'), 'fontWeight'), '600'); await q.context().close();
      const m = await open(`h('div', null, ...['claude', 'openai', 'gemini', 'glm', 'deepseek', 'openrouter', 'Other'].map((of) => h(Intent.Maker, { key: of, of })), h(Intent.Maker, { of: 'claude', quiet: true }), h(Intent.Maker, {}))`);
      is('Maker: alone it has its name, and quiet it has none', await m.$$eval('svg', (l) => l.map((e) => [e.dataset.slot, e.getAttribute('role'), e.getAttribute('aria-label')])), [...['Claude', 'OpenAI', 'Gemini', 'GLM', 'DeepSeek', 'OpenRouter'].map((x) => ['in-maker', 'img', x]), ['in-icon', 'img', 'Other'], ['in-maker', null, null], ['in-icon', null, null]]); await m.context().close();
      const t = await open(`h(Intent.Team, { groups: [{ items: [{ id: 1, title: 'A', maker: 'claude', model: 'Opus', account: 'Work', href: '#a' }, { id: 2, title: 'B', href: '#b' }, { id: 3, title: 'C', maker: 'gemini', state: 'failed', timer: { state: 'rests', worked: 60, at: 1 }, href: '#c' }] }] })`);
      is('Team: the mark stands before the name, after the sign of what failed', await t.$$eval('.in-team-title', (l) => l.map((e) => [[...e.querySelectorAll('svg')].map((x) => x.dataset.slot), e.title])), [[['in-maker'], 'A: Opus, account Work'], [[], 'B'], [['in-icon', 'in-maker'], 'C: Gemini']]);
      is('Team: what it runs on is read out behind the name', await t.locator('.in-team-line').evaluateAll((l) => l.map((e) => e.textContent)), ['A, Opus, account Work', 'B', '1m, Failed: C, Gemini']); await t.context().close();
    },
    async () => {
      // Questions above the box for your words, in the frame of an app. PUT says how many there are.
      const ask = `h(Intent.Ask, { key: i, title: 'Question ' + i, text: 'It would choose the first one, and says why in a few sentences. '.repeat(4), actions: ['Yes', 'No'].map((a) => h(Intent.Button, { key: a, size: 'sm' }, a + ' ' + i)) })`;
      const draw = (n, side) => `h(() => { const [n, put] = React.useState(${n}); window.PUT = put; const talk = { head: h(Intent.SectionBar, { title: 'Lead' }), foot: h(React.Fragment, null, h(Intent.Questions, null, Array.from({ length: n }, (_, i) => ${ask})), h(Intent.Composer, { label: 'To the lead' })) }, words = Array.from({ length: 60 }, (_, i) => h('p', { key: i }, 'Word ' + i)); return h(Intent.Shell, { brand: 'X', folded: true, groups: [] }, h(Intent.PageHeader, { title: 'A' }), ${side ? `h(Intent.Workspace, { panel: { ...talk, body: words } }, 'work')` : `h(Intent.Workspace, talk, words)`}); })`;
      const LIST = '[data-slot=in-questions-list]', frames = (p) => p.evaluate(() => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok))));
      const stands = (p) => p.evaluate(() => { const box = (s) => document.querySelector(s).getBoundingClientRect(), q = box('.in-questions'), c = box('.in-composer'), head = box('.in-work-head'), l = document.querySelector('[data-slot=in-questions-list]'); return { limited: q.height <= innerHeight * .4 + 1, words: q.top - Math.max(0, head.bottom) > innerHeight * .2, box: c.top >= q.bottom && c.bottom <= innerHeight, scrolls: l.scrollHeight > l.clientHeight + 1, stop: l.tabIndex, more: !!document.querySelector('[data-slot=in-questions-more]') }; });
      const LONG = { limited: true, words: true, box: true, scrolls: true, stop: 0, more: true };
      for (const [width, side] of [[1280], [1280, true], [390]]) {
        const p = await open(draw(5, side), width), how = `${width}${side ? ' in the panel' : ''}`; await frames(p); is(`Questions: five long ones leave the conversation and the box in view, ${how}`, await stands(p), LONG);
        await p.$eval(LIST, (e) => { e.scrollTop = e.scrollHeight; }); await frames(p); is(`Questions: at the end nothing says that there is more, ${how}`, await stands(p), { ...LONG, more: false });
        await p.evaluate(() => window.PUT(1)); await frames(p); is(`Questions: what fits does not scroll, and is no stop, ${how}`, await p.$eval(LIST, (e) => [e.scrollHeight <= e.clientHeight, e.tabIndex, getComputedStyle(e.querySelector('.in-ask')).borderBottomWidth, !!document.querySelector('[data-slot=in-questions-more]')]), [true, -1, '0px', false]);
        await p.evaluate(() => window.PUT(5)); await frames(p); is(`Questions: more that come are seen, ${how}`, await stands(p), LONG); await p.context().close();
      }
      const p = await open(`h('div', { style: { height: 500, containerType: 'size' } }, h(Intent.Questions, null, Array.from({ length: 5 }, (_, i) => ${ask})))`); is('Questions: a box with a size of its own sets the limit', await p.$eval('.in-questions', (e) => e.offsetHeight), 200);
      await p.keyboard.press('Tab'); is('Questions: the list has a name and comes before the answers', await p.getByRole('region', { name: 'Questions for you', exact: true }).evaluate((e) => e === document.activeElement), true);
      await p.keyboard.press('End'); await p.waitForFunction((s) => { const e = document.querySelector(s); return e.scrollTop + e.clientHeight >= e.scrollHeight - 1; }, LIST); await p.keyboard.press('Home'); await p.waitForFunction((s) => document.querySelector(s).scrollTop === 0, LIST);
      const seen = []; for (let i = 0; i < 9; i++) { await p.keyboard.press('Tab'); await frames(p); seen.push(await p.evaluate(() => { const e = document.activeElement.getBoundingClientRect(), l = document.querySelector('[data-slot=in-questions-list]').getBoundingClientRect(), m = document.querySelector('[data-slot=in-questions-more]'); return e.top >= l.top && e.bottom <= (m ? m.getBoundingClientRect().top : l.bottom) + 1; })); } is('Questions: an answer with the focus stands above the fade', seen, Array(9).fill(true)); await p.context().close();
    },
    async () => {
      // Questions that you can hide. The app keeps it: HIDE changes it from outside, and ASKED is what the part asked for.
      const ask = `h(Intent.Ask, { key: i, title: 'Question ' + i, text: 'It would choose the first one, and says why. '.repeat(4), actions: h(Intent.Button, { size: 'sm' }, 'Yes ' + i) }, h('input', { 'aria-label': 'Answer ' + i }))`;
      const draw = (n, hidden) => `h(() => { const [hidden, hide] = React.useState(${hidden}); window.HIDE = hide; window.ASKED = window.ASKED || []; return h('div', null, h(Intent.Questions, { count: '2 decisions, 1 question', hidden, onHide: (v) => { window.ASKED.push(v); hide(v); } }, Array.from({ length: ${n} }, (_, i) => ${ask})), h('textarea', { 'aria-label': 'Words' })); })`;
      const frames = (p) => p.evaluate(() => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok)))), on = (p) => p.evaluate(() => { const e = document.activeElement; return e.getAttribute('aria-label') || e.textContent; });
      const HIDE = 'Hide 2 decisions, 1 question', SHOW = '2 decisions, 1 question Show', button = (p, name) => p.getByRole('button', { name, exact: true });
      for (const width of [1280, 390]) {
        const p = await open(draw(5, false), width), size = () => p.$eval('.in-questions', (e) => e.offsetHeight), top = () => p.$eval('[data-slot=in-questions-top]', (e) => e.getBoundingClientRect().top); await frames(p);
        const from = await top(); await p.$eval('[data-slot=in-questions-list]', (e) => { e.scrollTop = 150; }); is(`Questions: the line counts towards the limit, and stays while they scroll, ${width}`, [await size(), await top()], [320, from]);
        await p.getByLabel('Answer 1').fill('Half an ans'); is(`Questions: Hide says that they are open, ${width}`, await button(p, HIDE).getAttribute('aria-expanded'), 'true');
        await button(p, HIDE).focus(); await p.keyboard.press('Enter'); await frames(p);
        is(`Questions: hidden, one small row is left, with the focus, ${width}`, [await size() <= 40, await on(p), await button(p, SHOW).getAttribute('aria-expanded'), await p.$eval('[data-slot=in-questions-row]', (e) => e.offsetWidth === e.closest('.in-questions').offsetWidth)], [true, SHOW, 'false', true]);
        is(`Questions: what is hidden cannot be reached, ${width}`, [await p.getByRole('button').count(), await p.getByRole('region').count(), await p.locator('[data-slot=in-questions-more]').count()], [1, 0, 0]);
        await p.keyboard.press('Tab'); is(`Questions: after the row comes what stands under it, ${width}`, await on(p), 'Words');
        await button(p, SHOW).click({ position: { x: 5, y: 5 } }); await frames(p); is(`Questions: the whole row brings them back, with the focus on Hide and what you wrote, ${width}`, [await size(), await on(p), await p.getByLabel('Answer 1').inputValue(), await button(p, SHOW).count(), await p.evaluate(() => window.ASKED)], [320, HIDE, 'Half an ans', 0, [true, false]]);
        await p.context().close();
      }
      const p = await open(draw(1, true)); await p.getByLabel('Words').focus(); await p.evaluate(() => window.HIDE(false)); await frames(p); is('Questions: when the app shows them, you keep the focus where you write', [await on(p), await button(p, HIDE).count()], ['Words', 1]); await p.context().close();
      const q = await open(`h('div', null, h(Intent.Questions, { hidden: true }, h(Intent.Ask, { title: 'A' })), h(Intent.Questions, { hidden: true, count: '1 question' }, h(Intent.Ask, { title: 'B' })))`); is('Questions: without a way back they are never hidden', [await q.getByText('A', { exact: true }).isVisible(), await q.getByText('B', { exact: true }).isVisible(), await q.getByRole('button').count(), await q.locator('[data-slot=in-questions-top]').count()], [true, true, 0, 1]); await q.context().close();
    },
    async () => {
      // A double click on Show or Hide does not press what comes to that place. GOT is what was pressed. The row stands at the bottom, so the questions open upwards, and what is above them comes down after Hide.
      const draw = (hidden) => `h(() => { const [hidden, hide] = React.useState(${hidden}); window.GOT = window.GOT || []; const got = (x) => () => window.GOT.push(x), wide = { style: { display: 'block', width: '100%', height: 600, flex: 'none' } }; return h('div', { style: { height: 800, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', overflow: 'hidden' } }, h('button', { ...wide, onPointerDown: got('down outside'), onClick: got('outside') }, 'Outside'), h(Intent.Questions, { count: '1 question', hidden, onHide: (v) => { window.GOT.push(v ? 'hide' : 'show'); hide(v); } }, h('button', { ...wide, onPointerDown: got('down answer'), onClick: got('answer') }, 'Answer'))); })`;
      const on = (p) => p.evaluate(() => { const e = document.activeElement; return e.getAttribute('aria-label') || e.textContent; }), got = (p) => p.evaluate(() => window.GOT.splice(0));
      for (const [how, width, more] of [['a mouse', 1280], ['a finger', 390, { hasTouch: true, isMobile: true }]]) for (const [name, hidden, did, other, focus] of [['Show', true, 'show', 'answer', 'Hide 1 question'], ['Hide', false, 'hide', 'outside', '1 question Show']]) {
        const p = await open(draw(hidden), width, null, more), b = await p.locator(hidden ? '[data-slot=in-questions-row]' : '[data-slot=in-questions-top] button').boundingBox(), x = b.x + b.width / 2, y = b.y + b.height / 2, press = async (n) => { if (more) return p.touchscreen.tap(x, y); await p.mouse.move(x, y); await p.mouse.down({ clickCount: n }); await p.mouse.up({ clickCount: n }); };
        await press(1); await press(2); is(`Questions: a double click on ${name} with ${how} does only that, and keeps the focus`, [await got(p), await on(p)], [[did], focus]);
        await p.waitForTimeout(600); await press(1); is(`Questions: a click with ${how} a moment after ${name} counts`, await got(p), [`down ${other}`, other]); await p.context().close();
      }
      const p = await open(draw(true)), row = p.locator('[data-slot=in-questions-row]'); await row.click(); await p.keyboard.press('Enter'); is('Questions: a key right after a click counts', await got(p), ['show', 'hide']); await p.keyboard.press('Enter'); await p.getByRole('button', { name: 'Answer', exact: true }).click(); is('Questions: a click right after a key counts', await got(p), ['show', 'down answer', 'answer']); await p.context().close();
    },
    // Pull requests under each other: the line, the stages, what is ticked, and a narrow place.
    async () => {
      const draw = `h(() => { const T = (state, worked = 2460) => ({ state, worked, at: Date.now() }), [on, set] = React.useState(true); window.GOT = window.GOT || [];
        const items = [{ id: 1, title: 'One', name: '#1', url: 'https://github.com/a/b/pull/1', href: '#one', step: 'A step', timer: T('done'), merged: null, ticked: on, stages: [{ state: 'done', name: 'Build', timer: T('done') }, { state: 'ready', name: 'Ready' }] },
          { id: 2, title: 'Two', name: '#2', url: 'javascript:alert(1)', step: 'A step', timer: T('stuck'), stages: [{ state: 'done', name: 'Build', timer: T('done') }, { state: 'done', name: 'Review', timer: T('done') }, { state: 'stopped', name: 'The check failed', timer: T('stuck') }] },
          { id: 3, title: 'Three', name: '#3', timer: T('rests'), says: 'It changed', action: h(Intent.TextButton, null, 'See it'), stages: [{ name: 'Build' }] }, { id: 4, title: 'Four', step: 'A step', stages: [{ name: 'Build' }] }];
        return h('div', null, h(Intent.PullRequests, { stacked: true, about: 'web', items, onTick: (...x) => { window.GOT.push(x); set(x[1]); } }), h(Intent.PullRequests, { title: 'Merged', items: [{ id: 5, title: 'Five', name: 'b#5', timer: T('done'), merged: '14:07', stages: [{ name: 'Build' }] }, { id: 6, title: 'Six' }] }), h(Intent.PullRequests, { stacked: true, items: [] })); })`;
      const p = await open(draw), rows = p.locator('.in-prs-row'), line = () => p.$$eval('.in-prs-mark', (l) => l.map((e) => { const s = getComputedStyle(e, '::after'); return s.content !== 'none' && Math.round(parseFloat(s.height)) > 0; }));
      is('PullRequests: a heading names each list, and an empty one is not there', await p.$$eval('.in-prs', (l) => l.map((e) => [e.querySelector('h2').textContent, document.getElementById(e.querySelector('ol').getAttribute('aria-labelledby')).textContent])), [['Stack of 4', 'Stack of 4'], ['Merged', 'Merged']]);
      is('PullRequests: a line to the next one, only where they build on each other', await line(), [true, true, true, false, false, false]);
      is('PullRequests: the line goes to the next mark and never over it', await p.$$eval('.in-prs-mark', (l) => l.slice(0, 3).map((e, i) => { const s = getComputedStyle(e, '::after'), top = e.getBoundingClientRect().top + parseFloat(s.top), end = top + parseFloat(s.height), box = (x) => x.querySelector('.in-timer')?.getBoundingClientRect(), next = box(l[i + 1]); return next ? Math.abs(end - next.top) <= 1 : Math.abs(end - (l[i + 1].getBoundingClientRect().top + 13 * 1.45 / 2 - 4)) <= 1; })), [true, true, true]);
      is('PullRequests: only what has begun has a time', await rows.evaluateAll((l) => l.map((e) => e.querySelector('.in-prs-mark .in-timer')?.dataset.state || e.querySelector('.in-prs-mark').textContent)), ['done', 'stuck', 'rests', 'Not begun: ', 'done', 'Not begun: ']);
      is('PullRequests: other words and a merge take the place of the stages', await rows.evaluateAll((l) => l.map((e) => [!!e.querySelector('ol'), e.querySelector('.in-prs-says')?.textContent || null])), [[true, null], [true, null], [false, 'It changed'], [true, null], [false, 'Merged 14:07'], [false, null]]);
      const red = await p.token('failed-ink'), stuck = rows.nth(1).locator('[data-state=stopped]'); is('PullRequests: what is stuck is red, and says why without an icon', [await p.look(stuck, 'color'), await p.look(stuck.locator('.in-timer'), 'color'), await stuck.locator('svg:visible').count(), await stuck.locator('.in-process-name').innerText()], [red, red, 0, 'The check failed']);
      is('PullRequests: ready is green, with a check mark', [await p.look(rows.nth(0).locator('[data-state=ready]'), 'color'), await rows.nth(0).locator('[data-state=ready] svg').count()], [await p.token('done-ink'), 1]);
      is('PullRequests: the number is a link only to a page', await p.$$eval('.in-prs-name', (l) => l.map((e) => [e.tagName, e.textContent])), [['A', '#1 on GitHub'], ['SPAN', '#2'], ['SPAN', '#3'], ['SPAN', 'b#5']]);
      const box = p.getByRole('checkbox', { name: '#1 on GitHub One' }), check = p.locator('.in-prs-tick svg'); is('PullRequests: a box is named by the number and the title, and only the one that has it is there', [await box.isChecked(), await p.getByRole('checkbox').count(), await check.isVisible()], [true, 1, true]);
      await box.focus(); await p.keyboard.press('Space'); is('PullRequests: a key ticks it, and the app keeps it', [await box.isChecked(), await check.isVisible(), await p.evaluate(() => GOT)], [false, false, [[1, false]]]);
      is('PullRequests: the titles stand in one line, also without a box', await p.$$eval('.in-prs:first-child .in-prs-title', (l) => new Set(l.map((e) => e.getBoundingClientRect().left)).size), 1);
      const step = () => rows.nth(0).evaluate((e) => { const q = (s) => e.querySelector(s).getBoundingClientRect(); return [q('.in-prs-step').top >= q('[data-slot=in-prs-main]').bottom, q('.in-prs-step').left === q('[data-slot=in-prs-main]').left]; });
      is('PullRequests: the step is at the end', await step(), [false, false]);
      for (const width of [390, 320]) { await p.setViewportSize({ width, height: 800 }); is(`PullRequests: ${width} wide the step is under the stages, every stage keeps its name, and nothing is wider`, [await step(), await p.locator('.in-process-name:visible').count(), await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)], [[true, true], 6, 0]); }
      // In a Process with a name that says nothing of it, the icon stays beside the red time.
      const q = await open(`h(Intent.Process, { steps: [{ state: 'stopped', name: 'Checks', timer: { state: 'stuck', worked: 60, at: 1 } }] })`); is('Process: what stopped with a red time keeps its icon', await q.locator('.in-process svg').count(), 1);
    },
    // What the card of a pull request says, and what it leaves out.
    async () => {
      const C = (more) => `h(Intent.PullRequestCard, { title: 'A', ${more} })`, c = (name, state, more = '') => `{ name: '${name}', state: ${state && `'${state}'`}, ${more} }`, many = (n) => `Array.from({ length: ${n} }, (_, i) => ({ name: 'p' + i, state: 'passed', took: 5 }))`;
      const says = async (more) => { const p = await open(`h('div', null, ${C(more)})`), got = await p.evaluate(() => { const e = document.querySelector('.in-pr-card'); if (!e) return null; e.querySelectorAll('.in-heard').forEach((x) => x.remove()); return [...e.children].map((x) => x.innerText.replace(/\s+/g, ' ').trim()); }); await p.context().close(); return got; };
      is('PullRequestCard: all of it, from top to bottom', await says(`state: 'open', size: { added: 212, removed: 38, files: 9 }, on: '#102', comments: 3, age: 'Read 12 minutes ago', checks: [${c('Quick', 'passed', 'took: 60')}, ${c('Rust', 'failed', 'took: 360')}, ${c('Words', 'passed', 'took: 12')}]`), ['A Open, +212 −38 in 9 files, builds on #102', 'Checks 1 of 3 failed 6m Rust Failed 1m Quick 12s Words', 'Comments 3', 'Read 12 minutes ago']);
      is('PullRequestCard: merged with nothing else is only the top', await says(`state: 'merged', size: null, checks: null, comments: null`), ['A Merged']);
      is('PullRequestCard: nothing known is no card', await says(`state: null, age: 'old'`), null);
      is('PullRequestCard: none is said, and is not the same as not known', await says(`state: 'draft', size: { added: 0, removed: 1, files: 1 }, checks: [], comments: 0`), ['A Draft, +0 −1 in 1 file', 'No checks', 'Comments 0']);
      is('PullRequestCard: a time that is not known is no 0, and one that has not begun has none', await says(`state: 'open', checks: [${c('a', 'passed')}, ${c('b', 'running')}, ${c('c', 'waiting')}, ${c('d', null)}]`), ['A Open', 'Checks 1 of 4 still runs ? b c d ? a']);
      is('PullRequestCard: of many what failed and runs is first, and one line has the rest', await says(`state: 'open', checks: [...${many(28)}, ${c('r', 'running')}, ${c('f', 'failed', 'took: 5')}]`), ['A Open', 'Checks 1 of 30 failed 5s f Failed ? r 5s p0 5s p1 5s p2 5s p3 5s p4 5s p5 22 more passed']);
      is('PullRequestCard: nine fit, and it does not say of others how they are', [(await says(`state: 'open', checks: ${many(9)}`))[1].slice(0, 19), (await says(`state: 'open', more: 70, checks: ${many(30)}`))[1].replace(/ 5s.* p7/, ''), (await says(`state: 'open', more: 5, checks: [${c('f', 'failed', 'took: 5')}]`))[1]], ['Checks All 9 passed', 'Checks 100 92 more', 'Checks at least 1 of 6 failed 5s f Failed 5 more']);
      const p = await open(`h('div', null, h('button', null, 'a'), ${C(`state: 'open', checks: [${c('f', 'failed', 'took: 75')}, ${c('r', 'running', 'since: Date.now() - 61000')}, ${c('w', 'waiting')}]`)}, h('button', null, 'b'))`), t = p.locator('.in-pr-card .in-timer');
      is('PullRequestCard: a check has the square of its state, and what runs counts from its start', await t.evaluateAll((l) => l.map((e) => [e.dataset.state, e.textContent])), [['stuck', '1m'], ['works', '1m']]);
      await t.first().hover(); await p.waitForTimeout(450); await t.first().click(); await p.focus('button'); await p.keyboard.press('Tab'); is('PullRequestCard: nothing in it opens, and there is no stop for the keyboard', [await p.locator('.in-timer-card').count(), await p.evaluate(() => document.activeElement.textContent)], [0, 'b']);
      is('PullRequestCard: how a check stands is read out', await p.$$eval('[data-slot=in-pr-card-words]', (l) => l.map((e) => e.textContent)), ['f: failed, 1 minute', 'r: still runs', 'w: not begun']);
    },
    // The card on a row: what opens and closes it, where it stands, and what it leaves alone.
    async () => {
      const list = (n = 4, more = '') => `h(Intent.PullRequests, { title: 'All', ${more} items: Array.from({ length: ${n} }, (_, i) => ({ id: i, title: 'Title ' + i, href: '#t' + i, onClick: (e) => { e.preventDefault(); window.WENT = i; }, name: '#' + i, timer: { state: 'done', worked: 60, at: 1 }, stages: [{ name: 'Build' }], card: i === 3 ? undefined : { state: 'open', on: '#x', checks: [{ name: 'A long name '.repeat(9) + i, state: 'passed', took: 5 }], comments: i } })) })`;
      const p = await open(`h('div', { style: { padding: 40 } }, h('button', null, 'before'), ${list()}, h('div', { style: { height: 2000 } }))`), card = p.locator('.in-pr-card'), many = () => card.count(), gone = () => p.waitForFunction(() => !document.querySelector('.in-pr-card')), link = (i) => p.locator('.in-prs-row a').nth(i), step = (i) => p.locator('.in-prs-row').nth(i), away = async () => { await p.mouse.move(1190, 5); await gone(); };
      // At the right, where no card lies over the rows.
      const point = async (i, x = 900) => { const b = await step(i).boundingBox(); await p.mouse.move(x, b.y + b.height / 2); };
      const high = await p.evaluate(() => document.documentElement.scrollHeight); // Counted in the page, from when the pointer comes. A slow computer only makes it longer.
      await step(0).evaluate((e) => e.addEventListener('pointerover', () => { const from = performance.now(); new MutationObserver((_, o) => { if (document.querySelector('.in-pr-card')) { window.TOOK = performance.now() - from; o.disconnect(); } }).observe(document.body, { childList: true, subtree: true }); }, { once: true, capture: true }));
      await point(0); await card.waitFor(); is('Card of a row: it waits a moment', await p.evaluate(() => TOOK >= 290 || TOOK), true); is('Card of a row: the title is that of the row, and the page does not move', [await card.locator('[data-slot=in-pr-card-title]').innerText(), await p.evaluate(() => document.documentElement.scrollHeight)], ['Title 0', high]);
      is('Card of a row: under what is in the row, from where the title begins', await p.evaluate(() => { const r = (s) => document.querySelector(s).getBoundingClientRect(), c = r('.in-pr-card'), m = r('[data-slot=in-prs-main]'); return [Math.round(c.left - m.left), Math.round(c.top - m.bottom), Math.round(c.width - r('[data-slot=in-pr-card-comments]').width)]; }), [0, 4, 2]);
      // Counted in the page, from when the pointer comes: a card that waits would come after this.
      await step(1).evaluate((e) => e.addEventListener('pointerover', () => setTimeout(() => { window.SOON = document.querySelector('[data-slot=in-pr-card-title]')?.textContent; }, 200), { once: true })); await point(1); await p.waitForFunction(() => 'SOON' in window); is('Card of a row: at once from one row to the next, and only one', [await p.evaluate(() => SOON), await many()], ['Title 1', 1]);
      // Down from the title, over the gap, in steps as a hand does.
      await point(1, 200); const b = await card.boundingBox(), from = await link(1).boundingBox(); await p.mouse.move(from.x + 20, from.y + 5); await p.mouse.move(from.x + 20, b.y + 60, { steps: 25 }); await p.waitForTimeout(400); is('Card of a row: the pointer can go onto it', await card.locator('[data-slot=in-pr-card-title]').allInnerTexts(), ['Title 1']);
      await card.locator('.in-timer').hover(); await p.waitForTimeout(450); await p.mouse.down(); await p.mouse.up(); is('Card of a row: nothing in it opens or can be pressed', [await many(), await p.locator('.in-timer-card').count(), await card.locator('a, button, [tabindex]').count(), await p.evaluate(() => window.WENT ?? null)], [1, 0, 0, null]);
      await away(); is('Card of a row: it closes when the pointer leaves', await many(), 0);
      await point(3); await p.waitForTimeout(450); is('Card of a row: a row without one has none', await many(), 0);
      await point(0); await card.waitFor(); await p.keyboard.press('Escape'); is('Card of a row: Escape closes it', await many(), 0); await point(0, 880); await p.waitForTimeout(450); is('and it stays closed until you come back', await many(), 0); await away();
      await point(0); await card.waitFor(); await p.mouse.down(); await p.mouse.up(); is('Card of a row: a press closes it', await many(), 0); await away();
      await point(0); await card.waitFor(); await p.mouse.wheel(0, 30); await gone(); is('Card of a row: it closes when the page scrolls', await many(), 0); await p.evaluate(() => scrollTo(0, 0)); await away();
      await step(0).locator('.in-timer').first().hover(); await p.locator('.in-timer-card').waitFor(); await p.waitForTimeout(400); is('Card of a row: a timer in the row keeps its own', [await many(), await p.locator('.in-timer-card').count()], [0, 1]); await p.mouse.move(1190, 5); await p.waitForFunction(() => !document.querySelector('.in-timer-card'));
      await link(0).focus(); await p.focus('button'); await p.keyboard.press('Tab'); if (await p.evaluate(() => document.activeElement.dataset.slot !== 'in-prs-link')) await p.keyboard.press('Tab');
      is('Card of a row: the focus on the title opens it at once, and it describes the title', await p.evaluate(() => { const a = document.activeElement, c = document.getElementById(a.getAttribute('aria-describedby')); return [a.textContent, c?.getAttribute('role'), c?.contains(a)]; }), ['Title 0', 'tooltip', false]);
      await p.keyboard.press('Escape'); is('Card of a row: then it describes nothing, and the focus stays', [await many(), await p.evaluate(() => [document.activeElement.textContent, document.activeElement.getAttribute('aria-describedby')])], [0, ['Title 0', null]]);
      await p.context().close();
      const d = await open(`h(() => { const [on, set] = React.useState(true); return h(Intent.Dialog, { open: on, onClose: () => set(false), title: 'A', actions: h('button', null, 'ok') }, ${list(2)}); })`); await d.locator('[data-slot=in-prs-link]').first().hover(); await d.waitForSelector('.in-pr-card'); await d.keyboard.press('Escape'); is('Card of a row: Escape leaves the dialog around it open', [await d.locator('.in-pr-card').count(), await d.locator('dialog[open]').count()], [0, 1]); await d.context().close();
      // Over the row where there is no room under it, and in a small window inside it.
      for (const [width, i] of [[1200, 11], [420, 11], [420, 0]]) { const q = await open(list(14), width); await q.locator('.in-prs-row').nth(i === 0 ? 0 : i).scrollIntoViewIfNeeded(); const row = q.locator('.in-prs-row').nth(i); await row.evaluate((e, end) => scrollBy(0, e.getBoundingClientRect().bottom - (end ? innerHeight : 200)), i > 0); await q.waitForTimeout(100); await row.locator('[data-slot=in-prs-link]').hover(); await q.waitForSelector('.in-pr-card');
        is(`Card of a row: ${width} wide, row ${i}, it is inside the window and not over the title`, await q.evaluate((i) => { const c = document.querySelector('.in-pr-card').getBoundingClientRect(), t = document.querySelectorAll('[data-slot=in-prs-link]')[i].getBoundingClientRect(); return [c.left >= 0 && c.top >= 0 && c.right <= innerWidth && c.bottom <= innerHeight, c.bottom <= t.top || c.top >= t.bottom, i > 0 === c.bottom <= t.top, document.documentElement.scrollWidth <= innerWidth]; }, i), [true, true, true, true]); await q.context().close(); }
      const f = await open(list(), 390, null, { hasTouch: true, isMobile: true }); await f.locator('[data-slot=in-prs-link]').first().tap(); await f.waitForTimeout(450); is('Card of a row: with a finger there is none, and a tap opens the link', [await f.locator('.in-pr-card').count(), await f.evaluate(() => window.WENT)], [0, 0]); await f.keyboard.press('Tab'); is('Card of a row: nor with the focus there', await f.locator('.in-pr-card').count(), 0); await f.context().close();
    },
    // The card on a row whose card goes and comes back, with the keyboard while the pointer rests, and in a low window.
    async () => {
      const list = (n, checks, card = 'true') => `h(Intent.PullRequests, { items: Array.from({ length: ${n} }, (_, i) => ({ id: i, title: 'Title ' + i, href: '#t' + i, onClick: (e) => { e.preventDefault(); window.WENT = i; }, name: '#' + i, timer: { state: 'done', worked: 60, at: 1 }, stages: [{ name: 'Build' }], card: ${card} ? { state: 'open', size: { added: 1, removed: 2, files: 3 }, on: '#x', checks: ${checks}, comments: i, age: 'Read some time ago' } : null })) })`;
      // Two frames: what the page does by itself after a change is done then, such as putting the card in its place.
      const drawn = (p) => p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())))), title = (p) => p.locator('[data-slot=in-pr-card-title]').allInnerTexts(), link = (p, i) => p.locator('[data-slot=in-prs-link]').nth(i);
      const p = await open(`h(() => { const [on, set] = React.useState(true); window.SET = (x) => { try { ReactDOM.flushSync(() => set(x)); } catch {} }; return h('div', null, h('button', null, 'before'), ${list(5, '[]', '(i !== 1 || on)')}); })`), rows = p.locator('.in-prs-row'), at = await rows.nth(1).boundingBox(), point = (x = 900) => p.mouse.move(x, at.y + at.height / 2);
      await point(); await p.waitForSelector('.in-pr-card'); await p.evaluate(() => SET(false)); await drawn(p); is('Card of a row: it closes when nothing is known any more', await title(p), []);
      await p.mouse.move(900, 790); await p.evaluate(() => SET(true)); await drawn(p); is('Card of a row: when it is known again the page is still there, and nothing opens by itself', [await rows.count(), await title(p)], [5, []]);
      await point(); await p.waitForSelector('.in-pr-card'); is('and it opens again under the pointer', await title(p), ['Title 1']);
      await p.evaluate(() => { SET(false); SET(true); }); await drawn(p); is('Card of a row: gone and back at once leaves the page too', await rows.count(), 5);
      await point(880); await p.waitForSelector('.in-pr-card'); is('and a pointer that stayed there opens it when it moves', await title(p), ['Title 1']); await p.context().close();

      const k = await open(`h('div', null, h('button', null, 'before'), ${list(30, '[]')}, h('div', { style: { height: 2000 } }))`), row = await k.locator('.in-prs-row').nth(7).boundingBox(), x = 900, y = row.y + row.height / 2;
      await k.mouse.move(x, y); await k.waitForSelector('.in-pr-card'); await k.focus('button'); for (let i = 0; i < 10; i++) await k.keyboard.press('Tab');
      const now = () => k.evaluate(() => { const a = document.activeElement; return [a.textContent, [...document.querySelectorAll('[data-slot=in-pr-card-title]')].map((e) => e.textContent).join(), document.getElementById(a.getAttribute('aria-describedby'))?.className.includes('in-pr-card')]; });
      is('Card of a row: the keyboard takes it from a pointer that rests', await now(), ['Title 9', 'Title 9', true]);
      // The browser itself says that another row came under the pointer. First one without the focus, and then that with it, which goes on.
      for (const i of [8, 9, 10]) { await k.evaluate(() => { window.CAME = null; document.addEventListener('pointerover', (e) => { window.CAME = [...document.querySelectorAll('.in-prs-row')].indexOf(e.target.closest('.in-prs-row')); }, { once: true }); }); await k.evaluate((h) => scrollBy(0, h), row.height); await k.waitForFunction((i) => window.CAME === i, i); await k.waitForTimeout(200); is(`Card of a row: row ${i} slides under a pointer at rest, and the focus keeps its card`, await now(), ['Title 9', 'Title 9', true]); }
      await k.mouse.move(x + 2, y); await k.waitForFunction(() => document.querySelector('[data-slot=in-pr-card-title]')?.textContent === 'Title 10'); is('Card of a row: a pointer that really moves has its card again', (await now()).slice(0, 2), ['Title 9', 'Title 10']); await k.context().close();

      const CHECKS = `[...Array.from({ length: 28 }, (_, j) => ({ name: 'p' + j, state: 'passed', took: 5 })), { name: 'A long name '.repeat(5), state: 'running' }, { name: 'A long name '.repeat(5), state: 'failed', took: 5 }]`;
      for (const height of [260, 650, 700, 800]) {
        const q = await open(`h('div', null, h('button', null, 'before'), ${list(12, CHECKS)})`, 1200, null, { viewport: { width: 1200, height } }), wrong = [], lines = new Set(); await q.focus('button');
        for (let i = 0; i < 12; i++) {
          await q.keyboard.press('Tab'); await drawn(q);
          const got = await q.evaluate(() => { const c = document.querySelector('.in-pr-card'), a = document.activeElement; if (!c) return null; const b = c.getBoundingClientRect(), t = a.getBoundingClientRect(), l = [...c.querySelectorAll('[data-slot=in-pr-card-check]')], more = c.querySelector('[data-slot=in-pr-card-more]').textContent; return { title: a.textContent, free: b.bottom <= t.top || b.top >= t.bottom, inside: b.top >= 0 && b.bottom <= innerHeight, first: l[0].dataset.state, all: l.length + parseInt(more), whole: c.scrollHeight <= c.clientHeight, lines: l.length, more }; });
          if (got) lines.add(got.lines); if (!got || got.title !== `Title ${i}` || !got.free || !got.inside || got.first !== 'failed' || got.all !== 30 || height > 260 && !got.whole || got.lines > 1 && !/^\d+ more passed$/.test(got.more)) wrong.push([i, got]);
        }
        is(`Card of a row: ${height} high, it is never over its title, and what failed is in it`, wrong, []); is(`and it has as many lines as fit: ${height}`, height === 260 ? [...lines] : [Math.max(...lines), Math.min(...lines) < 8], height === 260 ? [1] : [8, true]);
        if (height === 700) { await q.keyboard.press('Escape'); await q.evaluate(() => scrollTo(0, 0)); await link(q, 5).hover(); await q.waitForSelector('.in-pr-card'); await drawn(q); await q.mouse.down(); await q.mouse.up(); is('Card of a row: in the middle of a low window a click on the title opens it', await q.evaluate(() => window.WENT ?? null), 5); }
        await q.context().close();
      }
    },
    // The rows of a Plan that can be ticked, the line between them, and the name above them.
    async () => {
      const LONG = 'Say it when a link has stopped, and how to get a new one without an account, also in the evening and at night', items = `[['a', 1], [LONG, 1], ['c', 0], [LONG, 0], ['e', 1], ['f', 0], ['g', 0]]`;
      const draw = (ticks) => `h(() => { const LONG = ${JSON.stringify(LONG)}, [on, set] = React.useState({ 0: true, 1: true, 4: false }); window.GOT ||= []; const any = on[0] || on[1] || on[4];
        return h('div', null, h('button', { id: 'before' }, 'before'), h(Intent.PlanName, { title: 'Stack #12', about: 'web', asks: any }, h(Intent.Button, { size: 'xs' }, 'Approve')), h(Intent.Plan, { wide: true, tickets: ${items}.map(([title, tick], i) => ({ id: i + 1, title, on: i > 0, state: i === 5 ? 'todo' : 'open', timer: i === 5 ? null : { state: 'waits', worked: 960, at: 1 }, stands: i === 1 || i === 3 ? LONG : undefined, links: h('a', { href: '#l' + i }, 'web#' + i),
          ...(${ticks} && tick && { asks: on[i], tick: { checked: on[i], disabled: i === 4, label: 'Approve web#' + i, onChange: (x) => { GOT.push([i, x]); set({ ...on, [i]: x }); } } }) })) })); })`;
      const all = [0, 1, 2, 3, 4, 5, 6], ticked = [0, 1, 4];
      // Where everything stands, and each piece of the line with its ends.
      const seen = (p) => p.evaluate(() => [...document.querySelectorAll('.in-plan > li')].map((li) => { const r = li.getBoundingClientRect(), top = r.top + li.clientTop, m = li.querySelector('.in-path-mark').getBoundingClientRect(), t = li.querySelector('.in-timer, .in-path-mark svg').getBoundingClientRect(), b = li.querySelector('input')?.getBoundingClientRect();
        const piece = (which) => { const s = getComputedStyle(li, which); if (s.content === 'none') return null; const x = r.left + parseFloat(s.left), y = top + parseFloat(s.top); return { left: x, right: x + parseFloat(s.width), top: y, bottom: y + parseFloat(s.height), z: s.zIndex, sides: [s.borderLeftWidth, s.borderRightWidth, s.borderBottomWidth].map(parseFloat), round: [s.borderBottomLeftRadius, s.borderBottomRightRadius].map(parseFloat) }; };
        return { left: r.left, right: r.right, end: r.bottom, mark: m.left, middle: m.left + m.width / 2, from: t.top, to: t.bottom, title: li.querySelector('.in-plan-title').getBoundingClientRect().left, box: b && [b.left, b.width, b.height, b.top + b.height / 2 - (t.top + t.height / 2)], line: piece('::after'), next: piece('::before') }; }));
      for (const [width, side] of [[1200, 24], [390, 16]]) {
        const p = await open(draw(true), width), q = await open(draw(false), width), a = await seen(p), was = await seen(q), about = `Plan with ticks, ${width} wide`;
        is(`${about}: the tick stands where the others begin, on the middle of its time`, ticked.map((i) => [a[i].box[0], a[i].box[1], a[i].box[2], Math.abs(a[i].box[3]) < 1]), ticked.map(() => [side, 16, 16, true]));
        is(`${about}: only a row with one stands further in`, all.map((i) => [a[i].mark - was[i].mark, a[i].title - was[i].title]), all.map((i) => ticked.includes(i) ? [24, 24] : [0, 0]));
        is(`${about}: every piece of the line begins under one mark and ends at the next, also under a long title`, all.slice(0, 6).map((i) => { const x = a[i], n = a[i + 1], bend = ticked.includes(i) !== ticked.includes(i + 1), last = bend ? x.next : x.line; return [x.line.top - x.to >= 0 && x.line.top - x.to <= (i === 5 ? 7 : 5), n.from - last.bottom >= -.5 && n.from - last.bottom <= (i === 4 ? 4.5 : 1.5), Math.abs((last.left + last.right) / 2 - n.middle) <= 1, !!x.next === bend]; }), all.slice(0, 6).map(() => [true, true, true, true]));
        // Around a circle, which is lower than a time, there is a little more room.
        const bends = [[1, 'out'], [3, 'in'], [4, 'out']]; is(`${about}: it bends both ways, round, and without a gap`, bends.map(([i, way]) => { const { line: l, next: n, middle } = a[i], start = way === 'out' ? l.right - 1 : l.left + 1; return [l.sides, l.round, Math.abs(start - middle) <= 1, n.top <= l.bottom && n.left >= l.left - .1 && n.right <= l.right + .1, Math.abs(l.bottom - a[i].end) < .1]; }), bends.map(([, way]) => way === 'out' ? [[0, 2, 2], [0, 6], true, true, true] : [[2, 0, 2], [6, 0], true, true, true]));
        is(`${about}: the line lies over the ground of the next row`, all.slice(0, 6).map((i) => a[i].line.z), all.slice(0, 6).map(() => '1'));
        const ground = await p.token('asks-ground'), none = 'rgba(0, 0, 0, 0)'; is(`${about}: only what asks has the ground, from side to side, and so has the name, without a gap`, await p.evaluate(() => { const l = [document.querySelector('.in-plan-name'), ...document.querySelectorAll('.in-plan > li')], w = document.querySelector('#t').getBoundingClientRect(); return [l.map((e) => getComputedStyle(e).backgroundColor), l.every((e) => { const r = e.getBoundingClientRect(); return r.left === w.left && r.right === w.right; }), l[0].getBoundingClientRect().bottom === l[1].getBoundingClientRect().top]; }), [[ground, ground, ground, none, none, none, none, none], true, true]);
        // Where a finger lands: on the side, beside the box, and on the link of the row.
        is(`${about}: it can be hit from the side of the page up to the time, and the link stays free`, await p.evaluate(() => { const li = document.querySelector('.in-plan > li'), r = li.getBoundingClientRect(), b = li.querySelector('label').getBoundingClientRect(), l = li.querySelector('a').getBoundingClientRect(), hit = (x, y) => document.elementFromPoint(x, y).closest('label, a, .in-timer')?.tagName; return [b.left === r.left, b.width >= 40, b.height >= 44, hit(1, r.top + 2), hit(b.right - 5, r.top + 40), hit(l.left + 2, l.top + l.height / 2)]; }), [true, true, true, 'LABEL', 'LABEL', 'A']);
        is(`${about}: nothing is wider than the window`, await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0);
        if (width === 1200) {
          is('Plan without ticks: the line is as it was', was.slice(0, 6).map((x) => [x.line.z, x.next, Math.round(x.line.bottom - x.end)]), was.slice(0, 6).map(() => ['auto', null, 8]));
          is('Plan without ticks: no box, no ground, no layer of its own', await q.evaluate(() => [document.querySelectorAll('.in-plan :is(input, label)').length, document.querySelectorAll('.in-plan .is-asking').length, getComputedStyle(document.querySelector('.in-plan')).isolation]), [0, 0, 'auto']);
          const box = p.getByRole('checkbox', { name: 'Approve web#1' }); await p.focus('#before'); for (let i = 0; i < 8 && !await box.evaluate((e) => e === document.activeElement); i++) await p.keyboard.press('Tab');
          is('Plan with ticks: the keyboard gets there, with a ring', await box.evaluate((e) => [e === document.activeElement, getComputedStyle(e).outlineStyle]), [true, 'solid']);
          await p.keyboard.press('Space'); is('Plan with ticks: a key takes it away, and the ground with it', [await box.isChecked(), await p.evaluate(() => GOT), await p.look(p.locator('.in-plan > li').nth(1))], [false, [[1, false]], none]);
          const off = p.getByRole('checkbox', { name: 'Approve web#4' }); await p.locator('.in-plan label').nth(2).click({ position: { x: 4, y: 20 }, force: true }); is('Plan with ticks: one that is off does nothing', [await off.isDisabled(), await p.evaluate(() => GOT.length)], [true, 1]);
        } else { await p.mouse.click(3, a[0].from + 5); is(`${about}: a press at the side takes it away`, await p.evaluate(() => GOT), [[0, false]]); }
        await p.context().close(); await q.context().close();
      }
    },
    async () => {
      const long = 'a-repository-with-a-name-that-is-much-longer-than-there-is-room-for-in-any-window-of-a-phone', name = (x, child) => `h(Intent.PlanName, ${x}${child ? `, h(Intent.Button, { size: 'xs' }, '${child}')` : ''})`;
      const draw = `h('div', null, ${[name(`{ title: 'Stack #12', about: 'web' }`), name(`{ title: 'Stack #12', about: 'web' }`, 'Approve'), name(`{ about: 'web', asks: true }`, 'Approve'), name(`{ title: 'Stack #12', about: '${long}', level: 3 }`, 'Stop after this one'), name(`{ title: '${long}', about: '${long}' }`), name(`{ about: h('a', { href: '#a' }, 'web') }`)].join()})`;
      for (const width of [1200, 390, 320]) {
        const p = await open(draw, width), at = `PlanName, ${width} wide`;
        is(`${at}: as high with a button as without`, await p.$$eval('.in-plan-name', (l) => l.map((e) => e.getBoundingClientRect().height)), Array(6).fill(44));
        is(`${at}: the button is 28 high, whole, and stands at the end`, await p.$$eval('.in-plan-name .in-btn', (l, side) => l.map((e) => { const r = e.getBoundingClientRect(); return [r.height, e.scrollWidth <= e.clientWidth, Math.round(innerWidth - r.right)]; }), width > 768 ? 24 : 16), Array(3).fill([28, true, width > 768 ? 24 : 16]));
        is(`${at}: the words begin where the tabs do, and nothing is wider`, await p.evaluate(() => [[...document.querySelectorAll('[data-slot=in-plan-name-words]')].map((e) => e.firstElementChild.getBoundingClientRect().left), document.documentElement.scrollWidth - innerWidth]), [Array(6).fill(width > 768 ? 24 : 16), 0]);
        if (width < 768) is(`${at}: the words get shorter, and not the button`, await p.$$eval('[data-slot=in-plan-name-words]', (l) => [3, 4].map((i) => l[i].scrollWidth > l[i].clientWidth && getComputedStyle(l[i]).textOverflow)), ['ellipsis', 'ellipsis']);
        if (width === 1200) is('PlanName: a name is a heading of its level, and there is none without', await p.$$eval('.in-plan-name', (l) => l.map((e) => e.querySelector('h1, h2, h3, h4')?.tagName ?? null)), ['H2', 'H2', null, 'H3', 'H2', null]);
        await p.context().close();
      }
    },
    // The words, the box and the line on the ground of what asks, measured as they are drawn.
    async () => {
      const draw = `h('div', null, h(Intent.PlanName, { title: 'Stack #12', about: 'web', asks: true }), h(Intent.Plan, { wide: true, tickets: [true, false].map((checked, i) => ({ id: i + 1, title: 'A', state: 'open', asks: true, on: i > 0, timer: { state: 'waits', worked: 60, at: 1 }, stands: 'B', note: 'D', links: h(Intent.PullRequest, { name: 'web#1', url: 'https://github.com/a/b/pull/1', state: 'open', failed: 'C' }), tick: { checked, label: 'x', onChange() {} } })) }))`, p = await open(draw);
      for (const id of ['zinc', 'zinc-dark']) {
        const low = await p.evaluate((id) => {
          const { values, dark } = Theme.THEMES.find((t) => t.id === id), root = document.documentElement; for (const k in values) root.style.setProperty('--' + k, values[k]); root.style.colorScheme = dark ?? /dark/.test(id) ? 'dark' : 'light';
          const c = document.createElement('canvas').getContext('2d', { willReadFrequently: true }), lum = (x) => { c.clearRect(0, 0, 1, 1); c.fillStyle = x; c.fillRect(0, 0, 1, 1); const [r, g, b] = [...c.getImageData(0, 0, 1, 1).data].map((v) => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
          const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); }, behind = (e) => { for (; e; e = e.parentElement) { const s = getComputedStyle(e).backgroundColor; if (!/, 0\)$|\/ 0\)$/.test(s)) return s; } }, wrong = []; let texts = 0;
          const walk = document.createTreeWalker(document.querySelector('#t'), NodeFilter.SHOW_TEXT); while (walk.nextNode()) { const e = walk.currentNode.parentElement; if (!walk.currentNode.data.trim() || e.closest('.in-heard')) continue; texts++; const r = ratio(getComputedStyle(e).color, behind(e)); if (r < 4.5) wrong.push([e.textContent, r]); }
          const [on, off] = document.querySelectorAll('.in-plan input'), li = off.closest('li'), g = getComputedStyle(li).backgroundColor;
          return { wrong, enough: texts >= 10, check: ratio(getComputedStyle(on.nextElementSibling).color, getComputedStyle(on).backgroundColor) >= 4.5, edge: ratio(getComputedStyle(off).borderTopColor, g) >= 3, line: ratio(getComputedStyle(on.closest('li'), '::after').backgroundColor, g) >= 3 };
        }, id);
        is(`Plan and PlanName in ${id}: all can be read on the ground of what asks, and the box and the line can be seen`, low, { wrong: [], enough: true, check: true, edge: true, line: true });
      }
      await p.context().close();
    },
    // The same card as on a row of PullRequests, on a row of a Plan.
    async () => {
      const draw = `h(() => { const [on, set] = React.useState(true); window.GOT ||= []; const card = (n) => ({ state: 'open', checks: [{ name: 'quick', state: 'passed', took: 5 }], comments: n }), timer = { state: 'waits', worked: 60, at: 1 };
        return h('div', null, h('button', { id: 'before' }, 'before'), h(Intent.Plan, { wide: true, tickets: [{ id: 1, title: 'One', state: 'open', timer, card: card(1), links: h('a', { href: '#one' }, 'web#1'), tick: { checked: on, label: 'Approve web#1', onChange: set }, asks: on, action: h('button', { id: 'act', onClick: () => GOT.push('act') }, 'act') },
          { id: 2, title: h('a', { href: '#two' }, 'Two'), state: 'open', timer, on: true, card: { ...card(2), title: 'Two' }, links: h('a', { href: '#other' }, 'web#2') }, { id: 3, title: 'Three', state: 'open', timer, on: true, card: card(3) }, { id: 4, title: 'Four', state: 'open', timer, on: true, links: h('a', { href: '#four' }, 'web#4') }] })); })`;
      const p = await open(draw), li = p.locator('.in-plan > li'), titles = () => p.locator('[data-slot=in-pr-card-title]').allInnerTexts(), away = async () => { await p.mouse.move(1190, 790); await p.waitForFunction(() => !document.querySelector('.in-pr-card, .in-timer-card')); }, point = async (i) => { const b = await li.nth(i).boundingBox(); await p.mouse.move(700, b.y + b.height / 2); };
      await point(0); await p.waitForSelector('.in-pr-card'); is('Plan: a card under what is in the row, from where the title begins', [await titles(), await p.evaluate(() => { const r = (s) => document.querySelector(s).getBoundingClientRect(), c = r('.in-pr-card'), m = r('.in-plan-main'); return [Math.round(c.left - m.left), Math.round(c.top - m.bottom)]; })], [['One'], [0, 4]]);
      await p.getByRole('checkbox').click(); is('Plan: the tick works while the card is open', [await p.getByRole('checkbox').isChecked(), await titles()], [false, []]); await away();
      await point(0); await p.waitForSelector('.in-pr-card'); await p.click('#act'); is('Plan: and so does a button in the row', await p.evaluate(() => GOT), ['act']); await away();
      await li.nth(0).locator('.in-timer').hover(); await p.waitForSelector('.in-timer-card'); await p.waitForTimeout(400); is('Plan: a timer in the row keeps its own card', await titles(), []); await away();
      await point(3); await p.waitForTimeout(450); is('Plan: a row without a card has none', [await titles(), await li.nth(3).locator('[data-slot=in-plan-at], [tabindex]:not(.in-timer)').count()], [[], 0]); await away();
      await p.focus('#before'); const by = []; for (let i = 0; i < 14 && by.at(-1) !== 'end'; i++) { await p.keyboard.press('Tab'); by.push(await p.evaluate(() => { const a = document.activeElement, c = document.querySelector('.in-pr-card'); return a.textContent === 'web#4' ? 'end' : c && [a.textContent.replace('Builds on the one before it: ', '').slice(0, 5), c.querySelector('[data-slot=in-pr-card-title]').textContent, a.getAttribute('aria-describedby') === c.id]; })); }
      is('Plan: with the keyboard it opens from the link in the title, or else from that below it, or else from the title', by.filter(Boolean), [['web#1', 'One', true], ['Two', 'Two', true], ['Three', 'Three', true], 'end']);
      await p.evaluate(() => document.querySelector('.in-plan a').blur()); await p.focus('#before'); for (let i = 0; i < 6 && !await p.locator('.in-pr-card').count(); i++) await p.keyboard.press('Tab'); await p.keyboard.press('Escape'); is('Plan: Escape closes it, and it describes nothing then', [await titles(), await p.evaluate(() => [document.activeElement.textContent, document.activeElement.getAttribute('aria-describedby')])], [[], ['web#1', null]]);
      await p.context().close();
      const f = await open(draw, 390, null, { hasTouch: true, isMobile: true }); await f.locator('.in-plan-title').first().tap(); await f.waitForTimeout(450); is('Plan: with a finger there is no card', await f.locator('.in-pr-card').count(), 0); await f.getByRole('checkbox').tap(); is('Plan: and a finger ticks', await f.getByRole('checkbox').isChecked(), false); await f.context().close();
    },
    // News draws a list again while something else on the page scrolls, such as a log that follows its end. An open card measures itself at both, and React then plays its changes again.
    // In a low window it also takes lines away, and a log that grows above the list changes its room. It grows so little that the row stays under the pointer.
    async () => {
      for (const part of ['PullRequests', 'Plan']) for (const [height, many, grows] of [[800, 1, 0], [500, 12, 1]]) {
        const p = await open(`h('div', { style: { paddingTop: ${many > 1 ? 150 : 0} } }, h('div', { id: 'log' }), h(() => { const [n, set] = React.useState(0); window.NEWS = () => set((x) => x + 1); const rows = [1, 2, 3].map((id) => ({ id, title: 'Title ' + id, href: '#' + id, state: 'open', links: h('a', { href: '#' + id }, 'web#' + id), card: { state: 'open', comments: n, checks: Array.from({ length: ${many} }, (_, i) => ({ name: 'quick' + i, state: 'passed', took: 5 })) } })); return h(Intent.${part}, { wide: true, items: rows, tickets: rows }); }))`, 1200, null, { viewport: { width: 1200, height } });
        const b = await p.locator('ol > li').nth(1).boundingBox(); await p.mouse.move(b.x + 200, b.y + b.height / 2); await p.waitForSelector('.in-pr-card');
        const broke = await p.evaluate(async (grows) => { const log = document.getElementById('log'); try { for (let i = 1; i <= 10; i++) { ReactDOM.flushSync(NEWS); log.style.height = `${i * grows}px`; log.dispatchEvent(new Event('scroll')); ReactDOM.flushSync(NEWS); await new Promise((r) => requestAnimationFrame(r)); } } catch (e) { return e.message.slice(0, 30); } }, grows);
        const what = `${part}, ${height} high`; is(`${what}: the list and the open card stay when news comes while something scrolls`, [broke, await p.locator('ol > li').count(), await p.locator('[data-slot=in-pr-card-comments]').allInnerTexts()], [undefined, 3, ['Comments\n20']]);
        is(`${what}: and all of the card is there to see`, await p.locator('.in-pr-card').evaluateAll((l) => l.map((e) => e.scrollHeight <= e.clientHeight)), [true]);
        await p.context().close();
      }
    },
  ];
  await Promise.all(tests.map((t, i) => t().catch((e) => bad.push(`test ${i + 1}: ${e.message.split('\n')[0]}`))));
  console.log(n, 'promises tried;', bad.length, 'broken'); bad.forEach((x) => console.log(x));
  await browser.close(); server.close(); process.exitCode = bad.length ? 1 : 0;
});
