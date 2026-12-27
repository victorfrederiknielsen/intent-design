import { cloneElement, Fragment, useId, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import type { IconName } from '../lib/icons';
import { TOP, usePlaced, type Placed } from '../lib/placed';
import { Icon } from './icon';
import type { Trigger } from './popover';

export type MenuItem = {
  label: string;
  icon?: IconName;
  /** One of a few: it has a mark when it is the one. */
  checked?: boolean;
  disabled?: boolean;
  danger?: boolean;
  /** Stands at the end, such as a key. */
  hint?: string;
  onSelect?: (item: MenuItem) => void;
};

export type MenuProps<Item extends MenuItem = MenuItem> = {
  label: string;
  /** '-' is a rule. What stands under a heading, up to the next rule or heading, is one group. */
  items: readonly (Item | { heading: string } | '-')[];
  onSelect?: (item: Item) => void;
  /** A Button, TextButton or IconButton. Without one it is drawn in place, as a sample. */
  trigger?: Trigger;
  align?: 'start' | 'end';
};

type Group<Item> = { key: number; rule?: boolean; heading?: string; items: Item[] };

function grouped<Item extends MenuItem>(items: MenuProps<Item>['items']): Group<Item>[] {
  const out: Group<Item>[] = [];
  let now: Group<Item> | null = null;
  items.forEach((it, key) => {
    if (it === '-') { now = null; out.push({ key, rule: true, items: [] }); }
    else if ('heading' in it && it.heading) out.push(now = { key, heading: it.heading, items: [] });
    else { if (!now) out.push(now = { key, items: [] }); now.items.push(it as Item); }
  });
  return out;
}

/** The list that a trigger opens. */
function MenuList({ id, label, from, children, ...placed }: Placed & { id: string; label: string; from: number; children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null), typed = useRef({ text: '', at: 0 }), { button, close } = placed;
  const items = () => [...ref.current!.querySelectorAll<HTMLElement>('[role^="menuitem"]')];
  function go(i: number) { const all = items(); all[(i + all.length) % all.length]?.focus(); }
  usePlaced(ref, placed, () => go(from));
  function find(letter: string, at: number) {
    const t = typed.current, now = Date.now(), all = items();
    t.text = (now - t.at < 700 ? t.text : '') + letter.toLowerCase(); t.at = now;
    // The same letter again goes to the next one that starts with it.
    const same = t.text.split('').every((c) => c === t.text[0]), want = same ? t.text.slice(0, 1) : t.text, start = same ? at + 1 : Math.max(at, 0);
    const n = all.map((_, i) => (start + i) % all.length).find((i) => all[i]!.querySelector('.in-menu-name')!.textContent!.toLowerCase().startsWith(want));
    if (n !== undefined) go(n);
  }
  function key(e: KeyboardEvent) {
    const at = items().indexOf(document.activeElement as HTMLElement), k = e.key;
    if (k === 'Tab') { button.focus(); close(); return; }
    if (k === 'ArrowDown') go(at + 1);
    else if (k === 'ArrowUp') go(at < 0 ? -1 : at - 1);
    else if (k === 'Home') go(0);
    else if (k === 'End') go(-1);
    else if (k === 'Escape') { button.focus(); close(); }
    else if (k.length === 1 && k !== ' ' && !e.metaKey && !e.ctrlKey && !e.altKey) find(k, at);
    else return;
    e.preventDefault(); e.stopPropagation();
  }
  return <div ref={ref} id={id} role="menu" aria-label={label} {...TOP} className="in-menu" onKeyDown={key}>{children}</div>;
}

export function Menu<Item extends MenuItem = MenuItem>({ label, items, onSelect, trigger, align }: MenuProps<Item>) {
  // Which one has the focus when it opens: the first, or -1 for the last.
  const [open, set] = useState<number | null>(null), id = useId(), wrap = useRef<HTMLSpanElement>(null);
  const button = () => wrap.current!.querySelector<HTMLElement>('button, a')!, close = () => set(null);
  function choose(it: Item, e: MouseEvent) {
    if (it.disabled) return e.preventDefault();
    // The focus is back first, so a dialog that opens from here can return it too.
    if (trigger) { button().focus(); close(); }
    it.onSelect?.(it); onSelect?.(it);
  }
  const inside = grouped<Item>(items).map((g) => {
    if (g.rule) return <div key={g.key} role="separator" className="in-menu-sep" />;
    const list = g.items.map((it, i) => <button key={i} type="button" role={it.checked === undefined ? 'menuitem' : 'menuitemradio'} aria-checked={it.checked} aria-disabled={it.disabled || undefined} tabIndex={trigger ? -1 : undefined} onClick={(e) => choose(it, e)} className={cx('in-menu-item', it.danger && 'is-danger')}>
      <span className="in-menu-mark">{it.checked ? <Icon name="check" size={14} /> : it.icon && <Icon name={it.icon} size={14} />}</span><span className="in-menu-name">{it.label}</span>{it.hint && <kbd>{it.hint}</kbd>}
    </button>);
    return g.heading ? <div key={g.key} role="group" aria-label={g.heading}><div aria-hidden className="in-menu-label">{g.heading}</div>{list}</div> : <Fragment key={g.key}>{list}</Fragment>;
  });
  if (!trigger) return <div role="menu" aria-label={label} className="in-menu">{inside}</div>;
  return <span ref={wrap} className="in-menu-anchor">
    {cloneElement(trigger, {
      'aria-haspopup': 'menu', 'aria-expanded': open !== null, 'aria-controls': open !== null ? id : undefined,
      onClick: (e: MouseEvent<HTMLButtonElement>) => { trigger.props.onClick?.(e); if (open !== null) e.currentTarget.focus(); set(open === null ? 0 : null); },
      onKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => { trigger.props.onKeyDown?.(e); if (open === null && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); set(e.key === 'ArrowDown' ? 0 : -1); } },
    })}
    {open !== null && <MenuList id={id} label={label} align={align} from={open} button={button()} close={close}>{inside}</MenuList>}
  </span>;
}
