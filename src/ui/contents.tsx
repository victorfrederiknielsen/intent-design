import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { follow, type Follow } from '../lib/follow';
import type { IconName } from '../lib/icons';
import type { Moment } from '../lib/time';
import { Icon } from './icon';
import { mark, STEP, type StepState } from './mark';
import { NAV, navLook } from './nav';

export type ContentsItem = {
  id?: string | number;
  label: string;
  href?: string;
  onClick?: Follow;
  icon?: IconName;
  /** How it stands, instead of an icon. */
  state?: StepState;
  /** When the work on it began, for the state `working`. */
  since?: Moment | null;
  current?: boolean;
  /** Stands at the end. */
  end?: ReactNode;
  /** What the row waits for from you, in a word or two, such as “Read it”. The whole row then takes the colour of asks, and the word stands instead of `end`. */
  asks?: string | null;
};

export type ContentsGroup = { label?: string; items: readonly ContentsItem[]; /** Beside the name, such as a button that adds to it. */ right?: ReactNode };
export type ContentsProps = { groups: readonly (readonly ContentsItem[] | ContentsGroup)[]; label?: string };

/** What a project has, and where each part stands. */
export function Contents({ groups, label }: ContentsProps) {
  const all = groups.map((g) => 'items' in g ? g : { items: g } as ContentsGroup).filter((g) => g.items.length || g.right);
  return <nav aria-label={label || 'This project'} className="in-contents">{all.map((g, i) => <div key={i} role={g.label ? 'group' : undefined} aria-label={g.label} className="in-contents-group">
    {g.label && <div className="in-contents-head"><div aria-hidden data-slot="in-nav-title" className={NAV.title}>{g.label}</div>{g.right}</div>}
    {g.items.map((it) => <a key={it.id || it.label} {...follow(it, it.onClick)} aria-current={it.current ? 'page' : undefined} data-slot="in-nav-item" className={cx(navLook({ current: it.current, asks: !!it.asks }), it.asks && '[&>[data-slot=in-path-mark]]:text-in-asks-icon')}>
      {it.icon ? <Icon name={it.icon} size={14} className={cx(NAV.icon, it.asks && 'text-in-asks-icon')} /> : mark((it.state && STEP[it.state]) || STEP.ready, it.since)}<span data-slot="in-nav-label" className={NAV.label}>{it.label}</span>{it.asks ? <span data-slot="in-nav-asks" className={NAV.asks}>{it.asks}</span> : it.end}
    </a>)}
  </div>)}</nav>;
}
