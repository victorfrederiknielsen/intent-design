import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import type { IconName } from '../lib/icons';
import { momentOf, useLate, type Moment } from '../lib/time';
import { Icon } from './icon';
import { Loading } from './loading';
import { mark, STEP, type StepState } from './mark';
import { MENU } from './menu';
import { Modal } from './modal';
import { Working } from './working';

export type PaletteItem = {
  label: string;
  /** Beside the label. */
  meta?: ReactNode;
  icon?: IconName;
  /** The state of a step, instead of an icon. */
  state?: StepState;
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
};

function PaletteBox<Item extends PaletteItem>({ groups: given, label, placeholder, onSelect, onClose, onQuery, filter, busy, since, note }: BoxProps<Item>) {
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
    <div className="in-palette-search">
      {late ? <Working since={since} /> : <Icon name="search" />}
      <input role="combobox" aria-label={label || 'Search'} aria-expanded={all.length > 0} aria-controls={id} aria-autocomplete="list" aria-activedescendant={all.length ? id + on : undefined} autoComplete="off" spellCheck={false} placeholder={placeholder} value={words} onChange={(e) => { setWords(e.target.value); setOn(0); onQuery?.(e.target.value); }} onKeyDown={key} />
    </div>
    <div ref={list} id={id} role="listbox" aria-label="Results" className="in-palette-list">{groups.map((g) => <div key={g.label || ''} role={g.label ? 'group' : undefined} aria-label={g.label}>
      {g.label && <div aria-hidden data-slot="in-menu-label" className={MENU.label}>{g.label}</div>}
      {g.items.map((it) => {
        const i = n++;
        return <button key={i} id={id + i} type="button" role="option" aria-selected={i === on} tabIndex={-1} onMouseMove={() => { if (i !== on) setOn(i); }} onClick={() => choose(it)} data-slot="in-menu-item" className={cx(MENU.item, i === on && MENU.on)}>
          {it.state ? mark(STEP[it.state] || STEP.ready) : <span data-slot="in-menu-mark" className={MENU.mark}>{it.icon && <Icon name={it.icon} />}</span>}<span className="in-palette-hit">{it.label}{it.meta && ' '}{it.meta && <span data-slot="in-row-meta" className="in-row-meta">{it.meta}</span>}</span>{it.hint && <kbd data-slot="in-menu-hint" className={MENU.hint}>{it.hint}</kbd>}
        </button>;
      })}
    </div>)}</div>
    {!all.length && <p aria-hidden className="in-palette-none">{none}</p>}
    <span role="status" data-slot="in-heard" className="in-heard">{!all.length ? none : q ? `${all.length}${all.length === 1 ? ' result' : ' results'}` : ''}</span>
  </>;
}

export function Palette<Item extends PaletteItem = PaletteItem>({ open, onOpen, ...box }: PaletteProps<Item>) {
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
  if (open === undefined) return <div className="in-palette"><PaletteBox {...box} /></div>;
  return open ? <Modal label={box.label || 'Search'} onClose={box.onClose} loose className="in-palette"><PaletteBox {...box} /></Modal> : null;
}
