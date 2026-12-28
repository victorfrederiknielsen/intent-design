import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { cx } from '../lib/cx';
import type { Picture, PictureId } from '../lib/picture';
import { Button, IconButton } from './button';
import { Loading } from './loading';
import { FLOATS, Modal } from './modal';

export type LargePictureProps = {
  /** The same ones as in Pictures. */
  items: readonly Picture[];
  /** The one that is open. Without it nothing shows. An id that is not in items yet waits for it. */
  at?: PictureId | null;
  /** Goes to another one, and with null closes. */
  onAt: (id: PictureId | null) => void;
  /** What the pictures are, for a screen reader. */
  label?: string;
  className?: string;
};

// How large it is stands in large-picture.css. On a phone it goes from side to side.
const BOX = 'in-large flex-col overflow-hidden p-0 part-open:flex max-md:w-full max-md:rounded-none max-md:border-x-0';
// own measure min-h-[var(--head)]: what is left for the picture is counted with it, in large-picture.css.
const HEAD = 'in-large-head flex min-h-[var(--head)] shrink-0 items-center gap-in-2 border-b border-in-line py-in-1 pr-in-2 pl-in-4';
// own measure min-h-[calc(var(--unit)*24)]: room for the words that say that it is on its way. A band, so you see where a small picture ends.
const BODY = 'in-large-body relative min-h-[calc(var(--unit)*24)] overflow-y-auto overscroll-contain bg-in-band';

type Seen = { src?: string; wide?: number; tall?: number; failed?: boolean };
type Last = { id: PictureId; at: number; ids: PictureId[] };

/** One of the pictures of Pictures, large over the page.
    When the one you look at is taken away, it goes on to the one that took its place, and closes when none is left. Then too it calls onAt.
    Leave it in place while it is closed: it keeps an Escape that is still held away from the page. */
export function LargePicture({ items: given, at: want, onAt, label, className }: LargePictureProps) {
  const items = given || [], n = items.length, many = n > 1, closed = want === undefined || want === null;
  const last = useRef<Last | null>(null), list = useRef<Element | null>(null), head = useRef<HTMLDivElement>(null), body = useRef<HTMLDivElement>(null);
  const hear = useRef<(e: KeyboardEvent) => void>(() => {}), found = useRef<PictureId | null | undefined>(null), held = useRef(false), [known, know] = useState<Seen>({});
  const place = (id: PictureId | null | undefined) => items.findIndex((i) => i.id === id);
  let at = closed ? -1 : place(want);
  // The id that was there and no longer is, not one that is still to come.
  const gone = !closed && at < 0 && found.current === want;
  if (at >= 0) found.current = want;
  else if (!closed && last.current) at = still(last.current);
  // Where the one you look at is now. When it is gone: what comes after the nearest one before it that stayed.
  function still(was: Last) {
    const now = place(was.id);
    if (now >= 0) return now;
    if (!was.ids.some((i) => place(i) >= 0)) return Math.min(was.at, n - 1);
    for (let before = was.at - 1; before >= 0; before--) { const i = place(was.ids[before]); if (i >= 0) return Math.min(i + 1, n - 1); }
    return 0;
  }
  const x = items[at], open = !!x, id = x ? x.id : null;
  if (x) {
    if (!last.current) list.current = document.activeElement && document.activeElement.closest('[data-slot=in-pictures]');
    last.current = { id: x.id, at, ids: items.map((i) => i.id) };
  }
  function go(step: number) { if (many) onAt(items[(at + step + n) % n]!.id); }
  function close() { onAt(null); }
  // The small picture you ended at, or the nearest one in its row that can be pressed. Of two as near, the later one.
  function back() {
    const was = last.current!, ids = was.ids.map(String);
    let to: HTMLElement | undefined, least = Infinity;
    list.current?.querySelectorAll<HTMLElement>('[data-picture]').forEach((b) => {
      const i = ids.indexOf(b.dataset.picture!), far = Math.abs(i - was.at);
      if (i >= 0 && far <= least) { least = far; to = b; }
    });
    return to;
  }
  hear.current = (e) => {
    const k = e.key, el = body.current!, page = el.clientHeight * .9, down = ({ ArrowDown: 40, ArrowUp: -40, PageDown: page, PageUp: -page, Home: -el.scrollHeight, End: el.scrollHeight } as Record<string, number>)[k];
    if (e.altKey || e.ctrlKey || e.metaKey || e.target !== document.body && !el.closest('dialog')!.contains(e.target as Node)) return;
    if (k === 'Escape') { held.current = true; close(); } else if (k === 'ArrowLeft') go(-1); else if (k === 'ArrowRight') go(1); else if (down) el.scrollTop += down; else return;
    e.preventDefault(); e.stopPropagation();
  };
  // Held a little longer, the Escape that closed it comes again. That is not a press for the page, where it can stop an agent.
  useEffect(() => {
    function again(e: KeyboardEvent) { if (e.key !== 'Escape' || !held.current) return; if (e.repeat) { e.preventDefault(); e.stopPropagation(); } else held.current = false; }
    function up(e: Event) { if (e.type === 'blur' || (e as KeyboardEvent).key === 'Escape') held.current = false; }
    window.addEventListener('keydown', again, true); window.addEventListener('keyup', up, true); window.addEventListener('blur', up);
    return () => { window.removeEventListener('keydown', again, true); window.removeEventListener('keyup', up, true); window.removeEventListener('blur', up); };
  }, []);
  // On the document and before the page: after a press on the picture the focus is nowhere, and Escape there can mean something else.
  useLayoutEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => hear.current(e);
    document.addEventListener('keydown', key, true); head.current!.querySelectorAll('button')[many ? 1 : 0]!.focus();
    return () => document.removeEventListener('keydown', key, true);
  }, [open]);
  useLayoutEffect(() => { if (open && !many && !head.current!.contains(document.activeElement)) head.current!.querySelector('button')!.focus(); }, [open, many]);
  useLayoutEffect(() => { if (open) body.current!.scrollTop = 0; }, [id]);
  useEffect(() => {
    // What failed is tried again when you open it again.
    if (!open) { last.current = null; found.current = null; know((o) => o.failed ? {} : o); }
    if (gone) onAt(id);
  }, [closed, open, gone, id, want]);
  if (!x) return null;
  // What is known of a picture belongs to its address, so another one starts anew.
  const name = x.label || (many ? `Screenshot ${at + 1} of ${n}` : 'Screenshot'), count = x.label && many && `${at + 1} of ${n}`, seen: Seen = known.src === x.src ? known : {};
  const words = seen.failed ? 'This screenshot could not be loaded.' : !x.src && (x.busy ? 'This screenshot is on its way.' : 'There is no picture to show here.');
  return <Modal label={`${label ? `${label}: ` : ''}${name}${count ? `, ${count}` : ''}`} onClose={close} back={back} loose data-slot="in-large" className={cx(FLOATS, BOX, className)}>
    <div ref={head} data-slot="in-large-head" className={HEAD}>
      <div role="status" data-slot="in-large-name" className="min-w-0 flex-1 wrap-anywhere"><h2 data-slot="in-large-title" className="inline text-in-text font-semibold">{name}</h2>{count && ' '}{count && <span data-slot="in-row-meta" className="in-row-meta ml-in-2 whitespace-nowrap">{count}</span>}</div>
      {many && <Button variant="outline" size="xs" onClick={() => go(-1)}>Previous</Button>}{many && <Button variant="outline" size="xs" onClick={() => go(1)}>Next</Button>}<IconButton icon="x" label="Close" onClick={close} />
    </div>
    <div ref={body} data-slot="in-large-body" className={BODY}>
      {words ? <p key={id} role={x.busy && !x.src ? 'status' : 'alert'} data-slot="in-large-words" className="px-in-4 py-in-8 text-center text-in-ink-soft">{words}</p>
        // Until the next one is there the last one keeps its room, unseen, so the box does not jump.
        : <img src={x.src} alt={x.label || `Screenshot ${at + 1}`} draggable={false} data-slot="in-large-image" data-coming={!seen.src || undefined} className={cx('in-large-image mx-auto block h-auto max-w-full [-webkit-user-drag:none]', !seen.src && 'invisible')} style={known.wide ? { '--wide': `${known.wide}px`, '--tall': known.tall } as CSSProperties : undefined}
          onLoad={(e) => { const i = e.currentTarget, w = i.naturalWidth || 300; know({ src: x.src, wide: w, tall: (i.naturalHeight || 150) / w }); }} onError={() => know({ src: x.src, failed: true })} />}
      {!words && !seen.src && <div key={`wait${id}`} data-slot="in-large-wait" className="absolute inset-0 grid place-items-center"><Loading /></div>}
    </div>
  </Modal>;
}
