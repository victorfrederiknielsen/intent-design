import { createElement, memo, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent as Press, type ReactNode, type Ref } from 'react';
import { cx } from '../lib/cx';
import { editor, kids, type Editor, type Form, type Turn } from '../lib/editor';
import type { IconName } from '../lib/icons';
import { IconButton } from './button';
import { Icon } from './icon';
import { MD } from './markdown';
import { MENU, Menu, type MenuProps } from './menu';

/** One part of the words: a paragraph, a title, a list. */
export type DocumentBlock = { text: string; /** How it is read, with a key. */ view: ReactNode };

export type DocumentProps = {
  /** What it is, read out. */
  label?: string;
  /** The words. How they are kept is up to the app: it reads, writes and joins them. */
  text: string;
  /** The parts of a text. */
  read: (text: string) => readonly DocumentBlock[];
  /** The text of one part on the page. */
  write: (element: HTMLElement) => string;
  /** Puts parts together. was: which one of the text it came from, or -1. kept: it is still the same kind of part. */
  join: (text: string, parts: { text: string; was: number; kept: boolean }[]) => string;
  /** You can write. */
  edits?: boolean;
  /** While you do. */
  onChange?: (text: string) => void;
  /** Press a part, or Enter, to choose it. */
  picking?: boolean;
  /** What you chose, or null for “leave it”. go: you are done choosing. */
  onPiece?: (piece: { text: string; go?: boolean } | null) => void;
  /** The mark on what you chose stays. */
  keep?: boolean;
  /** Puts you in the words at once. */
  begin?: boolean;
  className?: string;
};

// The words stand in the middle, with room under the last line to go on. The column is as wide as Markdown has it.
// own measure max-w-[calc(var(--prose)*35)]: how long a line may be to write and read well, with room for the handles beside it.
const WORDS = 'in-doc-words relative mx-auto box-content max-w-[calc(var(--prose)*35)] px-in-6 pt-in-6 pb-in-12 max-md:px-in-4';
// own measure w-[calc(var(--unit)*5)]: a little less than the margin it stands in, so that its ground does not touch the words.
const HANDLE = 'h-in-6 w-[calc(var(--unit)*5)] cursor-grab touch-none text-in-ink-faint part-hover:text-in-ink';
const BAR = 'in-doc-bar fixed z-11 flex w-max cursor-default items-center gap-in-0.5 rounded-in-md border border-in-raised-edge bg-in-raised p-in-1 shadow-in-md';
const MARKED = 'part-aria-pressed:bg-in-fill part-aria-pressed:text-in-active-ink';
// own measure w-[calc(var(--unit)*64)]: most of an address can be read in it.
// own measure max-w-[60vw]: a share of the screen, so that its button also fits on a phone.
const ADDRESS = 'w-[calc(var(--unit)*64)] max-w-[60vw] border-0 bg-transparent px-in-2 py-0 outline-none placeholder:text-in-ink-faint placeholder:opacity-100';
// own measure w-[calc(var(--unit)*56)]: the longest name with its icon, and it still fits beside the words on a phone.
const SLASH = 'in-doc-slash fixed z-11 w-[calc(var(--unit)*56)] cursor-default';

const TURNS: readonly (readonly [Turn, string, IconName, string?])[] = [['p', 'Text', 'type'], ['h2', 'Large title', 'heading', 'heading 1'], ['h3', 'Title', 'heading', 'heading 2'], ['h4', 'Small title', 'heading', 'heading 3'], ['ul', 'List', 'list', 'bullets'], ['ol', 'Numbered list', 'list-ordered', '1.'], ['blockquote', 'Quote', 'text-quote', '>'], ['pre', 'Code', 'code', '```'], ['table', 'Table', 'table', 'rows columns'], ['hr', 'Line', 'minus', 'divider ---']];
/** The last one is its key. */
const FORMS: readonly (readonly [Form, string, IconName, string?])[] = [['strong', 'Bold', 'bold', 'b'], ['em', 'Italic', 'italic', 'i'], ['s', 'Strike out', 'strikethrough'], ['code', 'Code', 'code', 'e'], ['a', 'Link', 'link-2', 'k']];

type Spot = { x: number; /** Under it. */ y: number; over: number };
type Slash = Spot & { node: Text; at: number; q: string; i: number };
type Bar = { x: number; y: number; under: number; has: boolean[]; code?: boolean };
type Grip = { n: HTMLElement; y: number; tall: number };

function spot(n: Text, at: number): Spot { const c = document.createRange(); c.setStart(n, at); c.setEnd(n, at + 1); const b = c.getBoundingClientRect(); return { x: b.left, y: b.bottom, over: b.top }; }
function light(range: Range | null) { if (!window.CSS || !CSS.highlights || !window.Highlight) return; if (range) CSS.highlights.set('in-chosen', new Highlight(range)); else CSS.highlights.delete('in-chosen'); }

/** For a text without words. It is made without tags, as those in the words are Markdown's to style and not this part's. */
const EMPTY = createElement('p', null, createElement('br'));

/** React draws the words once and then leaves them to you. */
const Sheet = memo(function Sheet({ at, blocks }: { at: Ref<HTMLDivElement>; blocks: readonly DocumentBlock[] }) {
  // registry: .in-doc-md :where(s)
  return <div ref={at} data-slot="in-doc-md" className={cx(MD, 'in-doc-md max-w-none outline-none')}>{blocks.length ? blocks.map((b) => b.view) : EMPTY}</div>;
}, () => true);

/** Words that you read and write in the same place: what you type looks at once as it will be read, and nothing moves because you began. */
export function Document(p: DocumentProps) {
  const sheet = useRef<HTMLDivElement>(null), box = useRef<HTMLDivElement>(null), ed = useRef<Editor>(null!), id = useId();
  const base = useRef<{ text: string; blocks: readonly DocumentBlock[]; n: number } | null>(null), last = useRef<string | null>(null), given = useRef<string | null>(null);
  const [bar, setBar] = useState<Bar | null>(null), [slash, setSlash] = useState<Slash | null>(null), [grip, setGrip] = useState<Grip | null>(null), [url, setUrl] = useState<string | null>(null), [drop, setDrop] = useState<number | null>(null);
  const late = useRef<ReturnType<typeof setTimeout> | 0>(0), held = useRef<Range | null>(null), press = useRef(false), now = useRef(p);
  now.current = p;
  // Other words than those that came from here are drawn anew.
  // The same ones as at the last draw are not new: the app has not drawn what you wrote yet, and it would take the caret away.
  // What was not told yet belonged to the ones before.
  const other = given.current !== p.text;
  given.current = p.text;
  if (other && last.current !== p.text) { clearTimeout(late.current); late.current = 0; last.current = p.text; base.current = { text: p.text, blocks: p.read(p.text), n: base.current ? base.current.n + 1 : 0 }; }
  const { n: gen, blocks } = base.current!, live = !!p.edits && !p.picking, menu = slash ? TURNS.filter((t) => `${t[1]} ${t[3] || ''}`.toLowerCase().includes(slash.q)) : [];
  const state = useRef({ slash, live, url });
  state.current = { slash, live, url };

  function mark(n: Element | null) { sheet.current?.querySelector(':scope > [data-on]')?.removeAttribute('data-on'); n?.setAttribute('data-on', ''); }
  /** One part as text: as it was written, when nobody changed it. */
  function part(n: HTMLElement) { const i = ed.current.was.get(n), b = i && base.current!.blocks[i.at]; return b && i.html === n.innerHTML && i.tag === n.localName ? b.text : now.current.write(n); }
  function flush() {
    if (!late.current) return;
    clearTimeout(late.current); late.current = 0;
    if (!sheet.current) return;
    const used = new Set<number>(), out = kids(sheet.current).filter((n) => n.nodeType === 1).map((n) => { const i = ed.current.was.get(n), twice = i && used.has(i.at); if (i) used.add(i.at); return { text: part(n), was: i && !twice ? i.at : -1, kept: !!i && i.tag === n.localName }; }).filter((x) => x.text);
    const t = now.current.join(base.current!.text, out);
    if (t !== last.current) { last.current = t; now.current.onChange?.(t); }
  }
  function tell() { clearTimeout(late.current); late.current = setTimeout(flush, 250); }

  useLayoutEffect(() => {
    const root = sheet.current!, e = ed.current = editor(root, tell);
    // Inside a text, code is no place of its own to go to.
    root.querySelectorAll('pre').forEach((n) => n.removeAttribute('tabindex'));
    if (base.current!.blocks.length) kids(root).forEach((n, at) => { e.was.set(n, { at, html: n.innerHTML, tag: n.localName }); });
    setBar(null); setSlash(null); setGrip(null);
    return () => { if (late.current) flush(); };
  }, [gen]);
  useLayoutEffect(() => {
    const root = sheet.current!, a: Record<string, string | undefined> = live ? { role: 'textbox', 'aria-multiline': 'true', 'aria-label': p.label } : { role: 'article', 'aria-label': p.label };
    root.contentEditable = live ? 'true' : 'false'; root.spellcheck = live;
    for (const k of ['role', 'aria-multiline', 'aria-label']) if (a[k]) root.setAttribute(k, a[k]!); else root.removeAttribute(k);
    if (p.picking) root.tabIndex = 0; else root.removeAttribute('tabindex');
    hint();
  }, [live, !!p.picking, gen, p.label]);
  useEffect(() => { if (p.picking) sheet.current!.focus({ preventScroll: true }); }, [p.picking]);
  useEffect(() => { if (p.begin && live) { sheet.current!.focus({ preventScroll: true }); ed.current.toStart(sheet.current!); } }, [!!p.begin && live, gen]);
  useEffect(() => { if (!p.keep) { mark(null); light(null); } }, [p.keep]);
  useEffect(() => { const away = () => flush(); window.addEventListener('pagehide', away); return () => { window.removeEventListener('pagehide', away); light(null); }; }, []);

  /** An empty line says what you can do there. */
  function hint() {
    const root = sheet.current;
    if (!root) return;
    const e = ed.current, r = e?.range(), first = root.childNodes.length === 1 && root.firstElementChild as HTMLElement | null;
    let u = r && document.activeElement === root ? e.unit(r.startContainer) : null;
    if (!u && first && first.localName === 'p') u = first;
    root.querySelectorAll('[data-hint]').forEach((n) => { if (n !== u) n.removeAttribute('data-hint'); });
    if (!u || !root.contains(u) || u === root) return;
    const says = !live ? 'Nothing is written here yet' : u.localName === 'p' ? 'Write, or press / for more' : /^h/.test(u.localName) ? 'Title' : null;
    if (says && e.empty(u)) u.setAttribute('data-hint', says); else u.removeAttribute('data-hint');
  }
  /** What you can do with the words that you marked. */
  function look() {
    const e = ed.current, r = e.range();
    if (press.current || state.current.url !== null) return;
    if (!r || r.collapsed || !r.toString().trim() || now.current.picking) return setBar(null);
    const a = r.getBoundingClientRect();
    if (!a.width) return setBar(null);
    setBar({ x: a.left + a.width / 2, y: a.top, under: a.bottom, has: FORMS.map((f) => e.has(f[0], r)), code: !!e.within(r.startContainer, 'pre') });
  }
  function did(again = true) { ed.current.tidy(); tell(); hint(); if (again) look(); }

  useEffect(() => {
    const root = sheet.current!, e = ed.current, off = new AbortController(), signal = off.signal;
    function cut(x: ClipboardEvent, away: boolean) {
      const r = e.range();
      if (!r || r.collapsed) return;
      const f = e.clip();
      if (!f) return;
      x.preventDefault(); x.clipboardData!.setData('text/plain', now.current.write(f).trim() || r.toString());
      if (away) { e.snap(); document.execCommand('delete'); did(); }
    }
    root.addEventListener('beforeinput', (x) => {
      if (!state.current.live) return;
      const k = x.inputType;
      if (/^history/.test(k)) { x.preventDefault(); if (k === 'historyUndo') e.undo(); else e.redo(); return; }
      if (/^format|Drop$|ByDrag$/.test(k)) { x.preventDefault(); return; }
      e.snap(/^(insertText|insertCompositionText|deleteContentBackward)$/.test(k) && e.range()?.collapsed ? 'type' : '');
    }, { signal });
    root.addEventListener('input', (y) => {
      const x = y as InputEvent;
      if (!state.current.live) return;
      if (!x.isComposing && x.inputType === 'insertText' && x.data) e.sign(x.data.slice(-1));
      e.tidy(); tell(); hint();
      const r = e.range(), s = state.current.slash, n = r?.startContainer as Text | undefined;
      if (!r || !n || n.nodeType !== 3) return setSlash(null);
      const o = r.startOffset;
      if (s) { const q = n === s.node && n.data[s.at] === '/' && o > s.at ? n.data.slice(s.at + 1, o).toLowerCase() : null; setSlash(q === null || q.length > 20 ? null : { ...s, q, i: 0 }); }
      else if (x.data === '/' && !e.within(n, 'pre, code, td, th') && /(^|\s)\/$/.test(e.before(e.unit(n)))) setSlash({ node: n, at: o - 1, q: '', i: 0, ...spot(n, o - 1) });
    }, { signal });
    root.addEventListener('copy', (x) => cut(x, false), { signal });
    root.addEventListener('cut', (x) => { if (state.current.live) cut(x, true); }, { signal });
    root.addEventListener('paste', (x) => { if (!state.current.live) return; x.preventDefault(); e.paste(x.clipboardData!.getData('text/plain'), now.current.read); hint(); }, { signal });
    for (const k of ['dragstart', 'drop']) root.addEventListener(k, (x) => x.preventDefault(), { signal });
    root.addEventListener('blur', () => { flush(); hint(); }, { signal });
    root.addEventListener('focus', hint, { signal });
    document.addEventListener('selectionchange', () => { const r = e.range(), s = state.current.slash; hint(); look(); if (s && (!r || r.startContainer !== s.node || r.startOffset <= s.at)) setSlash(null); }, { signal });
    document.addEventListener('pointerup', () => { press.current = false; setTimeout(() => { if (sheet.current) look(); }, 0); }, { signal });
    // What lies over the words goes along with them.
    document.addEventListener('scroll', () => { look(); setSlash((s) => s && s.node.isConnected && s.at < s.node.length ? { ...s, ...spot(s.node, s.at) } : null); }, { capture: true, signal });
    return () => off.abort();
  }, [gen]);

  function take(t: Turn) { const s = state.current.slash!, e = ed.current; e.snap(); s.node.deleteData(s.at, s.q.length + 1); e.put(s.node, s.at); const u = e.unit(s.node); e.fill(u); if (e.empty(u)) e.put(u, 0); e.turn(t, u); setSlash(null); did(); }
  function choose(x: KeyboardEvent, stop: () => void) {
    const all = kids(sheet.current!), at = all.indexOf(sheet.current!.querySelector<HTMLElement>(':scope > [data-on]')!), k = x.key;
    if (k === 'Escape') { stop(); p.onPiece?.(null); }
    else if (k === 'ArrowDown' || k === 'ArrowUp') { stop(); pick(all[Math.max(0, Math.min(all.length - 1, at + (k === 'ArrowDown' ? 1 : -1)))]); }
    else if (k === 'Enter' && at >= 0) { stop(); pick(all[at], true); }
  }
  function key(x: KeyboardEvent) {
    const e = ed.current, k = x.key, s = state.current.slash, stop = () => { x.preventDefault(); x.stopPropagation(); };
    if (x.nativeEvent.isComposing) return;
    if (p.picking) return choose(x, stop);
    if (live) e.settle();
    const r = e.range();
    if (!live || !r) return;
    if (s && menu.length) {
      if (k === 'ArrowDown' || k === 'ArrowUp') { stop(); return setSlash({ ...s, i: (s.i + (k === 'ArrowDown' ? 1 : -1) + menu.length) % menu.length }); }
      if (k === 'Enter' || k === 'Tab') { stop(); return take(menu[s.i]![0]); }
    }
    if (k === 'Escape') { stop(); if (s) setSlash(null); else sheet.current!.blur(); return; }
    if ((x.metaKey || x.ctrlKey) && !x.altKey) {
      const c = k.toLowerCase(), f = !x.shiftKey && FORMS.find((f) => f[3] === c);
      if (c === 'z') { stop(); if (x.shiftKey) e.redo(); else e.undo(); return hint(); }
      if (c === 'y') { stop(); e.redo(); return hint(); }
      if (f) { stop(); if (f[0] === 'a') ask(); else { e.form(f[0]); look(); } }
      return;
    }
    const u = e.unit(r.startContainer), cell = u && /^T[DH]$/.test(u.tagName), table = cell ? u.closest('table')! : null;
    if (k === 'Enter' && !x.shiftKey) { stop(); e.snap(); e.enter(); did(); }
    else if (k === 'Enter' && u.localName === 'pre') { stop(); e.snap(); e.type('\n'); did(); }
    else if (k === 'Enter' && cell) stop();
    else if (k === 'Backspace' && r.collapsed) { e.snap('type'); if (e.erase()) { stop(); did(); } }
    else if (k === 'Tab' && table) {
      const cells = [...table.querySelectorAll<HTMLElement>('th, td')], i = cells.indexOf(u) + (x.shiftKey ? -1 : 1);
      if (i < 0) return;
      stop();
      if (cells[i]) return e.toEnd(cells[i]!);
      e.snap();
      if (u.localName === 'th') return e.leave(e.top(u));
      // After the last cell comes a new row.
      const row = u.parentNode!.cloneNode(true) as HTMLTableRowElement;
      row.querySelectorAll<HTMLElement>('td, th').forEach((d) => { d.replaceChildren(); e.fill(d); });
      table.tBodies[0]!.append(row); e.put(row.cells[0]!, 0); did();
    }
    else if (k === 'Tab' && u.localName === 'li') { stop(); e.snap(); const n = r.startContainer, o = r.startOffset; if (x.shiftKey ? e.less(u) : e.more(u)) { e.put(n, o); did(); } }
    else if (k === 'Tab' && u.localName === 'pre' && !x.shiftKey) { stop(); e.snap(); e.type('  '); did(); }
    else if (k === 'ArrowDown' && !x.shiftKey && (u.localName === 'pre' ? !e.top(u).nextElementSibling && !/\n./.test(e.after(u)) : table && u.parentNode === table.rows[table.rows.length - 1])) { stop(); e.leave(e.top(u)); hint(); }
  }
  /** Asks for an address, for the words that you marked. */
  function ask() {
    const r = ed.current.range();
    if (!r || r.collapsed) return;
    held.current = r.cloneRange(); light(held.current);
    const a = ed.current.within(r.startContainer, 'a') as HTMLAnchorElement | null;
    if (!bar) { const b = r.getBoundingClientRect(); setBar({ x: b.left + b.width / 2, y: b.top, under: b.bottom, has: [] }); }
    setUrl(a ? a.href : '');
  }
  function answer(yes: boolean) {
    const r = held.current!, s = getSelection()!;
    let to = url!.trim();
    setUrl(null); state.current.url = null; light(null);
    sheet.current!.focus({ preventScroll: true }); s.removeAllRanges(); s.addRange(r);
    if (!yes) return look();
    if (to && !/^[a-z]+:/i.test(to)) to = `https://${to}`;
    if (!to || /^https?:\/\/[^\s]+$/i.test(to)) ed.current.form('a', to);
    look();
  }
  function about() { const r = ed.current.range(), f = r && ed.current.clip(); if (!r) return; mark(null); light(r.cloneRange()); setBar(null); p.onPiece!({ text: (f && p.write(f) || r.toString()).trim().slice(0, 4000), go: true }); }
  function pick(n: HTMLElement | undefined, go?: boolean) { if (!n) return; mark(n); light(null); n.scrollIntoView({ block: 'nearest' }); p.onPiece?.({ text: part(n).slice(0, 4000), go }); }
  function click(x: MouseEvent) {
    const to = x.target as Element, a = to.closest('a'), root = sheet.current!;
    if (p.picking) { x.preventDefault(); if (root.contains(to) && to !== root) pick(ed.current.top(to), true); return; }
    if (a && live && root.contains(a) && (x.metaKey || x.ctrlKey)) { x.preventDefault(); window.open(a.href, '_blank', 'noopener'); }
  }
  function down(x: Press) {
    const root = sheet.current!, to = x.target as Element;
    press.current = root.contains(to);
    if (!live || x.button || to.closest('[data-slot=in-doc-grip], [data-slot=in-menu]')) return;
    // Under the last line you go on writing.
    let end = root.lastElementChild as HTMLElement;
    if (press.current || x.clientY < end.getBoundingClientRect().bottom) return;
    x.preventDefault(); root.focus({ preventScroll: true });
    if (end.localName !== 'p' || !ed.current.empty(end)) { end = ed.current.fill(document.createElement('p')); root.append(end); }
    ed.current.put(end, 0); hint();
  }

  // ---- a part as a whole
  function over(x: Press) {
    if (!live || drop !== null || x.pointerType === 'touch' || (x.target as Element).closest('[data-slot=in-doc-grip]')) return;
    const n = kids(sheet.current!).find((n) => { const b = n.getBoundingClientRect(); return x.clientY >= b.top - 6 && x.clientY <= b.bottom + 6; });
    if (n && (!grip || grip.n !== n || grip.y !== n.offsetTop)) setGrip({ n, y: n.offsetTop, tall: n.localName === 'hr' ? 0 : Math.min(n.offsetHeight, parseFloat(getComputedStyle(n).lineHeight) || 24) });
  }
  const act = (f: (n: HTMLElement) => void) => () => { const n = grip!.n; if (!n.isConnected) return; ed.current.snap(); f(n); did(false); setGrip(null); };
  function lift(x: Press) {
    if (x.button) return;
    const n = grip!.n, from = x.clientY;
    let moved = false, to: number | null = null;
    function move(y: PointerEvent) {
      if (!moved && Math.abs(y.clientY - from) < 5) return;
      moved = true; y.preventDefault();
      const all = kids(sheet.current!), i = all.findIndex((o) => { const b = o.getBoundingClientRect(); return y.clientY < b.top + b.height / 2; }), end = all[all.length - 1]!;
      to = i < 0 ? all.length : i; setDrop(i < 0 ? end.offsetTop + end.offsetHeight + 6 : all[i]!.offsetTop - 8); n.setAttribute('data-lifted', '');
    }
    function end() {
      window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', end); window.removeEventListener('pointercancel', end);
      n.removeAttribute('data-lifted'); setDrop(null);
      if (!moved) return;
      // The press that ends a move opens nothing.
      const hush = (c: Event) => c.stopPropagation();
      window.addEventListener('click', hush, true); setTimeout(() => window.removeEventListener('click', hush, true), 0);
      const before = kids(sheet.current!)[to!] || null;
      if (before !== n && n.nextSibling !== before) { ed.current.snap(); sheet.current!.insertBefore(n, before); did(false); }
      setGrip(null);
    }
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', end); window.addEventListener('pointercancel', end);
  }
  const items: MenuProps['items'][number][] = [];
  if (grip) {
    const n = grip.n;
    if (/^(P|H[1-6]|PRE)$/.test(n.tagName)) items.push({ heading: 'Turn into' }, ...TURNS.slice(0, 8).map((t) => ({ label: t[1], icon: t[2], checked: n.localName === t[0] ? true : undefined, onSelect: act((n) => ed.current.turn(t[0], n)) })), '-');
    if (p.onPiece) items.push({ label: 'Write to the agent about it', icon: 'message-square', onSelect: () => pick(n, true) });
    items.push({ label: 'Move up', icon: 'arrow-up', disabled: !n.previousElementSibling, onSelect: act((n) => n.previousElementSibling!.before(n)) }, { label: 'Move down', icon: 'arrow-down', disabled: !n.nextElementSibling, onSelect: act((n) => n.nextElementSibling!.after(n)) }, { label: 'Take away', icon: 'trash-2', danger: true, onSelect: act((n) => n.remove()) });
  }
  const hold = (x: MouseEvent) => x.preventDefault(), quiet = (x: { stopPropagation: () => void }) => x.stopPropagation(), wide = bar || slash ? window.innerWidth : 0;
  // The bar stays over the words, and off what is beside them.
  let side = bar && box.current ? Math.max(0, (box.current.parentNode as Element).getBoundingClientRect().left) : 0;
  // Half of the bar: the field for an address is wider than the buttons.
  const half = url !== null ? 152 : 116;
  if (side + 2 * half > wide) side = 0;
  return <div data-slot="in-doc" data-picking={p.picking || undefined} className={cx('in-doc shrink-0 grow bg-in-ground', live && 'cursor-text', p.className)} onPointerDown={down} onPointerMove={over} onPointerLeave={() => { if (drop === null && !box.current?.querySelector('[data-slot=in-doc-grip] [aria-expanded="true"]')) setGrip(null); }}>
    <div ref={box} data-slot="in-doc-words" className={WORDS} onKeyDown={key} onClick={click}>
      <Sheet key={gen} at={sheet} blocks={blocks} />
      {live && grip && <div data-slot="in-doc-grip" className="in-doc-grip absolute left-0 flex w-in-6 items-center justify-center" style={{ top: grip.y, height: Math.max(grip.tall, 20) }} onPointerDownCapture={(x) => { const t = x.target as Element; if (t.closest('button') && !t.closest('[data-slot=in-menu]')) lift(x); }} onKeyDown={quiet}><Menu label="This part" trigger={<IconButton icon="grip-vertical" label="Move this part, or press for more" className={HANDLE} />} items={items} /></div>}
      {drop !== null && <div data-slot="in-doc-drop" className="pointer-events-none absolute inset-x-in-6 h-in-0.5 bg-in-active" style={{ top: drop }} />}
    </div>
    {bar && <div role="toolbar" aria-label="What you marked" data-slot="in-doc-bar" className={cx(BAR, bar.y > 60 ? 'transform-[translate(-50%,-100%)]' : 'transform-[translateX(-50%)]')} style={{ left: Math.max(side + half, Math.min(bar.x, wide - half)), top: bar.y > 60 ? bar.y - 8 : bar.under + 8 }} onPointerDown={quiet} onKeyDown={quiet}>
      {url !== null ? <form data-slot="in-doc-link" className="flex" onSubmit={(x) => { x.preventDefault(); answer(true); }}><input data-slot="in-doc-address" className={ADDRESS} aria-label="Address" autoFocus placeholder="Address of the page" value={url} onChange={(x) => setUrl(x.target.value)} onKeyDown={(x) => { if (x.key === 'Escape') { x.preventDefault(); answer(false); } }} /><IconButton icon="check" label="Set the link" type="submit" /></form>
        : <>{live && !bar.code && FORMS.map((f, i) => <IconButton key={f[0]} icon={f[2]} label={f[1]} className={MARKED} aria-pressed={!!bar.has[i]} onMouseDown={hold} onClick={() => { if (f[0] === 'a') ask(); else { ed.current.form(f[0]); look(); } }} />)}{p.onPiece && <IconButton icon="message-square" label="Write to the agent" onMouseDown={hold} onClick={about} />}</>}
    </div>}
    {slash && menu.length > 0 && <div role="listbox" id={id} aria-label="What comes here" data-slot="in-doc-slash" className={cx(MENU.box, MENU.list, SLASH)} style={{ left: Math.min(slash.x, wide - 240), ...(window.innerHeight - slash.y > 340 ? { top: slash.y + 4 } : { bottom: window.innerHeight - slash.over + 4 }) }} onMouseDown={hold} onPointerDown={quiet}>
      {menu.map((t, i) => <div key={t[0]} role="option" aria-selected={i === slash.i} data-slot="in-menu-item" className={cx(MENU.item, i === slash.i && MENU.on)} onClick={() => take(t[0])}><span data-slot="in-menu-mark" className={MENU.mark}><Icon name={t[2]} size={14} /></span><span data-slot="in-menu-name" className={MENU.name}>{t[1]}</span></div>)}
    </div>}
    <span role="status" data-slot="in-heard" className="in-heard sr-only">{slash && menu[slash.i] ? menu[slash.i]![1] : ''}</span>
  </div>;
}
