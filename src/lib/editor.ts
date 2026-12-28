import type { ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';

/** What a line can be turned into. */
export type Turn = 'p' | 'h2' | 'h3' | 'h4' | 'ul' | 'ol' | 'blockquote' | 'pre' | 'table' | 'hr';
/** The form that words can have. */
export type Form = 'strong' | 'em' | 's' | 'code' | 'a';
/** Where a part came from, and how it was then. */
type Was = { at: number; html: string; tag: string };
type Seen = { nodes: ChildNode[]; at: [number[], number] | null };

const ZERO = '\u200b';
const words = (t: string) => t.split(ZERO).join('');

export function make(tag: string, kids: readonly (Node | string)[] = []): HTMLElement { const e = document.createElement(tag); e.append(...kids); return e; }
export function kids(n: Node): HTMLElement[] { return [...n.childNodes] as HTMLElement[]; }
function bare(n: Node) { return words(n.textContent!).trim() === ''; }
const isText = (n: Node | null | undefined): n is Text => n?.nodeType === 3;
/** A part without words still needs a line to write on. */
function fill<E extends HTMLElement>(n: E): E { if (bare(n) && !n.querySelector('br, li, table, hr') && !/^(HR|TABLE|UL|OL)$/.test(n.tagName)) n.append(make('br')); return n; }
/** These parts as they are on the page. */
function drawn(blocks: readonly { view: ReactNode }[]): HTMLElement[] {
  const d = make('div'), root = createRoot(d);
  flushSync(() => root.render(blocks.map((b) => b.view)));
  const out = kids(d).map((n) => n.cloneNode(true) as HTMLElement);
  root.unmount();
  return out;
}

/** What you can do with the words on the page. It changes the page itself, and remembers how it was. */
export function editor(root: HTMLElement, tell: () => void) {
  let past: Seen[] = [], next: Seen[] = [], typed = 0;
  const was = new Map<Node, Was>();
  const sel = () => getSelection()!;
  function range(): Range | null { const s = sel(); return s.rangeCount && root.contains(s.getRangeAt(0).commonAncestorContainer) ? s.getRangeAt(0) : null; }
  function put(node: Node, at = 0) { sel().collapse(node, at); }
  function toEnd(n: Node) {
    const w = document.createTreeWalker(n, 4);
    let t: Text | null = null;
    while (w.nextNode()) t = w.currentNode as Text;
    if (t) put(t, t.length - (t.parentElement!.closest('pre') && /\n$/.test(t.data) ? 1 : 0)); else toStart(n);
  }
  function toStart(n: Node) {
    while (n.firstChild && n.firstChild.nodeType === 1 && (n.firstChild as Element).localName !== 'br') n = n.firstChild;
    put(isText(n.firstChild) ? n.firstChild : n, 0);
  }
  function top(n: Node | null): HTMLElement { while (n && n.parentNode !== root) n = n.parentNode; return n as HTMLElement; }
  /** The line that this stands in: a cell, code, an item, a paragraph or a title. */
  function unit(n: Node): HTMLElement {
    const e = n.nodeType === 1 ? n as Element : n.parentElement, find = (q: string) => { const x = e?.closest<HTMLElement>(q); return x && x !== root && root.contains(x) ? x : null; };
    const cell = find('td, th, pre');
    if (cell) return cell;
    const p = find('p, h1, h2, h3, h4, h5, h6'), li = find('li');
    if (li && (!p || !li.contains(p) || li.firstElementChild === p)) return li;
    return p || top(n) || root.firstElementChild as HTMLElement;
  }
  /** A caret that stands between two lines goes to the one that follows, or to the end of the last. */
  function settle() { const r = range(); if (!r || !r.collapsed || r.startContainer !== root) return; const n = root.childNodes[r.startOffset]; if (n) toStart(n); else if (root.lastChild) toEnd(root.lastChild); }
  /** Only the words of an item, without the list under it. */
  function own(u: HTMLElement) { const r = document.createRange(); r.selectNodeContents(u); if (u.localName === 'li') { const sub = u.querySelector('ul, ol, pre, blockquote'); if (sub) r.setEndBefore(sub); } return r; }
  function empty(u: HTMLElement) { return words(own(u).toString()).trim() === ''; }
  function before(u: HTMLElement) { const r = range()!, a = own(u); a.setEnd(r.startContainer, r.startOffset); return words(a.toString()); }
  function after(u: HTMLElement) { const r = range()!, a = own(u); a.setStart(r.endContainer, r.endOffset); return words(a.toString()); }

  // ---- the way back
  function path(n: Node) { const out: number[] = []; while (n !== root) { out.unshift(kids(n.parentNode!).indexOf(n as HTMLElement)); n = n.parentNode!; } return out; }
  function now(): Seen { const r = range(); return { nodes: kids(root).map((n) => { const c = n.cloneNode(true) as ChildNode; if (was.has(n)) was.set(c, was.get(n)!); return c; }), at: r && [path(r.startContainer), r.startOffset] }; }
  /** Remembers how it is. Typing that goes on is one step. */
  function snap(kind?: 'type' | '') { const t = Date.now(); if (kind === 'type' && t - typed < 800) { typed = t; return; } typed = kind === 'type' ? t : 0; past.push(now()); if (past.length > 100) past.shift(); next = []; }
  function back(from: Seen[], onto: Seen[]) {
    const s = from.pop();
    if (!s) return;
    onto.push(now()); typed = 0; root.replaceChildren(...s.nodes);
    if (s.at) { const n = s.at[0].reduce<Node | undefined>((n, i) => n?.childNodes[i], root); if (n) put(n, Math.min(s.at[1], isText(n) ? n.length : n.childNodes.length)); }
    tell();
  }
  /** Changes the page and keeps the caret where it was, when that is still there. */
  function calm(change: () => void) {
    const r = range(), n = r?.startContainer, o = r?.startOffset, m = r?.endContainer, q = r?.endOffset;
    change();
    if (n && m && n !== root && isText(n) && root.contains(n) && root.contains(m)) sel().setBaseAndExtent(n, Math.min(o!, n.length), m, Math.min(q!, isText(m) ? m.length : m.childNodes.length));
  }
  function rename(e: HTMLElement, tag: string) { const n = make(tag, kids(e)); if (was.has(e)) was.set(n, was.get(e)!); e.replaceWith(n); return n; }

  /** What a browser leaves behind while you type and delete. */
  function tidy() {
    const each = (q: string, f: (e: HTMLElement) => void) => root.querySelectorAll<HTMLElement>(q).forEach(f);
    calm(() => {
      each('span, font', (e) => e.replaceWith(...kids(e)));
      each('[style]', (e) => e.removeAttribute('style'));
      each('b', (e) => { rename(e, 'strong'); }); each('i', (e) => { rename(e, 'em'); });
      each('ul, ol', (e) => { if (!e.querySelector('li')) e.remove(); });
      each('blockquote', (e) => { if (!e.children.length) { if (bare(e)) e.remove(); else e.replaceChildren(make('p', kids(e))); } });
      kids(root).forEach((n) => {
        if (isText(n) && !(n as Text).data.trim()) n.remove();
        else if (isText(n) || /^(BR|STRONG|EM|S|CODE|A)$/.test(n.tagName)) { const p = make('p'); n.replaceWith(p); p.append(n); }
        else if (n.localName === 'div' && !n.querySelector('table')) rename(n, 'p');
      });
      if (!root.firstChild) { const p = make('p'); root.append(fill(p)); put(p, 0); }
      each('p, h2, h3, h4, h5, h6, li, td, th', fill);
    });
  }

  // ---- words
  function texts(r: Range) {
    const w = document.createTreeWalker(root, 4), out: Text[] = [];
    let n: Text | null;
    while ((n = w.nextNode() as Text | null)) if (r.intersectsNode(n) && !(n === r.endContainer && !r.endOffset) && !(n === r.startContainer && r.startOffset === n.length) && n.data.trim() && !n.parentElement!.closest('pre')) out.push(n);
    return out;
  }
  function within(n: Node, tag: string): HTMLElement | null { const e = (n.nodeType === 1 ? n as Element : n.parentElement!).closest<HTMLElement>(tag); return e && e !== root && root.contains(e) ? e : null; }
  function has(tag: Form, r: Range | null = range()) { if (!r) return false; if (r.collapsed) return !!within(r.startContainer, tag); const t = texts(r); return t.length > 0 && t.every((n) => within(n, tag)); }
  /** Cuts an element around a node, so that the node stands in one of its own, and takes that one away. */
  function free(n: ChildNode, e: Element) {
    for (let one = n, up = n.parentNode as Element; ; one = up, up = one.parentNode as Element) {
      const tail = up.cloneNode(false) as Element, head = up.cloneNode(false) as Element;
      while (one.nextSibling) tail.append(one.nextSibling);
      while (up.firstChild !== one) head.append(up.firstChild!);
      if (head.childNodes.length) up.before(head);
      if (tail.childNodes.length) up.after(tail);
      if (up === e) return up.replaceWith(one);
    }
  }
  function join(tag: string) {
    root.querySelectorAll(tag).forEach((x) => {
      let n: Element | null;
      while ((n = x.nextSibling as Element | null) && n.nodeType === 1 && n.localName === x.localName && n.getAttribute('href') === x.getAttribute('href')) { x.append(...kids(n)); n.remove(); }
    });
  }
  function link(e: HTMLElement, href: string) { const a = e as HTMLAnchorElement; a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; }
  function form(tag: Form, href?: string) {
    const r = range();
    if (!r || within(r.startContainer, 'pre')) return;
    snap();
    if (r.collapsed) {
      const e = within(r.startContainer, tag), t = document.createTextNode(ZERO);
      if (e) e.after(t); else r.insertNode(tag === 'a' ? t : make(tag, [t]));
      put(t, 1); return tell();
    }
    const s = r.startContainer, m = r.endContainer;
    if (isText(m) && r.endOffset < m.length) m.splitText(r.endOffset);
    if (isText(s) && r.startOffset) { const same = s === m, cut = s.splitText(r.startOffset); if (same) r.setEnd(cut, cut.length); r.setStart(cut, 0); }
    const list = texts(r), all = list.every((n) => within(n, tag));
    if (!list.length) return;
    list.forEach((n) => {
      let e: HTMLElement | null;
      while ((all || tag === 'a') && (e = within(n, tag))) free(n, e);
      if (tag === 'a' ? href : !all && !within(n, tag)) { const x = make(tag); if (href) link(x, href); n.replaceWith(x); x.append(n); }
    });
    join(tag);
    const z = list[list.length - 1]!;
    sel().setBaseAndExtent(list[0]!, 0, z, z.length); tell();
  }

  // ---- lines
  /** Takes an item out of its list. What it holds beside its words comes after it. */
  function out(li: HTMLElement) {
    const list = li.parentNode as HTMLElement, p = make('p'), rest: HTMLElement[] = [], tail = list.cloneNode(false) as HTMLElement;
    kids(li).forEach((n) => {
      if (n.nodeType === 1 && /^(UL|OL|PRE|BLOCKQUOTE)$/.test(n.tagName)) rest.push(n);
      else if (n.localName === 'p' && !rest.length) p.append(...kids(n));
      else if (rest.length) rest.push(n);
      else p.append(n);
    });
    while (li.nextSibling) tail.append(li.nextSibling);
    if (tail.children.length) list.after(tail);
    list.after(p, ...rest); li.remove();
    if (!list.children.length) list.remove();
    tail.removeAttribute('start');
    return fill(p);
  }
  function less(li: HTMLElement) {
    const list = li.parentNode as HTMLElement, up = list.parentNode as HTMLElement;
    if (up.localName !== 'li') return false;
    if (li.nextSibling) { const sub = list.cloneNode(false) as HTMLElement; while (li.nextSibling) sub.append(li.nextSibling); li.append(sub); }
    up.after(li);
    if (!list.children.length) list.remove();
    return true;
  }
  function more(li: HTMLElement) {
    const prev = li.previousElementSibling;
    if (!prev) return false;
    let sub = prev.lastElementChild;
    if (!sub || !/^(UL|OL)$/.test(sub.tagName)) { sub = li.parentNode!.cloneNode(false) as Element; sub.removeAttribute('start'); prev.append(sub); }
    sub.append(li);
    return true;
  }
  /** A line as a paragraph that stands by itself. */
  function alone(u: HTMLElement) {
    if (u.localName === 'li') { while (u.parentNode!.parentNode !== root && less(u)); u = out(u); }
    if (u.localName === 'pre') {
      const q = make('p', u.textContent!.replace(/\n$/, '').split('\n').flatMap((l, i) => [...(i ? [make('br')] : []), document.createTextNode(l)]));
      if (was.has(u)) was.set(q, was.get(u)!);
      u.replaceWith(q); u = q;
    } else if (u.localName !== 'p') u = rename(u, 'p');
    const quote = u.parentNode as HTMLElement;
    if (quote !== root && quote.localName === 'blockquote') {
      const tail = quote.cloneNode(false) as HTMLElement;
      while (u.nextSibling) tail.append(u.nextSibling);
      quote.after(u);
      if (tail.children.length) u.after(tail);
      if (!quote.children.length) quote.remove();
    }
    return fill(u);
  }
  /** Lists of one kind beside each other are one. */
  function merge(list: HTMLElement) {
    [list.previousElementSibling, list.nextElementSibling].forEach((o, i) => {
      if (!o || o.localName !== list.localName) return;
      if (i) { list.append(...kids(o)); o.remove(); } else { o.append(...kids(list)); list.remove(); list = o as HTMLElement; }
    });
  }
  function turn(tag: Turn, u: HTMLElement | null = null, start?: number | null) {
    u ||= unit(range()!.startContainer);
    if (!u || /^T[DH]$/.test(u.tagName) || !/^(LI|P|H[1-6]|PRE)$/.test(u.tagName)) return;
    const line = u;
    calm(() => {
      const p = alone(line), blank = empty(p);
      let end = p;
      if (/^h\d$/.test(tag)) end = rename(p, tag);
      else if (tag === 'ul' || tag === 'ol') { const li = make('li', kids(p)), list = make(tag, [li]); if (start! > 1) list.setAttribute('start', String(start)); p.replaceWith(list); merge(list); end = li; }
      else if (tag === 'blockquote') { const q = make('blockquote'); p.replaceWith(q); q.append(p); }
      else if (tag === 'pre') {
        p.querySelectorAll('br').forEach((b) => b.replaceWith('\n'));
        const t = document.createTextNode(`${words(p.textContent!).replace(/\n*$/, '')}\n`);
        p.replaceWith(make('pre', [make('code', [t])])); put(t, t.length - 1); return;
      } else if (tag === 'hr') {
        const it = make('hr');
        if (blank) { p.before(it); put(p, 0); } else { p.after(it); const n = fill(make('p')); it.after(n); put(n, 0); }
        return;
      } else if (tag === 'table') {
        const row = (c: string) => make('tr', [0, 1, 2].map(() => fill(make(c)))), table = make('table', [make('thead', [row('th')]), make('tbody', [row('td'), row('td')])]), it = make('div', [table]);
        it.className = it.dataset.slot = 'in-table-wrap'; table.className = table.dataset.slot = 'in-table';
        if (blank) p.before(it); else p.after(it);
        if (blank && p.nextSibling) p.remove();
        put(it.querySelector('th')!, 0); return;
      }
      fill(end); if (blank) put(end, 0);
    });
  }
  function enter() {
    settle();
    let r = range()!;
    if (!r.collapsed) { document.execCommand('delete'); tidy(); settle(); r = range()!; }
    let u = unit(r.startContainer);
    const tag = u.localName;
    if (tag === 'pre') {
      if (/\n$/.test(before(u)) && !after(u).trim()) { const code = u.querySelector('code') || u; code.textContent = `${code.textContent!.replace(/\n+$/, '')}\n`; const n = fill(make('p')); u.after(n); return put(n, 0); }
      return type('\n');
    }
    if (tag === 'td' || tag === 'th') return down(u);
    if (!/^(li|p|h\d)$/.test(tag)) return;
    if (empty(u) && tag === 'li' && !u.querySelector('ul, ol')) { if (!less(u)) u = out(u); return put(u, 0); }
    if (empty(u) && (u.parentNode as Element).localName === 'blockquote') return put(alone(u), 0);
    if (/^h/.test(tag) && !before(u) && !empty(u)) { u.before(fill(make('p'))); return; }
    const t = document.createRange(); t.selectNodeContents(u); t.setStart(r.startContainer, r.startOffset);
    const last = /^h/.test(tag) && !after(u).trim(), two = make(last ? 'p' : tag); two.append(t.extractContents());
    two.querySelectorAll('strong, em, s, code, a, p').forEach((e) => { if (!e.textContent) e.remove(); });
    u.after(two); fill(u); fill(two);
    if (tag === 'li' && !two.firstChild) fill(two);
    toStart(two); near(two);
  }
  function type(t: string) {
    const r = range()!; r.deleteContents();
    let n = r.startContainer;
    const code = within(n, 'pre') && (within(n, 'code') || within(n, 'pre'));
    if (!isText(n)) { const x = document.createTextNode(''); r.insertNode(x); n = x; r.setStart(n, 0); }
    const at = r.startOffset; (n as Text).insertData(at, t); put(n, at + t.length);
    // Code ends with a line of its own, or its last empty line could not be seen.
    if (code && !after(code)) code.append('\n');
  }
  function near(n: Element) { n.scrollIntoView({ block: 'nearest' }); }
  /** The cell under this one. After the last one you are out of the table. */
  function down(cell: HTMLElement) { const c = cell as HTMLTableCellElement, r = c.closest('table')!.rows[(c.parentNode as HTMLTableRowElement).rowIndex + 1]; if (r) return toEnd(r.cells[c.cellIndex]!); leave(top(c)); }
  function leave(block: HTMLElement) { let n = block.nextElementSibling; if (!n) { n = fill(make('p')); block.after(n); } toStart(n); }
  /** Backspace where a line begins. False when there is nothing special to do. */
  function erase(): boolean {
    const r = range()!;
    if (!r.collapsed) return false;
    let u = unit(r.startContainer);
    const tag = u.localName;
    if (/^t[dh]$/.test(tag)) return !before(u);
    if (before(u)) return false;
    if (tag === 'li') { if (!less(u)) u = out(u); toStart(u); return true; }
    if (tag !== 'p' || (u.parentNode as Element).localName === 'blockquote' && !u.previousElementSibling) { toStart(alone(u)); return true; }
    let prev = u.previousElementSibling;
    if (!prev) return u.parentNode === root;
    if (prev.localName === 'hr') { prev.remove(); return true; }
    if (/^(PRE|DIV)$/.test(prev.tagName)) { if (empty(u)) { u.remove(); toEnd(prev.localName === 'pre' ? prev.querySelector('code') || prev : prev.querySelector('tr:last-child td:last-child, tr:last-child th:last-child') || prev); } return true; }
    while (/^(UL|OL|BLOCKQUOTE)$/.test(prev.tagName) || prev.localName === 'li' && prev.lastElementChild && /^(UL|OL|P)$/.test(prev.lastElementChild.tagName)) prev = prev.lastElementChild!;
    if ((prev.lastChild as Element | null)?.localName === 'br') prev.lastChild!.remove();
    const seam = document.createTextNode(ZERO); prev.append(seam);
    if (!empty(u)) prev.append(...kids(u));
    u.remove(); put(seam, 1); return true;
  }
  /** What a line begins with may be a sign for something. */
  function begun(u: HTMLElement, t: string, data: string): [Turn, number?] | null {
    const m = data === ' ' && /^(#{1,3}|[-*+]|\d{1,4}[.)]|>)\s$/.exec(t);
    if (m) { const s = m[1]!; return s[0] === '#' ? [`h${s.length + 1}` as Turn] : s === '>' ? ['blockquote'] : /\d/.test(s) ? ['ol', parseInt(s, 10)] : ['ul']; }
    return t === '```' ? ['pre'] : t === '---' && !empty(u) && !after(u) ? ['hr'] : null;
  }
  /** What you typed may be a sign for something: `# `, `- `, `**bold**`. */
  function sign(data: string) {
    const r = range();
    if (!r || !r.collapsed || !isText(r.startContainer)) return;
    const n = r.startContainer, u = unit(n), at = r.startOffset;
    if (within(n, 'code') || within(n, 'pre')) return;
    const to = u.localName === 'p' && u.parentNode === root && !u.querySelector('br + *') ? begun(u, before(u), data) : null;
    if (to) { snap(); const a = own(u); a.setEnd(n, at); a.deleteContents(); fill(u); if (empty(u)) put(u, 0); else toStart(u); return turn(to[0], u, to[1]); }
    const left = n.data.slice(0, at);
    (SIGNS[data] || []).some(([find, tag, single]) => {
      const m = find.exec(left);
      if (!m || single && left.slice(0, at - m[1]!.length - 2).slice(-1) === data) return false;
      snap();
      const size = single ? m[1]!.length + 2 : m[0].length, mid = n.splitText(at - size), rest = mid.splitText(size), e = make(tag, [m[1]!]);
      if (m[2]) link(e, m[2]);
      mid.replaceWith(e); rest.insertData(0, ZERO); put(rest, 1); return true;
    });
  }
  function paste(text: string, read: (text: string) => readonly { view: ReactNode }[]) {
    settle();
    let r = range();
    if (!r || !text) return;
    snap();
    let u = unit(r.startContainer);
    const url = /^https?:\/\/\S+$/.test(text.trim()) && text.trim();
    if (url && !r.collapsed && !within(r.startContainer, 'pre')) { past.pop(); return form('a', url); }
    if (!r.collapsed) { document.execCommand('delete'); tidy(); settle(); r = range()!; u = unit(r.startContainer); }
    if (u.localName === 'pre' || within(r.startContainer, 'code')) { type(u.localName === 'pre' ? text.replace(/\r\n?/g, '\n') : text.replace(/\s+/g, ' ')); return tell(); }
    const all = drawn(read(text)), cell = /^t[dh]$/.test(u.localName);
    if (!all.length) { type(/\n/.test(text) ? ' ' : text); return tell(); }
    if (cell || all.length === 1 && all[0]!.localName === 'p') {
      const bits: Node[] = cell ? [document.createTextNode(text.trim().replace(/\s+/g, ' '))] : kids(all[0]!), end = document.createTextNode(ZERO), f = document.createDocumentFragment();
      // Room before and after a word is lost when it is read as Markdown.
      if (!cell && /^[ \t]/.test(text)) f.append(' ');
      f.append(...bits);
      if (!cell && /[ \t]$/.test(text)) f.append(' ');
      f.append(end); r.insertNode(f); put(end, 1);
    } else {
      const here = top(u);
      if (after(u).trim() && here === u) { enter(); u.after(...all); } else here.after(...all);
      if (here === u && empty(u)) u.remove();
      toEnd(all[all.length - 1]!);
    }
    tidy(); tell();
  }
  /** What is marked, or nothing inside code. */
  function clip() { const r = range()!; return unit(r.startContainer).localName === 'pre' ? null : make('div', [r.cloneContents()]); }
  return {
    snap, settle, tidy, turn, form, has, within, unit, top, before, after, empty, enter, erase, sign, paste, more, less, leave, type, range, put, toStart, toEnd, clip, was, fill,
    undo() { back(past, next); }, redo() { back(next, past); },
  };
}

/** For the last letter typed: what to look for before it, and the form it gives. The third says that its sign is a single one. */
const SIGNS: Record<string, readonly (readonly [RegExp, Form, true?])[]> = {
  '*': [[/\*\*([^\s*](?:[^*]*[^\s*])?)\*\*$/, 'strong'], [/(?:^|[^*])\*([^\s*](?:[^*]*[^\s*])?)\*$/, 'em', true]],
  '_': [[/__([^\s_](?:[^_]*[^\s_])?)__$/, 'strong'], [/(?:^|[^\w_])_([^\s_](?:[^_]*[^\s_])?)_$/, 'em', true]],
  '`': [[/`([^`]+)`$/, 'code']],
  '~': [[/~~([^\s~](?:[^~]*[^\s~])?)~~$/, 's']],
  ')': [[/\[([^\[\]]+)\]\((https?:\/\/[^\s()]+)\)$/, 'a']],
};

export type Editor = ReturnType<typeof editor>;
