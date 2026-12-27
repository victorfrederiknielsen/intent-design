/* The guide: draws the pages from content.js and holds the theme you picked. */
(function () {
var G = window.Guide, T = window.Theme, I = window.Intent, h = React.createElement, F = React.Fragment, E = G.E;
var useState = React.useState, useEffect = React.useEffect;

/* ---- posters: made of the theme's ink and ground; a state colour only where it means that state */
function P(ground, kids) { return h('svg', { className: 'poster', viewBox: '0 0 800 600', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': true, dangerouslySetInnerHTML: { __html: '<rect width="800" height="600" fill="var(--' + ground + ')"/>' + kids } }); }
function r(x, y, w, ht, f, rx, more) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + ht + '" rx="' + (rx || 0) + '" fill="var(--' + f + ')" ' + (more || '') + '/>'; }
function c(x, y, q, f, more) { return '<circle cx="' + x + '" cy="' + y + '" r="' + q + '" fill="' + (f === 'none' ? f : 'var(--' + f + ')') + '" ' + (more || '') + '/>'; }
function times(n, f) { var s = ''; for (var i = 0; i < n; i++) s += f(i); return s; }
var POSTER = {
  'content-first': function () { return P('fill', r(0, 0, 800, 46, 'ground') + r(40, 17, 92, 12, 'ink') + r(0, 46, 800, 554, 'ink') + r(60, 120, 560, 84, 'ground') + r(60, 236, 680, 84, 'ground') + r(60, 352, 430, 84, 'ground')); },
  'edge-to-edge': function () { return P('ground', r(0, 0, 800, 96, 'ink') + r(0, 98, 800, 188, 'fill') + r(0, 288, 800, 58, 'ink-soft') + r(0, 348, 800, 150, 'ground') + r(0, 498, 800, 102, 'ink') + times(2, function (i) { return r(72, 150 + i * 44, 420 - i * 150, 18, 'ink'); }) + r(72, 396, 560, 18, 'ink') + r(72, 432, 300, 18, 'edge') + r(72, 40, 190, 16, 'ground')); },
  calm: function () { return P('ground', times(108, function (i) { var x = i % 12, y = Math.floor(i / 12); return x === 8 && y === 3 ? '' : c(34 + x * 67, 32 + y * 67, 11, 'fill'); }) + c(34 + 8 * 67, 32 + 3 * 67, 31, 'asks')); },
  'less-then-more': function () { return P('fill', times(6, function (i) { var y = i < 2 ? i * 72 : 312 + (i - 1) * 72 - 72; return r(0, y, 800, 70, 'ground') + r(110, y + 28, [210, 160, 250, 130, 190, 220][i], 14, 'ink') + '<path d="M58 ' + (y + 24) + 'l12 11-12 11" fill="none" stroke="var(--ink)" stroke-width="5"/>'; }) + r(0, 72, 800, 240, 'ink') + '<path d="M54 100l11 12 11-12" fill="none" stroke="var(--ground)" stroke-width="5"/>' + r(110, 100, 160, 14, 'ground') + times(3, function (i) { return r(110, 152 + i * 44, [560, 480, 610][i], 22, 'ground'); })); },
  'say-it-once': function () { return P('ink', times(5, function (i) { var y = 58 + i * 104, on = i === 2; return '<rect x="64" y="' + y + '" width="672" height="68" fill="' + (on ? 'var(--ground)' : 'none') + '" stroke="var(--' + (on ? 'ground' : 'ink-soft') + ')" stroke-width="3" ' + (on ? '' : 'stroke-dasharray="3 13"') + '/>'; })); },
  honest: function () { return P('fill', '<circle cx="400" cy="300" r="214" fill="none" stroke="var(--ink)" stroke-width="4" stroke-dasharray="4 15"/><path d="M400 86a214 214 0 0 1 132 382L400 300z" fill="var(--ink)"/>'); },
  yours: function () { return P('ground', times(3, function (i) { return c(96, 170 + i * 130, 30, 'edge') + '<path d="M150 ' + (170 + i * 130) + 'H300" stroke="var(--edge)" stroke-width="4" stroke-dasharray="4 14"/>'; }) + r(330, 0, 470, 600, 'ink') + c(565, 300, 150, 'ground') + '<path d="M496 304l48 48 92-102" fill="none" stroke="var(--ink)" stroke-width="30"/>'); },
  readable: function () { return P('ink', '<text x="36" y="520" font-family="var(--face)" font-weight="600" font-size="640" letter-spacing="-34" fill="var(--ground)">Aa</text>'); },
  'one-shape': function () { return P('fill', r(0, 0, 400, 600, 'ink') + r(470, 60, 270, 210, 'ground', 62) + c(605, 440, 108, 'ground')); },
  'any-theme': function () { return P('ground', r(400, 0, 400, 600, 'ink') + '<path d="M400 90a210 210 0 0 0 0 420z" fill="var(--ink)"/><path d="M400 90a210 210 0 0 1 0 420z" fill="var(--ground)"/>'); },
  open: function () { return P('ink', '<path d="M96 150l170 150L96 450" fill="none" stroke="var(--ground)" stroke-width="62"/>' + r(330, 392, 330, 62, 'ground')); },
  colour: function () { return P('ground', times(8, function (i) { return r(i * 100, 0, 101, 600, ['ground', 'band', 'hover', 'fill', 'edge', 'ink-faint', 'ink-soft', 'ink'][i]); }) + times(4, function (i) { return c(175 + i * 150, 300, 62, ['active', 'asks', 'done', 'failed'][i]); })); },
  type: function () { return POSTER.readable(); },
  space: function () { return P('fill', times(7, function (i) { var w = [16, 32, 48, 80, 128, 200, 320][i]; return r(0, i * 86, w * 2.3, 70, 'ink'); })); },
  shape: function () { return P('ink', r(70, 90, 200, 420, 'ground') + r(300, 90, 200, 420, 'ground', 40) + r(530, 90, 200, 420, 'ground', 100)); },
  motion: function () { return P('ground', times(9, function (i) { return '<circle cx="' + (130 + i * 66) + '" cy="300" r="112" fill="var(--ink)" opacity="' + (i === 8 ? 1 : 0.025 + i * .02) + '"/>'; })); },
  icons: function () { return P('fill', '<g transform="translate(160 60) scale(20)" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/></g>'); },
  themes: function () { return POSTER['any-theme'](); }
};

function txt(s) { return s.split('`').map(function (p, i) { return i % 2 ? h('code', { key: i }, p) : p; }); }
function prefix(kind, id) { return '#' + (kind === 'rule' ? 'rule-' : kind === 'screen' ? 'screen-' : '') + id; }
var PAGES = [].concat(G.RULES.map(function (x) { return { kind: 'rule', d: x }; }), G.BASE.map(function (x) { return { kind: 'base', d: x }; }), G.PARTS.map(function (x) { return { kind: 'part', d: x }; }), G.SCREENS.map(function (x) { return { kind: 'screen', d: x }; }));
PAGES.forEach(function (p) { p.h = prefix(p.kind, p.d.id); p.name = p.d.t || p.d.n; });
var KINDS = ['Act', 'Tell', 'Enter', 'Arrange', 'Interrupt', 'Read', 'Project'], KIND_TEXT = { Act: 'To act', Tell: 'To tell', Enter: 'To enter', Arrange: 'To arrange', Interrupt: 'To interrupt', Read: 'To read', Project: 'Of a project' };

function Hero(p) { return h('header', { className: 's-hero' + (p.stacked ? ' is-stacked' : '') + (p.title.length > 13 ? ' is-long' : '') }, h('div', { className: 's-hero-text' }, h('h1', { style: { '--longest': Math.max.apply(null, p.title.split(' ').map(function (w) { return w.length; })) } }, p.title), h('p', { className: 's-goal' }, p.goal), p.more), h('div', { className: 's-art' }, p.children)); }
/* An example fills the width when it is a band, and stands in the middle when it is a small part. */
function isBand(el) { var t = el && el.type; return ['Row', 'Rows', 'Numbers', 'Days', 'Tally', 'LineNote', 'SectionBar', 'BarDetails', 'PageHeader', 'Table', 'Breakdown', 'Path', 'Process', 'EventLog', 'Talk', 'Board', 'Decision', 'Ask', 'WithAside', 'Inset', 'Shell'].some(function (n) { return I[n] === t; }) || t === F || (t === 'div' && !(el.props.style && el.props.style.width) && !/x-(row|col|float|boxes)/.test(el.props.className || '')); }
function Show(p) { var el = p.draw(); return h('div', { className: 's-show' }, h('div', { className: isBand(el) ? 's-band' : 's-mid' }, el)); }
function Pair(p) { return h('section', { className: 's-sec s-pair' }, [['Do', p.yes], ['Don’t', p.no]].map(function (x) { var el = x[1][1](); return h('div', { key: x[0] }, h('div', { className: 's-pair-show' }, h('div', { className: isBand(el) ? '' : 'is-loose' }, el)), h('div', { className: 's-pair-head' }, h('h2', null, x[0]), h('p', null, x[1][0]))); })); }
function Next(p) { var i = PAGES.indexOf(p.page), a = PAGES[(i + PAGES.length - 1) % PAGES.length], b = PAGES[(i + 1) % PAGES.length]; return h('nav', { className: 's-step', 'aria-label': 'More pages' }, h('a', { href: a.h }, h('span', null, 'Back'), h('strong', null, a.name)), h('a', { href: b.h }, h('span', null, 'Next'), h('strong', null, b.name))); }
function Sec(p) { return h('section', { className: 's-sec' }, h('div', { className: 's-sec-text' }, h('h2', null, p.t), h('p', { className: 's-prose' }, p.p && txt(p.p))), p.children); }
function Tile(p) { return h('a', { className: 's-tile', href: p.href }, h('div', { className: 's-tile-art' }, p.children), h('div', { className: 's-tile-text' }, h('h3', null, p.t), h('p', null, p.g))); }
/* A picture of a part. Not reachable: the tile itself is the link. */
function Mini(p) { var el = p.d.x(); return h('div', { className: 's-mini', ref: function (n) { if (n) n.inert = true; }, 'aria-hidden': true }, h('div', { className: isBand(el) ? 'is-band' : '' }, el)); }
/* Links inside samples would be links in links: draw them as spans there. */

/* ---- typefaces to try, all free to use, from Google Fonts. Name: [what comes after the name, weights it has] */
var SANS = 'ital,wght@0,400;0,500;0,600;0,700;1,400', PLAIN = 'wght@400;500;600;700', CODE = 'wght@400;500';
var FONTS = {
  'Inter': ['system-ui, sans-serif', SANS], 'Geist': ['system-ui, sans-serif', PLAIN], 'IBM Plex Sans': ['system-ui, sans-serif', SANS], 'Atkinson Hyperlegible Next': ['system-ui, sans-serif', SANS], 'Instrument Sans': ['system-ui, sans-serif', SANS], 'Figtree': ['system-ui, sans-serif', SANS], 'Hanken Grotesk': ['system-ui, sans-serif', SANS], 'Source Sans 3': ['system-ui, sans-serif', SANS],
  'Source Serif 4': ['Georgia, serif', SANS], 'Newsreader': ['Georgia, serif', SANS], 'Literata': ['Georgia, serif', SANS], 'IBM Plex Serif': ['Georgia, serif', SANS],
  'JetBrains Mono': ['ui-monospace, monospace', CODE], 'Geist Mono': ['ui-monospace, monospace', CODE], 'IBM Plex Mono': ['ui-monospace, monospace', CODE], 'Atkinson Hyperlegible Mono': ['ui-monospace, monospace', CODE], 'Source Code Pro': ['ui-monospace, monospace', CODE]
};
var isMono = function (n) { return /monospace/.test(FONTS[n][0]); }, isSerif = function (n) { return /Georgia/.test(FONTS[n][0]); };
/* Name, interface, reading, code, what it is like */
var FACES = [
  ['Plex family', 'IBM Plex Sans', 'IBM Plex Serif', 'IBM Plex Mono', 'The faces of Intent: three, drawn as one family.'],
  ['Inter', 'Inter', 'Inter', 'JetBrains Mono', 'Neutral and clear. Many products use it.'],
  ['Geist', 'Geist', 'Geist', 'Geist Mono', 'Tighter and more technical. Made as a pair.'],
  ['Plex', 'IBM Plex Sans', 'IBM Plex Sans', 'IBM Plex Mono', 'More character, a little engineered.'],
  ['Atkinson', 'Atkinson Hyperlegible Next', 'Atkinson Hyperlegible Next', 'Atkinson Hyperlegible Mono', 'Made so that no two letters look alike.'],
  ['Inter and a book', 'Inter', 'Source Serif 4', 'JetBrains Mono', 'The interface stays. What agents write reads like a book.'],
  ['Newspaper', 'Instrument Sans', 'Newsreader', 'JetBrains Mono', 'A sharp interface around an editorial text.'],
  ['Friendly book', 'Figtree', 'Literata', 'Source Code Pro', 'Rounder and warmer, made for long reading.']
];
var stack = function (n) { return "'" + n + "', " + FONTS[n][0]; }, nameOf = function (v, or) { var m = /^'([^']+)'/.exec(v || ''); return m && FONTS[m[1]] ? m[1] : or; };
var OWN = ['IBM Plex Sans', 'IBM Plex Serif', 'IBM Plex Mono']; // these come with the system, from fonts/
function facesOf(v) { return [nameOf(v.face, OWN[0]), nameOf(v['face-read'], v.face ? nameOf(v.face, OWN[1]) : OWN[1]), nameOf(v.mono, OWN[2])]; }
function fontUrl(n) { return 'https://fonts.googleapis.com/css2?family=' + n.replace(/ /g, '+') + ':' + FONTS[n][1] + '&display=swap'; }
function load(n) { if (OWN.indexOf(n) >= 0) return; var id = 'font-' + n.replace(/ /g, '-'); if (document.getElementById(id)) return; var l = document.createElement('link'); l.id = id; l.rel = 'stylesheet'; l.href = fontUrl(n); document.head.appendChild(l); }
function Faces(p) {
  var now = facesOf(p.theme.values);
  useEffect(function () { Object.keys(FONTS).forEach(load); }, []);
  function put(f) { p.set(Object.assign({}, p.theme, { values: Object.assign({}, p.theme.values, { face: stack(f[0]), 'face-read': stack(f[1]), mono: stack(f[2]) }) })); }
  function one(i, label, names) { return h('div', { key: label, className: 's-val' }, label, null, E('Select', { label: label, options: names, value: now[i], onChange: function (e) { var f = now.slice(); f[i] = e.target.value; put(f); } })); }
  var all = Object.keys(FONTS), text = all.filter(function (n) { return !isMono(n); });
  return h('section', { className: 's-sec' }, h('div', { className: 's-sec-text' }, h('h2', null, 'Try a typeface'), h('p', { className: 's-prose' }, 'Pick one and the whole guide changes with it, in any theme. Look at it on the Project screen, where most of the text is written by agents. All are free to use.')),
    h('div', { className: 's-themes', style: { borderTop: '1px solid var(--line)' } }, FACES.map(function (f) {
      var on = f.slice(1, 4).join() === now.join();
      return h('button', { key: f[0], type: 'button', className: 's-theme s-face', 'aria-pressed': on, onClick: function () { put(f.slice(1, 4)); }, style: { fontFamily: stack(f[1]), '--face-read': stack(f[2]), '--mono': stack(f[3]) } },
        h('span', { className: 's-theme-name' }, f[0], h('small', null, on ? 'In use' : 'Use it')),
        h('span', { className: 's-face-read' }, h('strong', null, 'Done when '), 'a link works in a private window, and stopping it works at once.'),
        h('span', { className: 's-face-ui' }, h('strong', null, 'Invite links'), G.S('1 question', 'you'), h('code', null, 'stop-4k')),
        h('span', { className: 's-face-note' }, f[4], h('br'), f.slice(1, 4).filter(function (n, i, l) { return l.indexOf(n) === i; }).join(', ')));
    })),
    one(0, 'Interface', text.filter(function (n) { return !isSerif(n); })), one(1, 'Reading', text), one(2, 'Code and times', all.filter(isMono)),
    h('div', { className: 's-val' }, h('span', null, 'Compare them: every page in another set'), null, h('a', { className: 'in-btn in-btn-md in-btn-outline', style: { gridColumn: 3 }, href: '?try#screen-project' }, 'Start the trial')));
}
/* ---- a trial: with ?try in the address every page wears a set of its own, and you can change it there */
var TRY = /[?&]try\b/.test(location.search), TRIED = 'intent-faces', SETS = ['Plex family', 'Inter and a book', 'Atkinson', 'Friendly book'];
function tried() { try { return JSON.parse(localStorage.getItem(TRIED)) || {}; } catch (e) { return {}; } }
function setFor(page, mine) { var own = PAGES.filter(function (x) { return x.kind === page.kind; }); return FACES.filter(function (f) { return f[0] === mine[page.h]; })[0] || FACES.filter(function (f) { return f[0] === SETS[own.indexOf(page) % SETS.length]; })[0]; }
function Trial(p) {
  return h('div', { className: 's-try' }, h('strong', null, 'Typefaces on this page'), E('Select', { label: 'Typefaces on this page', options: FACES.map(function (f) { return f[0]; }), value: p.now[0], onChange: function (e) { p.pick(e.target.value); } }), h('span', null, p.now.slice(1, 4).filter(function (n, i, l) { return l.indexOf(n) === i; }).join(', ')), h('a', { className: 'in-btn in-btn-sm in-btn-ghost', href: location.pathname + location.hash }, 'Stop the trial'));
}

function scope(v) { var s = {}; Object.keys(v).forEach(function (k) { s['--' + k] = v[k]; }); return s; }
function ThemePanel(p) { var t = p.t, ok = T.check(t.values).every(function (x) { return x.ok; }); return h('button', { type: 'button', className: 's-theme', 'data-scope': '', style: Object.assign(scope(t.values), { colorScheme: t.dark ? 'dark' : 'light' }), onClick: function () { p.pick(t); }, 'aria-pressed': p.on }, h('span', { className: 's-theme-name' }, t.name, h('small', null, p.on ? 'In use' : ok ? 'Use it' : 'Hard to read')), G.STEPS.length && [['Invite links', '1 question', 'you'], ['Search in docs', '12m', 'running'], ['Email design', 'Live', 'done']].map(function (x) { return h('span', { key: x[0], className: 'in-row' }, h('span', { className: 'in-row-title' }, x[0]), G.S(x[1], x[2])); })); }
function Themes(p) { return h('div', { className: 's-themes' }, T.THEMES.map(function (t) { return h(ThemePanel, { key: t.id, t: t, on: p.theme.id === t.id, pick: p.set }); })); }
function Ramp() {
  return h('div', { className: 's-ramp' }, ['ground', 'band', 'hover', 'fill', 'line', 'edge', 'ink-faint', 'ink-soft', 'ink'].map(function (n) {
    var q = T.RELATIONS.filter(function (x) { return x[0] === n; })[0], deep = ['edge', 'ink-faint', 'ink-soft', 'ink'].indexOf(n) >= 0;
    return h('div', { key: n, style: { background: 'var(--' + n + ')', color: deep ? 'var(--ground)' : 'var(--ink)' } }, h('strong', null, n), h('span', null, q ? q[4] : n === 'ink' ? 'Given by the theme. Main text, and the ground of the main action.' : 'Given by the theme. The page itself.'), h('span', null, q ? q[1] + '% of the way' : 'given'));
  }));
}

/* ---- pages */
function Home(p) {
  return h(F, null,
    h(Hero, { title: 'Intent', goal: 'Know what you want, how it works and what is next, across everything you have going on.', more: h('p', { className: 's-prose' }, 'A design system of goals and relations. Bring any theme.') }, h('div', { className: 's-stage', style: { placeItems: 'start', padding: 'calc(var(--unit) * 12) 0 0 calc(var(--unit) * 12)' } }, h('div', { className: 'x-screen', 'aria-hidden': true, ref: function (n) { if (n) n.inert = true; }, style: { width: 1180, maxWidth: 'none', borderLeft: '1px solid var(--line)', borderTop: '1px solid var(--line)', boxShadow: 'var(--shadow-lg)' } }, G.SCREENS[0].x()))),
    h('h2', { className: 's-group' }, 'Goals'), h('div', { className: 's-tiles' }, G.RULES.map(function (x) { return h(Tile, { key: x.id, href: '#rule-' + x.id, t: x.t, g: x.g }, POSTER[x.id]()); })),
    h('section', { className: 's-sec' }, h('div', { className: 's-sec-text' }, h('h2', null, 'One system, any theme'), h('p', { className: 's-prose' }, 'The goals and the relations stay. The colours are yours. Pick one and the whole guide changes with it.')), h('div', { style: { borderTop: '1px solid var(--line)' } }, h(Themes, p))),
    h('section', { className: 's-sec' }, h('div', { className: 's-sec-text' }, h('h2', null, 'What it is made for'), h('p', { className: 's-prose' }, 'The main screens, in draft. The parts on them are the same live parts you find on their own pages.'))),
    h('div', { className: 's-tiles' }, G.SCREENS.map(function (x) { return h(Tile, { key: x.id, href: '#screen-' + x.id, t: x.t, g: x.g }, h('div', { className: 's-mini', style: { placeItems: 'start' }, ref: function (n) { if (n) n.inert = true; }, 'aria-hidden': true }, h('div', { className: 'x-screen', style: { width: 1180, zoom: .62, background: 'var(--ground)' } }, x.x()))); })),
    h('footer', { className: 's-foot' }, '“Intent” is a working name. The projects, names and numbers in the examples are made up.'));
}
function RulePage(p) { var d = p.page.d;
  return h(F, null, h(Hero, { title: d.t, goal: d.g }, POSTER[d.id]()), h('div', { className: 's-lead' }, h('p', null, d.why)),
    d.parts.map(function (x) { return h(Sec, { key: x[0], t: x[0], p: x[1] }, x[2] === 'themes' ? h('div', { style: { borderTop: '1px solid var(--line)' } }, h(Themes, p)) : x[2] === 'ramp' ? h(Ramp) : x[2] ? h(Show, { draw: x[2] }) : null); }),
    h(Pair, { yes: d.yes, no: d.no }), h(Parts, { id: d.id }), h(Next, p)); }
function Parts(p) { var l = G.PARTS.filter(function (x) { return x.rules.indexOf(p.id) >= 0; }); return l.length ? h(F, null, h('h2', { className: 's-group' }, 'Where you see it'), h('div', { className: 's-tiles' }, l.map(function (x) { return h(Tile, { key: x.id, href: '#' + x.id, t: x.n, g: x.g }, h(Mini, { d: x })); }))) : null; }
function List(p) { return h('div', null, h('h2', null, p.t), h('ul', { className: 's-li' }, p.items.map(function (x) { return h('li', { key: x }, txt(x)); }))); }
var REGISTRY = 'https://victorfrederiknielsen.github.io/intent-design/r/';
function PartPage(p) { var d = p.page.d, el = d.x();
  return h(F, null, h(Hero, { title: d.n, goal: d.g, stacked: d.wide }, d.wide ? h('div', { className: 's-wide' }, el) : h('div', { className: 's-stage' }, h('div', { className: 's-big' }, el))),
    d.isNew ? h('div', { className: 's-lead' }, h('p', null, 'New for this app and still open. Its shape is a first proposal, to work out together.')) : null,
    d.add ? h('section', { className: 's-sec' }, h('div', { className: 's-sec-text' }, h('h2', null, 'Put it in your app'), h('div', { className: 's-add' },
      h('p', { className: 's-prose' }, 'This copies the part to your app in TypeScript, with its styles and what else it needs. From then on it is yours to change.'),
      E('Command', null, 'npx shadcn@latest add ' + REGISTRY + d.add + '.json'), E('Command', null, "import { " + d.n + " } from '@/components/intent/" + d.add + "'"),
      h('p', { className: 's-prose' }, 'Your app needs React and a ', h('code', null, 'components.json'), '. It does not need Tailwind. ', h('a', { href: 'https://github.com/victorfrederiknielsen/intent-design#install-a-part', style: { textDecoration: 'underline', textUnderlineOffset: 4 } }, 'How to begin'))))) : null,
    d.v ? h('section', { className: 's-sec' }, h('div', { className: 's-sec-text' }, h('h2', null, 'Forms it takes')), h('div', { className: 's-grid', style: { borderTop: '1px solid var(--line)' } }, d.v.map(function (x) { var e = x[2](); return h('div', { key: x[0], className: 's-cell' }, h('div', { className: 's-cell-show' }, h('div', { className: isBand(e) ? 'is-band' : '' }, e)), h('div', { className: 's-cell-text' }, h('h3', null, x[0]), h('p', null, x[1]))); }))) : null,
    h('section', { className: 's-sec s-two', style: { borderTop: 0 } }, h(List, { t: 'Use it for', items: d.use }), h(List, { t: 'Not for', items: d.not })),
    d.yes ? h(Pair, { yes: d.yes, no: d.no }) : null,
    h('section', { className: 's-sec' }, h('div', { className: 's-sec-text' }, h('h2', null, 'How it relates'), h('p', { className: 's-prose' }, 'No fixed colours or sizes. Each value follows from the theme, or from the thing beside it.')), h('table', { className: 's-rel' }, h('tbody', null, d.r.map(function (x) { return h('tr', { key: x[0] }, h('th', { scope: 'row' }, x[0]), h('td', null, txt(x[1]))); })))),
    h('section', { className: 's-sec s-two' }, h(List, { t: 'For everyone', items: d.a }), h('div', null, h('h2', null, 'Goals it serves'), h('ul', { className: 's-li' }, d.rules.map(function (id) { var x = G.RULES.filter(function (q) { return q.id === id; })[0]; return h('li', { key: id }, h('a', { href: '#rule-' + id, style: { textDecoration: 'underline', textUnderlineOffset: 4 } }, x.t), h('br'), h('span', { style: { color: 'var(--ink-soft)' } }, x.g)); })))),
    h(Next, p)); }
function ScreenPage(p) { var d = p.page.d; return h(F, null, h(Hero, { title: d.t, goal: d.g, stacked: true }, h('div', { style: { overflowX: 'auto' } }, h('div', { className: 'x-screen', style: { minWidth: 960, background: 'var(--ground)', borderBlock: '1px solid var(--line)' } }, d.x()))), h('div', { className: 's-lead' }, h('p', null, 'A draft, to react to.')), h('section', { className: 's-sec' }, h('table', { className: 's-rel' }, h('tbody', null, d.notes.map(function (x) { return h('tr', { key: x[0] }, h('th', { scope: 'row' }, x[0]), h('td', null, x[1])); })))), h(Next, p)); }

var VIEW = {
  colour: function (p) { return h(F, null, h('div', { className: 's-lead' }, h('p', null, 'Ask how far a tone stands from the ground, never which grey it is. The distances stay the same in every theme.')),
    h(Sec, { t: 'From ground to ink', p: 'A theme gives the two ends. Each tone between them is a share of both.' }, h(Ramp)),
    h(Sec, { t: 'Four states', p: 'Active, asks, done and failed. Each is one colour, with four relations: a word, an edge, a wash, and the ground that the word of a state stands on. What waits for you takes more of asks under the pointer and where you are, and so does its icon.' }, h('div', { className: 's-grid', style: { borderTop: '1px solid var(--line)' } }, Object.keys(T.STATES).map(function (s) { return h('div', { key: s, className: 's-cell' }, h('div', { style: { display: 'grid', gridTemplateRows: '3fr 1fr 1fr 1fr', height: 300 } }, h('span', { style: { background: 'var(--' + s + ')' } }), h('span', { style: { background: 'var(--' + s + '-line)' } }), h('span', { style: { background: 'var(--' + s + '-wash)' } }), h('span', { style: { background: 'var(--' + s + '-ground)', color: 'var(--' + s + '-ink)', padding: '14px 24px', fontSize: 18, fontWeight: 500 } }, 'The word')), h('div', { className: 's-cell-text' }, h('h3', null, s[0].toUpperCase() + s.slice(1)), h('p', null, T.STATES[s]))); }))),
    h(Sec, { t: 'What has to hold', p: 'These pairs are measured for the theme you are looking at now. The bars are WCAG contrast: 4.5 for text, 3 for edges.' }, h(Checks, { values: p.theme.values }))); },
  type: function () { return h(F, null, h('div', { className: 's-lead' }, h('p', null, 'Prose is always clearly larger than the interface around it. You read the one and scan the other.')),
    h(Sec, { t: 'From one size', p: 'A theme gives the interface size and a ratio. Everything else is counted from those two.' }, h('div', { className: 's-scale' }, [['prose-1', 'prose × ratio × ratio', 600], ['prose-2', 'prose × ratio', 600], ['prose', 'text × 1.29'], ['prose-in', 'text × 1.22, beside other parts'], ['strong', 'text × 1.07'], ['text', 'given by the theme'], ['small', 'text × 0.93'], ['tiny', 'text × 0.86, the smallest']].map(function (x) { return h('div', { key: x[0] }, h('small', null, x[1]), h('span', { style: { fontSize: 'calc(var(--' + x[0] + ') * 1.5)', fontWeight: x[2] || 400, lineHeight: 1.3 } }, 'Anyone with the link can open the lab')); })), h('p', { className: 's-foot' }, 'Drawn at one and a half times their size, to compare them.')),
    h(Sec, { t: 'Three faces, one family', p: 'A plain face for what you use. A book face for what you read, which is mostly written by agents. A fixed-width face for commands, names of code and times.' }, h(Show, { draw: function () { return h('div', { className: 'x-col' }, h('span', { style: { fontSize: 30, fontWeight: 600, letterSpacing: '-.02em' } }, 'Stop a link'), h('span', { style: { font: '400 26px/1.5 var(--face-read)' } }, 'Stopping a link works at once, for everyone who has it.'), h('span', { style: { font: '400 26px var(--mono)' } }, 'stop-4k')); } }))); },
  space: function () { return h(F, null, h('div', { className: 's-lead' }, h('p', null, 'Every distance is a number of units. Change the unit and the whole product gets roomier or denser, in proportion.')),
    h(Sec, { t: 'Counted, not chosen', p: 'Small steps inside a part, large steps between parts.' }, h('div', { className: 's-units', style: { paddingBottom: 48 } }, [1, 2, 3, 4, 6, 8, 12, 16].map(function (n) { return h('div', { key: n }, h('span', null, n), h('i', { style: { width: 'calc(var(--unit) * ' + n * 4 + ')', maxWidth: '100%' } })); })), h('p', { className: 's-foot' }, 'Drawn at four times their size.')),
    h(Sec, { t: 'The frame', p: 'Lines that should meet have the same height. That is why a page has one grid without drawing one.' }, h('table', { className: 's-rel' }, h('tbody', null, [['Page header and brand', '12 units'], ['Section bar', '10 units'], ['Field and main button', '9 units, 8 in a header, 7 in a line'], ['Page inset', '6 units, 4 on a phone'], ['Sidebar', '64 units, 14 when folded'], ['Side column', 'at most 95 units'], ['A line of prose', '42 times its own size']].map(function (x) { return h('tr', { key: x[0] }, h('th', { scope: 'row' }, x[0]), h('td', null, x[1])); }))))); },
  shape: function () { return h(F, null, h('div', { className: 's-lead' }, h('p', null, 'What you read is square and flat. What your hand can use is rounded and stands off the page.')),
    h(Sec, { t: 'One corner, in proportion', p: 'A theme gives one corner. A small thing inside a larger one gets a smaller corner, so the curves stay parallel.' }, h('div', { className: 's-shapes', style: { borderTop: '1px solid var(--line)' } }, [['0', '0: all you read'], ['var(--radius-sm)', '¾: inside a menu'], ['var(--radius-md)', '1: buttons and fields'], ['var(--radius-lg)', '1¼: what floats'], ['var(--radius-2xl)', '2: the composer'], ['50%', 'Only the dot of a state']].map(function (x) { return h('div', { key: x[1] }, h('i', { style: { borderRadius: x[0] === '0' || x[0] === '50%' ? x[0] : 'calc(' + x[0] + ' * 3)' } }), x[1]); })), h('p', { className: 's-foot' }, 'Corners drawn at three times their size.')),
    h(Sec, { t: 'Height is for your hand', p: 'What you read lies flat. What you type in is sunk, what you press is raised, and it lifts under the pointer. Menus and dialogs lie highest. In a dark theme a shadow hardly shows, so there what you press is also lighter than the page.' }, h('div', { className: 's-grid', style: { borderTop: '1px solid var(--line)' } }, [['Sunk: type here', 'sunk'], ['Raised: press here', 'raised'], ['Lifted: under your pointer', 'lifted'], ['Close by: a menu', 'md'], ['On top: a dialog', 'lg']].map(function (x) { return h('div', { key: x[0], className: 's-cell' }, h('div', { className: 's-cell-show', style: { background: 'var(--ground)' } }, h('div', { style: { width: 180, height: 110, background: /raised|lifted/.test(x[1]) ? 'var(--raised)' : 'var(--ground)', border: '1px solid var(--' + (x[1].length > 2 ? 'edge' : 'line') + ')', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-' + x[1] + ')' } })), h('div', { className: 's-cell-text' }, h('h3', null, x[0]))); })))); },
  motion: function () { return h(F, null, h('div', { className: 's-lead' }, h('p', null, 'Motion does two jobs: it answers what you just did, and it shows that work goes on.')),
    h(Sec, { t: 'Under your hand', p: 'A control rises to the pointer and sinks when you press it. An icon button lies flat, and gets a ground under the pointer. What has nothing to press never reacts. Try them.' }, h(Show, { draw: function () { return G.row(G.B('Start work'), G.B('Edit design', { variant: 'outline' }), E('Command', null, 'intent next'), E('Switch', {}, 'Check GitHub every 5 minutes')); } })),
    h(Sec, { t: 'An answer', p: 'A change under the pointer takes about as long as a blink. The sidebar takes a little longer, because it moves further. Try both.' }, h('div', { className: 's-show' }, h('div', { className: 's-band x-shell' }, h(I.Shell, { brand: 'Intent', groups: [{ items: [{ label: 'Overview', icon: 'inbox', current: true }, { label: 'Search', icon: 'search' }] }] }, E('PageHeader', { title: 'Overview' }), G.rows())))),
    h(Sec, { t: 'A sign of work', p: 'The time that something works stands on blue, and a light passes behind it. So you see that it goes on, and for how long. Both stop when the work does.' }, h(Show, { draw: function () { return G.row(E('Badge', { tone: 'running', works: true }, 'Step 2 of 5'), E('Working', { label: 'Works', since: Date.now() - 65000 })); } })),
    h(Sec, { t: 'Or none at all', p: 'When someone asks their computer for less motion, everything stands still and nothing is lost. A time still counts.' })); },
  icons: function () { return h(F, null, h('div', { className: 's-lead' }, h('p', null, 'An icon helps you find a word again. It takes the colour of its text and never stands alone when it needs explaining.')),
    h('div', { className: 's-icons' }, I.iconNames.map(function (n) { return h('div', { key: n }, E('Icon', { name: n, size: 34 }), n); })), h('p', { className: 's-foot' }, 'From Lucide. In the app, take them from lucide-react.')); }
};
function BasePage(p) { return h(F, null, h(Hero, { title: p.page.d.t, goal: p.page.d.g }, POSTER[p.page.d.id]()), VIEW[p.page.d.view](p), h(Next, p)); }

function Checks(p) { return h('div', { style: { borderTop: '1px solid var(--line)' } }, T.check(p.values).map(function (x) { return h('div', { key: x.text + x.on, className: 's-check' }, h('span', null, h('code', null, x.text), ' on ', h('code', null, x.on)), h('b', null, (Math.floor(x.is * 10) / 10).toFixed(1) + ' of ' + x.least), G.S(x.ok ? 'Holds' : 'Too close', x.ok ? 'done' : 'fail')); })); }
var SIZES = [['text', 'Text size', 12, 18, 1, 'px', 14], ['ratio', 'Ratio of headings', 1.1, 1.5, .05, '', 1.25], ['unit', 'Unit', 3, 6, .5, 'px', 4], ['corner', 'Corner', 0, 16, 1, 'px', 8]];
function cssOf(t) { var f = facesOf(t.values), own = t.values.face ? f.filter(function (n, i) { return f.indexOf(n) === i && OWN.indexOf(n) < 0; }) : []; return (own.length ? '/* Keep these lines first in their file. */\n' + own.map(function (n) { return "@import url('" + fontUrl(n) + "');"; }).join('\n') + '\n' : '') + ':root {\n  color-scheme: ' + (t.dark ? 'dark' : 'light') + ';\n' + Object.keys(t.values).map(function (k) { return '  --' + k + ': ' + t.values[k] + ';'; }).join('\n') + '\n}'; }
function ThemesPage(p) { var t = p.theme, s = useState(''), css = cssOf(t);
  function put(k, v) { var o = Object.assign({}, t.values); o[k] = v; p.set({ id: 'mine', name: 'Mine', dark: T.contrast(o.ground, '#ffffff') > T.contrast(o.ground, '#000000'), values: o }); }
  return h(F, null, h(Hero, { title: 'Themes', goal: 'The relations stay. The rest is yours to choose.' }, POSTER.themes()), h(Themes, p), h(Faces, p),
    h('section', { className: 's-sec' }, h('div', { className: 's-sec-text' }, h('h2', null, 'Make your own'), h('p', { className: 's-prose' }, 'These values are the whole theme. Change one and the guide follows. The checks tell you whether it can still be read.')),
      h('div', { className: 's-make', style: { borderTop: '1px solid var(--line)' } }, h('div', null,
        ['ground', 'ink', 'active', 'asks', 'done', 'failed'].map(function (k) { return h('label', { key: k, className: 's-val' }, k[0].toUpperCase() + k.slice(1), h('code', null, t.values[k]), h('input', { id: 'v-' + k, type: 'color', value: t.values[k], onChange: function (e) { put(k, e.target.value); } })); }),
        SIZES.map(function (x) { var v = parseFloat(t.values[x[0]] || x[6]); return h('label', { key: x[0], className: 's-val' }, x[1], h('code', null, v + x[5]), h('input', { id: 'v-' + x[0], type: 'range', min: x[2], max: x[3], step: x[4], value: v, onChange: function (e) { put(x[0], e.target.value + x[5]); } })); })),
        h(Checks, { values: t.values }))),
    h('section', { className: 's-sec' }, h('div', { className: 's-sec-text' }, h('h2', null, 'Take it with you'), h('div', { className: 's-prose' }, h('p', { style: { marginBottom: 20 } }, 'Put this after `system.css`. Nothing else has to change.'.split('`').map(function (q, i) { return i === 1 ? h('code', { key: i }, q) : q; })), E('Button', { icon: 'copy', onClick: function () { navigator.clipboard.writeText(css).then(function () { s[1]('Copied'); }, function () { s[1]('Select the text below to copy it.'); }); } }, 'Copy theme'), h('span', { role: 'status', style: { marginLeft: 16 } }, s[0]))), h('pre', { style: { margin: 0, padding: '32px var(--in)', borderTop: '1px solid var(--line)', background: 'var(--band)', font: '400 17px/1.6 var(--mono)', overflowX: 'auto' } }, css))); }
function Index(p) { return p.what === 'components'
  ? h(F, null, h(Hero, { title: 'Components', goal: 'Parts with one job each, that say the same thing wherever you meet them.', stacked: true }, h('div', { className: 's-wide' }, G.rows())), KINDS.map(function (k) { return h(F, { key: k }, h('h2', { className: 's-group' }, KIND_TEXT[k]), h('div', { className: 's-tiles' }, G.PARTS.filter(function (x) { return x.k === k; }).map(function (x) { return h(Tile, { key: x.id, href: '#' + x.id, t: x.n, g: x.g }, h(Mini, { d: x })); }))); }))
  : p.what === 'goals' ? h(F, null, h(Hero, { title: 'Goals', goal: 'What a person should feel here. Every part and every page answers to these.' }, POSTER.yours()), h('div', { className: 's-tiles' }, G.RULES.map(function (x) { return h(Tile, { key: x.id, href: '#rule-' + x.id, t: x.t, g: x.g }, POSTER[x.id]()); })))
  : p.what === 'foundations' ? h(F, null, h(Hero, { title: 'Foundations', goal: 'A few given values, and the relations that make the rest.' }, POSTER.colour()), h('div', { className: 's-tiles' }, G.BASE.map(function (x) { return h(Tile, { key: x.id, href: '#' + x.id, t: x.t, g: x.g }, POSTER[x.id]()); })))
  : h(F, null, h(Hero, { title: 'Screens', goal: 'The parts at work.' }, h('div', { className: 's-stage', style: { placeItems: 'start', padding: '48px 0 0 48px' } }, h('div', { className: 'x-screen', 'aria-hidden': true, ref: function (n) { if (n) n.inert = true; }, style: { width: 1180, maxWidth: 'none' } }, G.SCREENS[1].x()))), h('div', { className: 's-tiles' }, G.SCREENS.map(function (x) { return h(Tile, { key: x.id, href: '#screen-' + x.id, t: x.t, g: x.g }, h('div', { className: 's-mini', style: { placeItems: 'start' }, 'aria-hidden': true, ref: function (n) { if (n) n.inert = true; } }, h('div', { className: 'x-screen', style: { width: 1180, zoom: .62 } }, x.x()))); }))); }

/* ---- theme: yours if you picked one, else light or dark as the viewer has it */
var KEY = 'intent-theme';
function hostDark() { var a = document.documentElement.dataset.theme; return a ? a === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; }
function start() { try { var t = JSON.parse(localStorage.getItem(KEY)); if (t && t.values && /^#[0-9a-f]{6}$/i.test(t.values.ground)) return t; } catch (e) {} return null; }
var lastKeys = [];
function wear(t) { var st = document.documentElement.style; lastKeys.forEach(function (k) { st.removeProperty(k); }); var s = scope(t.values); lastKeys = Object.keys(s); lastKeys.forEach(function (k) { st.setProperty(k, s[k]); }); st.colorScheme = t.dark ? 'dark' : 'light'; }
function read() { return location.hash || '#start'; }
function App() {
  var a = useState(read), b = useState(start), d = useState(hostDark);
  useEffect(function () { function f() { a[1](read()); scrollTo(0, 0); } addEventListener('hashchange', f); return function () { removeEventListener('hashchange', f); }; }, []);
  useEffect(function () { var f = function () { d[1](hostDark()); }, m = matchMedia('(prefers-color-scheme: dark)'), o = new MutationObserver(f); m.addEventListener('change', f); o.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] }); return function () { m.removeEventListener('change', f); o.disconnect(); }; }, []);
  var theme = b[0] || T.THEMES[d[0] ? 1 : 0], at = a[0], page = PAGES.filter(function (x) { return x.h === at; })[0];
  var c = useState(tried), trial = TRY && page ? setFor(page, c[0]) : null, trialId = trial && trial[0];
  React.useLayoutEffect(function () { var v = trial ? Object.assign({}, theme.values, { face: stack(trial[1]), 'face-read': stack(trial[2]), mono: stack(trial[3]) }) : theme.values; wear(Object.assign({}, theme, { values: v })); facesOf(v).forEach(load); }, [theme, trialId]);
  function pick(name) { var m = Object.assign({}, c[0]); m[at] = name; c[1](m); try { localStorage.setItem(TRIED, JSON.stringify(m)); } catch (e) {} }
  function set(t) {
    // A typeface you picked stays when you change the colours.
    var v = theme.values; if (v.face && !t.values.face) t = Object.assign({}, t, { values: Object.assign({}, t.values, { face: v.face, 'face-read': v['face-read'], mono: v.mono }) });
    b[1](t); try { localStorage.setItem(KEY, JSON.stringify(t)); } catch (e) {} }
  var q = { page: page, theme: theme, set: set };
  var tab = page ? { rule: 'goals', base: 'foundations', part: 'components', screen: 'screens' }[page.kind] : ['#goals', '#foundations', '#components', '#screens', '#themes'].indexOf(at) >= 0 ? at.slice(1) : 'start';
  useEffect(function () { if (at !== '#start') document.querySelector('.s-main').focus({ preventScroll: true }); }, [at]);
  var body = page ? h({ rule: RulePage, base: BasePage, part: PartPage, screen: ScreenPage }[page.kind], q) : tab === 'themes' ? h(ThemesPage, q) : tab === 'start' ? h(Home, q) : h(Index, { what: tab });
  var list = !page ? null : page.kind === 'part' ? KINDS.map(function (k) { return [KIND_TEXT[k], PAGES.filter(function (x) { return x.d.k === k; })]; }) : [[tab[0].toUpperCase() + tab.slice(1), PAGES.filter(function (x) { return x.kind === page.kind; })]];
  return h('div', { className: 's-app' + (list ? '' : ' is-wide') },
    h('nav', { className: 's-rail', 'aria-label': 'Guide' }, [['start', 'Intent', 'layers'], ['goals', 'Goals', 'target'], ['foundations', 'Foundations', 'square'], ['components', 'Components', 'inbox'], ['screens', 'Screens', 'file-text'], ['themes', 'Themes', 'sun']].map(function (x) { return h('a', { key: x[0], href: '#' + x[0], 'aria-current': tab === x[0] ? 'page' : undefined }, E('Icon', { name: x[2], size: 20 }), x[1]); }),
      h('button', { type: 'button', className: 's-end', title: 'Next theme', onClick: function () { var i = T.THEMES.findIndex(function (t) { return t.id === theme.id; }); set(T.THEMES[(i + 1) % T.THEMES.length]); } }, h('span', { className: 's-swatch' }), theme.name)),
    list ? h('nav', { className: 's-list', 'aria-label': 'Pages' }, list.map(function (g) { return h(F, { key: g[0] }, h('h2', null, g[0]), g[1].map(function (x) { return h('a', { key: x.h, href: x.h, 'aria-current': x === page ? 'page' : undefined }, x.name); })); })) : null,
    h('main', { className: 's-main', tabIndex: -1, style: { outline: 0 }, key: at }, trial && h(Trial, { now: trial, pick: pick }), body));
}
window.PAGES = PAGES;
ReactDOM.createRoot(document.getElementById('root')).render(h(App));
})();
