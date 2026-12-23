// Tries what the parts promise on their pages, in a real browser.
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css' };
const server = http.createServer((q, s) => { const f = path.join(__dirname, path.normalize(q.url === '/' ? '/index.html' : q.url.split('?')[0])); if (!fs.existsSync(f)) { s.writeHead(404); return s.end(); } s.setHeader('content-type', TYPES[path.extname(f).slice(1)] || 'text/plain'); s.end(fs.readFileSync(f)); }).listen(0, async () => {
  const url = `http://localhost:${server.address().port}/`, browser = await chromium.launch(), bad = []; let n = 0;
  const is = (what, got, want) => { n++; if (JSON.stringify(got) !== JSON.stringify(want)) bad.push(`${what}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`); };
  // A page with only the part on it. draw is the source of a React element.
  const open = async (draw, width = 1200, init) => {
    const p = await (await browser.newContext({ viewport: { width, height: 800 } })).newPage();
    if (init) await p.addInitScript(init);
    p.on('pageerror', (e) => bad.push(`${draw.slice(0, 40)}: ${e.message}`));
    p.draw = async () => { await p.goto(url); await p.waitForFunction(() => window.PAGES); await p.evaluate((d) => { document.body.innerHTML = '<div id="t"></div>'; window.h = React.createElement; ReactDOM.createRoot(document.getElementById('t')).render(eval(d)); }, draw); await p.waitForSelector('#t > *', { state: 'attached' }); };
    await p.draw(); return p;
  };
  const clipboard = (ok) => `Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => ${ok} ? Promise.resolve() : Promise.reject(new Error('refused')) } })`;
  const shell = `h(Intent.Shell, { brand: 'X', remember: 'test', groups: [{ label: 'Now', items: [{ label: 'Invite links', tone: 'you', count: 1 }, { label: 'Search', icon: 'search' }] }] }, 'page')`;
  const board = (more = '') => `h(Intent.Board, { ${more} columns: [{ id: 'you', title: 'Needs you', yours: true, cards: [{ id: 'a', href: '#a', onClick: (e) => { e.preventDefault(); window.OPENED = 'a'; }, title: 'A', done: 1, tickets: [{ id: 1, title: 'one', state: 'done' }, { id: 2, title: 'two', state: 'todo' }], actions: h(Intent.Button, { onClick: () => { window.PRESSED = 1; } }, 'Decide') }, { id: 'b', href: '#b', onClick: (e) => { e.preventDefault(); window.OPENED = 'b'; }, title: 'B' }] }, { id: 'none', title: 'Waiting', cards: [] }, { id: 'run', title: 'Running', cards: [{ id: 'c', href: '#c', onClick: (e) => { e.preventDefault(); window.OPENED = 'c'; }, title: 'C', tickets: [{ id: 3, title: 'three', state: 'doing' }], done: 0 }] }, { id: 'done', title: 'Done', folded: true, cards: [{ id: 'd', href: '#d', onClick: (e) => { e.preventDefault(); window.OPENED = 'd'; }, title: 'D' }] }], onFold: (id, v) => { window.FOLD = [id, v]; } })`;
  const tests = [
    async () => {
      const p = await open(board()), at = () => p.evaluate(() => document.activeElement.dataset.card ?? null), after = async (k) => { await p.keyboard.press(k); return at(); };
      await p.focus('.in-board-link'); is('Arrows go from card to card, past an empty column to the nearest one, and stop at the ends', [await after('ArrowDown'), await after('ArrowDown'), await after('ArrowRight'), await after('ArrowRight'), await after('ArrowLeft'), await after('ArrowUp')], ['b', 'b', 'c', 'c', 'a', 'a']);
      await p.click('text=Decide'); is('A button on a card does not open the card', await p.evaluate(() => [window.PRESSED, window.OPENED ?? null]), [1, null]);
      const plans = () => p.$$eval('.in-plan', (l) => l.length); is('Tickets are closed at first', await plans(), 0);
      await p.click('.in-board-tickets'); is('A card opens its own tickets', [await plans(), await p.$eval('.in-board-tickets', (e) => e.getAttribute('aria-expanded')), await p.evaluate(() => window.OPENED ?? null)], [1, 'true', null]);
      const box = await p.locator('.in-board-card').nth(1).boundingBox(); await p.mouse.click(box.x + box.width - 5, box.y + box.height - 5); is('The whole card opens it', await p.evaluate(() => window.OPENED), 'b');
      is('A folded column shows its name only', [await p.locator('text=D').filter({ hasText: /^D$/ }).count(), await p.getAttribute('.is-folded', 'aria-label')], [0, 'Done, 1. Show them']);
      await p.click('.is-folded'); is('It asks to be opened', await p.evaluate(() => window.FOLD), ['done', false]);
    },
    async () => { const p = await open(board('tickets: true,')); is('Tickets of all cards', await p.$$eval('.in-plan', (l) => l.length), 2); await p.click('.in-board-tickets'); is('One of them closes', await p.$$eval('.in-plan', (l) => l.length), 1); },
    async () => {
      const p = await open(board(), 390), shown = () => p.$$eval('.in-board-link', (l) => l.map((e) => e.textContent)); is('One column at a time on a phone', await shown(), ['A', 'B']);
      await p.click('text=Done 1'); is('Another one', await shown(), ['D']); is('No sideways scroll', await p.evaluate(() => document.documentElement.scrollWidth), 390);
    },
    async () => {
      const p = await open(`h(() => { const [to, set] = React.useState('one'); window.move = () => set('two'); return h(Intent.Board, { columns: ['one', 'two'].map((id) => ({ id, title: id, cards: id === to ? [{ id: 'x', href: '#x', title: 'X' }] : [] })) }); })`);
      await p.focus('.in-board-link'); await p.evaluate(() => move()); is('The focus goes with a card that moves', await p.evaluate(() => [document.activeElement.dataset.card, document.activeElement.closest('section').dataset.column]), ['x', 'two']);
    },
    async () => {
      const p = await open(`h(Intent.Markdown, { html: ${JSON.stringify('<h1>One</h1><p onclick="window.RAN=1">a <strong>b</strong> <a href="https://x.y/">ok</a> <a href="java&#10;script:alert(1)">bad</a> <a href="#d12">here</a></p><img src=x alt="a chart" onerror="window.RAN=1"><script>window.RAN=1</script><svg><a href="javascript:1">s</a></svg><iframe srcdoc="x"></iframe><form><p>kept</p></form><table><tr><th>K</th></tr><tr><td>V</td></tr></table><style>*{display:none}</style>')} })`);
      await p.waitForTimeout(150);
      is('Markdown runs nothing', await p.evaluate(() => window.RAN ?? null), null);
      is('Markdown keeps safe links only', await p.$$eval('.in-md a', (a) => a.map((x) => x.getAttribute('href'))), ['https://x.y/', '#d12']);
      is('Markdown drops the rest', await p.$$eval('.in-md :is(img,script,svg,iframe,form,style,[onclick])', (a) => a.length), 0);
      is('Markdown keeps the words', await p.innerText('.in-md').then((t) => ['One', 'bad', 'a chart', 'kept', 'V'].every((w) => t.includes(w))), true);
    },
    async () => { const p = await open(`h(Intent.Command, null, 'intent next')`, 1200, clipboard(true)); await p.click('.in-command code'); await p.waitForTimeout(80); is('Command says copied', [await p.getAttribute('.in-command', 'title'), await p.innerText('[role=status]')], ['Copied', 'Copied']); is('Command is one button, named by what it does', await p.$$eval('button', (b) => b.map((x) => x.getAttribute('aria-label'))), ['Copy intent next']); },
    async () => { const p = await open(`h(Intent.Command, null, 'intent next')`, 1200, clipboard(false)); await p.click('.in-command code'); await p.waitForTimeout(80); is('Command says when it was refused, and selects the text', [await p.innerText('.in-command-do'), await p.evaluate(() => String(getSelection()))], ['Not copied', 'intent next']); },
    async () => {
      const p = await open(`h(Intent.Composer, { onSend: (t) => { window.SENT = t; } })`); await p.fill('textarea', ' a thought '); await p.click('.in-send');
      is('Composer sends, empties and keeps the focus', await p.evaluate(() => [window.SENT, document.querySelector('textarea').value, document.activeElement.tagName]), ['a thought', '', 'TEXTAREA']);
    },
    async () => {
      const p = await open(`h(Intent.BarDetails, { title: 'Done', remember: 'test' }, 'x')`), is_open = () => p.$eval('details', (d) => d.open);
      await p.click('summary'); await p.waitForTimeout(80); await p.draw(); is('BarDetails stays open', await is_open(), true);
      await p.click('summary'); await p.waitForTimeout(80); await p.draw(); is('BarDetails stays closed', await is_open(), false);
    },
    async () => {
      const p = await open(shell), folded = () => p.$eval('.in-shell', (s) => s.classList.contains('is-folded'));
      await p.click('.in-iconbtn'); await p.draw(); is('Shell stays folded', await folded(), true);
      is('Shell names its items when folded', await p.$$eval('.in-nav-item', (a) => a.map((x) => x.getAttribute('aria-label'))), ['Invite links, needs you, 1', 'Search']);
    },
    async () => {
      const p = await open(shell, 390), see = () => p.evaluate(() => [document.querySelector('.in-sidebar').offsetWidth, document.querySelector('.in-main').offsetWidth]);
      is('Shell is a rail on a phone', await see(), [56, 334]);
      await p.click('.in-iconbtn'); await p.waitForTimeout(300); is('Shell opens over the whole phone', await see(), [390, 0]);
      is('Shell shows names on a phone', await p.innerText('.in-nav-item'), 'Invite links\n1');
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
    async () => { const p = await open(`h('div', { className: 'in-md' }, 'words')`), out = []; p.on('request', (r) => { if (/fonts\.g/.test(r.url())) out.push(r.url()); }); await p.draw(); is('The faces come with the system', await p.evaluate(async () => { const f = await Promise.all(['Sans', 'Serif', 'Mono'].map((n) => document.fonts.load(`16px 'IBM Plex ${n}'`))); return f.map((x) => x.length > 0); }), [true, true, true]); is('Nothing is fetched from Google', out, []); is('Prose has the reading face', await p.$eval('.in-md', (e) => getComputedStyle(e).fontFamily.split(',')[0]), '"IBM Plex Serif"'); },
    async () => {
      const p = await open(`h('div', null, h(Intent.Button, { variant: 'outline' }, 'a'), h(Intent.IconButton, { icon: 'copy', label: 'b' }), h(Intent.Select, { label: 'c', options: ['c'] }), h(Intent.Command, null, 'd'))`);
      const against = (id) => p.evaluate((id) => { const t = Theme.THEMES.find((x) => x.id === id), e = document.documentElement; for (const k in t.values) e.style.setProperty('--' + k, t.values[k]); e.style.colorScheme = t.dark ? 'dark' : 'light';
        const c = document.createElement('canvas').getContext('2d', { willReadFrequently: true }), light = (v) => { c.fillStyle = v; c.fillRect(0, 0, 1, 1); return [...c.getImageData(0, 0, 1, 1).data].slice(0, 3).reduce((a, b) => a + b); };
        const probe = document.body.appendChild(document.createElement('i')); probe.style.background = 'var(--hover)'; const around = light(getComputedStyle(probe).backgroundColor); probe.remove();
        return ['.in-btn', '.in-select select', '.in-command'].map((s) => light(getComputedStyle(document.querySelector(s)).backgroundColor) > around); }, id);
      await p.addStyleTag({ content: '* { transition: none !important; }' });
      for (const id of ['zinc-dark', 'stroopwafel-dark', 'blueprint']) is(`What you press is lighter than what is around it in ${id}`, await against(id), [true, true, true]);
      const stroke = () => p.$$eval('.in-btn, .in-command', (l) => l.map((e) => !/, 0\)|\/ 0\)/.test(getComputedStyle(e).borderTopColor)));
      is('A button has no stroke in a dark theme', await stroke(), [false, false]); await against('zinc'); is('It has one in a light theme', await stroke(), [true, true]);
    },
    async () => {
      const p = await open(`h('div', { style: { padding: 40 } }, h(Intent.IconButton, { icon: 'copy', label: 'b' }))`), look = () => p.$eval('.in-iconbtn', (e) => { const c = getComputedStyle(e); return [c.boxShadow, c.transform, c.backgroundColor]; });
      const rest = await look(); await p.hover('.in-iconbtn'); await p.waitForTimeout(250); const over = await look();
      is('An icon button lies flat and does not move', [rest.slice(0, 2), over.slice(0, 2)], [['none', 'none'], ['none', 'none']]); is('It has a ground only under the pointer', [rest[2], over[2] === rest[2]], ['rgba(0, 0, 0, 0)', false]);
    },
    async () => { const p = await open(`h(Intent.Decision, { open: true, title: 'Names or a count?', suggestion: 'Only a count', why: 'Personal data' })`); is('Decision shows what the agent would choose', await p.innerText('.in-decision-suggestion'), 'The agent would choose: Only a count'); },
    async () => {
      const p = await (await browser.newContext()).newPage(); await p.goto(url + '#themes'); await p.click('.s-theme:has-text("Butter")'); const css = await p.innerText('pre');
      await p.goto(url); await p.evaluate(() => localStorage.clear()); await p.setContent(`<link rel="stylesheet" href="${url}system.css"><style>${css}</style>`); await p.waitForLoadState('load');
      is('A copied theme works as it is', await p.evaluate(() => getComputedStyle(document.documentElement).backgroundColor), 'rgb(255, 232, 138)');
    },
  ];
  await Promise.all(tests.map((t, i) => t().catch((e) => bad.push(`test ${i + 1}: ${e.message.split('\n')[0]}`))));
  console.log(n, 'promises tried;', bad.length, 'broken'); bad.forEach((x) => console.log(x));
  await browser.close(); server.close(); process.exitCode = bad.length ? 1 : 0;
});
