/* The parts that are not in TypeScript yet, as they were. Each moves to a file of its own in ui/. */
import * as React from 'react';
import { cx } from './lib/cx';
import { useKept } from './lib/kept';
import { usePhone } from './lib/phone';
import { IconButton } from './ui/button';
import { Icon } from './ui/icon';
import { mark } from './ui/mark';
import { Menu } from './ui/menu';
import { Place } from './ui/source';
import { Working } from './ui/working';

var R = React, h = R.createElement, useState = R.useState, useRef = R.useRef, useEffect = R.useEffect, useLayoutEffect = R.useLayoutEffect;

/* What fits what you typed: first what begins with it, then what has it somewhere. */
function fitting(choices, typed) {
  var q = typed.slice(1).toLowerCase(), rank = function (c) { var n = c.name.slice(1).toLowerCase(), at = n.indexOf(q); return at < 0 ? 3 : at === 0 ? 0 : n[at - 1] === ':' ? 1 : 2; };
  return choices.map(function (c, i) { return [rank(c), i, c]; }).filter(function (x) { return x[0] < 3; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).map(function (x) { return x[2]; });
}
/* Small pictures in a row, such as screenshots. items: [{ id, src, label, busy, since }]. src: an address that the app serves. busy: still on its way, so there may be no src yet. since: when that began.
   onOpen(id) makes a picture something to press, and LargePicture shows it large; without it you only look. onDrop(id) gives each one a button that takes it out. large: for a page, with a name under each. */
function Pictures(p) {
  var items = p.items || [];
  return items.length > 0 && h('ul', { className: cx('in-pictures', p.large && 'is-large'), 'aria-label': p.label || 'Screenshots' }, items.map(function (x, i) {
    var nth = 'creenshot ' + (i + 1), name = x.label || 'S' + nth, press = p.onOpen && x.src && !x.busy;
    return h('li', { key: x.id, className: 'in-picture' },
      h(press ? 'button' : 'span', Object.assign({ className: 'in-picture-face' }, press && { type: 'button', 'data-picture': x.id, 'aria-label': 'Open s' + nth + ' of ' + items.length + (x.label ? ': ' + x.label : ''), onClick: function (e) { e.currentTarget.focus(); p.onOpen(x.id); } }),
        x.src && h('img', { src: x.src, alt: x.busy ? '' : name, draggable: false }),
        x.busy && h('span', { className: 'in-picture-wait' }, h(Working, { label: name + ' is on its way', since: x.since }))),
      p.large && h('span', { className: 'in-picture-name', 'aria-hidden': true }, name),
      p.onDrop && h('button', { type: 'button', 'aria-label': 'Take out s' + nth + (x.label ? ': ' + x.label : ''), title: 'Take out', onClick: function () { p.onDrop(x.id); }, className: 'in-picture-out' }, h(Icon, { name: 'x', size: 12 })));
  }));
}
function isPicture(f) { return /^image\//.test(f.type); }
/* The words that came with copied files say nothing more: they are only the names of the files, or the address of a copied picture. */
function onlyNames(files, text, html) {
  var lines = text.split(/[\r\n]+/).map(function (l) { return l.trim(); }).filter(Boolean), names = [], body;
  if (!lines.length) return true;
  if (html) {
    // A parsed document of its own loads nothing and runs nothing.
    body = new DOMParser().parseFromString(html, 'text/html').body;
    body.querySelectorAll('style, script, noscript').forEach(function (e) { e.remove(); });
    // Cells may hold a path that ends in the name a browser gives their picture.
    if (body.textContent.trim()) return false;
  }
  if (lines.length > files.length) return false;
  files.forEach(function (f) { var n = f.name.normalize(); names.push(n, n.replace(/(.)\.[^.]+$/, '$1')); });
  if (lines.every(function (l) {
    if (/^file:\/\//i.test(l)) try { l = decodeURIComponent(l); } catch (e) {}
    if (/^(file:\/\/|[~.]*[\\/]|[a-z]:[\\/])/i.test(l)) l = l.replace(/[\\/]+$/, '').split(/[\\/]/).pop();
    return names.indexOf(l.normalize()) >= 0;
  })) return true;
  return lines.length === 1 && /^https?:\/\/\S+$/i.test(lines[0]) && !!body && !!body.querySelector('img');
}
/* choices: [{ name, says }], what you can type after a slash. They show as soon as you type one.
   `about` says what the words are about, and `onDropAbout` lets you leave that out.
   tools: what you choose along with the words, such as a model. onStop and onGo, when there is something to stop or to let go on.
   onSend may return a promise. The text then stays until it is kept, and comes back into your hands when it is not.
   onAddPictures(files) takes what is pasted or dropped here: from a drop only pictures, of every kind, and from a paste any file. The app says which it refuses, and why. `pictures` are the items of Pictures.
   A drop that is taken here does not go on to the page. A page with a "drop here" sign clears it with a drop listener that captures: addEventListener('drop', clear, true).
   The app keeps them, and clears them after onSend. onDropPicture(id) takes one out, onOpenPicture(id) shows one large.
   picturesAlone: pictures can also go without words. onSend then gets ''. Clear them before its promise is kept, or they can go twice. */
function Composer(p) {
  var s = useState(p.defaultValue || ''), b = useState(false), box = useRef(null), at = useState(0), shut = useState(null), id = R.useId(), list = useRef(null);
  var text = p.value === undefined ? s[0] : p.value, pics = p.onAddPictures && p.pictures || [], coming = pics.filter(function (x) { return x.busy; }).length, ready = (!!text.trim() || !!p.picturesAlone && pics.length > 0) && !b[0] && !coming;
  var fits = p.choices && /^\/\S*$/.test(text) && shut[0] !== text ? fitting(p.choices, text) : [], on = Math.min(at[0], fits.length - 1);
  useEffect(function () { var el = list.current && list.current.querySelector('.is-on'); if (el) el.scrollIntoView({ block: 'nearest' }); }, [on, text]);
  function pick(c) { set(c.name + ' '); box.current && box.current.focus(); }
  function set(t) { at[1](0); shut[1](null); s[1](t); p.onChange && p.onChange(t); }
  function send(e) {
    e.preventDefault();
    if (!ready) return;
    box.current && box.current.focus();
    var kept = p.onSend && p.onSend(text.trim());
    if (!kept || !kept.then) return set('');
    b[1](true);
    kept.then(function () { set(''); b[1](false); }, function () { b[1](false); });
  }
  function hear(e) {
    if (fits.length && !e.nativeEvent.isComposing) {
      var k = e.key, step = k === 'ArrowDown' ? 1 : k === 'ArrowUp' ? -1 : 0;
      if (step) { e.preventDefault(); at[1]((on + step + fits.length) % fits.length); return; }
      // Written in full it is ready to go.
      if (k === 'Tab' && !e.shiftKey || k === 'Enter' && !e.shiftKey && fits[on].name !== text) { e.preventDefault(); pick(fits[on]); return; }
      if (k === 'Escape') { e.preventDefault(); e.stopPropagation(); shut[1](text); return; }
    }
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) send(e);
  }
  // Cells of a spreadsheet come as words and as a picture. Then the words are meant, unless they only name the files.
  function paste(e) {
    var c = e.clipboardData, found = Array.from(c.files);
    if (!found.length || !onlyNames(found, c.getData('text/plain'), c.getData('text/html'))) return;
    e.preventDefault();
    if (!b[0]) p.onAddPictures(found);
  }
  // Before you let go, a browser tells the kinds at most. What is not a picture is for the page.
  function over(e) {
    var t = e.dataTransfer;
    if (Array.from(t.types).indexOf('Files') < 0 || Array.from(t.items).some(function (x) { return x.kind === 'file' && x.type && !isPicture(x); })) return;
    e.preventDefault(); t.dropEffect = b[0] ? 'none' : 'copy';
  }
  // Also while sending: else the browser would leave the page to show the picture.
  function drop(e) {
    var files = Array.from(e.dataTransfer.files);
    if (!files.length || !files.every(isPicture)) return;
    e.preventDefault(); e.stopPropagation();
    if (!b[0]) p.onAddPictures(files);
  }
  var note = (p.about || p.note) && h('div', { className: 'in-composer-about' }, h('span', { className: 'in-composer-note' }, p.about || p.note), p.about && p.onDropAbout && h(IconButton, { icon: 'x', label: 'Leave out: ' + p.about, onClick: function () { p.onDropAbout(); box.current && box.current.focus(); } }));
  return h('form', Object.assign({ className: 'in-composer', onSubmit: send, onClick: function (e) { if (e.target === e.currentTarget || e.target.matches('.in-composer-foot, .in-pictures')) box.current && box.current.focus(); } }, p.onAddPictures && { onPaste: paste, onDragOver: over, onDrop: drop }),
    fits.length > 0 && h('div', { ref: list, id: id, role: 'listbox', 'aria-label': 'What you can run', className: 'in-menu in-composer-choices' }, fits.map(function (c, i) {
      return h('button', { key: c.name + i, id: id + i, type: 'button', role: 'option', 'aria-selected': i === on, tabIndex: -1, onMouseMove: function () { if (i !== on) at[1](i); }, onClick: function () { pick(c); }, className: cx('in-menu-item', i === on && 'is-on') }, h('code', null, c.name), h('span', { title: c.says }, c.says));
    })),
    h('textarea', { ref: box, 'aria-autocomplete': p.choices ? 'list' : undefined, 'aria-controls': fits.length ? id : undefined, 'aria-activedescendant': fits.length ? id + on : undefined, 'aria-label': p.label || 'Message', rows: p.rows || 1, placeholder: p.placeholder, value: text, readOnly: b[0], onChange: function (e) { set(e.target.value); }, onKeyDown: hear }),
    p.onAddPictures && h('span', { role: 'status', className: 'in-heard' }, pics.length > 0 && pics.length + (pics.length === 1 ? ' screenshot' : ' screenshots') + (coming ? ', ' + coming + ' on the way' : '')),
    h(Pictures, { items: pics, onOpen: p.onOpenPicture, onDrop: p.onDropPicture && !b[0] && function (x) { p.onDropPicture(x); box.current && box.current.focus(); } }),
    h('div', { className: 'in-composer-foot' }, p.tools, note, h('span', { className: 'in-spacer' }),
      p.onStop && h('button', { type: 'button', 'aria-label': p.stop || 'Stop', title: p.stop || 'Stop', onClick: p.onStop, className: 'in-send is-quiet' }, h(Icon, { name: 'square', size: 14, className: 'is-full' })),
      p.onGo && h('button', { type: 'button', 'aria-label': p.go || 'Go on', title: p.go || 'Go on', onClick: p.onGo, className: 'in-send is-quiet' }, h(Icon, { name: 'play', size: 14, className: 'is-full' })),
      h('button', { type: 'submit', 'aria-label': 'Send', title: 'Send (Enter)', disabled: !ready, className: 'in-send' }, h(Icon, { name: 'arrow-up' }))));
}

/* Where something begins with your own words: one question, and the field under it. `text` says what comes of it.
   groups: [{ title, items: [{ id, text, action }] }], other ways in, or what has to be there first. */
function Start(p) {
  return h('div', { className: 'in-start' }, h('h2', null, p.title), p.children, p.text && h('p', { className: 'in-start-text' }, p.text),
    (p.groups || []).filter(function (g) { return g && g.items.length; }).map(function (g) {
      return h('section', { key: g.title, className: 'in-start-group' }, h('h3', null, g.title), h('ul', null, g.items.map(function (x, i) { return h('li', { key: x.id || i }, h('span', null, x.text), x.action); })));
    }));
}
/* A page that cannot be read from here. Its words can still come along: children are the field for them. */
function Unread(p) {
  return h('section', { className: 'in-unread', 'aria-label': p.title }, h('div', { className: 'in-unread-head' }, h(Place, { url: p.url }), h('strong', null, p.title), h('span', { className: 'in-spacer' }), p.action), p.text && h('p', null, p.text), p.children);
}

// Layout
var TONE_WORD = { running: 'works', you: 'needs you', done: 'done', fail: 'failed' };
function Shell(p) {
  // On a phone the sidebar starts folded, and open it takes the whole width until you choose.
  var phone = usePhone(), kept = useKept(p.remember, !!p.folded), open = useState(false), folded = phone ? !open[0] : kept[0];
  function fold(v) { if (phone) open[1](!v); else kept[1](v); p.onFold && p.onFold(v); }
  function item(it) {
    var name = [it.label, TONE_WORD[it.tone], it.count].filter(Boolean).join(', '), asks = it.tone === 'you';
    // What has an `onSelect` opens something here. The rest are places.
    return h(it.onSelect ? 'button' : 'a', { key: it.href || it.label, type: it.onSelect ? 'button' : undefined, href: it.onSelect ? undefined : it.href || '#', onClick: function (e) { if (!it.href) e.preventDefault(); open[1](false); it.onSelect ? it.onSelect(it) : p.onNavigate && p.onNavigate(it.label, it, e); }, 'aria-current': it.current ? 'page' : undefined, 'aria-label': name, title: folded ? name : undefined, className: cx('in-nav-item', asks && 'is-asking') },
      it.icon ? h(Icon, { name: it.icon }) : it.tone ? h('span', { className: cx('in-nav-dot', 'in-tone-' + it.tone) }, it.tone === 'running' ? h(Working, { since: it.since }) : asks ? h(Icon, { name: 'circle', size: 14 }) : h('span', { className: 'in-dot' })) : null,
      folded ? !it.icon && h('span', { 'aria-hidden': true }, it.label[0]) : h('span', { className: 'in-nav-label' }, it.label), !folded && asks && h('span', { className: 'in-nav-asks' }, 'Needs you'), !folded && it.count ? h('span', { className: 'in-nav-count' }, it.count) : null);
  }
  return h('div', { className: cx('in-shell', folded && 'is-folded') },
    h('aside', { 'aria-label': 'Sidebar', className: 'in-sidebar' },
      h('div', { className: 'in-brand' }, !folded && h('span', { className: 'in-brand-name' }, p.brand), h(IconButton, { icon: folded ? 'panel-left-open' : 'panel-left-close', label: folded ? 'Show the sidebar' : 'Hide the sidebar', 'aria-expanded': !folded, onClick: function () { fold(!folded); } })),
      h('nav', { 'aria-label': 'Main', className: 'in-nav' }, p.groups.map(function (g, i) {
        return h('div', { key: i, role: 'group', 'aria-label': g.label, className: 'in-nav-group' }, g.label && !folded && h('span', { 'aria-hidden': true, className: 'in-nav-title' }, g.label), g.items.map(item));
      }))),
    h('main', { className: 'in-main', tabIndex: -1 }, p.children));
}
/* Three columns that scroll by themselves: `menu`, what you read, and `panel`, who works on it. On a phone they stand one under the other. A new `at` starts the middle at its top.
   panel: { at, head, body, foot }, a conversation: the head stays above it and the foot under it, and it opens and stays at its end, unless you went back to read. `still`: it holds facts, so it is smaller and stays where it is.
   With `head` and `foot` the middle itself is such a conversation.
   whole: the middle and the panel fill the window, over everything else of the app. onLeave when Escape asks for the way back. */
function Workspace(p) {
  var mid = useRef(null), side = useRef(null), all = useRef(null), phone = usePhone(), g = p.panel, leave = useRef(null); leave.current = p.onLeave;
  useEffect(function () {
    if (!p.whole || !all.current) return;
    // What lies under it cannot be reached. A dialog lies over it.
    var under = [];
    for (var el = all.current; el && el !== document.body; el = el.parentElement) Array.prototype.forEach.call(el.parentElement.children, function (x) { if (x !== el && !x.inert && !/^(SCRIPT|STYLE|DIALOG)$/.test(x.tagName) && !x.hasAttribute('popover')) { x.inert = true; under.push(x); } });
    function key(e) { if (e.key !== 'Escape' || e.defaultPrevented || document.querySelector('dialog[open], :popover-open') || e.target.closest && e.target.closest('.in-work-aside, input, textarea')) return; e.preventDefault(); leave.current && leave.current(); }
    document.addEventListener('keydown', key);
    return function () { document.removeEventListener('keydown', key); under.forEach(function (x) { x.inert = false; }); };
  }, [p.whole]);
  useEnd(mid, p.at, !!p.foot, phone); useEnd(side, g && g.at, !!g && !g.still, false);
  function parts(x) { return h(R.Fragment, null, x.head && h('div', { className: 'in-work-head' }, x.head), h('div', { className: 'in-work-flow' }, x.body), x.foot && h('div', { className: 'in-work-foot' }, x.foot)); }
  return h('div', { ref: all, className: cx('in-work', p.whole && 'is-whole') }, p.menu && !p.whole && h('div', { className: 'in-work-menu' }, p.menu),
    h('div', { ref: mid, tabIndex: -1, className: cx('in-work-main', p.foot && 'has-foot') }, p.foot ? parts({ head: p.head, body: p.children, foot: p.foot }) : p.children),
    g && h('aside', { ref: side, 'aria-label': p.label || 'Agents', className: cx('in-work-aside has-foot', g.still && 'is-still') }, parts(g)));
}
/* Keeps a column at its end while more comes. `whole`: it is the page that scrolls. */
function useEnd(box, at, on, whole) {
  var end = useRef(true), was = useRef(0), scroller = function () { return whole ? document.documentElement : box.current; };
  useLayoutEffect(function () { if (box.current) { if (!whole) box.current.scrollTop = 0; end.current = true; } }, [at]);
  function near() { var s = scroller(); return !!s && s.scrollHeight - s.scrollTop - s.clientHeight < 40; }
  function stick() { var s = on && end.current && scroller(); if (s) { s.scrollTop = s.scrollHeight; was.current = s.scrollTop; } }
  useEffect(function () {
    if (!on || !box.current) return;
    var el = whole ? window : box.current, foot = box.current.querySelector(':scope > .in-work-foot'), tall = foot && foot.offsetHeight; was.current = 0;
    // Only the person going back counts as leaving the end. The browser goes back too, when the foot changes its height.
    function f() { var s = scroller(); if (!s) return; if (near()) end.current = true; else if (s.scrollTop < was.current && (!foot || foot.offsetHeight === tall)) end.current = false; was.current = s.scrollTop; }
    // The foot and the window change without anything new in the flow. When all of it fits again you are at the end, and nothing scrolls to say so. What you open in the flow itself stays where it is.
    var sizes = new ResizeObserver(function () { tall = foot && foot.offsetHeight; if (near()) end.current = true; stick(); });
    sizes.observe(box.current); if (foot) sizes.observe(foot);
    el.addEventListener('scroll', f, { passive: true }); return function () { el.removeEventListener('scroll', f); sizes.disconnect(); };
  }, [on, whole, at]);
  useLayoutEffect(stick);
}

// Overlays. Drawn in place they are samples. Dialog and Palette become real with `open`, Menu with a `trigger`.

/* A page that someone else made, as large as the place it gets. It is shut in: it can run, and reach nothing.
   picking: you choose a part of it, and onPiece({ path, text, html, tag, go }) hears which, or null for "leave it". `go` says that you are done choosing. keep: the mark on what you chose stays. wider: a number; one more goes to what is around it.
   The page has to take part: it holds a script that listens, and says `ready` when it does. */
function Frame(p) {
  var ref = useRef(null); usePieces(ref, p);
  // With the keyboard you walk through the page itself.
  useEffect(function () { if (p.picking && ref.current) ref.current.focus(); }, [p.picking]);
  return h('iframe', { ref: ref, className: 'in-frame', title: p.title, src: p.src, sandbox: 'allow-scripts' });
}
/* What a page says is only believed while you choose, only from that page itself, and only as words. */
function usePieces(ref, p) {
  var now = useRef(p); now.current = p;
  function tell() { var w = ref.current && ref.current.contentWindow, n = now.current; if (w) w.postMessage({ intent: 'pick', on: !!n.picking, keep: !!n.keep, z: n.z || 1, wheel: !!n.onWheel }, '*'); }
  useEffect(tell, [!!p.picking, !!p.keep, p.z]);
  useEffect(function () { if (p.wider && now.current.keep && ref.current) ref.current.contentWindow.postMessage({ intent: 'wider' }, '*'); }, [p.wider]);
  useEffect(function () {
    function hear(e) {
      var d = e.data, n = now.current; if (!ref.current || e.source !== ref.current.contentWindow || !d || typeof d !== 'object') return;
      if (d.intent === 'ready') return tell();
      if (!n.picking) return;
      if (d.intent === 'left') n.onPiece(null);
      else if (d.intent === 'wheel') n.onWheel && n.onWheel(d);
      else if (d.intent === 'piece') { var w = function (k, most) { return String(d[k] || '').slice(0, most); }; n.onPiece({ path: w('path', 1000), text: w('text', 400), html: w('html', 2000), tag: w('tag', 40), go: d.go === true }); }
    }
    window.addEventListener('message', hear); return function () { window.removeEventListener('message', hear); };
  }, []);
}

/* Words that you read and write in the same place: what you type looks at once as it will be read, and nothing moves because you began.
   text: the words. read(text) gives its parts, { text, view }; write(element) gives the text of one part on the page; join(text, list) puts parts together, as { text, was, kept }. So the app knows how words are kept, and this part does not.
   edits: you can write. onChange(text) while you do. picking: press a part, or Enter, to choose it. onPiece({ text, go }): what you chose, or null for "leave it". keep: the mark on it stays. */
var TURNS = [['p', 'Text', 'type'], ['h2', 'Large title', 'heading', 'heading 1'], ['h3', 'Title', 'heading', 'heading 2'], ['h4', 'Small title', 'heading', 'heading 3'], ['ul', 'List', 'list', 'bullets'], ['ol', 'Numbered list', 'list-ordered', '1.'], ['blockquote', 'Quote', 'text-quote', '>'], ['pre', 'Code', 'code', '```'], ['table', 'Table', 'table', 'rows columns'], ['hr', 'Line', 'minus', 'divider ---']];
var FORMS = [['strong', 'Bold', 'bold', 'B'], ['em', 'Italic', 'italic', 'I'], ['s', 'Strike out', 'strikethrough'], ['code', 'Code', 'code', 'E'], ['a', 'Link', 'link-2', 'K']], ZERO = '\u200b';
/* React draws the words once and then leaves them to you. */
var Sheet = R.memo(function (p) { return h('div', { ref: p.at, className: 'in-md in-doc-md' }, p.blocks.length ? p.blocks.map(function (b) { return b.view; }) : h('p', null, h('br'))); }, function () { return true; });
function make(tag, kids) { var e = document.createElement(tag); (kids || []).forEach(function (k) { e.append(k); }); return e; }
function kids(n) { return Array.prototype.slice.call(n.childNodes); }
function bare(n) { return n.textContent.split(ZERO).join('').trim() === ''; }
/* A part without words still needs a line to write on. */
function fill(n) { if (bare(n) && !n.querySelector('br, li, table, hr') && !/^(HR|TABLE|UL|OL)$/.test(n.tagName)) n.append(make('br')); return n; }
/* These parts as they are on the page. */
function drawn(blocks) { var d = make('div'), root = window.ReactDOM.createRoot(d); window.ReactDOM.flushSync(function () { root.render(blocks.map(function (b) { return b.view; })); }); var out = kids(d).map(function (n) { return n.cloneNode(true); }); root.unmount(); return out; }

/* What you can do with the words on the page. It changes the page itself, and remembers how it was. */
function editor(root, tell) {
  var past = [], next = [], typed = 0, was = new Map();
  function sel() { return getSelection(); }
  function range() { var s = sel(); return s.rangeCount && root.contains(s.getRangeAt(0).commonAncestorContainer) ? s.getRangeAt(0) : null; }
  function put(node, at) { sel().collapse(node, at || 0); }
  function toEnd(n) { var w = document.createTreeWalker(n, 4), t = null; while (w.nextNode()) t = w.currentNode; if (t) put(t, t.length - (t.parentElement.closest('pre') && /\n$/.test(t.data) ? 1 : 0)); else toStart(n); }
  function toStart(n) { while (n.firstChild && n.firstChild.nodeType === 1 && n.firstChild.localName !== 'br') n = n.firstChild; if (n.firstChild && n.firstChild.nodeType === 3) put(n.firstChild, 0); else put(n, 0); }
  function top(n) { while (n && n.parentNode !== root) n = n.parentNode; return n; }
  /* The line that this stands in: a cell, code, an item, a paragraph or a title. */
  function unit(n) {
    var e = n.nodeType === 1 ? n : n.parentElement, f = function (q) { var x = e && e.closest(q); return x && x !== root && root.contains(x) ? x : null; };
    var cell = f('td, th, pre'); if (cell) return cell;
    var p = f('p, h1, h2, h3, h4, h5, h6'), li = f('li'); if (li && (!p || !li.contains(p) || li.firstElementChild === p)) return li;
    return p || top(n);
  }
  /* Only the words of an item, without the list under it. */
  function own(u) { var r = document.createRange(); r.selectNodeContents(u); if (u.localName === 'li') { var sub = u.querySelector('ul, ol, pre, blockquote'); if (sub) r.setEndBefore(sub); } return r; }
  function empty(u) { return own(u).toString().split(ZERO).join('').trim() === ''; }
  function before(u) { var r = range(), a = own(u); a.setEnd(r.startContainer, r.startOffset); return a.toString().split(ZERO).join(''); }
  function after(u) { var r = range(), a = own(u); a.setStart(r.endContainer, r.endOffset); return a.toString().split(ZERO).join(''); }

  // ---- the way back
  function path(n) { var out = []; while (n !== root) { out.unshift(Array.prototype.indexOf.call(n.parentNode.childNodes, n)); n = n.parentNode; } return out; }
  function now() { var r = range(); return { nodes: kids(root).map(function (n) { var c = n.cloneNode(true); if (was.has(n)) was.set(c, was.get(n)); return c; }), at: r && [path(r.startContainer), r.startOffset] }; }
  function snap(kind) { var t = Date.now(); if (kind === 'type' && t - typed < 800) { typed = t; return; } typed = kind === 'type' ? t : 0; past.push(now()); if (past.length > 100) past.shift(); next = []; }
  function back(from, onto) {
    var s = from.pop(); if (!s) return; onto.push(now()); typed = 0; root.replaceChildren.apply(root, s.nodes);
    if (s.at) { var n = s.at[0].reduce(function (n, i) { return n && n.childNodes[i]; }, root); if (n) put(n, Math.min(s.at[1], n.nodeType === 3 ? n.length : n.childNodes.length)); } tell();
  }
  /* Changes the page and keeps the caret where it was, when that is still there. */
  function calm(f) { var r = range(), n = r && r.startContainer, o = r && r.startOffset, m = r && r.endContainer, q = r && r.endOffset; var out = f(); if (n && n !== root && n.nodeType === 3 && root.contains(n) && root.contains(m)) sel().setBaseAndExtent(n, Math.min(o, n.length), m, Math.min(q, m.nodeType === 3 ? m.length : m.childNodes.length)); return out; }
  function rename(e, tag) { var n = make(tag, kids(e)); if (was.has(e)) was.set(n, was.get(e)); e.replaceWith(n); return n; }

  /* What a browser leaves behind while you type and delete. */
  function tidy() {
    calm(function () {
      root.querySelectorAll('span, font').forEach(function (e) { e.replaceWith.apply(e, kids(e)); });
      root.querySelectorAll('[style]').forEach(function (e) { e.removeAttribute('style'); });
      root.querySelectorAll('b').forEach(function (e) { rename(e, 'strong'); }); root.querySelectorAll('i').forEach(function (e) { rename(e, 'em'); });
      root.querySelectorAll('ul, ol').forEach(function (e) { if (!e.querySelector('li')) e.remove(); });
      root.querySelectorAll('blockquote').forEach(function (e) { if (!e.children.length) { if (bare(e)) e.remove(); else e.replaceChildren(make('p', kids(e))); } });
      kids(root).forEach(function (n) { if (n.nodeType === 3 && !n.data.trim()) n.remove(); else if (n.nodeType === 3 || /^(BR|STRONG|EM|S|CODE|A)$/.test(n.tagName)) { var p = make('p'); n.replaceWith(p); p.append(n); } else if (n.localName === 'div' && !n.querySelector('table')) rename(n, 'p'); });
      if (!root.firstChild) { var p = make('p'); root.append(fill(p)); put(p, 0); }
      root.querySelectorAll('p, h2, h3, h4, h5, h6, li, td, th').forEach(fill);
    });
  }

  // ---- words
  function texts(r) { var w = document.createTreeWalker(root, 4), out = [], n; while ((n = w.nextNode())) if (r.intersectsNode(n) && !(n === r.endContainer && !r.endOffset) && !(n === r.startContainer && r.startOffset === n.length) && n.data.trim() && !n.parentElement.closest('pre')) out.push(n); return out; }
  function within(n, tag) { var e = (n.nodeType === 1 ? n : n.parentElement).closest(tag); return e && e !== root && root.contains(e) ? e : null; }
  function has(tag, r) { r = r || range(); if (!r) return false; if (r.collapsed) return !!within(r.startContainer, tag); var t = texts(r); return t.length > 0 && t.every(function (n) { return within(n, tag); }); }
  /* Cuts an element around a node, so that the node stands in one of its own, and takes that one away. */
  function free(n, e) {
    for (var one = n, up = n.parentNode; ; one = up, up = one.parentNode) {
      var tail = up.cloneNode(false), head = up.cloneNode(false);
      while (one.nextSibling) tail.append(one.nextSibling); while (up.firstChild !== one) head.append(up.firstChild);
      if (head.childNodes.length) up.before(head); if (tail.childNodes.length) up.after(tail);
      if (up === e) return up.replaceWith(one);
    }
  }
  function join(e) { root.querySelectorAll(e).forEach(function (x) { var n; while ((n = x.nextSibling) && n.nodeType === 1 && n.localName === x.localName && n.getAttribute('href') === x.getAttribute('href')) { x.append.apply(x, kids(n)); n.remove(); } }); }
  function form(tag, href) {
    var r = range(); if (!r || within(r.startContainer, 'pre')) return; snap();
    if (r.collapsed) {
      var e = within(r.startContainer, tag), t = document.createTextNode(ZERO);
      if (e) e.after(t); else r.insertNode(tag === 'a' ? t : make(tag, [t])); put(t, 1); return tell();
    }
    var s = r.startContainer, m = r.endContainer; if (m.nodeType === 3 && r.endOffset < m.length) m.splitText(r.endOffset); if (s.nodeType === 3 && r.startOffset) { var o = r.endOffset, same = s === m, cut = s.splitText(r.startOffset); if (same) r.setEnd(cut, cut.length); r.setStart(cut, 0); }
    var list = texts(r), all = list.every(function (n) { return within(n, tag); }); if (!list.length) return;
    list.forEach(function (n) {
      var e; while ((all || tag === 'a') && (e = within(n, tag))) free(n, e);
      if (tag === 'a' ? href : !all && !within(n, tag)) { var x = make(tag); if (href) { x.href = href; x.target = '_blank'; x.rel = 'noopener noreferrer'; } n.replaceWith(x); x.append(n); }
    });
    join(tag); var a = list[0], z = list[list.length - 1]; sel().setBaseAndExtent(a, 0, z, z.length); tell();
  }

  // ---- lines
  /* Takes an item out of its list. What it holds beside its words comes after it. */
  function out(li) {
    var list = li.parentNode, p = make('p'), rest = [], after_ = list.cloneNode(false); kids(li).forEach(function (n) { if (n.nodeType === 1 && /^(UL|OL|PRE|BLOCKQUOTE)$/.test(n.tagName)) rest.push(n); else if (n.localName === 'p' && !rest.length) p.append.apply(p, kids(n)); else (rest.length ? rest : p)[rest.length ? 'push' : 'append'](n); });
    while (li.nextSibling) after_.append(li.nextSibling);
    if (after_.children.length) list.after(after_); list.after.apply(list, [p].concat(rest)); li.remove(); if (!list.children.length) list.remove(); after_.removeAttribute('start');
    return fill(p);
  }
  function less(li) {
    var list = li.parentNode, up = list.parentNode; if (up.localName !== 'li') return false;
    if (li.nextSibling) { var sub = list.cloneNode(false); while (li.nextSibling) sub.append(li.nextSibling); li.append(sub); }
    up.after(li); if (!list.children.length) list.remove(); return true;
  }
  function more(li) { var prev = li.previousElementSibling; if (!prev) return false; var sub = prev.lastElementChild; if (!sub || !/^(UL|OL)$/.test(sub.tagName)) { sub = li.parentNode.cloneNode(false); sub.removeAttribute('start'); prev.append(sub); } sub.append(li); return true; }
  /* A line as a paragraph that stands by itself. */
  function alone(u) {
    if (u.localName === 'li') { while (u.parentNode.parentNode !== root && less(u)); var p = out(u); u = p; }
    if (u.localName === 'pre') { var lines = u.textContent.replace(/\n$/, '').split('\n'), all = []; lines.forEach(function (l, i) { if (i) all.push(make('br')); all.push(document.createTextNode(l)); }); var q = make('p', all); if (was.has(u)) was.set(q, was.get(u)); u.replaceWith(q); u = q; }
    else if (u.localName !== 'p') u = rename(u, 'p');
    var quote = u.parentNode; if (quote !== root && quote.localName === 'blockquote') { var tail = quote.cloneNode(false); while (u.nextSibling) tail.append(u.nextSibling); quote.after(u); if (tail.children.length) u.after(tail); if (!quote.children.length) quote.remove(); }
    return fill(u);
  }
  function merge(list) { [list.previousElementSibling, list.nextElementSibling].forEach(function (o, i) { if (!o || o.localName !== list.localName) return; if (i) { list.append.apply(list, kids(o)); o.remove(); } else { o.append.apply(o, kids(list)); list.remove(); list = o; } }); return list; }
  function turn(tag, u, start) {
    u = u || unit(range().startContainer); if (!u || /^T[DH]$/.test(u.tagName) || !/^(LI|P|H[1-6]|PRE)$/.test(u.tagName)) return;
    calm(function () {
      var p = alone(u), end = null, blank = empty(p);
      if (/^h\d$/.test(tag)) end = rename(p, tag);
      else if (tag === 'ul' || tag === 'ol') { var li = make('li', kids(p)), list = make(tag, [li]); if (start > 1) list.setAttribute('start', start); p.replaceWith(list); merge(list); end = li; }
      else if (tag === 'blockquote') { var q = make('blockquote'); p.replaceWith(q); q.append(p); end = p; }
      else if (tag === 'pre') { p.querySelectorAll('br').forEach(function (b) { b.replaceWith('\n'); }); var t = document.createTextNode(p.textContent.split(ZERO).join('').replace(/\n*$/, '') + '\n'), pre = make('pre', [make('code', [t])]); p.replaceWith(pre); put(t, t.length - 1); return; }
      else if (tag === 'hr' || tag === 'table') {
        var row = function (c) { return make('tr', [0, 1, 2].map(function () { return fill(make(c)); })); }, it = tag === 'hr' ? make('hr') : make('div', [make('table', [make('thead', [row('th')]), make('tbody', [row('td'), row('td')])])]);
        if (tag === 'table') { it.className = 'in-table-wrap'; it.firstChild.className = 'in-table'; }
        if (blank) p.before(it); else { p.after(it); }
        if (tag === 'table') { if (blank && p.nextSibling) p.remove(); put(it.querySelector('th'), 0); } else if (!blank) { var n = fill(make('p')); it.after(n); put(n, 0); } else put(p, 0);
        return;
      } else end = p;
      fill(end); if (blank) put(end, 0);
    });
  }
  function enter() {
    var r = range(); if (!r.collapsed) { document.execCommand('delete'); tidy(); r = range(); }
    var u = unit(r.startContainer), tag = u.localName;
    if (tag === 'pre') {
      if (/\n$/.test(before(u)) && !after(u).trim()) { var code = u.querySelector('code') || u; code.textContent = code.textContent.replace(/\n+$/, '') + '\n'; var n = fill(make('p')); u.after(n); return put(n, 0); }
      return type('\n');
    }
    if (tag === 'td' || tag === 'th') return down(u);
    if (!/^(li|p|h\d)$/.test(tag)) return;
    if (empty(u) && tag === 'li' && !u.querySelector('ul, ol')) { if (!less(u)) u = out(u); return put(u, 0); }
    if (empty(u) && u.parentNode.localName === 'blockquote') return put(alone(u), 0);
    if (/^h/.test(tag) && !before(u) && !empty(u)) { u.before(fill(make('p'))); return; }
    var t = document.createRange(); t.selectNodeContents(u); t.setStart(r.startContainer, r.startOffset); var last = /^h/.test(tag) && !after(u).trim(), two = make(last ? 'p' : tag); two.append(t.extractContents());
    two.querySelectorAll('strong, em, s, code, a, p').forEach(function (e) { if (!e.textContent) e.remove(); });
    u.after(two); fill(u); fill(two); if (tag === 'li' && !two.firstChild) fill(two); toStart(two); near(two);
  }
  function type(t) {
    var r = range(); r.deleteContents(); var n = r.startContainer, code = within(n, 'pre') && (within(n, 'code') || within(n, 'pre')); if (n.nodeType !== 3) { var x = document.createTextNode(''); r.insertNode(x); n = x; r.setStart(n, 0); }
    var at = r.startOffset; n.insertData(at, t); put(n, at + t.length);
    // Code ends with a line of its own, or its last empty line could not be seen.
    if (code && !after(code)) code.append('\n');
  }
  function near(n) { if (n.scrollIntoView) n.scrollIntoView({ block: 'nearest' }); }
  /* The cell under this one. After the last one you are out of the table. */
  function down(cell) { var rows = cell.closest('table').rows, r = rows[cell.parentNode.rowIndex + 1]; if (r) return toEnd(r.cells[cell.cellIndex]); leave(top(cell)); }
  function leave(block) { var n = block.nextElementSibling; if (!n) { n = fill(make('p')); block.after(n); } toStart(n); }
  /* Backspace where a line begins. False when there is nothing special to do. */
  function erase() {
    var r = range(); if (!r.collapsed) return false; var u = unit(r.startContainer), tag = u.localName; if (/^t[dh]$/.test(tag)) return !before(u); if (before(u)) return false;
    if (tag === 'li') { if (!less(u)) u = out(u); toStart(u); return true; }
    if (tag !== 'p' || u.parentNode.localName === 'blockquote' && !u.previousElementSibling) { toStart(alone(u)); return true; }
    var prev = u.previousElementSibling; if (!prev) return u.parentNode === root;
    if (prev.localName === 'hr') { prev.remove(); return true; }
    if (/^(PRE|DIV)$/.test(prev.tagName)) { if (empty(u)) { u.remove(); toEnd(prev.localName === 'pre' ? prev.querySelector('code') || prev : prev.querySelector('tr:last-child td:last-child, tr:last-child th:last-child') || prev); } return true; }
    while (/^(UL|OL|BLOCKQUOTE)$/.test(prev.tagName) || prev.localName === 'li' && prev.lastElementChild && /^(UL|OL|P)$/.test(prev.lastElementChild.tagName)) prev = prev.lastElementChild;
    if (prev.lastChild && prev.lastChild.localName === 'br') prev.lastChild.remove();
    var seam = document.createTextNode(ZERO); prev.append(seam); if (!empty(u)) prev.append.apply(prev, kids(u)); u.remove(); put(seam, 1); return true;
  }
  /* What you typed may be a sign for something: `# `, `- `, `**bold**`. */
  function sign(data) {
    var r = range(); if (!r || !r.collapsed || r.startContainer.nodeType !== 3) return; var u = unit(r.startContainer), t = before(u), m, n = r.startContainer, at = r.startOffset;
    if (within(n, 'code') || within(n, 'pre')) return;
    var tag = u.localName === 'p' && u.parentNode === root && !u.querySelector('br + *') && (data === ' ' && (m = /^(#{1,3}|[-*+]|\d{1,4}[.)]|>)\s$/.exec(t)) ? m[1][0] === '#' ? 'h' + (m[1].length + 1) : m[1] === '>' ? 'blockquote' : /\d/.test(m[1]) ? 'ol' : 'ul' : t === '```' ? 'pre' : t === '---' && empty(u) === false && !after(u) ? 'hr' : null);
    if (tag) { snap(); var a = own(u); a.setEnd(n, at); a.deleteContents(); fill(u); if (empty(u)) put(u, 0); else toStart(u); return turn(tag, u, m && parseInt(m[1], 10)); }
    var left = n.data.slice(0, at), k = { '*': [[/\*\*([^\s*](?:[^*]*[^\s*])?)\*\*$/, 'strong'], [/(?:^|[^*])\*([^\s*](?:[^*]*[^\s*])?)\*$/, 'em', 1]], '_': [[/__([^\s_](?:[^_]*[^\s_])?)__$/, 'strong'], [/(?:^|[^\w_])_([^\s_](?:[^_]*[^\s_])?)_$/, 'em', 1]], '`': [[/`([^`]+)`$/, 'code']], '~': [[/~~([^\s~](?:[^~]*[^\s~])?)~~$/, 's']], ')': [[/\[([^\[\]]+)\]\((https?:\/\/[^\s()]+)\)$/, 'a']] }[data] || [];
    k.some(function (f) {
      var m = f[0].exec(left); if (!m || f[2] && left.slice(0, at - m[1].length - 2).slice(-1) === data) return false; snap();
      var size = f[2] ? m[1].length + 2 : m[0].length, mid = n.splitText(at - size), rest = mid.splitText(size), e = make(f[1], [m[1]]); if (m[2]) { e.href = m[2]; e.target = '_blank'; e.rel = 'noopener noreferrer'; }
      mid.replaceWith(e); rest.insertData(0, ZERO); put(rest, 1); return true;
    });
  }
  function paste(text, read) {
    var r = range(); if (!r || !text) return; snap(); var u = unit(r.startContainer), url = /^https?:\/\/\S+$/.test(text.trim()) && text.trim();
    if (url && !r.collapsed && !within(r.startContainer, 'pre')) { past.pop(); return form('a', url); }
    if (!r.collapsed) { document.execCommand('delete'); tidy(); r = range(); u = unit(r.startContainer); }
    if (u.localName === 'pre' || within(r.startContainer, 'code')) { type(u.localName === 'pre' ? text.replace(/\r\n?/g, '\n') : text.replace(/\s+/g, ' ')); return tell(); }
    var all = drawn(read(text)), cell = /^t[dh]$/.test(u.localName); if (!all.length) { type(/\n/.test(text) ? ' ' : text); return tell(); }
    if (cell || all.length === 1 && all[0].localName === 'p') {
      var bits = cell ? [document.createTextNode(text.trim().replace(/\s+/g, ' '))] : kids(all[0]), end = document.createTextNode(ZERO), f = document.createDocumentFragment();
      // Room before and after a word is lost when it is read as Markdown.
      if (!cell && /^[ \t]/.test(text)) f.append(' '); f.append.apply(f, bits); if (!cell && /[ \t]$/.test(text)) f.append(' '); f.append(end); r.insertNode(f); put(end, 1);
    } else {
      var here = top(u); if (after(u).trim() && here === u) { enter(); u.after.apply(u, all); } else here.after.apply(here, all);
      if (here === u && empty(u)) u.remove(); toEnd(all[all.length - 1]);
    }
    tidy(); tell();
  }
  function clip() { var f = make('div', [range().cloneContents()]), u = unit(range().startContainer); if (u.localName === 'pre') return null; return f; }
  return { snap: snap, tidy: tidy, turn: turn, form: form, has: has, within: within, unit: unit, top: top, before: before, after: after, empty: empty, enter: enter, erase: erase, sign: sign, paste: paste, more: more, less: less, down: down, leave: leave, type: type, range: range, put: put, toStart: toStart, toEnd: toEnd, clip: clip, was: was, fill: fill, near: near,
    undo: function () { back(past, next); }, redo: function () { back(next, past); }, forget: function () { past = []; next = []; was.clear(); } };
}

function Document(p) {
  var sheet = useRef(null), box = useRef(null), base = useRef(null), last = useRef(null), given = useRef(null), ed = useRef(null), now = useRef(p), late = useRef(0), bar = useState(null), list = useState(null), grip = useState(null), url = useState(null), held = useRef(null), press = useRef(false), drop = useState(null), id = R.useId(); now.current = p;
  // Other words than those that came from here are drawn anew.
  // The same ones as at the last draw are not new: the app has not drawn what you wrote yet, and it would take the caret away.
  // What was not told yet belonged to the ones before.
  var other = given.current !== p.text; given.current = p.text;
  if (other && last.current !== p.text) { clearTimeout(late.current); late.current = 0; last.current = p.text; base.current = { text: p.text, blocks: p.read(p.text), n: base.current ? base.current.n + 1 : 0 }; }
  var gen = base.current.n, live = !!p.edits && !p.picking, slash = list[0], menu = slash ? TURNS.filter(function (t) { return (t[1] + ' ' + (t[3] || '')).toLowerCase().indexOf(slash.q) >= 0; }) : [], state = useRef({}); state.current = { slash: slash, menu: menu, live: live, url: url[0] };
  function mark(range) { if (!window.CSS || !CSS.highlights || !window.Highlight) return; if (range) CSS.highlights.set('in-chosen', new window.Highlight(range)); else CSS.highlights.delete('in-chosen'); }
  function on(n) { var was = sheet.current && sheet.current.querySelector(':scope > [data-on]'); if (was) was.removeAttribute('data-on'); if (n) n.setAttribute('data-on', ''); }
  /* One part as text: as it was written, when nobody changed it. */
  function part(n) { var i = ed.current.was.get(n), b = i && base.current.blocks[i.at]; return b && i.html === n.innerHTML && i.tag === n.localName ? b.text : now.current.write(n); }
  function flush() {
    if (!late.current) return; clearTimeout(late.current); late.current = 0; if (!sheet.current) return;
    var used = {}, out = kids(sheet.current).filter(function (n) { return n.nodeType === 1; }).map(function (n) { var i = ed.current.was.get(n), twice = i && used[i.at]; if (i) used[i.at] = true; return { text: part(n), was: i && !twice ? i.at : -1, kept: !!i && i.tag === n.localName }; }).filter(function (x) { return x.text; });
    var t = now.current.join(base.current.text, out); if (t !== last.current) { last.current = t; now.current.onChange(t); }
  }
  function tell() { clearTimeout(late.current); late.current = setTimeout(flush, 250); }
  useLayoutEffect(function () {
    var root = sheet.current, e = ed.current = editor(root, tell);
    // Inside a text, code is no place of its own to go to.
    root.querySelectorAll('pre').forEach(function (n) { n.removeAttribute('tabindex'); });
    kids(root).forEach(function (n, i) { if (base.current.blocks.length) e.was.set(n, { at: i, html: n.innerHTML, tag: n.localName }); });
    bar[1](null); list[1](null); grip[1](null);
    return function () { late.current && flush(); };
  }, [gen]);
  useLayoutEffect(function () {
    var root = sheet.current; root.contentEditable = live ? 'true' : 'false'; root.spellcheck = live;
    var a = live ? { role: 'textbox', 'aria-multiline': 'true', 'aria-label': p.label } : { role: 'article', 'aria-label': p.label }; ['role', 'aria-multiline', 'aria-label'].forEach(function (k) { if (a[k]) root.setAttribute(k, a[k]); else root.removeAttribute(k); });
    if (p.picking) root.tabIndex = 0; else root.removeAttribute('tabindex'); hint();
  }, [live, !!p.picking, gen, p.label]);
  useEffect(function () { if (p.picking) sheet.current.focus({ preventScroll: true }); }, [p.picking]);
  useEffect(function () { if (p.begin && live) { sheet.current.focus({ preventScroll: true }); ed.current.toStart(sheet.current); } }, [!!p.begin && live, gen]);
  useEffect(function () { if (!p.keep) { on(null); mark(null); } }, [p.keep]);
  useEffect(function () { function away() { flush(); } window.addEventListener('pagehide', away); return function () { window.removeEventListener('pagehide', away); mark(null); }; }, []);
  /* An empty line says what you can do there. */
  function hint() {
    var root = sheet.current; if (!root) return; var r = ed.current && ed.current.range(), u = r && document.activeElement === root && ed.current.unit(r.startContainer), first = root.childNodes.length === 1 && root.firstElementChild;
    if (!u && first && first.localName === 'p') u = first; root.querySelectorAll('[data-hint]').forEach(function (n) { if (n !== u) n.removeAttribute('data-hint'); });
    if (!u || !root.contains(u) || u === root) return; var says = !live ? 'Nothing is written here yet' : u.localName === 'p' ? 'Write, or press / for more' : /^h/.test(u.localName) ? 'Title' : null;
    if (says && ed.current.empty(u)) u.setAttribute('data-hint', says); else u.removeAttribute('data-hint');
  }
  /* What you can do with the words that you marked. */
  function look() {
    var r = ed.current.range(), t = r && !r.collapsed && r.toString().trim(); if (press.current || state.current.url !== null) return;
    if (!t || now.current.picking) return bar[1](null); var a = r.getBoundingClientRect(); if (!a.width) return bar[1](null);
    bar[1]({ x: a.left + a.width / 2, y: a.top, under: a.bottom, has: FORMS.map(function (f) { return ed.current.has(f[0], r); }), code: !!ed.current.within(r.startContainer, 'pre') });
  }
  function did(x) { ed.current.tidy(); tell(); hint(); if (x !== false) look(); }
  useEffect(function () {
    var root = sheet.current, e = ed.current;
    function spot(n, at) { var c = document.createRange(); c.setStart(n, at); c.setEnd(n, at + 1); var b = c.getBoundingClientRect(); return { x: b.left, y: b.bottom, over: b.top }; }
    function moved() { var r = e.range(); hint(); look(); if (state.current.slash && (!r || r.startContainer !== state.current.slash.node || r.startOffset <= state.current.slash.at)) list[1](null); }
    function soon(x) { if (!state.current.live) return; var k = x.inputType; if (/^history/.test(k)) { x.preventDefault(); e[k === 'historyUndo' ? 'undo' : 'redo'](); return; } if (/^format|Drop$|ByDrag$/.test(k)) { x.preventDefault(); return; } e.snap(/^(insertText|insertCompositionText|deleteContentBackward)$/.test(k) && e.range() && e.range().collapsed ? 'type' : ''); }
    function typed(x) {
      if (!state.current.live) return; if (!x.isComposing && x.inputType === 'insertText' && x.data) e.sign(x.data.slice(-1)); e.tidy(); tell(); hint();
      var r = e.range(), s = state.current.slash; if (!r || r.startContainer.nodeType !== 3) return list[1](null); var n = r.startContainer, o = r.startOffset;
      if (!s && x.data === '/' && !e.within(n, 'pre, code, td, th') && /(^|\s)\/$/.test(e.before(e.unit(n)))) { list[1](Object.assign({ node: n, at: o - 1, q: '', i: 0 }, spot(n, o - 1))); }
      else if (s) { var q = n === s.node && n.data[s.at] === '/' && o > s.at ? n.data.slice(s.at + 1, o).toLowerCase() : null; list[1](q === null || q.length > 20 ? null : Object.assign({}, s, { q: q, i: 0 })); }
    }
    function cut(x, away) { var r = e.range(); if (!r || r.collapsed) return; var f = e.clip(); if (f) { x.preventDefault(); x.clipboardData.setData('text/plain', now.current.write(f).trim() || r.toString()); } if (away && f) { e.snap(); document.execCommand('delete'); did(); } }
    function copy(x) { cut(x, false); } function take(x) { if (state.current.live) cut(x, true); }
    function paste(x) { if (!state.current.live) return; x.preventDefault(); e.paste(x.clipboardData.getData('text/plain'), now.current.read); hint(); }
    function not(x) { x.preventDefault(); } function up() { press.current = false; setTimeout(function () { if (sheet.current) look(); }, 0); } function away() { flush(); hint(); }
    // What lies over the words goes along with them.
    function scrolled() { look(); list[1](function (s) { return s && s.node.isConnected && s.at < s.node.length ? Object.assign({}, s, spot(s.node, s.at)) : null; }); }
    var all = [[root, 'beforeinput', soon], [root, 'input', typed], [root, 'copy', copy], [root, 'cut', take], [root, 'paste', paste], [root, 'dragstart', not], [root, 'drop', not], [root, 'blur', away], [root, 'focus', hint], [document, 'selectionchange', moved], [document, 'pointerup', up], [document, 'scroll', scrolled, true]];
    all.forEach(function (a) { a[0].addEventListener(a[1], a[2], a[3]); }); return function () { all.forEach(function (a) { a[0].removeEventListener(a[1], a[2], a[3]); }); };
  }, [gen]);

  function take(t) { var s = state.current.slash, e = ed.current; e.snap(); s.node.deleteData(s.at, s.q.length + 1); e.put(s.node, s.at); var u = e.unit(s.node); e.fill(u); if (e.empty(u)) e.put(u, 0); e.turn(t[0], u); list[1](null); did(); }
  function key(x) {
    var e = ed.current, k = x.key, cmd = x.metaKey || x.ctrlKey, s = state.current.slash, r = e.range(), stop = function () { x.preventDefault(); x.stopPropagation(); };
    if (x.nativeEvent.isComposing) return;
    if (p.picking) {
      var all = kids(sheet.current), at = all.indexOf(sheet.current.querySelector(':scope > [data-on]'));
      if (k === 'Escape') { stop(); p.onPiece(null); } else if (k === 'ArrowDown' || k === 'ArrowUp') { stop(); pick(all[Math.max(0, Math.min(all.length - 1, at + (k === 'ArrowDown' ? 1 : -1)))]); } else if (k === 'Enter' && at >= 0) { stop(); pick(all[at], true); }
      return;
    }
    if (!live || !r) return;
    if (s && menu.length) { if (k === 'ArrowDown' || k === 'ArrowUp') { stop(); return list[1](Object.assign({}, s, { i: (s.i + (k === 'ArrowDown' ? 1 : -1) + menu.length) % menu.length })); } if (k === 'Enter' || k === 'Tab') { stop(); return take(menu[s.i]); } }
    if (k === 'Escape') { stop(); if (s) list[1](null); else sheet.current.blur(); return; }
    if (cmd && !x.altKey) {
      var c = k.toLowerCase(); if (c === 'z') { stop(); e[x.shiftKey ? 'redo' : 'undo'](); return hint(); } if (c === 'y') { stop(); e.redo(); return hint(); }
      var f = !x.shiftKey && FORMS.filter(function (f) { return f[3] && f[3].toLowerCase() === c; })[0]; if (f) { stop(); if (f[0] === 'a') ask(); else { e.form(f[0]); look(); } } return;
    }
    var u = e.unit(r.startContainer), cell = u && /^T[DH]$/.test(u.tagName);
    if (k === 'Enter' && !x.shiftKey) { stop(); e.snap(); e.enter(); did(); }
    else if (k === 'Enter' && u.localName === 'pre') { stop(); e.snap(); e.type('\n'); did(); }
    else if (k === 'Enter' && cell) stop();
    else if (k === 'Backspace' && r.collapsed) { e.snap('type'); if (e.erase()) { stop(); did(); } }
    else if (k === 'Tab' && cell) { var cells = u.closest('table').querySelectorAll('th, td'), i = Array.prototype.indexOf.call(cells, u) + (x.shiftKey ? -1 : 1); if (i < 0) return; stop(); if (cells[i]) return e.toEnd(cells[i]); e.snap(); var row = u.parentNode.cloneNode(true); row.querySelectorAll('td, th').forEach(function (d) { d.replaceChildren(); e.fill(d); }); var body = u.closest('table').tBodies[0]; if (u.localName === 'th') return e.leave(e.top(u)); body.append(row); e.put(row.cells[0], 0); did(); }
    else if (k === 'Tab' && u.localName === 'li') { stop(); e.snap(); var n = r.startContainer, o = r.startOffset; if (x.shiftKey ? e.less(u) : e.more(u)) { e.put(n, o); did(); } }
    else if (k === 'Tab' && u.localName === 'pre' && !x.shiftKey) { stop(); e.snap(); e.type('  '); did(); }
    else if (k === 'ArrowDown' && !x.shiftKey && (u.localName === 'pre' ? !e.top(u).nextElementSibling && !/\n./.test(e.after(u)) : cell && u.parentNode === u.closest('table').rows[u.closest('table').rows.length - 1])) { stop(); e.leave(e.top(u)); hint(); }
  }
  /* Asks for an address, for the words that you marked. */
  function ask() { var r = ed.current.range(); if (!r || r.collapsed) return; held.current = r.cloneRange(); mark(held.current); var a = ed.current.within(r.startContainer, 'a'); if (!bar[0]) { var b = r.getBoundingClientRect(); bar[1]({ x: b.left + b.width / 2, y: b.top, under: b.bottom, has: [] }); } url[1](a ? a.href : ''); }
  function answer(yes) { var u = url[0].trim(), r = held.current; url[1](null); state.current.url = null; mark(null); sheet.current.focus({ preventScroll: true }); getSelection().removeAllRanges(); getSelection().addRange(r); if (!yes) return look(); if (u && !/^[a-z]+:/i.test(u)) u = 'https://' + u; if (!u || /^https?:\/\/[^\s]+$/i.test(u)) ed.current.form('a', u); look(); }
  function about() { var r = ed.current.range(), f = r && ed.current.clip(); if (!r) return; on(null); mark(r.cloneRange()); bar[1](null); p.onPiece({ text: (f && p.write(f) || r.toString()).trim().slice(0, 4000), go: true }); }
  function pick(n, go) { if (!n) return; on(n); mark(null); if (n.scrollIntoView) n.scrollIntoView({ block: 'nearest' }); p.onPiece({ text: part(n).slice(0, 4000), go: go }); }
  function click(x) {
    var a = x.target.closest && x.target.closest('a'), root = sheet.current;
    if (p.picking) { x.preventDefault(); if (root.contains(x.target) && x.target !== root) pick(ed.current.top(x.target), true); return; }
    if (a && live && root.contains(a) && (x.metaKey || x.ctrlKey)) { x.preventDefault(); window.open(a.href, '_blank', 'noopener'); }
  }
  function down(x) {
    press.current = root_(x.target); if (!live || x.button || x.target.closest('.in-doc-grip, .in-menu')) return;
    // Under the last line you go on writing.
    var root = sheet.current, end = root.lastElementChild; if (press.current || x.clientY < end.getBoundingClientRect().bottom) return;
    x.preventDefault(); root.focus({ preventScroll: true }); if (end.localName !== 'p' || !ed.current.empty(end)) { end = ed.current.fill(document.createElement('p')); root.append(end); } ed.current.put(end, 0); hint();
  }
  function root_(n) { return !!sheet.current && sheet.current.contains(n); }

  // ---- a part as a whole
  function over(x) {
    if (!live || drop[0] || x.pointerType === 'touch' || x.target.closest && x.target.closest('.in-doc-grip')) return; var all = kids(sheet.current), n = all.filter(function (n) { var b = n.getBoundingClientRect(); return x.clientY >= b.top - 6 && x.clientY <= b.bottom + 6; })[0];
    if (n && (!grip[0] || grip[0].n !== n || grip[0].y !== n.offsetTop)) grip[1]({ n: n, y: n.offsetTop, tall: n.localName === 'hr' ? 0 : Math.min(n.offsetHeight, parseFloat(getComputedStyle(n).lineHeight) || 24) });
  }
  function act(f) { return function () { var n = grip[0].n; if (!n.isConnected) return; ed.current.snap(); f(n); did(false); grip[1](null); }; }
  function lift(x) {
    if (x.button) return; var n = grip[0].n, from = x.clientY, moved = false, spot = null;
    function move(y) { if (!moved && Math.abs(y.clientY - from) < 5) return; moved = true; y.preventDefault(); var all = kids(sheet.current), i = all.findIndex(function (o) { var b = o.getBoundingClientRect(); return y.clientY < b.top + b.height / 2; }); spot = i < 0 ? all.length : i; drop[1]({ n: n, y: i < 0 ? all[all.length - 1].offsetTop + all[all.length - 1].offsetHeight + 6 : all[i].offsetTop - 8 }); n.setAttribute('data-lifted', ''); }
    function end() {
      window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', end); window.removeEventListener('pointercancel', end); n.removeAttribute('data-lifted'); drop[1](null); if (!moved) return;
      // The press that ends a move opens nothing.
      function hush(c) { c.stopPropagation(); } window.addEventListener('click', hush, true); setTimeout(function () { window.removeEventListener('click', hush, true); }, 0);
      var to = kids(sheet.current)[spot] || null; if (to !== n && n.nextSibling !== to) { ed.current.snap(); sheet.current.insertBefore(n, to); did(false); } grip[1](null);
    }
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', end); window.addEventListener('pointercancel', end);
  }
  var g = grip[0], can = g && /^(P|H[1-6]|PRE)$/.test(g.n.tagName), items = !g ? [] : (can ? [{ heading: 'Turn into' }].concat(TURNS.slice(0, 8).map(function (t) { return { label: t[1], icon: t[2], checked: g.n.localName === t[0] ? true : undefined, onSelect: act(function (n) { ed.current.turn(t[0], n); }) }; }), '-') : []).concat([
    p.onPiece && { label: 'Write to the agent about it', icon: 'message-square', onSelect: function () { pick(g.n, true); } },
    { label: 'Move up', icon: 'arrow-up', disabled: !g.n.previousElementSibling, onSelect: act(function (n) { n.previousElementSibling.before(n); }) }, { label: 'Move down', icon: 'arrow-down', disabled: !g.n.nextElementSibling, onSelect: act(function (n) { n.nextElementSibling.after(n); }) }, { label: 'Take away', icon: 'trash-2', danger: true, onSelect: act(function (n) { n.remove(); }) }].filter(Boolean));
  function hold(x) { x.preventDefault(); }
  var b = bar[0], wide = window.innerWidth, side = b && box.current ? Math.max(0, box.current.parentNode.getBoundingClientRect().left) : 0; if (side + 232 > wide) side = 0;
  return h('div', { className: cx('in-doc', live && 'is-live', p.picking && 'is-picking'), onPointerDown: down, onPointerMove: over, onPointerLeave: function () { if (!drop[0] && !(box.current && box.current.querySelector('.in-doc-grip [aria-expanded="true"]'))) grip[1](null); } },
    h('div', { ref: box, className: 'in-doc-words', onKeyDown: key, onClick: click },
      h(Sheet, { key: gen, at: sheet, blocks: base.current.blocks }),
      live && g && h('div', { className: 'in-doc-grip', style: { top: g.y, height: Math.max(g.tall, 20) }, onPointerDownCapture: function (x) { var t = x.target.closest('button'); if (t && !x.target.closest('.in-menu')) lift(x); }, onKeyDown: function (x) { x.stopPropagation(); } }, h(Menu, { label: 'This part', trigger: h(IconButton, { icon: 'grip-vertical', label: 'Move this part, or press for more' }), items: items })),
      drop[0] && h('div', { className: 'in-doc-drop', style: { top: drop[0].y } })),
    b && h('div', { role: 'toolbar', 'aria-label': 'What you marked', className: cx('in-doc-bar', b.y > 60 && 'is-over'), style: { left: Math.max(side + 116, Math.min(b.x, wide - 116)), top: b.y > 60 ? b.y - 8 : b.under + 8 }, onPointerDown: function (x) { x.stopPropagation(); }, onKeyDown: function (x) { x.stopPropagation(); } },
      url[0] !== null ? h('form', { onSubmit: function (x) { x.preventDefault(); answer(true); } }, h('input', { 'aria-label': 'Address', autoFocus: true, placeholder: 'Address of the page', value: url[0], onChange: function (x) { url[1](x.target.value); }, onKeyDown: function (x) { if (x.key === 'Escape') { x.preventDefault(); answer(false); } } }), h(IconButton, { icon: 'check', label: 'Set the link', type: 'submit' }))
        : h(R.Fragment, null, live && !b.code && FORMS.map(function (f, i) { return h(IconButton, { key: f[0], icon: f[2], label: f[1], 'aria-pressed': !!b.has[i], onMouseDown: hold, onClick: function () { if (f[0] === 'a') ask(); else { ed.current.form(f[0]); look(); } } }); }), p.onPiece && h(IconButton, { icon: 'message-square', label: 'Write to the agent', onMouseDown: hold, onClick: about }))),
    slash && menu.length > 0 && h('div', { role: 'listbox', id: id, 'aria-label': 'What comes here', className: 'in-menu in-doc-slash', style: Object.assign({ left: Math.min(slash.x, wide - 240) }, window.innerHeight - slash.y > 340 ? { top: slash.y + 4 } : { bottom: window.innerHeight - slash.over + 4 }), onMouseDown: hold, onPointerDown: function (x) { x.stopPropagation(); } }, menu.map(function (t, i) { return h('div', { key: t[0], role: 'option', 'aria-selected': i === slash.i, className: cx('in-menu-item', i === slash.i && 'is-on'), onClick: function () { take(t); } }, h('span', { className: 'in-menu-mark' }, h(Icon, { name: t[2], size: 14 })), h('span', { className: 'in-menu-name' }, t[1])); })),
    h('span', { role: 'status', className: 'in-heard' }, slash && menu[slash.i] ? menu[slash.i][1] : ''));
}

/* Things that lie where you put them, on a ground without an end.
   screens: { id, title, src, x, y, w, h }. notes: { id, text, who, x, y }. arrows: [from, to]. picked: the id of the one you chose.
   onPick(id or null), onMove(id, x, y), onNote({ id, text, x, y }) without an id for a new one, onDrop(id). Without onMove it can only be looked at. What they give back may be a promise; when that fails, the thing goes back.
   picking: you choose a part of a screen, and onPiece(id, piece) hears it as in Frame; keep: the id of the screen where the mark stays. tools: more for the bar at the bottom. */
function Screen(p) { var ref = useRef(null); usePieces(ref, p); return h('iframe', { ref: ref, title: p.title, src: p.src, sandbox: 'allow-scripts', tabIndex: p.picking ? 0 : -1, loading: 'lazy' }); }
var NOTE = 208, LINE = 20, KEYS = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] };
function noteLines(text) { return Math.min(14, Math.max(3, text.split('\n').reduce(function (n, l) { return n + Math.max(1, Math.ceil(l.length / 24)); }, 0))); }
function Canvas(p) {
  var box = useRef(null), eye = useState(null), at = useState({}), words = useState({}), fresh = useState(null), ends = useRef(null), timers = useRef({}), now = useRef({});
  var still = !p.onMove, view = eye[0] || { x: 0, y: 0, z: 1 }, notes = (p.notes || []).concat(fresh[0] ? [fresh[0]] : []);
  function placed(o, w, tall) { var a = at[0][o.id]; return { x: a ? a[0] : o.x, y: a ? a[1] : o.y, w: w, h: tall }; }
  /* Without onMove you can only look. But what you are writing when that begins, you can finish. */
  function text(n) { return words[0][n.id] === undefined ? n.text : words[0][n.id]; }
  var rects = {};
  (p.screens || []).forEach(function (s) { rects[s.id] = placed(s, s.w, s.h); });
  notes.forEach(function (n) { rects[n.id] = placed(n, NOTE, 48 + LINE * noteLines(text(n))); });
  now.current = { rects: rects, view: view };

  // What was kept needs no copy here.
  useEffect(function () {
    function kept(same) { return function (o) { var n = {}, ids = Object.keys(o); ids.forEach(function (id) { if (!same(id, o[id])) n[id] = o[id]; }); return Object.keys(n).length === ids.length ? o : n; }; }
    var all = {}; (p.screens || []).concat(p.notes || []).forEach(function (t) { all[t.id] = t; });
    if (!ends.current) at[1](kept(function (id, a) { return all[id] && all[id].x === a[0] && all[id].y === a[1]; }));
    words[1](kept(function (id, t) { return all[id] && all[id].text === t && !(document.activeElement && document.activeElement.closest('[data-note="' + id + '"]')); }));
  });
  function fit() {
    var all = Object.keys(rects).map(function (k) { return rects[k]; }), b = box.current.getBoundingClientRect();
    if (!all.length || !b.width) return eye[1]({ x: 40, y: 60, z: 1 });
    var l = Math.min.apply(null, all.map(function (r) { return r.x; })), t = Math.min.apply(null, all.map(function (r) { return r.y; })), w = Math.max.apply(null, all.map(function (r) { return r.x + r.w; })) - l, d = Math.max.apply(null, all.map(function (r) { return r.y + r.h; })) - t;
    // Room above for the titles, and under it for the bar.
    var z = Math.min(1, Math.max(.05, Math.min((b.width - 64) / w, (b.height - 124) / d)));
    eye[1]({ z: z, x: (b.width - w * z) / 2 - l * z, y: 48 + (b.height - 124 - d * z) / 2 - t * z });
  }
  useLayoutEffect(function () { fit(); }, []);
  /* Zooms around a point of the box, so that what is there stays there. */
  function zoom(by, x, y) {
    var b = box.current.getBoundingClientRect(); if (x === undefined) { x = b.width / 2; y = b.height / 2; }
    eye[1](function (v) { v = v || view; var z = Math.min(4, Math.max(.05, v.z * by)), k = z / v.z; return { z: z, x: x - (x - v.x) * k, y: y - (y - v.y) * k }; });
  }
  function roll(e) {
    var m = e.mode ? 20 : 1;
    if (e.zoom) zoom(Math.exp(-e.dy * m * .01), e.x, e.y);
    else eye[1](function (v) { v = v || view; return { z: v.z, x: v.x - (e.side && !e.dx ? e.dy : e.dx) * m, y: v.y - (e.side && !e.dx ? 0 : e.dy) * m }; });
  }
  /* While you choose, the pointer is in the screen, so the screen tells of the wheel. Its points are its own. */
  function rolled(id) { return function (d) { var r = now.current.rects[id], v = now.current.view, num = function (x) { return isFinite(x) ? Number(x) : 0; }; roll({ x: v.x + (r.x + num(d.x)) * v.z, y: v.y + (r.y + num(d.y)) * v.z, dx: num(d.dx), dy: num(d.dy), mode: d.mode, zoom: d.zoom, side: d.side }); }; }
  useEffect(function () {
    var el = box.current;
    function wheel(e) {
      // A long note scrolls by itself.
      if (e.target.tagName === 'TEXTAREA' && document.activeElement === e.target && !e.ctrlKey) return;
      e.preventDefault(); var b = el.getBoundingClientRect();
      roll({ x: e.clientX - b.left, y: e.clientY - b.top, dx: e.deltaX, dy: e.deltaY, mode: e.deltaMode, zoom: e.ctrlKey || e.metaKey, side: e.shiftKey });
    }
    // React listens passively, and then the page would zoom too.
    el.addEventListener('wheel', wheel, { passive: false });
    return function () { el.removeEventListener('wheel', wheel); if (ends.current) ends.current(); };
  }, []);
  function drag(e, move, done) {
    if (e.button) return;
    if (ends.current) ends.current();
    var x = e.clientX, y = e.clientY, moved = false;
    function go(m) { if (!moved && Math.abs(m.clientX - x) + Math.abs(m.clientY - y) < 4) return; moved = true; move(m.clientX - x, m.clientY - y); }
    function end() { window.removeEventListener('pointermove', go); window.removeEventListener('pointerup', end); window.removeEventListener('pointercancel', end); ends.current = null; if (moved && done) done(); }
    ends.current = end; window.addEventListener('pointermove', go); window.addEventListener('pointerup', end); window.addEventListener('pointercancel', end);
  }
  function forget(set, id) { set(function (o) { var n = Object.assign({}, o); delete n[id]; return n; }); }
  function tell(give, back) { if (give && give.then) give.then(null, back); }
  function put(id, x, y) { at[1](function (o) { var n = Object.assign({}, o); n[id] = [Math.round(x), Math.round(y)]; now.current.rects[id] = Object.assign({}, now.current.rects[id], { x: n[id][0], y: n[id][1] }); return n; }); }
  function keep(id) { if (id === 'new') return; var a = now.current.rects[id]; tell(p.onMove(id, a.x, a.y), function () { forget(at[1], id); }); }
  /* What moves a thing: its title, and the thing itself. */
  function hold(id) { return function (e) {
    if (e.button) return;
    e.stopPropagation(); p.onPick && p.onPick(id);
    var r = rects[id], z = view.z;
    if (!still) drag(e, function (dx, dy) { put(id, r.x + dx / z, r.y + dy / z); }, function () { keep(id); });
  }; }
  function keys(id) { return function (e) {
    var k = KEYS[e.key]; if (!k || still || e.metaKey || e.ctrlKey || e.altKey) return;
    e.preventDefault(); p.onPick && p.onPick(id);
    var r = now.current.rects[id], n = e.shiftKey ? 5 : 1; put(id, r.x + k[0] * n, r.y + k[1] * n);
    // One move, however often you press.
    clearTimeout(timers.current[id]); timers.current[id] = setTimeout(function () { keep(id); }, 500);
  }; }
  function add() {
    var b = box.current.getBoundingClientRect(); forget(at[1], 'new'); forget(words[1], 'new');
    fresh[1]({ id: 'new', who: 'You', text: '', x: Math.round((b.width / 2 - view.x) / view.z - NOTE / 2), y: Math.round((b.height / 2 - view.y) / view.z - 60) });
  }
  useEffect(function () { if (fresh[0]) { var el = box.current.querySelector('[data-note="new"] textarea'); if (el) el.focus({ preventScroll: true }); } }, [fresh[0]]);
  function write(n) { return function () {
    var t = text(n), id = n.id, r = now.current.rects[id];
    if (id === 'new' && !t.trim()) return fresh[1](null);
    if (t === n.text) return forget(words[1], id);
    if (!t.trim()) return tell(p.onDrop(id), function () { forget(words[1], id); });
    var give = p.onNote({ id: id === 'new' ? null : id, text: t, x: r.x, y: r.y });
    if (id === 'new' && give && give.then) give.then(function () { fresh[1](null); }, function () {}); else if (id === 'new') fresh[1](null);
    // Words that were not kept stay, so that you can try again.
  }; }

  function arrow(a, i) {
    var f = rects[a[0]], t = rects[a[1]]; if (!f || !t) return null;
    var aside = t.x >= f.x + f.w ? 1 : t.x + t.w <= f.x ? -1 : 0, d, e, x1, y1, x2, y2, m, g = 8;
    if (aside) { x1 = aside > 0 ? f.x + f.w + g : f.x - g; x2 = aside > 0 ? t.x - g : t.x + t.w + g; y1 = f.y + f.h / 2; y2 = t.y + t.h / 2; m = (x1 + x2) / 2; d = 'M' + x1 + ' ' + y1 + 'C' + m + ' ' + y1 + ' ' + m + ' ' + y2 + ' ' + x2 + ' ' + y2; e = 'M' + (x2 - 10 * aside) + ' ' + (y2 - 7) + 'L' + x2 + ' ' + y2 + 'L' + (x2 - 10 * aside) + ' ' + (y2 + 7); }
    else { var down = t.y >= f.y ? 1 : -1; x1 = f.x + f.w / 2; x2 = t.x + t.w / 2; y1 = down > 0 ? f.y + f.h + g : f.y - g; y2 = down > 0 ? t.y - g : t.y + t.h + g; m = (y1 + y2) / 2; d = 'M' + x1 + ' ' + y1 + 'C' + x1 + ' ' + m + ' ' + x2 + ' ' + m + ' ' + x2 + ' ' + y2; e = 'M' + (x2 - 7) + ' ' + (y2 - 10 * down) + 'L' + x2 + ' ' + y2 + 'L' + (x2 + 7) + ' ' + (y2 - 10 * down); }
    return h('path', { key: i, d: d + e });
  }
  function named(id) { var s = (p.screens || []).filter(function (x) { return x.id === id; })[0]; if (s) return s.title; var n = notes.filter(function (x) { return x.id === id; })[0]; return n ? 'the note “' + n.text + '”' : id; }
  function spot(id) { var r = rects[id]; return { left: r.x, top: r.y, width: r.w, height: r.h }; }
  return h('section', { ref: box, className: cx('in-canvas', p.picking && 'is-picking'), 'aria-label': p.label || 'Board', onPointerDown: function (e) { if (e.target.closest('.in-canvas-tools, .in-canvas-thing')) return; p.onPick && p.onPick(null); var v = view; drag(e, function (dx, dy) { eye[1]({ z: v.z, x: v.x + dx, y: v.y + dy }); }); } },
    h('div', { className: 'in-canvas-plane', style: { '--z': view.z, transform: 'translate(' + view.x + 'px,' + view.y + 'px) scale(' + view.z + ')', visibility: eye[0] ? undefined : 'hidden' } },
      h('svg', { 'aria-hidden': true, width: 1, height: 1 }, (p.arrows || []).map(arrow)),
      (p.screens || []).map(function (s) { return h('div', { key: s.id, className: cx('in-canvas-thing in-canvas-screen', p.picked === s.id && 'is-on'), style: spot(s.id), onPointerDown: hold(s.id) },
        h('button', { type: 'button', className: 'in-canvas-title', 'aria-pressed': p.picked === s.id, onKeyDown: keys(s.id), onClick: function () { p.onPick && p.onPick(s.id); } }, s.title),
        h(Screen, { title: s.title, src: s.src, picking: p.picking, keep: p.keep === s.id, wider: p.wider, z: view.z, onWheel: rolled(s.id), onPiece: function (x) { p.onPiece && p.onPiece(s.id, x); } })); }),
      notes.map(function (n) { return h('div', { key: n.id, 'data-note': n.id, className: cx('in-canvas-thing in-canvas-note', p.picked === n.id && 'is-on'), style: spot(n.id) },
        h('div', { className: 'in-canvas-note-top', onPointerDown: hold(n.id) }, h('button', { type: 'button', 'aria-label': 'Note by ' + n.who, 'aria-pressed': p.picked === n.id, onKeyDown: keys(n.id), onClick: function () { p.onPick && p.onPick(n.id); } }, n.who), !still && n.id !== 'new' && h('button', { type: 'button', className: 'in-canvas-drop', 'aria-label': 'Take this note away', onPointerDown: function (e) { e.stopPropagation(); }, onClick: function () { tell(p.onDrop(n.id)); } }, h(Icon, { name: 'x', size: 14 }))),
        h('textarea', { 'aria-label': 'Note', placeholder: 'Write a note', readOnly: still && n.id !== 'new' && words[0][n.id] === undefined, value: text(n), onFocus: function () { p.onPick && n.id !== 'new' && p.onPick(n.id); }, onChange: function (e) { var t = e.target.value; words[1](function (o) { var c = Object.assign({}, o); c[n.id] = t; return c; }); }, onBlur: write(n), onKeyDown: function (e) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); e.target.blur(); } } })); })),
    (p.arrows || []).length > 0 && h('ul', { className: 'in-heard', 'aria-label': 'Arrows' }, p.arrows.map(function (a, i) { return h('li', { key: i }, 'From ' + named(a[0]) + ' to ' + named(a[1])); })),
    h('div', { className: 'in-canvas-tools' }, h(IconButton, { icon: 'minus', label: 'Smaller', onClick: function () { zoom(1 / 1.25); } }), h('span', { className: 'in-canvas-size' }, Math.round(view.z * 100) + '%'), h(IconButton, { icon: 'plus', label: 'Larger', onClick: function () { zoom(1.25); } }), h(IconButton, { icon: 'rotate-ccw', label: 'Reset the view', onClick: fit }), !still && h(IconButton, { icon: 'sticky-note', label: 'Add a note', onClick: add }), p.tools));
}

export { Frame, Document, Canvas, Workspace, Composer, Pictures, Start, Unread, Shell };
