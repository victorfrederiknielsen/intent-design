import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type Dispatch, type KeyboardEvent, type PointerEvent as Press, type ReactNode, type SetStateAction } from 'react';
import { cx } from '../lib/cx';
import { usePieces, type Piece, type Picking, type Wheel } from '../lib/pieces';
import { IconButton } from './button';
import { Icon } from './icon';

export type CanvasScreen = { id: string; title: string; src: string; x: number; y: number; w: number; h: number };
export type CanvasNote = { id: string; text: string; who: string; x: number; y: number };

export type CanvasProps = {
  label?: string;
  /** Change with the board version. Use the filename as the screen id across versions. */
  revision?: number | string;
  /** Hold new versions during a gesture, note edit or save. A failed note waits for a retry. */
  onInteraction?: (busy: boolean) => void;
  /** The screen at the center disappeared. Null means the overview. */
  onScreenRemoved?: (id: string, replacement: string | null) => void;
  screens?: readonly CanvasScreen[] | null;
  notes?: readonly CanvasNote[] | null;
  /** From one thing to another, by their ids. */
  arrows?: readonly (readonly [string, string])[] | null;
  /** The id of the one you chose. */
  picked?: string | null;
  onPick?: (id: string | null) => void;
  /** Without it the canvas can only be looked at. What this and the next two give back may be a promise; when that fails, the thing goes back. */
  onMove?: (id: string, x: number, y: number) => unknown;
  /** Without an id it is a new one. */
  onNote?: (note: { id: string | null; text: string; x: number; y: number }) => unknown;
  onDrop?: (id: string) => unknown;
  /** You choose a part of a screen, as in Frame. */
  picking?: boolean;
  onPiece?: (id: string, piece: Piece | null) => void;
  /** The id of the screen where the mark stays. */
  keep?: string | null;
  wider?: number;
  /** More for the bar at the bottom. */
  tools?: ReactNode;
  className?: string;
};

// What keeps its size however far away you are, a mark, a title and a note, stands in canvas.css.
// own measure max-md:h-[75vh]: on a phone the page around it scrolls, so it has no height to fill, and some of that page stays in sight.
const LOOK = 'in-canvas relative min-h-0 flex-1 cursor-grab touch-none overflow-hidden bg-in-fill select-none part-active:cursor-grabbing max-md:h-[75vh] max-md:flex-none';
const TITLE = 'in-canvas-title absolute left-0 max-w-full cursor-[inherit] truncate font-medium';
const NOTE_LOOK = 'in-canvas-note absolute flex flex-col bg-[color-mix(in_oklab,var(--asks)_32%,var(--ground))] shadow-in-md';
const DROP = 'in-canvas-drop grid size-in-control-xs place-items-center rounded-in-sm part-hover:bg-[color-mix(in_oklab,var(--ink)_14%,transparent)]';
// own measure leading-[20px]: as high as LINE, by which a note knows how high it is.
const WORDS = 'min-h-0 w-full flex-1 resize-none border-0 bg-transparent px-in-3 pt-0 pb-in-3 leading-[20px] outline-none';
const TOOLS = 'in-canvas-tools absolute inset-x-in-4 bottom-in-4 flex w-fit cursor-default flex-wrap items-center gap-in-2 rounded-in-md border border-in-line bg-in-ground px-in-2 py-in-1 shadow-in-md';
// own measure min-w-[4ch]: 100% fits in it, so the buttons beside it stay where they are.
const SIZE = 'in-canvas-size min-w-[4ch] text-center text-in-small tabular-nums';

type View = { x: number; y: number; z: number };
type Rect = { x: number; y: number; w: number; h: number };
type By<T> = Record<string, T>;
type Roll = { x: number; y: number; dx: number; dy: number; mode?: number; zoom?: boolean; side?: boolean };

const NOTE = 208, LINE = 20, KEYS: Record<string, readonly [number, number]> = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] };
function noteLines(text: string) { return Math.min(14, Math.max(3, text.split('\n').reduce((n, l) => n + Math.max(1, Math.ceil(l.length / 24)), 0))); }
function forget<T>(set: Dispatch<SetStateAction<By<T>>>, id: string) { set((o) => { const n = { ...o }; delete n[id]; return n; }); }
const waits = (give: unknown): give is PromiseLike<unknown> => !!give && typeof (give as PromiseLike<unknown>).then === 'function';
function nearest(screens: readonly CanvasScreen[], rects: By<Rect>, x: number, y: number) {
  let best: CanvasScreen | undefined, distance = Infinity;
  for (const screen of screens) {
    const r = rects[screen.id]!, d = Math.hypot(r.x + r.w / 2 - x, r.y + r.h / 2 - y);
    if (d < distance) { best = screen; distance = d; }
  }
  return best;
}

function Screen(p: Picking & { title: string; src: string; z: number; onWheel: (wheel: Wheel) => void }) {
  const ref = useRef<HTMLIFrameElement>(null);
  usePieces(ref, p);
  return <iframe ref={ref} data-slot="in-canvas-page" className={cx('block size-full border-0 bg-[Canvas] scheme-light', p.picking ? 'pointer-events-auto' : 'pointer-events-none')} title={p.title} src={p.src} sandbox="allow-scripts" tabIndex={p.picking ? 0 : -1} loading="lazy" />;
}

function arrow(f: Rect | undefined, t: Rect | undefined, key: number) {
  if (!f || !t) return null;
  const aside = t.x >= f.x + f.w ? 1 : t.x + t.w <= f.x ? -1 : 0, g = 8;
  if (aside) {
    const x1 = aside > 0 ? f.x + f.w + g : f.x - g, x2 = aside > 0 ? t.x - g : t.x + t.w + g, y1 = f.y + f.h / 2, y2 = t.y + t.h / 2, m = (x1 + x2) / 2;
    return <path key={key} d={`M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}M${x2 - 10 * aside} ${y2 - 7}L${x2} ${y2}L${x2 - 10 * aside} ${y2 + 7}`} />;
  }
  const down = t.y >= f.y ? 1 : -1, x1 = f.x + f.w / 2, x2 = t.x + t.w / 2, y1 = down > 0 ? f.y + f.h + g : f.y - g, y2 = down > 0 ? t.y - g : t.y + t.h + g, m = (y1 + y2) / 2;
  return <path key={key} d={`M${x1} ${y1}C${x1} ${m} ${x2} ${m} ${x2} ${y2}M${x2 - 7} ${y2 - 10 * down}L${x2} ${y2}L${x2 + 7} ${y2 - 10 * down}`} />;
}

/** Things that lie where you put them, on a ground without an end. */
export function Canvas(props: CanvasProps) {
  const box = useRef<HTMLElement>(null), [eye, setEye] = useState<View | null>(null), [moves, setAt] = useState<By<[number, number]>>({}), [drafts, setWords] = useState<By<string>>({}), [fresh, setFresh] = useState<CanvasNote | null>(null);
  const ends = useRef<(() => void) | null>(null);
  const timers = useRef(new Map<string, { timer: ReturnType<typeof setTimeout>; finish: (save: boolean) => void }>());
  const writes = useRef(new Map<string, symbol>());
  const [dragging, setDragging] = useState(false), [editing, setEditing] = useState(false), [pending, setPending] = useState(0);
  const [failed, setFailed] = useState<By<boolean>>({});
  const busy = dragging || editing || !!fresh || pending > 0 || Object.keys(failed).length > 0;
  const last = useRef(props), reported = useRef(false);
  const p = busy && last.current.revision !== props.revision ? last.current : props;
  const revised = last.current.revision !== p.revision;
  const at: typeof moves = revised ? {} : moves, words: typeof drafts = revised ? {} : drafts;
  useLayoutEffect(() => {
    if (reported.current === busy) return;
    reported.current = busy;
    props.onInteraction?.(busy);
  });
  function tell(give: unknown, back?: () => void, saved?: () => void) {
    if (!waits(give)) return saved?.();
    setPending((n) => n + 1);
    give.then(() => { saved?.(); setPending((n) => n - 1); }, () => { back?.(); setPending((n) => n - 1); });
  }
  // Without onMove you can only look. But what you are writing when that begins, you can finish.
  const still = !p.onMove, view = eye || { x: 0, y: 0, z: 1 }, screens = p.screens || [], notes = [...(p.notes || []), ...(fresh ? [fresh] : [])];
  const placed = (o: { id: string; x: number; y: number }, w: number, h: number): Rect => { const a = at[o.id]; return { x: a ? a[0] : o.x, y: a ? a[1] : o.y, w, h }; };
  const text = (n: CanvasNote) => words[n.id] === undefined ? n.text : words[n.id]!;
  const rects: By<Rect> = {};
  screens.forEach((s) => { rects[s.id] = placed(s, s.w, s.h); });
  notes.forEach((n) => { rects[n.id] = placed(n, NOTE, 48 + LINE * noteLines(text(n))); });
  const now = useRef({ rects, view });

  // What was kept needs no copy here.
  useEffect(() => {
    const kept = <T,>(same: (id: string, mine: T) => boolean) => (o: By<T>) => { const ids = Object.keys(o), left = ids.filter((id) => !same(id, o[id]!)); return left.length === ids.length ? o : Object.fromEntries(left.map((id) => [id, o[id]!])); };
    const all: By<{ x: number; y: number; text?: string }> = {};
    [...screens, ...(p.notes || [])].forEach((t) => { all[t.id] = t; });
    if (!ends.current) setAt(kept((id, a) => all[id]?.x === a[0] && all[id]?.y === a[1]));
    setWords(kept((id, t) => !!all[id] && all[id]!.text === t && !document.activeElement?.closest(`[data-note="${id}"]`)));
  });
  function fit() {
    const all = Object.values(rects), b = box.current!.getBoundingClientRect();
    if (!all.length || !b.width) return setEye({ x: 40, y: 60, z: 1 });
    const l = Math.min(...all.map((r) => r.x)), t = Math.min(...all.map((r) => r.y)), w = Math.max(...all.map((r) => r.x + r.w)) - l, d = Math.max(...all.map((r) => r.y + r.h)) - t;
    // Room above for the titles, and under it for the bar.
    const z = Math.min(1, Math.max(.05, Math.min((b.width - 64) / w, (b.height - 124) / d)));
    setEye({ z, x: (b.width - w * z) / 2 - l * z, y: 48 + (b.height - 124 - d * z) / 2 - t * z });
  }
  useLayoutEffect(() => {
    const previous = last.current, old = now.current;
    last.current = p;
    now.current = { rects, view };
    if (!eye) return fit();
    if (previous.revision === p.revision) return;
    setAt({}); setWords({});
    const b = box.current!.getBoundingClientRect(), x = b.width / 2, y = b.height / 2, { z } = view;
    const before = previous.screens || [];
    const anchor = nearest(before, old.rects, (x - view.x) / z, (y - view.y) / z);
    if (!anchor) return fit();
    const r = old.rects[anchor.id]!, ids = new Set(screens.map((s) => s.id));
    if (ids.has(anchor.id)) {
      const next = rects[anchor.id]!;
      setEye({ z, x: view.x + (r.x - next.x) * z, y: view.y + (r.y - next.y) * z });
      return;
    }
    // Choose by the old arrangement, before the remaining screens moved.
    const neighbor = nearest(before.filter((s) => ids.has(s.id)), old.rects, r.x + r.w / 2, r.y + r.h / 2);
    p.onScreenRemoved?.(anchor.id, neighbor?.id ?? null);
    if (!neighbor) return fit();
    const next = rects[neighbor.id]!;
    setEye({ z, x: x - (next.x + next.w / 2) * z, y: y - (next.y + next.h / 2) * z });
  });
  /** Zooms around a point of the box, so that what is there stays there. */
  function zoom(by: number, x?: number, y?: number) {
    const b = box.current!.getBoundingClientRect(), px = x ?? b.width / 2, py = y ?? b.height / 2;
    setEye((v) => { const o = v || view, z = Math.min(4, Math.max(.05, o.z * by)), k = z / o.z; return { z, x: px - (px - o.x) * k, y: py - (py - o.y) * k }; });
  }
  function roll(e: Roll) {
    const m = e.mode ? 20 : 1, side = e.side && !e.dx;
    if (e.zoom) zoom(Math.exp(-e.dy * m * .01), e.x, e.y);
    else setEye((v) => { const o = v || view; return { z: o.z, x: o.x - (side ? e.dy : e.dx) * m, y: o.y - (side ? 0 : e.dy) * m }; });
  }
  /** While you choose, the pointer is in the screen, so the screen tells of the wheel. */
  const rolled = (id: string) => (d: Wheel) => {
    const r = now.current.rects[id]!, v = now.current.view, num = (x: unknown) => isFinite(x as number) ? Number(x) : 0;
    roll({ x: v.x + (r.x + num(d.x)) * v.z, y: v.y + (r.y + num(d.y)) * v.z, dx: num(d.dx), dy: num(d.dy), mode: d.mode, zoom: d.zoom, side: d.side });
  };
  useEffect(() => {
    const el = box.current!;
    function wheel(e: WheelEvent) {
      // A long note scrolls by itself.
      if ((e.target as Element).tagName === 'TEXTAREA' && document.activeElement === e.target && !e.ctrlKey) return;
      e.preventDefault();
      const b = el.getBoundingClientRect();
      roll({ x: e.clientX - b.left, y: e.clientY - b.top, dx: e.deltaX, dy: e.deltaY, mode: e.deltaMode, zoom: e.ctrlKey || e.metaKey, side: e.shiftKey });
    }
    // React listens passively, and then the page would zoom too.
    el.addEventListener('wheel', wheel, { passive: false });
    return () => { el.removeEventListener('wheel', wheel); ends.current?.(); timers.current.forEach((move) => move.finish(true)); };
  }, []);
  function drag(e: Press, move: (dx: number, dy: number) => void, done?: () => void) {
    if (e.button) return;
    ends.current?.();
    setDragging(true);
    const x = e.clientX, y = e.clientY;
    let moved = false;
    function go(m: PointerEvent) { if (!moved && Math.abs(m.clientX - x) + Math.abs(m.clientY - y) < 4) return; moved = true; move(m.clientX - x, m.clientY - y); }
    function end() { window.removeEventListener('pointermove', go); window.removeEventListener('pointerup', end); window.removeEventListener('pointercancel', end); ends.current = null; setDragging(false); if (moved) done?.(); }
    ends.current = end; window.addEventListener('pointermove', go); window.addEventListener('pointerup', end); window.addEventListener('pointercancel', end);
  }
  function put(id: string, x: number, y: number) {
    const to: [number, number] = [Math.round(x), Math.round(y)];
    // The next press of a key can come before the next draw.
    now.current.rects[id] = { ...now.current.rects[id]!, x: to[0], y: to[1] };
    setAt((o) => ({ ...o, [id]: to }));
  }
  function keep(id: string) {
    const a = now.current.rects[id];
    if (!a || id === 'new') return;
    tell(p.onMove!(id, a.x, a.y), () => forget(setAt, id));
  }
  /** What moves a thing: its title, and the thing itself. */
  const hold = (id: string) => (e: Press) => {
    if (e.button) return;
    e.stopPropagation(); p.onPick?.(id);
    const r = rects[id]!, z = view.z;
    if (!still) drag(e, (dx, dy) => put(id, r.x + dx / z, r.y + dy / z), () => keep(id));
  };
  const keys = (id: string) => (e: KeyboardEvent) => {
    const k = KEYS[e.key];
    if (!k || still || e.metaKey || e.ctrlKey || e.altKey) return;
    e.preventDefault(); p.onPick?.(id);
    const r = now.current.rects[id]!, n = e.shiftKey ? 5 : 1;
    put(id, r.x + k[0] * n, r.y + k[1] * n);
    // One move, however often you press.
    const previous = timers.current.get(id);
    if (previous) clearTimeout(previous.timer);
    else setPending((n) => n + 1);
    function finish(save: boolean) {
      clearTimeout(timer);
      timers.current.delete(id);
      setPending((n) => n - 1);
      if (save) keep(id);
    }
    const timer = setTimeout(() => finish(true), 500);
    timers.current.set(id, { timer, finish });
  };
  function add() {
    const b = box.current!.getBoundingClientRect();
    forget(setAt, 'new'); forget(setWords, 'new');
    setFresh({ id: 'new', who: 'You', text: '', x: Math.round((b.width / 2 - view.x) / view.z - NOTE / 2), y: Math.round((b.height / 2 - view.y) / view.z - 60) });
  }
  useEffect(() => { if (fresh) box.current!.querySelector<HTMLElement>('[data-note="new"] textarea')?.focus({ preventScroll: true }); }, [fresh]);
  function drop(id: string, back?: () => void) {
    tell(p.onDrop?.(id), back, () => {
      timers.current.get(id)?.finish(false);
      writes.current.delete(id);
      forget(setFailed, id);
    });
  }
  const write = (n: CanvasNote) => () => {
    setEditing(false);
    const t = text(n), id = n.id, isNew = id === 'new', r = now.current.rects[id]!;
    forget(setFailed, id);
    if (isNew && !t.trim()) {
      writes.current.delete(id);
      return setFresh(null);
    }
    if (t === n.text) return forget(setWords, id);
    if (!t.trim()) return drop(id, () => forget(setWords, id));
    // Words that were not kept stay, so that you can try again.
    const edit = Symbol();
    writes.current.set(id, edit);
    const give = p.onNote?.({ id: isNew ? null : id, text: t, x: r.x, y: r.y });
    function finish(saved: boolean) {
      if (writes.current.get(id) !== edit) return;
      writes.current.delete(id);
      if (!saved) setFailed((o) => ({ ...o, [id]: true }));
      else if (isNew) setFresh(null);
    }
    tell(give, () => finish(false), () => finish(true));
  };
  function named(id: string) { const s = screens.find((x) => x.id === id), n = notes.find((x) => x.id === id); return s ? s.title : n ? `the note “${n.text}”` : id; }
  function spot(id: string): CSSProperties { const r = rects[id]!; return { left: r.x, top: r.y, width: r.w, height: r.h }; }
  const arrows = p.arrows || [];
  return <section ref={box} data-slot="in-canvas" data-picking={p.picking || undefined} className={cx(LOOK, p.className)} aria-label={p.label || 'Board'} onPointerDown={(e) => { if ((e.target as Element).closest('[data-slot=in-canvas-tools], [data-slot=in-canvas-screen], [data-slot=in-canvas-note]')) return; p.onPick?.(null); const v = view; drag(e, (dx, dy) => setEye({ z: v.z, x: v.x + dx, y: v.y + dy })); }}>
    <div data-slot="in-canvas-plane" className="in-canvas-plane absolute top-0 left-0 size-0 origin-top-left" style={{ '--z': view.z, transform: `translate(${view.x}px,${view.y}px) scale(${view.z})`, visibility: eye ? undefined : 'hidden' } as CSSProperties}>
      <svg aria-hidden width={1} height={1} data-slot="in-canvas-arrows" className="in-canvas-arrows pointer-events-none absolute overflow-visible fill-none stroke-in-edge">{arrows.map((a, i) => arrow(rects[a[0]], rects[a[1]], i))}</svg>
      {screens.map((s) => <div key={s.id} data-slot="in-canvas-screen" data-on={p.picked === s.id || undefined} className="in-canvas-screen absolute bg-in-ground" style={spot(s.id)} onPointerDown={hold(s.id)}>
        <button type="button" data-slot="in-canvas-title" className={TITLE} aria-pressed={p.picked === s.id} onKeyDown={keys(s.id)} onClick={() => p.onPick?.(s.id)}>{s.title}</button>
        <Screen title={s.title} src={s.src} picking={p.picking} keep={p.keep === s.id} wider={p.wider} z={view.z} onWheel={rolled(s.id)} onPiece={(x) => p.onPiece?.(s.id, x)} />
      </div>)}
      {notes.map((n) => <div key={n.id} data-note={n.id} data-slot="in-canvas-note" data-on={p.picked === n.id || undefined} className={NOTE_LOOK} style={spot(n.id)}>
        <div data-slot="in-canvas-note-top" className="in-canvas-note-top flex min-h-in-8 items-center justify-between pr-in-1 pl-in-3 text-in-tiny font-semibold" onPointerDown={hold(n.id)}>
          <button type="button" data-slot="in-canvas-who" className="flex-1 cursor-[inherit]" aria-label={`Note by ${n.who}`} aria-pressed={p.picked === n.id} onKeyDown={keys(n.id)} onClick={() => p.onPick?.(n.id)}>{n.who}</button>
          {!still && n.id !== 'new' && <button type="button" data-slot="in-canvas-drop" className={DROP} aria-label="Take this note away" onPointerDown={(e) => e.stopPropagation()} onClick={() => drop(n.id)}><Icon name="x" size={14} /></button>}
        </div>
        <textarea data-slot="in-canvas-words" className={WORDS} aria-label="Note" placeholder="Write a note" readOnly={still && n.id !== 'new' && words[n.id] === undefined} value={text(n)} onFocus={() => { setEditing(true); if (n.id !== 'new') p.onPick?.(n.id); }} onChange={(e) => { const t = e.target.value; setWords((o) => ({ ...o, [n.id]: t })); }} onBlur={write(n)} onKeyDown={(e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); e.currentTarget.blur(); } }} />
      </div>)}
    </div>
    {arrows.length > 0 && <ul data-slot="in-heard" className="in-heard sr-only" aria-label="Arrows">{arrows.map((a, i) => <li key={i} data-slot="in-canvas-way">{`From ${named(a[0])} to ${named(a[1])}`}</li>)}</ul>}
    <div data-slot="in-canvas-tools" className={TOOLS}>
      <IconButton icon="minus" label="Smaller" onClick={() => zoom(1 / 1.25)} /><span data-slot="in-canvas-size" className={SIZE}>{`${Math.round(view.z * 100)}%`}</span><IconButton icon="plus" label="Larger" onClick={() => zoom(1.25)} />
      <IconButton icon="rotate-ccw" label="Reset the view" onClick={fit} />{!still && <IconButton icon="sticky-note" label="Add a note" onClick={add} />}{p.tools}
    </div>
  </section>;
}
