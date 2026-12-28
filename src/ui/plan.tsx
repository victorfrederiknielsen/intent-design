import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import type { Moment } from '../lib/time';
import { mark, WORKS, type Sign } from './mark';
import { Stages, type Stage } from './stages';

export type TicketState = 'todo' | 'working' | 'doing' | 'open' | 'done' | 'dropped';

export type Ticket = {
  id?: string | number;
  title?: ReactNode;
  state: TicketState;
  /** When the work on it began, for the state `working`. */
  since?: Moment | null;
  /** A word beside the title. */
  note?: ReactNode;
  /** Where it stands, in words. */
  stands?: ReactNode;
  /** The way it goes. */
  stages?: readonly Stage[];
  /** Where to see it. */
  links?: ReactNode;
  /** Where it is, such as web#412. */
  end?: ReactNode;
  /** What only you can do. */
  action?: ReactNode;
  /** This pull request builds on the one before it. */
  on?: boolean;
};

export type PlanProps = {
  tickets: readonly Ticket[];
  label?: string;
  /** For a card or an earlier version: only the titles and their links. */
  small?: boolean;
  /** It runs from side to side. */
  wide?: boolean;
  /** How it became this. */
  why?: ReactNode;
  when?: ReactNode;
};

const TICKET: Record<TicketState, Sign> = { todo: ['circle', 'To do'], working: [WORKS, 'An agent works on it'], doing: ['circle-half', 'In progress'], open: ['git-pull-request', 'PR open'], done: ['check', 'Done'], dropped: ['x', 'Left out'] };

/** The agent's own list, to look at. */
export function Plan({ tickets, label, small, wide, why, when }: PlanProps) {
  const list = <ol className={cx('in-plan', small && 'is-small', wide && 'is-wide')} aria-label={label || 'Plan'}>{tickets.map((t, i) => {
    const on = !small && t.on && i > 0;
    return <li key={t.id || i} className={cx(`is-${t.state}`, on && 'is-on', !small && tickets[i + 1]?.on && 'is-under')}>{mark(TICKET[t.state] || TICKET.todo, t.since)}
      <div className="in-plan-main"><span className="in-plan-title">{on && <span data-slot="in-heard" className="in-heard">{'Builds on the one before it: '}</span>}{t.title}{t.note && <span data-slot="in-row-meta" className="in-row-meta">{t.note}</span>}</span>{!small && t.stands && <p className="in-plan-stands">{t.stands}</p>}{!small && t.stages && <Stages stages={t.stages} />}{t.links && <div className="in-plan-links">{t.links}</div>}</div>
      {t.end && <span data-slot="in-row-meta" className="in-row-meta">{t.end}</span>}{!small && t.action && <div className="in-plan-action">{t.action}</div>}
    </li>;
  })}</ol>;
  return why || when ? <div><p className="in-plan-why">{why} <span data-slot="in-row-meta" className="in-row-meta">{when}</span></p>{list}</div> : list;
}
