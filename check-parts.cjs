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
  const tests = [
    async () => {
      const p = await open(`h(Intent.Markdown, { html: ${JSON.stringify('<h1>One</h1><p onclick="window.RAN=1">a <strong>b</strong> <a href="https://x.y/">ok</a> <a href="java&#10;script:alert(1)">bad</a> <a href="#d12">here</a></p><img src=x alt="a chart" onerror="window.RAN=1"><script>window.RAN=1</script><svg><a href="javascript:1">s</a></svg><iframe srcdoc="x"></iframe><form><p>kept</p></form><table><tr><th>K</th></tr><tr><td>V</td></tr></table><style>*{display:none}</style>')} })`);
      await p.waitForTimeout(150);
      is('Markdown runs nothing', await p.evaluate(() => window.RAN ?? null), null);
      is('Markdown keeps safe links only', await p.$$eval('.in-md a', (a) => a.map((x) => x.getAttribute('href'))), ['https://x.y/', '#d12']);
      is('Markdown drops the rest', await p.$$eval('.in-md :is(img,script,svg,iframe,form,style,[onclick])', (a) => a.length), 0);
      is('Markdown keeps the words', await p.innerText('.in-md').then((t) => ['One', 'bad', 'a chart', 'kept', 'V'].every((w) => t.includes(w))), true);
    },
    async () => { const p = await open(`h(Intent.Command, null, 'intent next')`, 1200, clipboard(true)); await p.click('.in-btn'); await p.waitForTimeout(80); is('Command says copied', [await p.innerText('.in-btn'), await p.innerText('[role=status]')], ['Copied', 'Copied']); },
    async () => { const p = await open(`h(Intent.Command, null, 'intent next')`, 1200, clipboard(false)); await p.click('.in-btn'); await p.waitForTimeout(80); is('Command says when it was refused, and selects the text', [await p.innerText('.in-btn'), await p.evaluate(() => String(getSelection()))], ['Not copied', 'intent next']); },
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
