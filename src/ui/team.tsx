import { Fragment, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { follow, type Follow } from '../lib/follow';
import type { IconName } from '../lib/icons';
import { momentOf, type Moment } from '../lib/time';
import { Icon } from './icon';
import { NAV } from './nav';
import { Working } from './working';

export type TeamItem = {
  id: string | number;
  title: ReactNode;
  /** `talk` is a conversation of your own. */
  state?: 'idle' | 'talk' | 'done' | 'stopped' | 'failed' | null;
  /** At it now. */
  works?: boolean;
  /** When that began. The sign then counts from there, and `end` is left out. */
  since?: Moment | null;
  /** A time or a count. */
  end?: ReactNode;
  /** What it waits for from you, in words. It stands instead of `end`. */
  asks?: ReactNode;
  href?: string;
  onClick?: Follow;
  current?: boolean;
  lead?: boolean;
  /** Those that work for it. */
  items?: readonly TeamItem[];
  /** The ones that are finished, folded. */
  past?: { label: string; items: readonly TeamItem[] };
};

export type TeamProps = { groups: readonly { title?: string; items: readonly TeamItem[] }[]; label?: string };

const TEAM: Record<string, IconName> = { idle: 'circle', talk: 'message-square', done: 'check', stopped: 'square', failed: 'circle-alert' };

// registry: .in-team :where(li, h3)
function one(x: TeamItem) {
  const under = x.items && x.items.length > 0;
  return <li key={x.id}>
    <a {...follow(x, x.onClick)} aria-current={x.current ? 'true' : undefined} className={cx('in-team-line', x.lead && 'is-lead', !!x.asks && 'is-asking')}>
      {x.works ? <Working label="Works" since={x.since} /> : <Icon name={TEAM[x.state || 'idle'] || 'circle'} size={14} />}<span className="in-team-title" title={typeof x.title === 'string' ? x.title : undefined}>{x.title}</span>
      {x.asks ? <span data-slot="in-nav-asks" className={NAV.asks}>{x.asks}</span> : !(x.works && momentOf(x.since) !== null) && x.end && <span data-slot="in-row-meta" className="in-row-meta">{x.end}</span>}
    </a>
    {(under || x.past) && <div className="in-team-under">
      {under && <ul aria-label={`Works for ${x.title}`}>{x.items!.map(one)}</ul>}
      {x.past && <details open={x.past.items.some((y) => y.current) || undefined}><summary className="in-team-line"><Icon name="chevron-right" size={12} className="in-chevron" />{x.past.label}</summary><ul aria-label={x.past.label}>{x.past.items.map(one)}</ul></details>}
    </div>}
  </li>;
}

/** Who works here, and who works for whom. */
export function Team({ groups, label }: TeamProps) {
  return <nav className="in-team" aria-label={label || 'Agents'}>{groups.filter((g) => g.items.length).map((g, i) => <Fragment key={i}>{g.title && <h3>{g.title}</h3>}<ul aria-label={g.title}>{g.items.map(one)}</ul></Fragment>)}</nav>;
}
