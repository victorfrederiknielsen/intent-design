import { useRef, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { follow, type Follow } from '../lib/follow';
import type { IconName } from '../lib/icons';
import { IconButton } from './button';
import { Checkbox } from './checkbox';
import { Icon } from './icon';
import { Menu, type MenuProps } from './menu';
import { Room } from './room';

/** A place that uses it, such as a project. */
export type PickPlace = { label: string; icon?: IconName };

export type PickItem<Id extends string | number = string | number> = {
  id: Id;
  title: string;
  /** The mark of its kind. The box to choose it comes in the same place. */
  icon: IconName;
  /** The kind in a word. Where it is narrow only a screen reader says it. */
  kind?: string;
  /** Where it is used. The first one is shown, and how many more. An empty list says `nowhere`. */
  places?: readonly PickPlace[];
  /** When it changed. */
  age?: ReactNode;
  href?: string;
  onClick?: Follow;
  /** What else you can do with it, in a menu at the end. When rows can be chosen, that is in it too. */
  menu?: MenuProps['items'];
  /** One thing to do, at the end, such as a small Button. It stands before the menu. */
  action?: ReactNode;
};

export type PickRowsProps<Id extends string | number = string | number> = {
  /** What is in the list, read out. */
  label: string;
  items: readonly PickItem<Id>[];
  /** The ids of those that are chosen. */
  picked?: readonly Id[];
  /** Gets all that are chosen now. Without it nothing can be chosen. */
  onPick?: (ids: Id[]) => void;
  /** The word for what is used in no place. */
  nowhere?: string;
  className?: string;
};

// The kind, the name, the word for the kind, the places, the age, and what you can do. With less room the word goes, and the places stand under the name.
const LIST = 'in-pick-rows grid grid-cols-[max-content_minmax(0,1.5fr)_max-content_minmax(0,1.5fr)_max-content_max-content] @max-in-middle:grid-cols-[max-content_minmax(0,1fr)_max-content_max-content]';
const LINE = 'in-pick-item relative col-span-full grid grid-cols-subgrid items-center border-b border-in-line text-in-small transition-[background-color] duration-in-fast ease-[ease]';
// Every row is as high as the others, whatever is in it: what is too long is cut.
// own measure h-[calc(var(--unit)*10)]: one line, as high as a bar.
// own measure @max-in-middle:h-[calc(var(--unit)*14)]: two lines, and easy to hit with a finger.
// own measure [@media(pointer:coarse)]:h-[calc(var(--unit)*14)]: as easy to hit on a touch screen with room for one line.
const HIGH = 'h-[calc(var(--unit)*10)] @max-in-middle:h-[calc(var(--unit)*14)] [@media(pointer:coarse)]:h-[calc(var(--unit)*14)]';
const LINK = 'in-pick-link grid h-full grid-cols-subgrid content-center items-center part-focus-visible:-outline-offset-2';
// own measure pl-[var(--side)]: the sides of the bands around it, which are others in an aside.
const MARK = 'in-pick-mark col-start-1 pr-in-3 pl-[var(--side)] @max-in-middle:row-span-2';
const TITLE = 'in-pick-title col-start-2 truncate font-medium';
const KIND = 'in-pick-kind col-start-3 pl-in-4 whitespace-nowrap text-in-tiny text-in-ink-soft @max-in-middle:sr-only';
const PLACES = 'in-pick-places col-start-4 flex min-w-0 items-center gap-in-2 pl-in-4 @max-in-middle:col-span-2 @max-in-middle:col-start-2 @max-in-middle:row-start-2 @max-in-middle:pl-0 @max-in-middle:text-in-tiny @max-in-middle:text-in-ink-soft';
const AGE = 'in-pick-age col-start-5 pl-in-4 text-right whitespace-nowrap text-in-tiny text-in-ink-soft @max-in-middle:col-start-3 @max-in-middle:row-start-1';
// own measure pr-[var(--side)]: the same sides, on the right.
const END = 'pr-[var(--side)]';
// own measure @max-in-middle:pr-[var(--side)]: the places reach that side only where they stand under the name.
const END_NARROW = '@max-in-middle:pr-[var(--side)]';
// own measure left-[var(--side)]: right over the mark of the kind.
const BOX = 'in-pick-box absolute inset-y-0 left-[var(--side)] my-auto';

function Places({ of, nowhere, on, ends }: { of: readonly PickPlace[]; nowhere: string; on: boolean; ends: boolean }) {
  const [first, ...rest] = of, look = cx(PLACES, !ends && END_NARROW);
  if (!first) return <span data-slot="in-pick-places" className={look}><span data-slot="in-pick-nowhere" className="truncate text-in-tiny text-in-ink-soft">{nowhere}</span></span>;
  return <span data-slot="in-pick-places" className={look} title={of.map((x) => x.label).join('\n')}>
    {first.icon && <Icon name={first.icon} size={14} />}<span data-slot="in-pick-place" className="truncate">{first.label}</span>
    {rest.length > 0 && <><span aria-hidden data-slot="in-pick-more" className={cx('in-pick-more shrink-0 px-in-1 text-in-tiny tabular-nums', on ? 'bg-in-ground' : 'bg-in-fill')}>+{rest.length}</span><span data-slot="in-heard" className="in-heard sr-only">{rest.map((x) => `, ${x.label}`).join('')}</span></>}
  </span>;
}

/** Rows that all have the same height, to open, to choose and to act on. */
export function PickRows<Id extends string | number>({ label, items, picked = [], onPick, nowhere = 'Nowhere', className }: PickRowsProps<Id>) {
  const last = useRef<Id | null>(null), ends = !!onPick || items.some((x) => x.menu?.length || x.action);
  // With Shift all from the one you pressed before up to this one follow it.
  function pick(id: Id, through: boolean) {
    const on = !picked.includes(id), at = items.findIndex((x) => x.id === id), from = through ? items.findIndex((x) => x.id === last.current) : -1;
    const these = from < 0 ? [id] : items.slice(Math.min(from, at), Math.max(from, at) + 1).map((x) => x.id);
    last.current = id;
    onPick!(on ? [...picked, ...these.filter((x) => !picked.includes(x))] : picked.filter((x) => !these.includes(x)));
  }
  return <Room><ul aria-label={label} data-slot="in-pick-rows" data-picks={onPick ? picked.length ? 'some' : 'none' : undefined} className={cx(LIST, className)}>{items.map((item) => {
    const { id, title, icon, kind, places, age, menu, action } = item, on = picked.includes(id);
    const does: MenuProps['items'] = [...(onPick ? [{ label: on ? 'Do not choose' : 'Choose', icon: on ? 'x' as const : 'check' as const, onSelect: () => pick(id, false) }] : []), ...(onPick && menu?.length ? ['-' as const] : []), ...(menu || [])];
    // Space does nothing on a link but scroll the page, and the box is in sight there.
    const key = onPick && ((e: KeyboardEvent) => { if (e.key !== ' ') return; e.preventDefault(); if (!e.repeat) pick(id, e.shiftKey); });
    return <li key={id} data-slot="in-pick-item" data-on={on || undefined} className={cx(LINE, HIGH, on ? 'bg-in-fill' : 'part-hover:bg-in-hover')}>
      {onPick && <Checkbox label={`Choose ${title}`} checked={on} onChange={(_, e) => pick(id, !!(e.nativeEvent as MouseEvent).shiftKey)} className={BOX} />}
      <a {...follow(item, item.onClick)} onKeyDown={key} data-slot="in-pick-link" className={cx(LINK, ends ? 'col-start-1 -col-end-2' : 'col-span-full')}>
        <span data-slot="in-pick-mark" className={MARK}><Icon name={icon} /></span>
        <span data-slot="in-pick-title" className={TITLE} title={title}>{title}</span>
        {kind && <span data-slot="in-pick-kind" className={KIND}>{kind}</span>}
        {places && <Places of={places} nowhere={nowhere} on={on} ends={ends} />}
        {age && <span data-slot="in-pick-age" className={cx(AGE, !ends && END)}>{age}</span>}
      </a>
      {ends && <span data-slot="in-pick-end" className={cx('in-pick-end -col-start-2 flex items-center justify-end gap-in-1 pl-in-2', END)}>{action}{does.length > 0 && <Menu label={title} align="end" items={does} trigger={<IconButton icon="menu" label={`More for ${title}`} className="text-in-ink-soft" />} />}</span>}
    </li>;
  })}</ul></Room>;
}
