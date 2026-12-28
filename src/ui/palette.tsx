import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import type { IconName } from '../lib/icons';
import { momentOf, useLate, type Moment } from '../lib/time';
import { Icon } from './icon';
import { Loading } from './loading';
import { mark, NEAR, STEP, type StepState } from './mark';
import { MENU } from './menu';
import { FITS, FLOATS, Modal } from './modal';
import type { TimerProps } from './timer';
import { Working } from './working';

export type PaletteItem = {
  label: string;
  /** Beside the label. */
  meta?: ReactNode;
  icon?: IconName;
  /** The state of a step, instead of an icon. */
  state?: StepState;
  /** How long agents worked on that step, in the place of its mark. A press on it chooses the row, and its card opens on hover. */
  timer?: TimerProps | null;
  /** Stands at the end, such as a key. */
  hint?: string;
  /** Where it goes when it is chosen. */
  href?: string;
  onSelect?: (item: PaletteItem) => void;
};

type BoxProps<Item extends PaletteItem> = {
  groups: readonly { label?: string; items: readonly Item[] }[];
  /** Read out. */
  label?: string;
  placeholder?: string;
  onSelect?: (item: Item) => void;
  onClose?: () => void;
  /** Each time the words change, for an app that searches by itself. It gives the results that match, and sets `filter` to false. */
  onQuery?: (words: string) => void;
  filter?: boolean;
  /** It still searches. */
  busy?: boolean;
  /** When that began: then the search itself says that it is busy, and for how long. */
  since?: Moment | null;
  /** Why there is nothing. */
  note?: ReactNode;
};

export type PaletteProps<Item extends PaletteItem = PaletteItem> = BoxProps<Item> & {
  /** Without it the palette is drawn in place, as a sample. */
  open?: boolean | null;
  /** For Command or Control and K. */
  onOpen?: () => void;
  className?: string;
};

// own measure w-[calc(var(--unit)*140)]: a name, where it belongs and its key fit on one line.
// own measure mt-[12vh]: a share of the screen, near the top, where you look first.
const OPEN = 'w-[calc(var(--unit)*140)] mt-[12vh] overflow-hidden';
// own measure max-w-[calc(var(--unit)*140)]: as wide as the one that opens.
const IN_PLACE = 'w-full max-w-[calc(var(--unit)*140)]';
// own measure h-[var(--bar-height)]: as high as the bars of the page.
const SEARCH = 'in-palette-search relative -mx-in-1 -mt-in-1 mb-in-1 flex h-[var(--bar-height)] items-center gap-in-2 border-b border-in-line px-in-3 text-in-ink-soft';
// own measure w-[var(--mark)]: as wide as the time of what works, so the glass, the icons and the times stand under each other.
const FRONT = 'w-[var(--mark)] shrink-0';

function PaletteBox<Item extends PaletteItem>({ groups: given, label, placeholder, onSelect, onClose, onQuery, filter, busy, since, note, over }: BoxProps<Item> & { /** It is open over the page. */ over?: boolean }) {
  const [words, setWords] = useState(''), [want, setOn] = useState(0), id = useId(), list = useRef<HTMLDivElement>(null), moved = useRef(false), q = words.trim().toLowerCase();
  const timed = !!busy && momentOf(since) !== null, late = useLate(timed);
  const groups = given.map((g) => ({ label: g.label, items: filter === false ? g.items : g.items.filter((i) => i.label.toLowerCase().includes(q)) })).filter((g) => g.items.length);
  const all = groups.flatMap((g) => g.items), on = Math.min(want, all.length - 1);
  useEffect(() => { const el = list.current!.querySelector('.is-on'); if (el && moved.current) el.scrollIntoView({ block: 'nearest' }); moved.current = true; }, [on]);
  function choose(it: Item | undefined) {
    if (!it) return;
    onClose?.();
    it.onSelect?.(it); onSelect?.(it);
    if (it.href) window.location.assign(it.href);
  }
  function key(e: KeyboardEvent) {
    if (e.nativeEvent.isComposing) return;
    if (e.key === 'ArrowDown' && all.length) setOn((on + 1) % all.length);
    else if (e.key === 'ArrowUp' && all.length) setOn((on - 1 + all.length) % all.length);
    else if (e.key === 'Enter') choose(all[on]);
    else return;
    e.preventDefault();
  }
  const none = note || (timed ? late ? 'Searching' : '\u00a0' : busy && <Loading>Searching</Loading>) || `Nothing matches “${words}”.`;
  let n = 0;
  return <>
    <div data-slot="in-palette-search" className={SEARCH}>
      {late ? <Working since={since} /> : <Icon name="search" className={FRONT} />}
      <input role="combobox" aria-label={label || 'Search'} aria-expanded={all.length > 0} aria-controls={id} aria-autocomplete="list" aria-activedescendant={all.length ? id + on : undefined} autoComplete="off" spellCheck={false} placeholder={placeholder} value={words} onChange={(e) => { setWords(e.target.value); setOn(0); onQuery?.(e.target.value); }} onKeyDown={key}
        data-slot="in-palette-input" className="h-full min-w-0 flex-1 border-0 bg-transparent p-0 text-in-text text-in-ink outline-none placeholder:text-in-ink-faint placeholder:opacity-100" />
    </div>
    {/* own measure max-h-[60vh]: a share of the screen, so that the words you search with stay in sight. */}
    <div ref={list} id={id} role="listbox" aria-label="Results" data-slot="in-palette-list" className={cx('in-palette-list', over && 'max-h-[60vh] overflow-y-auto')}>{groups.map((g) => <div key={g.label || ''} data-slot="in-palette-group" role={g.label ? 'group' : undefined} aria-label={g.label}>
      {g.label && <div aria-hidden data-slot="in-menu-label" className={MENU.label}>{g.label}</div>}
      {g.items.map((it) => {
        const i = n++;
        return <button key={i} id={id + i} type="button" role="option" aria-selected={i === on} tabIndex={-1} onMouseDown={it.timer ? (e) => e.preventDefault() : undefined} onMouseMove={() => { if (i !== on) setOn(i); }} onClick={() => choose(it)} data-slot="in-menu-item" className={cx(MENU.item, i === on && [MENU.on, it.timer && NEAR.on])}>
          {it.state || it.timer ? mark((it.state && STEP[it.state]) || STEP.ready, undefined, it.timer ? 'self-center' : undefined, it.timer) : <span data-slot="in-menu-mark" className={cx(MENU.mark, FRONT)}>{it.icon && <Icon name={it.icon} />}</span>}<span data-slot="in-palette-hit" className="min-w-0 flex-1 truncate">{it.label}{it.meta && ' '}{it.meta && <span data-slot="in-row-meta" className="in-row-meta ml-in-2">{it.meta}</span>}</span>{it.hint && <kbd data-slot="in-menu-hint" className={MENU.hint}>{it.hint}</kbd>}
        </button>;
      })}
    </div>)}</div>
    {!all.length && <p aria-hidden data-slot="in-palette-none" className="in-palette-none p-in-3 text-in-small text-in-ink-soft">{none}</p>}
    <span role="status" data-slot="in-heard" className="in-heard sr-only">{!all.length ? none : q ? `${all.length}${all.length === 1 ? ' result' : ' results'}` : ''}</span>
  </>;
}

export function Palette<Item extends PaletteItem = PaletteItem>({ open, onOpen, className, ...box }: PaletteProps<Item>) {
  const now = useRef({ open, onOpen, onClose: box.onClose }); now.current = { open, onOpen, onClose: box.onClose };
  useEffect(() => {
    function key(e: globalThis.KeyboardEvent) {
      const q = now.current;
      if (!q.onOpen || e.key.toLowerCase() !== 'k' || !(e.metaKey || e.ctrlKey) || e.shiftKey || e.altKey) return;
      e.preventDefault();
      if (q.open) q.onClose?.();
      // A question that is open comes first.
      else if (!document.querySelector('dialog[open]')) q.onOpen();
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);
  if (open === undefined) return <div data-slot="in-palette" className={cx('in-palette p-in-1', FLOATS, IN_PLACE, className)}><PaletteBox {...box} /></div>;
  return open ? <Modal label={box.label || 'Search'} onClose={box.onClose} loose data-slot="in-palette" className={cx('in-palette p-in-1', FLOATS, FITS, OPEN, className)}><PaletteBox {...box} over /></Modal> : null;
}
