import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { follow, type Follow } from '../lib/follow';
import type { IconName } from '../lib/icons';
import type { Moment } from '../lib/time';
import { Icon } from './icon';
import { mark, STEP, type StepState } from './mark';
import { NAV, navLook } from './nav';
import type { TimerProps } from './timer';

export type ContentsItem = {
  id?: string | number;
  label: string;
  href?: string;
  onClick?: Follow;
  icon?: IconName;
  /** How it stands, instead of an icon. */
  state?: StepState;
  /** How long agents worked on it, in the place of its mark. Leave it out as long as it has not begun. The row is one link, so put no other Timer in `end`. */
  timer?: TimerProps | null;
  /** When the work on it began, for the state `working`. Of no use with `timer`. */
  since?: Moment | null;
  current?: boolean;
  /** Stands at the end. */
  end?: ReactNode;
  /** What the row waits for from you, in a word or two, such as “Read it”. The whole row then takes the colour of asks, and the word stands instead of `end`. */
  asks?: string | null;
};

export type ContentsGroup = { label?: string; items: readonly ContentsItem[]; /** Beside the name, such as a button that adds to it. */ right?: ReactNode };
export type ContentsProps = { groups: readonly (readonly ContentsItem[] | ContentsGroup)[]; label?: string; className?: string };

// A group that you can add to has its button beside its name, small and quiet.
const HEAD = 'in-contents-head flex items-center justify-between pr-in-2 [&_:where([data-slot=in-iconbtn])]:size-in-6 [&_:where([data-slot=in-iconbtn])]:text-in-ink-soft';
// The row takes the ground of a timer at rest itself, where you are and under the pointer.
const RESTS = { on: '[--resting:var(--ground)]', off: 'part-hover:[--resting:var(--ground)]' };
// The icon in front and a Place at the end stand at the first line of the name.
const ICONS = '[&>:where(svg)]:mt-in-0.5';

/** What a project has, and where each part stands. */
export function Contents({ groups, label, className }: ContentsProps) {
  const all = groups.map((g) => 'items' in g ? g : { items: g } as ContentsGroup).filter((g) => g.items.length || g.right);
  return <nav aria-label={label || 'This project'} data-slot="in-contents" className={cx('in-contents', className)}>{all.map((g, i) => <div key={i} role={g.label ? 'group' : undefined} aria-label={g.label} data-slot="in-contents-group" className="in-contents-group border-b border-in-line py-in-2 part-last:border-b-0">
    {g.label && <div data-slot="in-contents-head" className={HEAD}><div aria-hidden data-slot="in-nav-title" className={NAV.title}>{g.label}</div>{g.right}</div>}
    {g.items.map((it) => <a key={it.id || it.label} {...follow(it, it.onClick)} aria-current={it.current ? 'page' : undefined} data-slot="in-nav-item" className={cx(navLook({ current: it.current, asks: !!it.asks, wraps: true }), ICONS, it.timer && !it.asks && RESTS[it.current ? 'on' : 'off'], it.asks ? '[&>:where(svg)]:text-in-asks-icon' : '[&>:where(svg)]:text-in-ink-soft')}>
      {it.icon ? <Icon name={it.icon} size={14} className={NAV.icon} /> : mark((it.state && STEP[it.state]) || STEP.ready, it.since, it.asks ? 'text-in-asks-icon' : undefined, it.timer)}<span data-slot="in-nav-label" className={NAV.wraps}>{it.label}</span>{it.asks ? <span data-slot="in-nav-asks" className={NAV.asks}>{it.asks}</span> : it.end}
    </a>)}
  </div>)}</nav>;
}
