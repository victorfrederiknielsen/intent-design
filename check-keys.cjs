// Uses the parts with the keyboard and the mouse in a real browser. Reports each line that is not true.
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css' };
const PAGE = `<!DOCTYPE html><meta charset="utf-8"><title>Keys</title><link rel="stylesheet" href="system.css"><div id="root"></div>
<script src="https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.production.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.production.min.js"></script>
<script src="components.js"></script><script>(${harness})()</script>`;

/* Runs in the page: every part that needs behaviour, held by an app. */
function harness() {
  const I = window.Intent, h = React.createElement; window.said = [];
  const say = w => window.said.push(w);
  const shot = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"/>'), SHOTS = [{ id: 'a', src: shot }, { id: 'b', src: shot, label: 'The calendar' }, { id: 'c', src: shot }];
  function Picks() {
    const [on, set] = React.useState([]), items = ['One', 'Two', 'Three'].map(t => ({ id: t, title: t, icon: 'layers', href: '#/' + t, onClick: () => say('opens ' + t), menu: [{ label: 'Rename', onSelect: () => say('rename ' + t) }] }));
    return h('div', { id: 'picks' }, h(I.PickBar, { label: 'Things', count: on.length, onClear: () => set([]), rest: h('button', { id: 'filter' }, 'Filter') }, h(I.Button, { size: 'xs', onClick: () => { say(on.join()); set([]); } }, 'Drop')), h(I.PickRows, { label: 'Things', items, picked: on, onPick: set }));
  }
  function PickOne() {
    const [on, set] = React.useState(['Two']);
    const pick = (id, yes) => { say((yes ? 'on ' : 'off ') + id); const done = () => set(l => yes ? [...l, id] : l.filter(x => x !== id)); if (id !== 'Slow') return done(); return new Promise((ok, no) => { window.ok = () => { done(); ok(); }; window.no = () => no(new Error('It is closed.')); }); };
    return h(I.PickMenu, { label: 'Link to', trigger: h('button', { id: 'pick' }, 'Link'), picked: on, onPick: pick, groups: [{ label: 'First', items: [{ id: 'One', title: 'One' }, { id: 'Slow', title: 'Slow one' }] }, { label: 'Second', items: [{ id: 'Two', title: 'Two' }, { id: 'Three', title: 'Three' }] }] });
  }
  function PickRow() {
    const [row, setRow] = React.useState(null), [open, setOpen] = React.useState(false), [on, set] = React.useState({ A: ['One'], B: [] });
    return h('div', { id: 'rowed' }, h(I.PickRows, { label: 'Rowed', items: ['A', 'B'].map(t => ({ id: t, title: t, icon: 'layers', href: '#/' + t, menu: [{ label: 'Link to', onSelect: () => { setRow(t); setOpen(true); } }, { label: 'Rename' }] })) }),
      row && h(I.PickMenu, { key: row, label: 'Link ' + row, align: 'end', open, onClose: () => { say('closed'); setOpen(false); }, picked: on[row], onPick: (id, yes) => { say(row + (yes ? ' on ' : ' off ') + id); set(l => ({ ...l, [row]: yes ? [...l[row], id] : l[row].filter(x => x !== id) })); }, groups: [{ items: [{ id: 'One', title: 'One' }, { id: 'Two', title: 'Two' }] }] }));
  }
  function App() {
    const [shown, setShown] = React.useState(null);
    const [ask, setAsk] = React.useState(false), [find, setFind] = React.useState(false), [text, setText] = React.useState('one'), [pick, setPick] = React.useState('now');
    const items = [{ heading: 'Priority' }, { label: 'Now', checked: true }, { label: 'Next', checked: false }, { label: 'Not yet', disabled: true, onSelect: () => say('disabled') }, '-', { label: 'Copy brief', onSelect: () => say('copy') }, { label: 'Drop project', danger: true, onSelect: () => setAsk(true) }];
    return h('div', { style: { padding: 40 } },
      h('button', { id: 'before' }, 'Before'),
      h(I.Menu, { label: 'Project', trigger: h(I.Button, { id: 'menu' }, 'Project'), items }),
      h('button', { id: 'after' }, 'After'), h('p', { id: 'text' }, 'Some text'),
      h(I.Button, { id: 'ask', onClick: () => setAsk(true) }, 'Ask'),
      h(I.Dialog, { open: ask, onClose: () => { say('closed'); setAsk(false); }, title: 'Drop this project?', actions: [h(I.Button, { key: 1, onClick: () => setAsk(false) }, 'Keep it'), h(I.Button, { key: 2 }, 'Drop project')] },
        h(I.Field, { label: 'Why' }), h(I.Menu, { label: 'Inner', trigger: h(I.Button, { id: 'inner' }, 'More'), items: [{ label: 'One' }] })),
      h(I.Palette, { open: find, onOpen: () => setFind(true), onClose: () => setFind(false), onSelect: it => say(it.label), groups: [{ label: 'Projects', items: [{ label: 'Invite links' }, { label: 'Search in docs', href: '#/search' }] }, { label: 'Decisions', items: [{ label: 'Links end after 30 days' }] }] }),
      h(I.Field, { label: 'Design', multiline: true, value: text, onChange: e => setText(e.target.value.toUpperCase()) }),
      h(I.Select, { label: 'Priority', options: [{ value: 'now', label: 'Now' }, { value: 'next', label: 'Next' }], value: pick, onChange: e => setPick(e.target.value) }),
      h(I.Segmented, { label: 'Same', options: [{ value: 'now', label: 'Now' }, { value: 'next', label: 'Next' }], value: pick, onChange: setPick }),
      h(I.Composer, { label: 'Note', onSend: t => t === 'bad' ? Promise.reject(new Error('no')) : Promise.resolve() }),
      h(I.Row, { title: 'Invite links', href: '#/invite-links', onClick: () => say('row') }),
      h(I.Row, { title: 'Search in docs', href: '#/search-in-docs', source: h(I.Source, { url: 'https://github.com/a/b/pull/2' }, 'b#2'), onClick: () => say('sourced') }),
      h(I.Path, { steps: [{ state: 'confirm', title: 'Stop a link', href: '#/step', actions: h(I.Button, { size: 'xs', onClick: () => say('live') }, 'It is live') }] }),
      h(I.Process, { steps: [{ state: 'you', name: 'Approve', came: h('div', null, h(I.PullRequest, { url: 'https://github.com/a/b/pull/1', name: 'b#1', state: 'open' }), h(I.Button, { size: 'xs', onClick: () => say('approved') }, 'Approve again')) }] }),
      h(I.Stack, { label: 'Stacks', stacks: [{ id: 's1', number: 282, repo: 'intent', prs: [{ name: 'intent#246', url: 'https://github.com/a/b/pull/246', state: 'merged', when: '30 Dec', title: 'One' }, { name: 'intent#248', url: 'https://github.com/a/b/pull/248', state: 'open', own: true, when: '2h', title: 'Two' }] }] }),
      h(Picks), h(PickOne), h('button', { id: 'past' }, 'Past'), h(PickRow),
      h(I.Pictures, { items: SHOTS, onOpen: setShown }), h(I.LargePicture, { items: SHOTS, at: shown, onAt: setShown }));
  }
  ReactDOM.createRoot(document.getElementById('root')).render(h(App));
}

const server = http.createServer((q, s) => {
  const name = q.url.split('?')[0].slice(1) || 'index.html', file = path.join(__dirname, name);
  if (name === 'keys.html') { s.setHeader('content-type', 'text/html'); return s.end(PAGE); }
  if (!fs.existsSync(file)) { s.writeHead(404); return s.end(); }
  s.setHeader('content-type', TYPES[path.extname(file).slice(1)] || 'text/plain'); s.end(fs.readFileSync(file));
}).listen(0, '127.0.0.1', async () => {
  const url = 'http://localhost:' + server.address().port + '/', browser = await chromium.launch();
  let count = 0; const bad = [];
  const is = (what, got, want) => { count++; if (JSON.stringify(got) !== JSON.stringify(want)) bad.push(`${what}: got ${JSON.stringify(got)}, not ${JSON.stringify(want)}`); };
  async function open(address) {
    const p = await browser.newPage(); p.setDefaultTimeout(5000);
    p.on('pageerror', e => bad.push('script error: ' + e.message)); p.on('console', m => m.type() === 'error' && !/favicon|404/.test(m.text()) && bad.push('console: ' + m.text()));
    await p.goto(address); return p;
  }
  // What has the focus, by its id or its words.
  const at = p => p.evaluate(() => { const e = document.activeElement; return e === document.body ? 'body' : e.id && !/^:/.test(e.id) ? '#' + e.id : (e.querySelector('.in-menu-name') || e).textContent || e.getAttribute('aria-label') || e.tagName; });
  const said = p => p.evaluate(() => window.said.splice(0));
  const has = (p, s) => p.locator(s).count();
  const keys = async (p, ...all) => { for (const k of all) await p.keyboard.press(k); };

  async function menu() {
    const p = await open(url + 'keys.html'), M = '[role=menu]'; await p.focus('#menu');
    is('a closed menu says so', await p.getAttribute('#menu', 'aria-expanded'), 'false');
    is('the button says it opens a menu', await p.getAttribute('#menu', 'aria-haspopup'), 'menu');
    await keys(p, 'Enter'); is('Enter opens at the first', await at(p), 'Now');
    is('an open menu says so', await p.getAttribute('#menu', 'aria-expanded'), 'true');
    is('roles', await p.$$eval(M + ' [role]', n => n.map(e => e.getAttribute('role'))), ['group', 'menuitemradio', 'menuitemradio', 'menuitem', 'separator', 'menuitem', 'menuitem']);
    is('checked', await p.$$eval(M + ' [aria-checked]', n => n.map(e => e.getAttribute('aria-checked'))), ['true', 'false']);
    await keys(p, 'ArrowDown'); is('down', await at(p), 'Next');
    await keys(p, 'End'); is('End', await at(p), 'Drop project');
    await keys(p, 'ArrowDown'); is('down goes round', await at(p), 'Now');
    await keys(p, 'ArrowUp'); is('up goes round', await at(p), 'Drop project');
    await keys(p, 'Home'); is('Home', await at(p), 'Now');
    await keys(p, 'n'); is('a letter', await at(p), 'Next');
    await keys(p, 'n'); is('the letter again', await at(p), 'Not yet');
    await keys(p, 'Enter'); is('a choice that is off does nothing', [await said(p), await has(p, M)], [[], 1]);
    await p.waitForTimeout(750); await keys(p, 'c', 'o'); is('more letters', await at(p), 'Copy brief');
    await keys(p, 'Enter'); is('Enter chooses once', await said(p), ['copy']);
    is('closed after choosing', await has(p, M), 0); is('focus is back', await at(p), '#menu');
    await keys(p, 'ArrowUp'); is('up opens at the last', await at(p), 'Drop project');
    await keys(p, 'Escape'); is('Escape closes', [await has(p, M), await at(p)], [0, '#menu']);
    await keys(p, 'Space', 'Tab'); is('Tab closes and goes on', [await has(p, M), await at(p)], [0, '#after']);
    await p.focus('#menu'); await keys(p, 'Enter', 'Shift+Tab'); is('Shift and Tab goes back', [await has(p, M), await at(p)], [0, '#before']);
    await p.click('#menu'); is('a click opens', [await has(p, M), await at(p)], [1, 'Now']);
    await p.click('#menu'); is('a click closes', [await has(p, M), await at(p)], [0, '#menu']);
    await p.click('#menu'); await p.click('#text', { force: true }); await p.waitForTimeout(30); is('a press beside it closes', [await has(p, M), await at(p)], [0, '#menu']);
    await p.click('#menu'); await p.click('#after'); await p.waitForTimeout(30); is('a press on a button gives it the focus', [await has(p, M), await at(p)], [0, '#after']);
    await p.click('#menu'); await p.mouse.move(0, 790); await p.waitForFunction(() => document.getAnimations().every((a) => a.playState !== 'running' || a.effect.getTiming().iterations === Infinity)); const b = await p.locator('#menu').boundingBox(), m = await p.locator(M).boundingBox(); is('it lies under its button', [Math.round(m.x - b.x), Math.round(m.y - b.y - b.height)], [0, 4]);
    await p.setViewportSize({ width: 200, height: 300 }); await p.waitForTimeout(100); const s = await p.locator(M).boundingBox(); is('it stays on a small screen', s.x >= 0 && s.y >= 0 && s.x + s.width <= 200 && s.y + s.height <= 300, true);
    await p.close();
  }
  async function dialog() {
    const p = await open(url + 'keys.html'), D = 'dialog[open]'; await p.focus('#ask'); await keys(p, 'Enter');
    is('it is modal', await p.$eval(D, e => e.matches(':modal')), true); is('focus goes in', await p.evaluate(() => document.activeElement.tagName), 'INPUT');
    is('it has a name', await p.getAttribute(D, 'aria-label'), 'Drop this project?');
    await p.keyboard.type('Because');
    await keys(p, 'Tab', 'Tab', 'Tab'); is('the last button', await at(p), 'Drop project');
    await keys(p, 'Tab'); is('Tab goes round', await p.evaluate(() => document.activeElement.value), 'Because');
    await keys(p, 'Shift+Tab'); is('and back', await at(p), 'Drop project');
    await p.mouse.click(5, 5); is('a press beside it does nothing', await has(p, D), 1);
    await p.focus('#after'); is('the page behind cannot be reached', await p.evaluate(() => !!document.activeElement.closest('dialog') || document.activeElement === document.body), true);
    await p.focus('#inner'); await keys(p, 'Enter'); is('a menu in a dialog', await at(p), 'One');
    await keys(p, 'Escape'); is('Escape closes only the menu', [await has(p, '[role=menu]'), await has(p, D), await at(p)], [0, 1, '#inner']);
    await keys(p, 'Escape'); is('Escape closes', [await has(p, D), await said(p), await at(p)], [0, ['closed'], '#ask']);
    await keys(p, 'Enter'); await p.click('text=Keep it'); is('a button closes', [await has(p, D), await at(p)], [0, '#ask']);
    for (let i = 0; i < 3; i++) { await keys(p, 'Enter', 'Escape'); } is('again and again', [await has(p, D), (await said(p)).length, await at(p)], [0, 3, '#ask']);
    await p.focus('#menu'); await keys(p, 'ArrowUp', 'Enter'); is('opened from a menu', await has(p, D), 1);
    await keys(p, 'Escape'); is('the menu button has the focus again', await at(p), '#menu');
    await p.close();
  }
  async function palette() {
    const p = await open(url + 'keys.html'), D = 'dialog[open]', chosen = () => p.$eval('[aria-selected=true]', e => e.textContent), status = () => p.textContent('dialog [role=status]'); await p.focus('#after');
    await keys(p, 'Control+k'); is('Control and K opens', [await has(p, D), await p.evaluate(() => document.activeElement.getAttribute('role'))], [1, 'combobox']);
    await keys(p, 'Control+k'); is('and closes', [await has(p, D), await at(p)], [0, '#after']);
    await keys(p, 'Meta+k'); is('Command and K opens', await has(p, D), 1);
    is('the first is chosen', await chosen(), 'Invite links');
    await keys(p, 'ArrowDown', 'ArrowDown'); is('down, over a heading', await chosen(), 'Links end after 30 days');
    is('the field names the chosen one', await p.evaluate(() => document.getElementById(document.activeElement.getAttribute('aria-activedescendant')).textContent), 'Links end after 30 days');
    await keys(p, 'ArrowDown'); is('goes round', await chosen(), 'Invite links'); await keys(p, 'ArrowUp'); is('and back', await chosen(), 'Links end after 30 days');
    await p.keyboard.type('links'); is('typing chooses the first', await chosen(), 'Invite links'); is('the number is said', await status(), '2 results');
    await p.keyboard.type('zz'); is('nothing is said too', await status(), 'Nothing matches “linkszz”.'); await keys(p, 'Enter'); is('Enter on nothing', [await said(p), await has(p, D)], [[], 1]);
    await keys(p, 'Tab'); is('Tab stays in', await p.evaluate(() => document.activeElement.tagName), 'INPUT');
    await p.fill('dialog input', 'docs'); await keys(p, 'Enter'); is('Enter opens the result', [await said(p), await has(p, D), await p.evaluate(() => location.hash)], [['Search in docs'], 0, '#/search']);
    is('focus is back', await at(p), '#after');
    await keys(p, 'Control+k', 'Escape'); is('Escape closes', [await has(p, D), await at(p)], [0, '#after']);
    await keys(p, 'Control+k'); await p.mouse.click(5, 700); is('a press beside it closes', await has(p, D), 0);
    await p.click('#ask'); await keys(p, 'Control+k'); is('not over a question', [await has(p, D), await has(p, 'dialog.in-palette')], [1, 0]);
    await p.close();
  }
  async function large() {
    const p = await open(url + 'keys.html'), D = 'dialog[open]', small = '[data-picture]', on = () => p.evaluate(() => document.activeElement.dataset.picture || document.activeElement.textContent || document.activeElement.getAttribute('aria-label')), name = () => p.getAttribute(D, 'aria-label'), heard = () => p.innerText(D + ' [role=status]').then(t => t.replace(/\s+/g, ' '));
    await p.evaluate(() => document.addEventListener('keydown', e => window.said.push(e.key)));
    const page = async () => (await said(p)).filter(k => /Arrow|Escape|End/.test(k));
    await p.focus(small); await keys(p, 'Enter'); is('Enter opens one large, at Next', [await p.$eval(D, e => e.matches(':modal')), await on(), await name(), await p.getAttribute(D + ' img', 'alt')], [true, 'Next', 'Screenshot 1 of 3', 'Screenshot 1']);
    await keys(p, 'ArrowRight'); is('right goes on, and it is said', [await name(), await heard(), await p.getAttribute(D + ' img', 'alt')], ['The calendar, 2 of 3', 'The calendar 2 of 3', 'The calendar']);
    await keys(p, 'ArrowRight', 'ArrowRight'); is('and goes round', await heard(), 'Screenshot 1 of 3'); await keys(p, 'ArrowLeft'); is('left too', await heard(), 'Screenshot 3 of 3');
    await keys(p, 'Tab'); is('Tab goes to Close', await on(), 'Close'); await keys(p, 'Tab'); is('and round to Previous', await on(), 'Previous'); await keys(p, 'Shift+Tab'); is('and back', await on(), 'Close');
    await keys(p, 'Shift+Tab', 'Shift+Tab', 'Enter'); is('Previous', await heard(), 'The calendar 2 of 3');
    await keys(p, 'Escape'); is('Escape closes, at the one you ended at', [await has(p, D), await on()], [0, 'b']); is('the page hears none of it', await page(), []);
    await p.click(small + ' >> nth=0'); await p.click(D + ' img'); await keys(p, 'ArrowRight'); is('the keys work after a press on the picture', await heard(), 'The calendar 2 of 3');
    await keys(p, 'Escape'); is('Escape too, and the page does not hear it', [await has(p, D), await on(), await page()], [0, 'b', []]);
    for (let i = 0; i < 3; i++) await keys(p, 'Enter', 'Escape'); is('again and again', [await has(p, D), await on(), await page()], [0, 'b', []]);
    await keys(p, 'Enter'); const b = await p.locator(D).boundingBox(); await p.mouse.click(b.x + b.width / 2, b.y + 20); is('a press in the head stays', await has(p, D), 1);
    await p.mouse.move(b.x + 20, b.y + b.height - 20); await p.mouse.down(); await p.mouse.move(2, 2); await p.mouse.up(); is('so does a press that began inside', await has(p, D), 1);
    await p.mouse.click(b.x - 10, b.y + 10); is('a press beside it closes', [await has(p, D), await on()], [0, 'b']);
    await keys(p, 'Enter'); await p.click(D + ' [aria-label=Close]'); is('so does Close', [await has(p, D), await on()], [0, 'b']);
    const hold = async () => { await keys(p, 'Enter'); for (let i = 0; i < 4; i++) await p.keyboard.down('Escape'); };
    await hold(); is('Escape that is held closes it, and the page hears none of it', [await has(p, D), await page()], [0, []]);
    await p.keyboard.up('Escape'); await keys(p, 'Escape'); is('a second press is for the page', await page(), ['Escape']);
    await hold(); await p.evaluate(() => window.dispatchEvent(new Event('blur'))); await p.keyboard.down('Escape'); is('when the window loses the focus, that is over', await page(), ['Escape']); await p.keyboard.up('Escape');
    await hold(); await p.evaluate(() => document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))); is('a new press is for the page, also when the keyup was missed', await page(), ['Escape']); await p.keyboard.up('Escape');
    await p.focus('#after'); await p.$eval('[data-picture=c]', e => e.click()); await keys(p, 'Escape'); is('pressed while the focus is elsewhere, the focus comes to the picture', [await on(), await page()], ['c', []]);
    await p.focus('[data-picture=b]');
    await keys(p, 'ArrowRight', 'Escape'); is('closed, the keys are for the page', await page(), ['ArrowRight', 'Escape']);
    await p.close();
  }
  async function rest() {
    const p = await open(url + 'keys.html');
    await p.fill('textarea >> nth=0', 'two'); is('a long field is controlled', await p.inputValue('textarea >> nth=0'), 'TWO');
    await p.selectOption('select', 'next'); is('select and segmented share a value', await p.textContent('[aria-pressed=true]'), 'Next');
    const note = p.getByLabel('Note'); await note.fill('bad'); await keys(p, 'Enter'); await p.waitForTimeout(30); is('a note that was not kept stays', await note.inputValue(), 'bad');
    await note.fill('good'); await p.click('[aria-label=Send]'); await p.waitForTimeout(30); is('a note that was kept is gone, the focus stays', [await note.inputValue(), await at(p)], ['', 'Note']);
    await p.focus('.in-row'); await keys(p, 'Enter'); is('a row is a link', [await said(p), await p.evaluate(() => location.hash)], [['row'], '#/invite-links']);
    // A row with a source: two links, one after the other, each with its own ring.
    await p.context().route('https://github.com/**', r => r.fulfill({ contentType: 'text/html', body: 'there' }));
    const ring = () => p.evaluate(() => { const e = document.activeElement, own = getComputedStyle(e), over = getComputedStyle(e, '::after'), b = e.getBoundingClientRect(), r = e.closest('.in-row').getBoundingClientRect(); return [own.outlineStyle === 'solid' ? 'its own' : over.outlineStyle === 'solid' && parseFloat(over.width) === r.width ? 'the row' : 'none', b.left >= r.left && b.right <= r.right]; });
    const opened = async act => { const [q] = await Promise.all([p.waitForEvent('popup'), act()]); const u = q.url(); await q.close(); return u; };
    await keys(p, 'Tab'); is('Tab goes to the next row, with a ring round all of it', [await at(p), await ring()], ['Search in docs', ['the row', true]]);
    await keys(p, 'Enter'); is('Enter opens the row', [await said(p), await p.evaluate(() => location.hash)], [['sourced'], '#/search-in-docs']);
    await keys(p, 'Tab'); is('Tab goes to its source, with a ring of its own', [await at(p), await ring()], ['b#2', ['its own', true]]);
    is('Enter opens the source, and not the row', [await opened(() => keys(p, 'Enter')), await said(p)], ['https://github.com/a/b/pull/2', []]);
    is('so does a press', [await opened(() => p.click('.has-source .in-source')), await said(p)], ['https://github.com/a/b/pull/2', []]);
    const box = await p.locator('.has-source').boundingBox(); await p.mouse.click(box.x + box.width - 4, box.y + box.height / 2); is('a press anywhere else opens the row', await said(p), ['sourced']);
    await p.evaluate(() => { location.hash = '#/invite-links'; });
    await p.click('text=It is live'); is('a step can hold an action', [await said(p), await p.evaluate(() => location.hash)], [['live'], '#/invite-links']);
    await p.getByRole('link', { name: 'b#1 open on GitHub' }).focus(); await keys(p, 'Tab', 'Enter'); is('a process holds a pull request and an action, one after the other', await said(p), ['approved']);
    await p.click('text=Stop a link'); is('a step is a link', await p.evaluate(() => location.hash), '#/step');
    await p.close();
  }
  // A list that changes while a row in it, or its source, has the focus.
  async function rows() {
    const p = await open(url + 'keys.html');
    await p.evaluate(() => {
      const h = React.createElement, I = window.Intent, root = ReactDOM.createRoot(document.body.appendChild(Object.assign(document.createElement('div'), { id: 'list' })));
      const row = (t, key) => h(I.Row, { key, title: t, href: '#/' + t, source: h(I.Source, { url: 'https://github.com/a/b/pull/1' }, 'b#' + t), onClick: () => window.said.push(t) });
      // The rows by their key, in a fragment, or without a key after one that is not always there.
      const ways = { keyed: l => [l.map(t => row(t, t))], fragment: l => [h(React.Fragment, null, l.map(t => row(t, t)))], 'no key': l => [l.includes('new') && row('new'), row('one'), row('two')] };
      window.list = (way, l) => ReactDOM.flushSync(() => root.render(h(I.Rows, { key: way }, ...ways[way](l))));
      window.hold = q => { window.held = document.querySelectorAll('#list .in-row')[1].querySelector(q); window.held.focus(); };
    });
    const list = (way, ...l) => p.evaluate(([way, l]) => window.list(way, l), [way, l]), same = () => p.evaluate(() => document.activeElement === window.held), names = () => p.$$eval('#list .in-row-title', n => n.map(e => e.textContent));
    for (const way of ['keyed', 'fragment', 'no key']) for (const [what, q, words] of [['row', '.in-row-title', 'two'], ['source', '.in-source', 'b#two']]) {
      await list(way, 'one', 'two'); await p.evaluate(q => window.hold(q), q); await list(way, 'new', 'one', 'two');
      is(`${way}: a new row on top leaves the focus on the same ${what}`, [await same(), await at(p), await names()], [true, words, ['new', 'one', 'two']]);
      if (what === 'row') { await keys(p, 'Enter'); is(`${way}: Enter opens that row`, [await said(p), await p.evaluate(() => location.hash)], [['two'], '#/two']); }
      if (way !== 'no key') for (const l of [['two', 'new', 'one'], ['one', 'new', 'two'], ['two', 'one'], ['two']]) { await list(way, ...l); is(`${way}: so does the order ${l.join(', ')}, on the ${what}`, [await same(), await names()], [true, l]); }
    }
    await p.close();
  }
  async function stack() {
    const p = await open(url + 'keys.html'), T = '.in-stack-toggle', L = '.in-stack-prs';
    is('a closed stack says so, and has no list', [await p.getAttribute(T, 'aria-expanded'), await has(p, L)], ['false', 0]);
    await p.focus(T); await keys(p, 'Enter'); is('Enter opens the stack, on a list its button points to', [await p.getAttribute(T, 'aria-expanded'), await has(p, L), await p.evaluate(() => document.getElementById(document.querySelector('.in-stack-toggle').getAttribute('aria-controls')).tagName)], ['true', 1, 'OL']);
    await keys(p, 'Tab'); is('Tab moves from the line into its first link', [await at(p), await p.evaluate(() => document.activeElement.getAttribute('target'))], ['intent#246', '_blank']);
    await p.focus(T); await keys(p, 'Space'); is('Space closes it again', [await p.getAttribute(T, 'aria-expanded'), await has(p, L)], ['false', 0]);
    await keys(p, 'Space'); is('Space opens it again', [await p.getAttribute(T, 'aria-expanded'), await has(p, L)], ['true', 1]);
    await keys(p, 'Enter'); is('Enter closes it too, and the focus stays on the line', [await p.getAttribute(T, 'aria-expanded'), await at(p)], ['false', 'Stack #282']);
    await p.close();
  }
  async function picks() {
    const p = await open(url + 'keys.html'), on = () => p.$$eval('#picks .in-pick-item input', l => l.map(e => +e.checked).join('')), shown = () => p.$$eval('#picks .in-pick-box', l => l.map(e => getComputedStyle(e).opacity).join(''));
    const here = () => p.evaluate(() => { const e = document.activeElement; return e.getAttribute('aria-label') || e.textContent; });
    await p.focus('#filter'); await keys(p, 'Tab'); is('Tab goes to the box of the first row, which is then in sight', [await here(), await shown()], ['Choose One', '100']);
    await keys(p, 'Tab'); const link = await here(); await keys(p, 'Tab'); is('then to its link and its menu', [link, await here(), await shown()], ['One', 'More for One', '100']);
    await keys(p, 'Tab', 'Space'); is('Space chooses, and every box is in sight', [await on(), await shown(), await said(p)], ['010', '111', []]);
    await keys(p, 'Tab', 'Tab', 'Tab', 'Tab', 'Shift+Space'); is('Shift and Space on a link choose up to there, and do not open it', [await here(), await on(), await said(p)], ['Three', '011', []]);
    await keys(p, 'Enter'); is('Enter opens the row', [await said(p), await p.evaluate(() => location.hash)], [['opens Three'], '#/Three']);
    await p.focus('[aria-label="More for One"]'); await keys(p, 'Enter'); is('The menu begins with the choice', await at(p), 'Choose'); await keys(p, 'Enter'); is('and it chooses the row', [await on(), await here()], ['111', 'More for One']);
    await p.focus('[aria-label="Choose none"]'); await keys(p, 'Enter'); is('Choose none leaves the focus in the bar', [await on(), await here()], ['000', 'Things']); await keys(p, 'Tab'); is('and Tab goes to the filters', await at(p), '#filter');
    await p.focus('[aria-label="Choose Two"]'); await keys(p, 'Shift+Space'); is('Shift goes from the last one, also after a clear', await on(), '110');
    await p.locator('#picks [data-slot=in-pick-does] button').focus(); await keys(p, 'Enter'); is('An action that ends the choice leaves the focus in the bar too', [await said(p), await here()], [['One,Two'], 'Things']);
    await p.close();
  }
  async function pickMenu() {
    const p = await open(url + 'keys.html'), D = '[role=dialog].in-pick-menu', F = D + ' input', rows = () => p.$$eval(D + ' [role=option]', l => l.map(e => (e.ariaSelected === 'true' ? '+' : '-') + e.querySelector('[data-slot=in-pick-menu-title]').textContent));
    const on = () => p.$eval(F, e => { const x = document.getElementById(e.getAttribute('aria-activedescendant')); return x && x.querySelector('[data-slot=in-pick-menu-title]').textContent; });
    await p.focus('#pick'); await keys(p, 'Enter'); is('the field has the focus, and no row is ready to be ticked', [await p.evaluate(() => document.activeElement.getAttribute('role')), await on(), await said(p)], ['combobox', null, []]);
    is('it says what it is', [await p.getAttribute('#pick', 'aria-expanded'), await p.getAttribute(D, 'aria-label'), await p.getAttribute(D + ' [role=listbox]', 'aria-multiselectable')], ['true', 'Link to', 'true']);
    is('the chosen one comes first', await rows(), ['+Two', '-One', '-Slow one', '-Three']);
    await keys(p, 'Enter'); is('Enter does nothing without a row', await said(p), []);
    await keys(p, 'ArrowDown', 'Space'); is('Space takes a tick away, and no row moves', [await said(p), await rows(), await p.inputValue(F)], [['off Two'], ['-Two', '-One', '-Slow one', '-Three'], '']);
    await keys(p, 'ArrowUp'); is('up goes round', await on(), 'Three'); await keys(p, 'Enter'); is('Enter ticks', [await said(p), await rows()], [['on Three'], ['-Two', '-One', '-Slow one', '+Three']]);
    await p.keyboard.type('slow o'); is('Space is a space while you type, and the first that matches is ready', [await p.inputValue(F), await on(), await said(p), await p.textContent(D + ' [role=status]')], ['slow o', 'Slow one', [], '1 result']);
    await keys(p, 'Enter', 'Enter'); is('a row on its way is ticked, and waits', [await said(p), await rows(), await p.getAttribute(D + ' [role=option]', 'aria-busy')], [['on Slow'], ['+Slow one'], 'true']);
    await p.evaluate(() => window.no()); await p.waitForSelector(D + ' [role=alert]'); is('refused, it goes back and says why', [await rows(), await p.innerText(D + ' [role=alert]').then(t => t.replace(/\s+/g, ' ')), await p.textContent(D + ' [data-slot=in-pick-menu-end]')], [['-Slow one'], 'Slow one It is closed.', 'Not changed']);
    await keys(p, 'Enter'); is('once more takes the reason away', [await said(p), await has(p, D + ' [role=alert]')], [['on Slow'], 0]);
    await keys(p, 'Escape'); is('Escape closes', [await has(p, D), await at(p)], [0, '#pick']);
    await p.evaluate(() => window.ok()); await keys(p, 'Enter'); is('what came through after that is there, and the chosen ones are on top again', await rows(), ['+Slow one', '+Three', '-One', '-Two']);
    // What Safari sends for the keys of a Japanese or Chinese word, after it has ended.
    await p.keyboard.type('two'); await p.evaluate(() => { window.out = []; document.body.addEventListener('keydown', e => window.out.push(e.key)); }); await p.$eval(F, e => { for (const key of ['ArrowDown', 'Enter', 'Tab', 'Escape']) for (const how of [{ keyCode: 229 }, { isComposing: true }]) e.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...how })); }); is('the keys that make a word do nothing to the list', [await said(p), await rows(), await has(p, D), await at(p) === '#pick'], [[], ['-Two'], 1, false]); is('and the Escape among them reaches nothing around it', (await p.evaluate(() => window.out)).filter(k => k === 'Escape'), []); await p.fill(F, '');
    await p.keyboard.type('zz'); is('nothing found is said', [await p.textContent(D + ' [role=status]'), await p.getAttribute(F, 'aria-expanded')], ['Nothing matches “zz”.', 'false']); await keys(p, 'Enter', 'ArrowDown'); is('and there is nothing to tick', await said(p), []);
    await keys(p, 'Tab'); is('Tab closes and goes on', [await has(p, D), await at(p)], [0, '#past']);
    await p.focus('#pick'); await keys(p, 'Enter', 'Shift+Tab', 'Tab'); is('Shift and Tab goes back', [await has(p, D), await at(p)], [0, '#pick']);
    await p.click('#pick'); await p.locator(D + ' [role=option]').nth(2).click(); is('a press ticks, and the field keeps the focus', [await said(p), await p.evaluate(() => document.activeElement.getAttribute('role'))], [['on One'], 'combobox']);
    await p.click('#pick'); is('a press on the button closes', [await has(p, D), await at(p)], [0, '#pick']);
    await p.click('#pick'); await p.click('#past'); is('a press beside it closes', [await has(p, D), await at(p)], [0, '#past']);
    await p.close();
  }
  async function pickPress() {
    // A press in the list that is not on a row leaves the keys working in it.
    const p = await open(url + 'keys.html'), D = '[role=dialog].in-pick-menu', F = D + ' input', role = () => p.evaluate(() => document.activeElement.getAttribute('role')), name = () => p.$eval(F, e => { const x = document.getElementById(e.getAttribute('aria-activedescendant')); return x && x.querySelector('[data-slot=in-pick-menu-title]').textContent; });
    await p.click('#pick'); await p.click(D + ' .in-icon >> nth=0'); await keys(p, 'ArrowDown', 'Enter'); is('a press on the magnifying glass leaves the focus in the field', [await role(), await said(p)], ['combobox', ['off Two']]);
    await p.click(D + ' [data-slot=in-menu-label] >> nth=0'); await keys(p, 'ArrowDown', 'Enter'); is('and so does one on a heading', [await role(), await said(p)], ['combobox', ['on One']]);
    await p.keyboard.type('slow'); await keys(p, 'Enter'); await said(p); await p.evaluate(() => window.no()); const why = D + ' [data-slot=in-pick-menu-why]';
    await p.dblclick(why); is('the words of a refusal can be selected', await p.evaluate(() => getSelection().toString().trim().length > 0), true); await keys(p, 'Backspace'); is('and you go on typing after that', [await role(), await p.inputValue(F)], ['combobox', 'slo']);
    await p.click(why); await keys(p, 'ArrowDown', 'Enter'); is('the arrows and Enter work after a press on them', [await role(), await name(), await said(p)], ['combobox', 'Slow one', ['on Slow']]);
    await p.evaluate(() => window.no()); await p.click(why); await keys(p, 'Escape'); is('Escape closes after that too', [await has(p, D), await at(p)], [0, '#pick']);
    await keys(p, 'Enter'); await p.keyboard.type('slow'); await keys(p, 'Enter'); await p.evaluate(() => window.no()); await p.click(why); await keys(p, 'Tab'); is('and Tab goes on', [await has(p, D), await at(p)], [0, '#past']);
    await p.close();
  }
  async function pickFromMenu() {
    const p = await open(url + 'keys.html'), D = '[role=dialog].in-pick-menu', M = '[role=menu]', more = t => `#rowed [aria-label="More for ${t}"]`, here = () => p.evaluate(() => document.activeElement.getAttribute('aria-label')), ticked = () => p.$$eval(D + ' [role=option]', l => l.map(e => e.ariaSelected));
    await p.focus(more('A')); await keys(p, 'Enter', 'Enter'); is('a choice in a menu closes that and opens the list, with the focus in its field', [await has(p, M), await has(p, D), await here()], [0, 1, 'Search']);
    const edges = () => p.evaluate(([d, b]) => { const x = document.querySelector(d).getBoundingClientRect(), y = document.querySelector(b).getBoundingClientRect(); return [Math.round(x.right - y.right), Math.round(x.top - y.bottom) === 4 || Math.round(y.top - x.bottom) === 4]; }, [D, more('A')]); is('it stands at the button of the menu', await edges(), [0, true]);
    await keys(p, 'ArrowDown', 'ArrowDown', 'Enter'); is('it ticks', [await said(p), await ticked()], [['A on Two'], ['true', 'true']]);
    await keys(p, 'Escape'); is('Escape closes, once, and the focus is at the button of the menu', [await has(p, D), await said(p), await here()], [0, ['closed'], 'More for A']);
    await keys(p, 'Enter', 'Enter', 'Escape'); is('again and again', [await has(p, D), await said(p), await here()], [0, ['closed'], 'More for A']);
    await p.focus(more('B')); await keys(p, 'Enter', 'Enter'); is('another row has its own', [await p.getAttribute(D, 'aria-label'), await ticked()], ['Link B', ['false', 'false']]);
    await p.click(more('B')); is('a press on the button opens its menu, and closes the list', [await has(p, D), await has(p, M), await at(p), await said(p)], [0, 1, 'Link to', ['closed']]);
    await p.click(M + ' >> text=Link to'); await p.click('#past'); is('a press beside it closes', [await has(p, D), await at(p)], [0, '#past']); await said(p);
    await p.setViewportSize({ width: 390, height: 800 }); await p.click(more('A')); await p.click(M + ' >> text=Link to'); is('on a phone it is the sheet', [await p.$eval('dialog.in-pick-menu', e => e.matches(':modal') && Math.round(e.getBoundingClientRect().bottom)), await here()], [800, 'Search']);
    await keys(p, 'Escape'); is('Escape closes that too', [await has(p, 'dialog.in-pick-menu'), await said(p), await here()], [0, ['closed'], 'More for A']);
    await p.click(more('A')); await p.click(M + ' >> text=Link to'); await p.click('text=Done'); is('and so does Done', [await has(p, 'dialog.in-pick-menu'), await said(p), await here()], [0, ['closed'], 'More for A']);
    await p.close();
  }
  async function guide() {
    for (const [page, button, box] of [['dialog', 'Drop project', 'dialog[open]'], ['menu', 'Now', '[role=menu][popover]'], ['palette', 'Search', 'dialog[open]']]) {
      const p = await open(url + '#' + page); let b = p.locator('main button', { hasText: button });
      if (!await b.count()) b = p.locator('button', { hasText: button });
      for (const one of await b.all()) { await one.click(); if (await has(p, box)) break; }
      is('the guide shows a real ' + page, await has(p, box), 1); await keys(p, 'Escape'); is('and closes it', await has(p, box), 0); await p.close();
    }
  }
  await Promise.all([menu, dialog, palette, large, rest, rows, stack, picks, pickMenu, pickPress, pickFromMenu, guide].map(f => f().catch(e => bad.push(f.name + ' stopped: ' + e.message.split('\n')[0]))));
  console.log(count, 'things tried with the keyboard and the mouse;', bad.length, 'problems'); bad.forEach(x => console.log(x));
  await browser.close(); server.close(); process.exitCode = bad.length ? 1 : 0;
});
