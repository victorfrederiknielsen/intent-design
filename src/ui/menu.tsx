import { cloneElement, Fragment, useId, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import type { IconName } from '../lib/icons';
import { TOP, usePlaced, type Placed } from '../lib/placed';
import { Icon } from './icon';
import { Maker } from './maker';
import type { Trigger } from './popover';

export type MenuItem = {
  label: string;
  icon?: IconName;
  /** Beside a model, also when the check mark is there. */
  maker?: string;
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
  /** Of the list. */
  className?: string;
};

/** The classes of a list that opens, for a part that draws one itself, such as Palette. Each element needs its own data-slot too. */
export const MENU = {
  box: 'in-menu inline-block rounded-in-md border border-in-line bg-in-ground shadow-in-md',
  // own measure min-w-[calc(var(--unit)*48)]: short words still make a list that is easy to hit.
  list: 'min-w-[calc(var(--unit)*48)] p-in-1',
  item: 'in-menu-item flex min-h-in-control-sm w-full items-center gap-in-2 rounded-in-sm px-in-2 py-in-1 text-in-text part-hover:bg-in-hover part-focus-visible:bg-in-hover part-focus-visible:-outline-offset-2',
  /** The one that the keys are at. */
  on: 'is-on bg-in-hover',
  mark: 'in-menu-mark grid size-in-4 place-items-center text-in-ink-soft',
  name: 'in-menu-name wrap-anywhere',
  hint: 'ml-auto font-in-mono text-in-tiny font-normal text-in-ink-soft',
  label: 'in-menu-label px-in-2 py-in-1 text-in-tiny font-medium text-in-ink-soft',
};
/** What lies in the top layer. It is placed by its button, and never higher than the window. */
// own measure max-h-[calc(100vh-2*var(--space-1))]: the window, with the gap that usePlaced leaves above and below.
export const OVER = 'fixed inset-auto m-0 max-h-[calc(100vh-2*var(--space-1))] overflow-y-auto text-in-ink';
// own measure max-w-[calc(var(--unit)*54)]: a name of a few words and a time beside it.
/** A small card with a few more words, for Timer and AgentLink. It takes no focus. */
export const CARD = 'block w-max max-w-[calc(var(--unit)*54)] cursor-default px-in-2 py-in-1 text-left text-in-tiny font-normal leading-in-normal';
/** Around the button and what it opens. */
export const ANCHOR = 'in-menu-anchor inline-flex';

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
function MenuList({ id, label, from, className, children, ...placed }: Placed & { id: string; label: string; from: number; className?: string; children?: ReactNode }) {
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
  return <div ref={ref} id={id} role="menu" aria-label={label} {...TOP} data-slot="in-menu" className={cx(MENU.box, MENU.list, OVER, className)} onKeyDown={key}>{children}</div>;
}

export function Menu<Item extends MenuItem = MenuItem>({ label, items, onSelect, trigger, align, className }: MenuProps<Item>) {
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
    if (g.rule) return <div key={g.key} role="separator" data-slot="in-menu-sep" className="-mx-in-1 my-in-1 h-px bg-in-line" />;
    const list = g.items.map((it, i) => <button key={i} type="button" role={it.checked === undefined ? 'menuitem' : 'menuitemradio'} aria-checked={it.checked} aria-disabled={it.disabled || undefined} tabIndex={trigger ? -1 : undefined} onClick={(e) => choose(it, e)} data-slot="in-menu-item" className={cx(MENU.item, it.danger ? 'text-in-failed-ink' : it.disabled && 'text-in-ink-faint', it.disabled && 'cursor-default')}>
      <span data-slot="in-menu-mark" className={MENU.mark}>{it.checked ? <Icon name="check" size={14} /> : it.icon && <Icon name={it.icon} size={14} />}</span>{it.maker && <Maker of={it.maker} company />}<span data-slot="in-menu-name" className={MENU.name}>{it.label}</span>{it.hint && <kbd data-slot="in-menu-hint" className={MENU.hint}>{it.hint}</kbd>}
    </button>);
    return g.heading ? <div key={g.key} role="group" aria-label={g.heading} data-slot="in-menu-group"><div aria-hidden data-slot="in-menu-label" className={MENU.label}>{g.heading}</div>{list}</div> : <Fragment key={g.key}>{list}</Fragment>;
  });
  if (!trigger) return <div role="menu" aria-label={label} data-slot="in-menu" className={cx(MENU.box, MENU.list, className)}>{inside}</div>;
  return <span ref={wrap} data-slot="in-menu-anchor" className={ANCHOR}>
    {cloneElement(trigger, {
      'aria-haspopup': 'menu', 'aria-expanded': open !== null, 'aria-controls': open !== null ? id : undefined,
      onClick: (e: MouseEvent<HTMLButtonElement>) => { trigger.props.onClick?.(e); if (open !== null) e.currentTarget.focus(); set(open === null ? 0 : null); },
      onKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => { trigger.props.onKeyDown?.(e); if (open === null && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); set(e.key === 'ArrowDown' ? 0 : -1); } },
    })}
    {open !== null && <MenuList id={id} label={label} align={align} from={open} className={className} button={button()} close={close}>{inside}</MenuList>}
  </span>;
}

/** One model: `value` is the identifier the app keeps, `label` its full version and variant. */
export type ModelChoice = { value: string; label: string; maker?: string; disabled?: boolean };

/** A model picker: the full label of the value, with the mark of its maker. A value that is not among the options stays there as it is. `className` is of the button. */
export function ModelMenu({ value, options, onChange, label = 'Model', className }: {
  value: string; options: readonly ModelChoice[]; onChange: (value: string) => void; label?: string; className?: string;
}) {
  const current = options.find((x) => x.value === value);
  return <Menu label={label} items={options.map((x) => ({ ...x, checked: x.value === value }))} onSelect={(x) => onChange(x.value)}
    trigger={<button type="button" disabled={!options.length} data-slot="in-model" className={cx('flex min-h-in-control-sm max-w-full min-w-0 items-center gap-in-2 rounded-in-md px-in-2 py-in-1 text-left text-in-small part-hover:bg-in-hover part-aria-expanded:bg-in-hover part-focus-visible:-outline-offset-2', className)}>
      <span data-slot="in-heard" className="in-heard sr-only">{label}: </span>
      {current?.maker && <Maker of={current.maker} company />}
      <span data-slot="in-model-name" className="min-w-0 wrap-anywhere">{current ? current.label : value}</span>
      <Icon name="chevron-down" className="text-in-ink-soft" />
    </button>} />;
}
